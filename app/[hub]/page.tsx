import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import SiteHeader from "@/components/SiteHeader"
import SiteFooter from "@/components/SiteFooter"
import { Button } from "@/components/ui/button"
import EmailForm from "@/components/EmailForm"
import { hubs, getHub, hubServices } from "@/lib/hubs"

const SITE_URL = "https://www.cleverbuildersflorida.com"

export function generateStaticParams() {
  return hubs.map((h) => ({ hub: h.slug }))
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ hub: string }>
}): Promise<Metadata> {
  const { hub: slug } = await params
  const hub = getHub(slug)
  if (!hub) return {}
  return {
    title: hub.title,
    description: hub.metaDescription,
    alternates: { canonical: `/${hub.slug}` },
    openGraph: {
      title: hub.title,
      description: hub.metaDescription,
      url: `${SITE_URL}/${hub.slug}`,
      siteName: "Clever Builders LLC",
      locale: "en_US",
      type: "website",
    },
  }
}

export default async function HubPage({ params }: { params: Promise<{ hub: string }> }) {
  const { hub: slug } = await params
  const hub = getHub(slug)
  if (!hub) notFound()

  const items = hubServices(hub)
  const url = `${SITE_URL}/${hub.slug}`

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: hub.h1,
      description: hub.metaDescription,
      url,
      serviceType: hub.name,
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed: [
        { "@type": "City", name: "Naples" },
        { "@type": "AdministrativeArea", name: "Collier County" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${hub.name} services in Naples, FL`,
        itemListElement: items.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, url: `${SITE_URL}/services/${s.slug}` },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: hub.name, item: url },
      ],
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />
      <main className="flex-grow">
        <section className="bg-gradient-to-r from-gray-100 to-gray-200 py-14">
          <div className="container mx-auto px-4">
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-gray-600">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <span className="px-2">/</span>
              <span className="text-gray-900">{hub.name}</span>
            </nav>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              General Contractor &middot; Naples, FL
            </p>
            <h1 className="mb-5 max-w-3xl text-3xl font-bold md:text-5xl">{hub.h1}</h1>
            <p className="max-w-2xl text-lg text-gray-700">{hub.intro}</p>
            <a href="tel:239-200-1991" className="mt-8 inline-flex">
              <Button size="lg" className="px-8 text-lg">
                Call (239) 200-1991
              </Button>
            </a>
            {hub.ctaNote && <p className="mt-4 max-w-2xl text-sm text-gray-600">{hub.ctaNote}</p>}
          </div>
        </section>

        <section className="py-14">
          <div className="container mx-auto px-4">
            <h2 className="mb-2 text-2xl font-bold">
              {items.length} {hub.name.toLowerCase()} services
            </h2>
            <p className="mb-8 max-w-2xl text-gray-600">
              Every service below is work Clever Builders manages across Naples, Marco Island, Bonita Springs, and the
              rest of Collier County.
            </p>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="block rounded-lg border p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/20"
                >
                  <h3 className="mb-2 text-lg font-semibold">{s.name}</h3>
                  <p className="text-sm text-gray-600">{s.intro.split(". ")[0]}.</p>
                </Link>
              ))}
            </div>
            {hub.scopeNote && (
              <p className="mt-10 max-w-3xl rounded-lg border border-gray-200 bg-gray-50 p-5 text-sm text-gray-600">
                {hub.scopeNote}
              </p>
            )}
          </div>
        </section>

        <section className="bg-gray-100 py-14">
          <div className="container mx-auto grid gap-12 px-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <h2 className="mb-5 text-2xl font-bold">{hub.localHeading}</h2>
              <p className="leading-relaxed text-gray-700">{hub.local}</p>
            </div>
            <aside>
              <div className="rounded-lg border bg-white p-6">
                <h2 className="mb-2 text-lg font-bold">Clever Builders LLC</h2>
                <p className="mb-1 text-sm text-gray-700">Certified General Contractor</p>
                <p className="mb-4 text-sm text-gray-700">License CGC1538203</p>
                <p className="mb-4 text-sm text-gray-700">Calls answered 8am to 8pm, seven days a week</p>
                <a href="tel:239-200-1991" className="inline-flex w-full">
                  <Button className="w-full">Call (239) 200-1991</Button>
                </a>
              </div>
              <div className="mt-8">
                <h2 className="mb-4 text-lg font-bold">Other service areas</h2>
                <ul className="space-y-2">
                  {hubs
                    .filter((h) => h.slug !== hub.slug)
                    .map((h) => (
                      <li key={h.slug}>
                        <Link href={`/${h.slug}`} className="text-primary hover:underline">
                          {h.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section className="py-14">
          <div className="container mx-auto max-w-md px-4">
            <h2 className="mb-2 text-center text-2xl font-bold">Request a quote</h2>
            <p className="mb-8 text-center text-gray-600">
              Tell us about your project in Naples and Felix will get back to you.
            </p>
            <EmailForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
