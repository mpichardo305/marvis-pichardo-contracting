import Link from "next/link"
import type { Metadata } from "next"
import SiteHeader from "@/components/SiteHeader"
import SiteFooter from "@/components/SiteFooter"
import { Button } from "@/components/ui/button"
import { servicesByCategory, services } from "@/lib/services"

export const metadata: Metadata = {
  title: "Our Services in Naples, FL | Clever Builders LLC",
  description:
    "Remodeling and construction services in Naples and Collier County: kitchens, bathrooms, flooring, additions, accessibility modifications, and outdoor living. Call (239) 200-1991.",
  alternates: { canonical: "/services" },
}

export default function ServicesIndex() {
  const groups = servicesByCategory()

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-grow">
        <section className="bg-gradient-to-r from-gray-100 to-gray-200 py-16">
          <div className="container mx-auto px-4 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              General Contractor &middot; Naples, FL
            </p>
            <h1 className="mb-5 text-4xl font-bold md:text-5xl">Our Services</h1>
            <p className="mx-auto max-w-2xl text-lg text-gray-700">
              {services.length} remodeling and construction services across Naples, Marco Island, Bonita Springs, and
              all of Collier County.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            {groups.map((group) => (
              <div key={group.category} className="mb-14">
                <h2 className="mb-6 border-b pb-3 text-2xl font-bold">{group.category}</h2>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="block rounded-lg border p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/20"
                    >
                      <h3 className="mb-2 text-lg font-semibold">{service.name}</h3>
                      <p className="text-sm text-gray-600">{service.intro.split(". ")[0]}.</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gray-100 py-14">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 text-2xl font-bold">Not sure which one you need?</h2>
            <p className="mx-auto mb-8 max-w-xl text-gray-700">
              Call and describe the project. Felix will tell you what it involves and whether it needs a permit.
            </p>
            <a href="tel:239-200-1991" className="inline-flex">
              <Button size="lg" className="px-8 text-lg">
                Call (239) 200-1991
              </Button>
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
