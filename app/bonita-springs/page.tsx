import Link from "next/link"
import type { Metadata } from "next"
import SiteHeader from "@/components/SiteHeader"
import SiteFooter from "@/components/SiteFooter"
import { Button } from "@/components/ui/button"
import EmailForm from "@/components/EmailForm"
import { hubs } from "@/lib/hubs"

const SITE_URL = "https://www.cleverbuildersflorida.com"

export const metadata: Metadata = {
  title: "General Contractor in Bonita Springs, FL | Clever Builders LLC",
  description:
    "Licensed general contractor serving Bonita Springs. Kitchen and bathroom remodeling, outdoor kitchens, flooring, and drywall repair. Call (239) 200-1991.",
  alternates: { canonical: "/bonita-springs" },
  openGraph: {
    title: "General Contractor in Bonita Springs, FL | Clever Builders LLC",
    description:
      "Licensed general contractor serving Bonita Springs with remodeling, outdoor living, and repair work.",
    url: `${SITE_URL}/bonita-springs`,
    siteName: "Clever Builders LLC",
    locale: "en_US",
    type: "website",
  },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "General Contractor in Bonita Springs, FL",
    description:
      "Remodeling and construction services in Bonita Springs, Florida, by a Florida Certified General Contractor.",
    url: `${SITE_URL}/bonita-springs`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "City", name: "Bonita Springs" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Bonita Springs", item: `${SITE_URL}/bonita-springs` },
    ],
  },
]

export default function BonitaSprings() {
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
              <span className="text-gray-900">Bonita Springs</span>
            </nav>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Certified General Contractor &middot; CGC1538203
            </p>
            <h1 className="mb-5 max-w-3xl text-3xl font-bold md:text-5xl">
              General Contractor in Bonita Springs, FL
            </h1>
            <p className="max-w-2xl text-lg text-gray-700">
              Bonita Springs sits twenty minutes up the road from our Naples base, and we work there regularly. Felix
              Gonzalez handles remodels, outdoor kitchens, flooring, and repair work across Bonita Springs, Bonita
              Beach, and the communities along Bonita Beach Road.
            </p>
            <a href="tel:239-200-1991" className="mt-8 inline-flex">
              <Button size="lg" className="px-8 text-lg">
                Call (239) 200-1991
              </Button>
            </a>
          </div>
        </section>

        <section className="py-14">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 text-2xl font-bold">What we do in Bonita Springs</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {hubs.map((hub) => (
                <Link
                  key={hub.slug}
                  href={`/${hub.slug}`}
                  className="block rounded-lg border p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/20"
                >
                  <h3 className="text-lg font-semibold">{hub.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-100 py-14">
          <div className="container mx-auto grid gap-12 px-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <h2 className="mb-5 text-2xl font-bold">What is different about building in Bonita Springs</h2>
              <p className="mb-5 leading-relaxed text-gray-700">
                Bonita Springs is split between Lee County and the Collier County line, and which side of it a property
                falls on changes who issues the permit and who inspects the work. We confirm the jurisdiction before
                quoting, because a schedule built around the wrong building department is not a schedule. Properties
                along the Imperial River and west toward Bonita Beach also sit in flood zones where substantial
                improvement rules can apply, and that threshold decides whether a remodel stays a remodel or triggers
                requirements to bring the whole structure up to current elevation standards.
              </p>
              <p className="mb-5 leading-relaxed text-gray-700">
                The building stock skews differently to Naples. Bonita has a large share of 1970s and 1980s single-story
                block homes along with newer gated communities east of I-75, so we see more original jalousie windows,
                more terrazzo under carpet, and more panels that predate the load a modern kitchen puts on them. West of
                US-41 the salt air is a genuine material constraint on anything exterior.
              </p>
              <p className="leading-relaxed text-gray-700">
                Search demand here is real but much thinner than Naples. We list Bonita Springs because we work there,
                not because it is a volume play, and we would rather tell you the truth about the drive and the
                scheduling than pretend we are based around the corner.
              </p>
            </div>
            <aside>
              <div className="rounded-lg border bg-white p-6">
                <h2 className="mb-2 text-lg font-bold">Clever Builders LLC</h2>
                <p className="mb-1 text-sm text-gray-700">Certified General Contractor</p>
                <p className="mb-4 text-sm text-gray-700">License CGC1538203</p>
                <p className="mb-4 text-sm text-gray-700">
                  Serving Bonita Springs, Naples, Marco Island, Estero, and Collier County
                </p>
                <p className="mb-4 text-sm text-gray-700">Calls answered 8am to 8pm, seven days a week</p>
                <a href="tel:239-200-1991" className="inline-flex w-full">
                  <Button className="w-full">Call (239) 200-1991</Button>
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section className="py-14">
          <div className="container mx-auto max-w-md px-4">
            <h2 className="mb-2 text-center text-2xl font-bold">Request a quote</h2>
            <p className="mb-8 text-center text-gray-600">
              Tell us about your Bonita Springs project and Felix will get back to you.
            </p>
            <EmailForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
