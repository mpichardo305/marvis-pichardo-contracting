import { services, type Service } from "./services"

export type Hub = {
  slug: string
  name: string
  h1: string
  title: string
  metaDescription: string
  /** The `category` value in lib/services.ts this hub owns. */
  category: string
  intro: string
  localHeading: string
  local: string
}

export const hubs: Hub[] = [
  {
    slug: "kitchen-and-bath-remodeling",
    name: "Kitchen & Bath Remodeling",
    h1: "Kitchen & Bathroom Remodeling in Naples, FL",
    title: "Kitchen & Bathroom Remodeling in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Kitchen and bathroom remodeling in Naples and Collier County. Cabinets, countertops, custom showers, and full renovations by a licensed general contractor. Call (239) 200-1991.",
    category: "Kitchen & Bath",
    intro:
      "Kitchens and bathrooms are where most remodeling budgets go in Naples, and they are the two rooms where sequencing decides whether a project runs four weeks or ten. Clever Builders handles both under one contract, from demolition through the final punch list, with Felix Gonzalez running the job rather than a rotating project manager.",
    localHeading: "What drives cost in a Naples kitchen or bath",
    local:
      "Almost every home here is slab-on-grade, so drain lines run inside the concrete. Moving a sink, a shower drain, or adding an island with plumbing means saw-cutting the slab, trenching, inspecting, and re-pouring before any finish work starts. Keeping fixtures where they are is the single largest cost lever on these projects. The second is cabinet and stone lead time, which is shortest in the summer when seasonal residents are north.",
  },
  {
    slug: "flooring-installation",
    name: "Flooring Installation",
    h1: "Flooring Installation in Naples, FL",
    title: "Flooring Installation in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Tile, luxury vinyl plank, and engineered hardwood flooring installed in Naples and Collier County, chosen for Florida humidity. Call (239) 200-1991.",
    category: "Flooring & Surfaces",
    intro:
      "Flooring in Southwest Florida has to tolerate humidity and a concrete slab that holds moisture, which rules out several products that work fine further north. Clever Builders installs tile, luxury vinyl plank, and engineered hardwood across Naples, with the substrate preparation and moisture control that decide whether a floor stays flat.",
    localHeading: "Test the slab before choosing the floor",
    local:
      "Moisture moving up through a Naples slab will delaminate laminate, lift the edges of vinyl plank, and cup solid hardwood across every board. The answer is a proper vapor barrier and moisture testing, not a thicker product. Large-format tile adds a second requirement: the slab has to be genuinely flat, because a quarter inch of deviation produces lippage you can feel underfoot on a 24-inch tile.",
  },
  {
    slug: "aging-in-place-contractor",
    name: "Aging in Place & Accessibility",
    h1: "Aging in Place & Accessibility Contractor in Naples, FL",
    title: "Aging in Place & Accessibility Remodeling in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Aging-in-place and accessibility remodeling in Naples and Collier County. Curbless showers, grab bars, widened doorways, and safer bathrooms. Call (239) 200-1991.",
    category: "Accessibility & Aging in Place",
    intro:
      "Collier County is one of the oldest counties in the United States, and most of its housing was built without that in mind. Clever Builders modifies Naples homes so they keep working as mobility changes: accessible bathrooms, curbless showers, properly anchored grab bars, wider doorways, and better lighting. The work is ordinary remodeling done toward a specific outcome.",
    localHeading: "The demographics behind this work",
    local:
      "Collier County's median age is 53.3 against a national median of 39.2, and roughly 142,800 residents, about 34.3 percent of the county, are 65 or older. Accessibility work is not a niche request here. Most of our clients are planning years ahead rather than responding to an injury, which is by far the cheapest and least disruptive time to do it. Modifications done on a schedule cost less than the same work done urgently after a hospital discharge.",
  },
  {
    slug: "home-additions",
    name: "Home Additions & Conversions",
    h1: "Home Additions & Conversions in Naples, FL",
    title: "Home Additions & Conversions in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Room additions, garage conversions, in-law suites, and whole home remodels in Naples and Collier County, built under permit. Call (239) 200-1991.",
    category: "Additions & Conversions",
    intro:
      "Adding or converting space is where remodeling becomes real construction: foundations, framing, roof tie-ins, and a permit set that has to survive Collier County review. Clever Builders builds additions, converts garages, creates in-law suites, and renovates whole homes and condos across Naples.",
    localHeading: "Zoning and HOA rules set the envelope",
    local:
      "Two things determine what is possible before anything is drawn: how close you can build to the property line under your zoning, and what your HOA or condo association will approve. Anything newly enclosed also has to meet current wind-borne debris requirements, which generally means impact-rated windows and doors even on a house that predates the rule. Garage conversions carry an extra constraint, since many Naples neighborhoods require a covered parking space.",
  },
  {
    slug: "outdoor-living",
    name: "Outdoor Living",
    h1: "Outdoor Living Contractor in Naples, FL",
    title: "Outdoor Kitchens, Lanais & Pool Baths in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Outdoor kitchens, lanai and patio remodeling, and pool baths built in Naples and Collier County for salt air and year-round use. Call (239) 200-1991.",
    category: "Outdoor Living",
    intro:
      "The lanai is the room most Naples homeowners actually live in, and it is usually the space finished with the least care when the house was built. Clever Builders builds outdoor kitchens, remodels lanais and patios, and adds pool baths and outdoor showers throughout Collier County.",
    localHeading: "Salt air decides the materials",
    local:
      "Standard stainless is not one material. Coastal Naples properties need 304 grade or better on anything exposed, and ordinary cabinet hardware shows rust within a season near the water. We avoid wood framing inside outdoor cabinet boxes entirely in favor of masonry or marine polymer. The other recurring issue is slope: a patio slab that has settled toward the house pushes water back at the threshold during a summer storm, and no amount of new tile fixes that.",
  },
  {
    slug: "home-repairs-and-finishes",
    name: "Home Repairs & Finishes",
    h1: "Home Repairs & Interior Finishes in Naples, FL",
    title: "Interior Painting, Drywall & Trim in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Interior painting, drywall repair, trim carpentry, custom closets, and construction waterproofing in Naples and Collier County. Call (239) 200-1991.",
    category: "Finishes & Repairs",
    intro:
      "The finish layer is what makes a remodel look finished, and it is also where most standalone repair calls land. Clever Builders handles interior painting, drywall and texture matching, trim carpentry, built-in storage, and construction waterproofing across Naples, either as part of a larger project or on its own.",
    localHeading: "Most repairs here start as a water event",
    local:
      "Nearly every drywall repair we do in Naples traces back to a roof leak, a window that failed under wind-driven rain, or a supply line in a wall. We find and resolve the source before new board goes up and let the cavity dry rather than sealing moisture inside it, because closing a damp wall in this climate guarantees a second, larger repair. The same logic applies to bathroom ceilings that keep spotting, which is almost always ventilation rather than paint.",
  },
  {
    slug: "windows-electrical-plumbing",
    name: "Windows, Electrical & Plumbing",
    h1: "Impact Windows, Electrical & Plumbing in Naples, FL",
    title: "Impact Windows, Electrical & Plumbing in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Hurricane impact window and door installation, plus remodel-related electrical and plumbing in Naples and Collier County, permitted and inspected. Call (239) 200-1991.",
    category: "Systems",
    intro:
      "These are the scopes that carry permits, inspections, and in two cases a separate trade license. Clever Builders installs impact-rated windows and doors in Naples and coordinates the electrical and plumbing work a remodel requires, all under one permit so there is a single point of responsibility.",
    localHeading: "Installation is what gets inspected",
    local:
      "Collier County sits in a wind-borne debris region, and an impact window is only rated as installed. The product approval specifies fastener type, spacing, and embedment, and inspectors check exactly that. Flashing matters just as much, since wind-driven rain finds any opening sealed with caulk instead of properly flashed. On the trade side, a Florida Certified General Contractor does not self-perform electrical or plumbing, so that work goes to independently licensed subcontractors under our supervision.",
  },
]

export function getHub(slug: string): Hub | undefined {
  return hubs.find((h) => h.slug === slug)
}

export function hubServices(hub: Hub): Service[] {
  return services.filter((s) => s.category === hub.category)
}

/** The hub a given service belongs to. Every service has exactly one. */
export function hubForService(service: Service): Hub | undefined {
  return hubs.find((h) => h.category === service.category)
}
