import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import EmailForm from "@/components/EmailForm"
import Link from "next/link"
import { services, getService, SERVICE_CATEGORIES } from "@/lib/services"
import SiteHeader from "@/components/SiteHeader"
import SiteFooter from "@/components/SiteFooter"

const FEATURED_SLUGS = [
  "kitchen-remodeling",
  "bathroom-remodeling",
  "custom-showers",
  "tile-installation",
  "vinyl-laminate-flooring",
  "electrical-upgrades",
  "plumbing-upgrades",
]

export default function Home() {
  const FEATURED = FEATURED_SLUGS.map(getService).filter(Boolean) as typeof services
  const OTHERS = services.filter((s) => !FEATURED_SLUGS.includes(s.slug))
  const OTHER_GROUPS = SERVICE_CATEGORIES.map((category) => ({
    category,
    items: OTHERS.filter((s) => s.category === category),
  })).filter((g) => g.items.length > 0)

  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />

      <main className="flex-grow">
        <section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-r from-gray-100 to-gray-200">
          <svg
            className="pointer-events-none absolute left-0 top-0 hidden h-full w-28 opacity-90 sm:block md:w-56"
            viewBox="0 0 160 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heroChevronLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2a6bb8" />
                <stop offset="100%" stopColor="#0d2d55" />
              </linearGradient>
            </defs>
            <polygon points="0,0 60,0 160,200 60,400 0,400 100,200" fill="url(#heroChevronLeft)" />
          </svg>

          <svg
            className="pointer-events-none absolute right-0 top-0 hidden h-full w-24 opacity-90 sm:block md:w-48"
            viewBox="0 0 140 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="140,0 20,200 140,400" fill="#1B4F91" />
            <polygon points="140,165 65,200 140,235" fill="#0d2d55" opacity="0.6" />
          </svg>

          <div className="container relative z-10 mx-auto px-4 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              General Contractor &middot; Naples, FL
            </p>
            <h1 className="mb-5 text-4xl font-bold md:text-6xl">Expert Craftsmanship in Naples</h1>
            <p className="mx-auto mb-4 max-w-xl text-xl text-gray-700">
              Kitchen and bathroom remodeling across Naples and Collier County. Calls returned the same day.
            </p>
            <p className="mb-8 text-sm font-semibold uppercase tracking-wide text-primary">
              Reliable, Built to Perfection
            </p>
            <a href="tel:239-200-1991" className="inline-flex">
              <Button size="lg" className="text-lg px-8">
              Start Your Project
              </Button>
            </a>
            <p className="mt-6 text-sm text-gray-600">
              Licensed &amp; Insured &middot; CGC1538203 &middot; 20 Years Experience
            </p>
          </div>
        </section>

        <section id="services" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-4 text-center">Our Services in Naples &amp; Collier County</h2>
            <p className="mb-12 text-center text-gray-600 max-w-2xl mx-auto">
              Remodeling and renovation work for homes and commercial spaces across Naples, Marco Island, Bonita
              Springs, and the rest of Collier County.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {FEATURED.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="block border rounded-lg p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/20"
                >
                  <h3 className="text-xl font-semibold mb-4">{service.name}</h3>
                  <p className="text-gray-600">{service.intro.split(". ")[0]}.</p>
                </Link>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-gray-500 max-w-2xl mx-auto">
              As a Certified General Contractor, Clever Builders LLC manages your project end to end. Electrical and
              plumbing scopes are performed by independently licensed subcontractors under our supervision.
            </p>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="mb-2 text-3xl font-bold text-center">More Ways We Can Help Naples Homeowners</h2>
            <p className="mb-12 text-center text-gray-600 max-w-2xl mx-auto">
              Every service below is work Clever Builders performs across Collier County.
            </p>
            <div className="grid gap-10 md:grid-cols-2">
              {OTHER_GROUPS.map((group) => (
                <div key={group.category}>
                  <h3 className="mb-4 border-b pb-2 text-sm font-semibold uppercase tracking-widest text-primary">
                    {group.category}
                  </h3>
                  <ul className="space-y-2">
                    {group.items.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="block rounded-lg border bg-white p-3 text-base font-medium transition-colors hover:border-primary hover:text-primary"
                        >
                          {service.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link href="/services" className="inline-flex">
                <Button size="lg" variant="outline">
                  View all {services.length} services
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section id="about" className="py-16 bg-gray-100">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <Image src="/photos/felix-final.jpeg" alt="Felix Gonzalez" width={400} height={400} className="rounded-full" />
            </div>
            <div className="md:w-1/2 md:pl-12">
              <h2 className="text-3xl font-bold mb-6">Meet Felix Gonzalez</h2>
              <p className="text-lg mb-4">
                With 20 years of construction experience, Felix brings unparalleled expertise to every project.
                Based in Naples, he specializes in interior remodels for both residential and commercial spaces
                across Collier County, from single-room updates to full renovations.
              </p>
              <p className="text-lg">
                His focus on modern, sleek, and functional designs ensures that your space not only looks beautiful but
                works perfectly for your lifestyle.
              </p>
            </div>
          </div>
        </section>

        <section id="projects" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Recent Projects in Naples</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((_, index) => (
                <div key={index} className="overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src="/photos/photo2.webp"
                    alt={`Project ${index + 1}`}
                    width={400}
                    height={300}
                    className="w-full"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold mb-2">
                      Modern {index === 0 ? "Kitchen" : index === 1 ? "Bathroom" : "Living Room"} Remodel
                    </h3>
                    <p className="text-sm text-gray-600">
                      A complete transformation showcasing our attention to detail and quality craftsmanship.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">What Our Naples Clients Say</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  name: "Francis B.",
                  text: "Felix transformed our outdated kitchen into a modern masterpiece. His attention to detail and quality of work is unmatched!",
                },
                {
                  name: "Michael P.",
                  text: "We couldn't be happier with our new bathroom. Felix's expertise in tile work really shines through in the final product.",
                },
              ].map((testimonial, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                  <p className="mb-4 italic">"{testimonial.text}"</p>
                  <p className="font-semibold">- {testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-md">
            <h2 className="text-3xl font-bold mb-2 text-center">Get in Touch</h2>
            <p className="mb-8 text-center text-gray-600">
              Serving Naples and all of Collier County. Call (239) 200-1991 or send a message below.
            </p>
            <EmailForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

