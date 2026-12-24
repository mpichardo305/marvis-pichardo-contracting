# Clever Builders LLC — cleverbuildersflorida.com

Next.js 15 (App Router) marketing site for Clever Builders LLC, a Certified General
Contractor serving Naples and Collier County, Florida.

- **Production:** https://www.cleverbuildersflorida.com
- **License shown on site:** CGC1538203
- **Phone / NAP:** (239) 200-1991 — must stay identical here, on Google Business
  Profile, and in any directory listing. Inconsistent NAP hurts local ranking.

---

## ⚠️ Before you publish — run the checks

**There is no auto-deploy on push.** Pushing to `main` changes nothing on the live
site. Deploying is a separate manual step.

```bash
npm run preflight        # next build + link check against production
```

Run the full sequence:

```bash
npm run dev              # terminal 1
npm run check:links      # terminal 2 — verify against localhost first
npm run build            # confirm the production build is clean
# merge + deploy
git checkout main && git merge <branch> && git push
vercel --prod
npm run check:links:prod # verify the LIVE site, not just the build
```

Then resubmit the sitemap in Google Search Console if routes changed.

### Link checker

`scripts/check-links.mjs` crawls every page (homepage, the category hubs,
`/services`, and all service pages derived from `lib/hubs.ts` and
`lib/services.ts`), extracts every `href`, and fetches each internal link.

| Command | Target |
|---|---|
| `npm run check:links` | `http://localhost:3000` (dev server must be running) |
| `npm run check:links:prod` | the live production site |
| `node scripts/check-links.mjs http://localhost:3001` | any base URL |

It fails the build (non-zero exit) on any of:

- a page that does not return 200
- an internal link that does not return 200
- a retired URL that 404s instead of 301-ing to its replacement
- a hub not linked from the homepage
- a service page not listed on its hub (orphan — invisible to crawlers)
- a service page with no link back up to its hub
- **fewer than 20 internal links found at all**

That last guard exists for a specific reason. An earlier ad-hoc version of this
check silently extracted **zero** hrefs and still reported "all internal links
resolve 200." A link checker that finds nothing must fail loudly, never pass.
If you ever rewrite this script, keep that guard.

### Gotchas that have bitten us

- **Do not run `next build` while `next dev` is running.** It overwrites `.next`
  and the dev server starts returning 500s until restarted.
- **macOS duplicate files.** Something syncing the Desktop has created
  `app/robots 2.ts` / `app/sitemap 2.ts` style copies. Next.js ignores them
  (route files need exact names) but they carry stale content and get committed
  by accident. Check `find . -name "* 2.*" -not -path ./node_modules/*` before
  committing.
- **apex vs www.** `cleverbuildersflorida.com` 308-redirects to `www.` — correct,
  handled by Vercel. Keep canonicals on `www.`.

---

## Site structure

The link graph is deliberate, and the link checker enforces it:

```
homepage  ->  10 category hubs  ->  40 service pages
                    ^                      |
                    +----------------------+
```

The homepage links **only to the hubs**, not to all 30 services. This is the
structure the local SEO method prescribes: concentrating link equity through a
small number of hubs beats splitting it 30 ways from the homepage. Each service
page links back up to its hub from three places (eyebrow, breadcrumb, sidebar).

`/services` remains a flat index of all 30 for human browsing, linked from the
homepage once.

Hubs live in **`lib/hubs.ts`**, one per `category` value in `lib/services.ts`.
Every category must have exactly one hub — add a category to `services.ts` and
you must add its hub, or those services become unreachable.

### Hubs are chosen by search volume, not by category logic

Every hub targets a term with measured Google Ads volume in Naples. **No page
gets a hub, or a keyword in its title tag, without a volume check first.** The
procedure is written up in `clever-builders-seo-activities-backlog.md` under
"Keyword research procedure".

This rule exists because the first version of this structure was built from
category logic and gave a top-level hub to `aging in place` (10/mo, and 0 in 11
of the 12 months) while `quartz countertops` (260/mo) had no page at all.

### Changing a slug means adding a redirect

Live URLs are in the submitted sitemap. Any renamed hub or service slug needs an
entry in `redirects()` in `next.config.mjs` **and** in the `RETIRED` list in
`scripts/check-links.mjs`, which fails the build if one 404s.

## Content

All 30 service pages are generated from a single file: **`lib/services.ts`**.

To add, remove, or edit a service, edit that file. Everything else follows
automatically — the service page, the `/services` index, homepage links, and the
sitemap.

Each entry needs:

| Field | Purpose |
|---|---|
| `slug` | URL segment. Changing it breaks the live URL — add a redirect if you do. |
| `name`, `category` | Display and grouping |
| `title`, `metaDescription` | Must be **unique per page**. Duplicates suppress rankings. |
| `intro`, `includes` | Page body |
| `localHeading`, `local` | The Naples/Collier-specific section. This is the part competitors cannot copy — keep it concrete and local. |
| `faqs` | Feeds `FAQPage` schema |
| `related` | Cross-links. Slugs must resolve or the build is wrong. |
| `scopeNote` | Optional license-scope disclaimer |

### Licensing constraints — do not write around these

**The plumbing and electrical pages are the sensitive ones.** Fla. Stat.
§ 489.127(1)(f) makes it an offense to advertise contracting services in a
category you are not certified for. Felix holds a CGC, not a plumbing or
electrical license. Those pages target the search terms, but must never claim or
imply Clever Builders holds those licenses. The scope note on
`/plumbing-and-electrical` is load-bearing — do not remove or soften it.

Felix holds a Florida **Certified General Contractor** license (CGC1538203). The
site must not imply work outside that scope:

1. **Electrical and plumbing** — a Florida CGC does not self-perform these. Those
   pages state the work is done by independently licensed subcontractors. Keep
   that language.
2. **Mold** — Florida licenses mold *assessment* and *remediation* separately
   (Ch. 468 Part XVI). The waterproofing page covers **prevention during
   construction only** and refers remediation out. Do not add remediation copy.
3. **Hurricane impact products** — engineering and product approval belong to the
   manufacturer and, where required, a licensed engineer. Do not imply Felix
   stamps them.

---

## SEO structure

- `app/layout.tsx` — `GeneralContractor` JSON-LD: NAP, service area, license,
  hours. `metadataBase` + canonical live here.
- `app/sitemap.ts` / `app/robots.ts` — generated from `lib/services.ts`. Never
  hand-edit the URL list.
- `app/services/[slug]/page.tsx` — per-page `Service` + `BreadcrumbList` +
  `FAQPage` JSON-LD.
- `components/SiteHeader.tsx` / `SiteFooter.tsx` — shared across all pages so the
  NAP block appears sitewide.

**Google Search Console:** verified by DNS TXT on the **root (`@`)**, not `www`.
The Domain-property method only reads the root. Namecheap → Advanced DNS.

---

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
```

Note: port 3000 is shared with other local projects on this machine. If it is
taken, run `npx next dev -p 3001` and pass that URL to the link checker.
