#!/usr/bin/env node
/**
 * Crawls every known page and verifies each internal link returns 200.
 *
 * Usage:
 *   node scripts/check-links.mjs                  # against http://localhost:3000
 *   node scripts/check-links.mjs --prod           # against the live site
 *   node scripts/check-links.mjs http://host:3001 # against any base URL
 *
 * Exit code 0 = all links good. Non-zero = something is broken; do not publish.
 *
 * NOTE ON THE ZERO-LINKS GUARD: an earlier ad-hoc version of this check
 * silently extracted zero hrefs and still printed "all links resolve".
 * A link checker that finds nothing must FAIL, never pass. That is what
 * MIN_EXPECTED_LINKS below enforces.
 */

import { readFileSync } from "node:fs"

const PROD = "https://www.cleverbuildersflorida.com"
const LOCAL = "http://localhost:3000"

const arg = process.argv[2]
const BASE = !arg ? LOCAL : arg === "--prod" ? PROD : arg.replace(/\/$/, "")

// A crawl that finds fewer links than this is a broken crawl, not a clean site.
const MIN_EXPECTED_LINKS = 20

// URLs retired in the 2026-12 keyword re-architecture. They were live and in the
// submitted sitemap, so each MUST 301 to its replacement, never 404.
const RETIRED = [
  ["/kitchen-and-bath-remodeling", "/kitchen-remodeling"],
  ["/flooring-installation", "/flooring"],
  ["/aging-in-place-contractor", "/bathroom-remodeling"],
  ["/home-repairs-and-finishes", "/painting-and-drywall"],
  ["/windows-electrical-plumbing", "/plumbing-and-electrical"],
  ["/services/vinyl-laminate-flooring", "/services/luxury-vinyl-plank"],
  ["/services/hurricane-impact-windows-doors", "/services/impact-windows"],
  ["/services/closets-built-in-storage", "/services/closet-organizer"],
  ["/services/pool-bath-outdoor-shower", "/services/pool-bath"],
]

function slugsFromSource() {
  const src = readFileSync(new URL("../lib/services.ts", import.meta.url), "utf8")
  return [...src.matchAll(/"slug": "([a-z-]+)"/g)].map((m) => m[1])
}

function hubsFromSource() {
  const src = readFileSync(new URL("../lib/hubs.ts", import.meta.url), "utf8")
  const slugs = [...src.matchAll(/^\s{4}slug: "([a-z-]+)",/gm)].map((m) => m[1])
  const cats = [...src.matchAll(/^\s{4}category: "([^"]+)",/gm)].map((m) => m[1])
  return slugs.map((slug, i) => ({ slug, category: cats[i] }))
}

function categoryOf(slug) {
  const src = readFileSync(new URL("../lib/services.ts", import.meta.url), "utf8")
  const block = src.split(`"slug": "${slug}"`)[1] || ""
  const m = block.match(/"category": "([^"]+)"/)
  return m ? m[1] : null
}

async function fetchRaw(path) {
  try {
    const res = await fetch(BASE + path, {
      headers: { "User-Agent": "link-checker" },
      redirect: "manual",
    })
    return { status: res.status, location: res.headers.get("location") }
  } catch (err) {
    return { status: 0, location: null, error: err.message }
  }
}

async function fetchPage(path) {
  try {
    const res = await fetch(BASE + path, {
      headers: { "User-Agent": "link-checker" },
      redirect: "follow",
    })
    const body = res.ok ? await res.text() : ""
    return { status: res.status, body }
  } catch (err) {
    return { status: 0, body: "", error: err.message }
  }
}

const red = (s) => `\x1b[31m${s}\x1b[0m`
const green = (s) => `\x1b[32m${s}\x1b[0m`
const dim = (s) => `\x1b[2m${s}\x1b[0m`

async function main() {
  const slugs = slugsFromSource()
  const hubList = hubsFromSource()
  const pages = [
    "/",
    "/services",
    ...hubList.map((h) => `/${h.slug}`),
    ...slugs.map((s) => `/services/${s}`),
  ]

  console.log(`\nLink check against ${BASE}`)
  console.log(dim(`crawling ${pages.length} pages (${slugs.length} services)\n`))

  const linkSources = new Map() // href -> Set of pages it was found on
  const unreachable = []

  for (const page of pages) {
    const { status, body, error } = await fetchPage(page)
    if (status !== 200) {
      unreachable.push([page, status, error])
      continue
    }
    for (const [, href] of body.matchAll(/href="([^"]+)"/g)) {
      if (href.startsWith("/_next")) continue
      if (!linkSources.has(href)) linkSources.set(href, new Set())
      linkSources.get(href).add(page)
    }
  }

  const all = [...linkSources.keys()]
  const external = all.filter((h) => /^(tel:|mailto:|https?:)/.test(h))
  const internal = all.filter((h) => !/^(tel:|mailto:|https?:)/.test(h)).sort()

  console.log(`unique hrefs found : ${all.length}`)
  console.log(`internal to check  : ${internal.length}`)
  console.log(`external / tel     : ${external.length} ${dim("(not fetched)")}\n`)

  // Guard: a crawl that finds nothing is a failed crawl.
  if (internal.length < MIN_EXPECTED_LINKS) {
    console.error(
      red(
        `FAIL: only ${internal.length} internal links found (expected at least ${MIN_EXPECTED_LINKS}).\n` +
          `The crawl itself is broken — the site was NOT verified. Is the dev server running?`
      )
    )
    process.exit(2)
  }

  const cache = new Map()
  const broken = []
  for (const href of internal) {
    const target = href.split("#")[0] || "/"
    if (!cache.has(target)) cache.set(target, (await fetchPage(target)).status)
    const status = cache.get(target)
    if (status !== 200) broken.push([href, status, [...linkSources.get(href)].slice(0, 3)])
  }

  // Structure: homepage -> category hub -> service page, and each service links back up.
  const { body: home } = await fetchPage("/")
  const hubsOnHome = new Set([...home.matchAll(/href="\/([a-z-]+)"/g)].map((m) => m[1]))
  const hubsMissingFromHome = hubList.filter((h) => !hubsOnHome.has(h.slug))

  const orphans = []       // service not listed on its hub
  const noWayBack = []     // service page does not link up to its hub
  for (const hub of hubList) {
    const { body } = await fetchPage(`/${hub.slug}`)
    const listed = new Set([...body.matchAll(/href="\/services\/([a-z-]+)"/g)].map((m) => m[1]))
    for (const slug of slugs) {
      if (categoryOf(slug) !== hub.category) continue
      if (!listed.has(slug)) orphans.push(`${slug} (not on /${hub.slug})`)
      const { body: svc } = await fetchPage(`/services/${slug}`)
      if (!svc.includes(`href="/${hub.slug}"`)) noWayBack.push(`${slug} -> /${hub.slug}`)
    }
  }

  // Retired URLs must redirect, not 404.
  const badRedirects = []
  for (const [from, to] of RETIRED) {
    const { status, location } = await fetchRaw(from)
    if (status !== 301 && status !== 308) {
      badRedirects.push(`${from} returned ${status || "ERR"}, expected 301`)
    } else if (location && !location.replace(/^https?:\/\/[^/]+/, "").startsWith(to)) {
      badRedirects.push(`${from} -> ${location}, expected ${to}`)
    }
  }

  let failed = false

  if (badRedirects.length) {
    failed = true
    console.error(red(`${badRedirects.length} retired URL(s) not redirecting correctly:`))
    for (const b of badRedirects) console.error(`  ${b}`)
    console.error("")
  }

  if (unreachable.length) {
    failed = true
    console.error(red(`${unreachable.length} page(s) did not load:`))
    for (const [p, s, e] of unreachable) console.error(`  ${s || "ERR"}  ${p}${e ? `  ${e}` : ""}`)
    console.error("")
  }

  if (broken.length) {
    failed = true
    console.error(red(`${broken.length} broken link(s):`))
    for (const [href, status, on] of broken) console.error(`  ${status}  ${href}  ${dim(`on ${on.join(", ")}`)}`)
    console.error("")
  }

  if (hubsMissingFromHome.length) {
    failed = true
    console.error(red(`${hubsMissingFromHome.length} hub(s) not linked from the homepage:`))
    for (const h of hubsMissingFromHome) console.error(`  /${h.slug}`)
    console.error("")
  }

  if (orphans.length) {
    failed = true
    console.error(red(`${orphans.length} service page(s) not listed on their hub:`))
    for (const s of orphans) console.error(`  ${s}`)
    console.error("")
  }

  if (noWayBack.length) {
    failed = true
    console.error(red(`${noWayBack.length} service page(s) with no link back up to their hub:`))
    for (const s of noWayBack) console.error(`  ${s}`)
    console.error("")
  }

  if (failed) {
    console.error(red("RESULT: FAILED — do not publish.\n"))
    process.exit(1)
  }

  console.log(green(`PASS: ${internal.length} internal links resolve 200 across ${pages.length} pages`))
  console.log(green(`PASS: all ${hubList.length} hubs linked from the homepage`))
  console.log(green(`PASS: all ${slugs.length} service pages listed on their hub`))
  console.log(green(`PASS: all ${slugs.length} service pages link back up to their hub`))
  console.log(green(`PASS: all ${RETIRED.length} retired URLs 301 to their replacement\n`))
}

main()
