import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import EmailForm from "@/components/EmailForm"
import Logo from "@/components/Logo"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full overflow-hidden border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <svg
          className="pointer-events-none absolute right-0 top-1/2 h-12 w-10 -translate-y-1/2 opacity-90 md:hidden"
          viewBox="0 0 60 64"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="headerChevronGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2a6bb8" />
              <stop offset="100%" stopColor="#0d2d55" />
            </linearGradient>
          </defs>
          <polygon points="60,0 20,32 60,64" fill="url(#headerChevronGrad)" />
          <polygon points="60,20 40,32 60,44" fill="#ffffff" opacity="0.25" />
        </svg>
        <div className="container relative z-10 mx-auto grid grid-cols-[1fr_auto_1fr] min-h-16 items-center gap-3 py-2">
          <div className="flex items-center gap-2 justify-self-start">
            <Logo className="h-8 w-8 shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="whitespace-nowrap text-lg font-bold sm:text-xl">Clever Builders LLC</span>
              <span className="whitespace-nowrap text-[9px] font-medium uppercase tracking-wide text-muted-foreground sm:text-[10px]">
                <span className="sm:hidden">Certified GC &middot; Licensed &amp; Insured</span>
                <span className="hidden sm:inline">Certified General Contractor &middot; Licensed &amp; Insured</span>
              </span>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 justify-self-center">
            <a
              href="#services"
              className="inline-block text-sm font-medium transition-all duration-200 hover:scale-110 hover:font-bold hover:text-primary"
            >
              Services
            </a>
            <a
              href="#about"
              className="inline-block text-sm font-medium transition-all duration-200 hover:scale-110 hover:font-bold hover:text-primary"
            >
              About
            </a>
            <a
              href="#projects"
              className="inline-block text-sm font-medium transition-all duration-200 hover:scale-110 hover:font-bold hover:text-primary"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="inline-block text-sm font-medium transition-all duration-200 hover:scale-110 hover:font-bold hover:text-primary"
            >
              Contact
            </a>
          </nav>
          <a href="tel:239-200-1991" className="inline-flex justify-self-end">
            <Button size="sm" className="sm:h-10 sm:px-4 sm:py-2">
              <span className="sm:hidden">Call</span>
              <span className="hidden sm:inline">Call 239-200-1991</span>
            </Button>
          </a>
        </div>
      </header>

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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Transform Your Space with Expert Craftsmanship in Naples, FL</h1>
            <p className="text-xl mb-2 max-w-2xl mx-auto">
              Felix Gonzalez remodels kitchens, bathrooms, and whole interiors throughout Naples, Marco Island, and
              Collier County. Call and you talk to the contractor who will be on your job &mdash; most calls are returned
              the same day.
            </p>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-8">
              Reliable, built to Perfection
            </p>
            <a href="tel:239-200-1991" className="inline-flex">
              <Button size="lg" className="text-lg px-8">
              Start Your Project
              </Button>
            </a>
            <p className="mt-6 text-sm text-gray-700">
              Certified General Contractor CGC1538203 &middot; Licensed &amp; insured &middot; 20 years of construction
              experience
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
             {[
      "Kitchen Remodeling",
      "Bathroom Remodeling",
      "Custom Showers",
      "Tile Installation",
      "Vinyl & Laminate Flooring",
      "Electrical Upgrades & Rewiring",
      "Plumbing Upgrades & Repairs"
].map((service, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/20"
                >
                  <h3 className="text-xl font-semibold mb-4">{service}</h3>
                  <p className="text-gray-600">
                    {service === "Kitchen Remodeling" &&
                      "Full kitchen remodels for Naples homes \u2014 cabinets, countertops, tile, and layout changes."}
                    {service === "Bathroom Remodeling" &&
                      "Bathroom remodels across Collier County, including walk-in and curbless showers."}
                    {service === "Custom Showers" &&
                      "Custom tile showers built to fit your space, including low-threshold and grab-bar installs."}
                    {service === "Tile Installation" &&
                      "Precise floor, wall, and shower tile installation throughout Naples."}
                    {service === "Vinyl & Laminate Flooring" &&
                      "Durable vinyl and laminate flooring suited to Southwest Florida humidity."}
                    {service === "Electrical Upgrades & Rewiring" &&
                      "Electrical work required by your remodel, performed by licensed electrical subcontractors we coordinate."}
                    {service === "Plumbing Upgrades & Repairs" &&
                      "Plumbing changes required by your remodel, performed by licensed plumbing subcontractors we coordinate."}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-gray-500 max-w-2xl mx-auto">
              As a Certified General Contractor, Clever Builders LLC manages your project end to end. Electrical and
              plumbing scopes are performed by independently licensed subcontractors under our supervision.
            </p>
          </div>
        </section>
{/* Additional Services Section */}
<section className="mt-10 mb-16">
  <div className="container mx-auto px-4">
    <h2 className="text-xl font-bold mb-4">More Ways We Can Help Naples Homeowners</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {[
        "Bathroom Safety Installations for Seniors",
        "Hardwood & Engineered Wood Floors",
        "Room Additions",
        "Garage Conversions",
        "Outdoor Kitchen Installation",
        "Patio & Lanai Remodeling",
        "Interior Painting",
        "Cabinet Installation & Refacing",
        "Countertop Installation",
        "Drywall Installation & Repair",
        "Baseboard & Trim Work",
        "Waterproofing & Mold Prevention",
        "Aging-in-Place Modifications"
      ].map((extraService, index) => (
        <div key={index} className="border rounded-xl p-4 shadow-sm bg-gray-50">
          <h3 className="text-base font-medium">{extraService}</h3>
        </div>
      ))}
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

      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 text-center sm:grid-cols-3 sm:text-left">
            <div>
              <p className="font-semibold">Clever Builders LLC</p>
              <p className="text-sm text-gray-300">Certified General Contractor</p>
              <p className="text-sm text-gray-300">License No. CGC1538203</p>
            </div>
            <div>
              <p className="font-semibold">Service Area</p>
              <p className="text-sm text-gray-300">
                Naples, Marco Island, Bonita Springs, Immokalee, and all of Collier County, Florida
              </p>
              <p className="text-sm text-gray-300">Service-area business &mdash; we come to you.</p>
            </div>
            <div>
              <p className="font-semibold">Contact</p>
              <p className="text-sm text-gray-300">
                <a href="tel:239-200-1991" className="hover:underline">
                  (239) 200-1991
                </a>
              </p>
              <p className="mt-2 text-sm text-gray-300">By appointment</p>
              <p className="text-sm text-gray-300">Calls answered 8am&ndash;8pm, seven days a week</p>
            </div>
          </div>
          <p className="mt-8 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Clever Builders LLC. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

