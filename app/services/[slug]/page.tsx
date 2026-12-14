import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import SiteHeader from "@/components/SiteHeader"
import SiteFooter from "@/components/SiteFooter"
import { Button } from "@/components/ui/button"
import EmailForm from "@/components/EmailForm"
import { services, getService } from "@/lib/services"
import { hubForService } from "@/lib/hubs"

const SITE_URL = "https://www.cleverbuildersflorida.com"

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  return {
    title: service.title,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.metaDescription,
      url: `${SITE_URL}/services/${service.slug}`,
      siteName: "Clever Builders LLC",
      locale: "en_US",
      type: "website",
    },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const related = service.related.map(getService).filter(Boolean)
  const hub = hubForService(service)
  const hubServicesCount = hub ? services.filter((s) => s.category === hub.category).length : 0
  const url = `${SITE_URL}/services/${service.slug}`

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${service.name} in Naples, FL`,
      description: service.metaDescription,
      url,
      serviceType: service.name,
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed: [
        { "@type": "City", name: "Naples" },
        { "@type": "AdministrativeArea", name: "Collier County" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        ...(hub
          ? [{ "@type": "ListItem", position: 2, name: hub.name, item: `${SITE_URL}/${hub.slug}` }]
          : [{ "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` }]),
        { "@type": "ListItem", position: 3, name: service.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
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
              <Link href={hub ? `/${hub.slug}` : "/services"} className="hover:underline">
                {hub ? hub.name : "Services"}
              </Link>
              <span className="px-2">/</span>
              <span className="text-gray-900">{service.name}</span>
            </nav>
            {hub && (
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest">
                <Link href={`/${hub.slug}`} className="text-primary hover:underline">
                  {hub.name}
                </Link>
              </p>
            )}
            <h1 className="mb-5 max-w-3xl text-3xl font-bold md:text-5xl">{service.name} in Naples, FL</h1>
            <p className="max-w-2xl text-lg text-gray-700">{service.intro}</p>
            <a href="tel:239-200-1991" className="mt-8 inline-flex">
              <Button size="lg" className="px-8 text-lg">
                Call (239) 200-1991
              </Button>
            </a>
          </div>
        </section>

        <section className="py-14">
          <div className="container mx-auto grid gap-12 px-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <h2 className="mb-5 text-2xl font-bold">What&rsquo;s included</h2>
              <ul className="mb-12 space-y-3">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-gray-700">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mb-5 text-2xl font-bold">{service.localHeading}</h2>
              <p className="mb-12 leading-relaxed text-gray-700">{service.local}</p>

              <h2 className="mb-5 text-2xl font-bold">Common questions</h2>
              <div className="mb-12 space-y-6">
                {service.faqs.map((faq) => (
                  <div key={faq.q} className="rounded-lg border p-6">
                    <h3 className="mb-2 font-semibold">{faq.q}</h3>
                    <p className="text-gray-700">{faq.a}</p>
                  </div>
                ))}
              </div>

              {service.scopeNote && (
                <p className="rounded-lg border border-gray-200 bg-gray-50 p-5 text-sm text-gray-600">
                  {service.scopeNote}
                </p>
              )}
            </div>

            <aside>
              <div className="rounded-lg border bg-gray-50 p-6">
                <h2 className="mb-2 text-lg font-bold">Clever Builders LLC</h2>
                <p className="mb-1 text-sm text-gray-700">Certified General Contractor</p>
                <p className="mb-4 text-sm text-gray-700">License CGC1538203</p>
                <p className="mb-1 text-sm text-gray-700">
                  Naples, Marco Island, Bonita Springs, Immokalee, and all of Collier County
                </p>
                <p className="mb-4 text-sm text-gray-700">Calls answered 8am to 8pm, seven days a week</p>
                <a href="tel:239-200-1991" className="inline-flex w-full">
                  <Button className="w-full">Call (239) 200-1991</Button>
                </a>
              </div>

              {hub && (
                <div className="mt-8 rounded-lg border p-6">
                  <h2 className="mb-2 text-lg font-bold">All {hub.name.toLowerCase()}</h2>
                  <p className="mb-4 text-sm text-gray-600">
                    This is one of {hubServicesCount} services in {hub.name}.
                  </p>
                  <Link href={`/${hub.slug}`} className="font-medium text-primary hover:underline">
                    {hub.name} in Naples &rarr;
                  </Link>
                </div>
              )}

              {related.length > 0 && (
                <div className="mt-8">
                  <h2 className="mb-4 text-lg font-bold">Related services</h2>
                  <ul className="space-y-2">
                    {related.map((r) => (
                      <li key={r!.slug}>
                        <Link href={`/services/${r!.slug}`} className="text-primary hover:underline">
                          {r!.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </section>

        <section className="bg-gray-100 py-14">
          <div className="container mx-auto max-w-md px-4">
            <h2 className="mb-2 text-center text-2xl font-bold">Request a quote</h2>
            <p className="mb-8 text-center text-gray-600">
              Tell us about your {service.name.toLowerCase()} project in Naples.
            </p>
            <EmailForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
