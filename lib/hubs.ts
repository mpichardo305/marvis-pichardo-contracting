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
  /** Licensing or scope disclaimer rendered below the service list. */
  scopeNote?: string
  /** Extra call-to-action line rendered under the phone button. */
  ctaNote?: string
}

export const hubs: Hub[] = [
  {
    slug: "plumbing-and-electrical",
    name: "Plumbing & Electrical",
    h1: "Plumbing & Electrical in Naples, FL",
    title: "Plumbing & Electrical Work in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Plumbing and electrical work for Naples and Collier County remodels, performed by licensed subcontractors under one permit and one contract. Call (239) 200-1991.",
    category: "Plumbing & Electrical",
    ctaNote:
      "Call and we will show you photos of plumbing and electrical work we have completed on Naples remodels.",
    scopeNote:
      "Clever Builders LLC is a Certified General Contractor, license CGC1538203. A Florida Certified General Contractor does not self-perform plumbing or electrical work. These scopes are performed by independently licensed plumbing and electrical subcontractors, working under our supervision and carried on our permit.",
    intro:
      "When a remodel needs a plumber or an electrician, the hard part is rarely the work itself. It is getting the right trade on site in the right week, with the permit already pulled and the inspection booked. Clever Builders carries that coordination on Naples projects: we bring in the licensed plumbing and electrical subcontractors we have worked with for years, supervise the scope, and keep it all under one permit and one contract so you have a single point of responsibility.",
    localHeading: "What this covers, and what it does not",
    local:
      "This is remodel-driven work: new circuits for a kitchen island, recessed lighting in a ceiling that is already open, a panel that cannot carry what the new layout needs, relocating a shower drain, replacing supply lines while a wall is open, rerouting a sink. It is not emergency service. If you have a burst pipe at ten at night or a dead panel, call a dedicated plumbing or electrical company, not us. On Naples slab homes the plumbing side carries one constraint worth knowing early: drain lines run inside the concrete, so moving a fixture means saw-cutting, trenching, inspecting, and re-pouring before any finish work starts.",
  },
  {
    slug: "countertops-and-cabinets",
    name: "Countertops & Cabinets",
    h1: "Countertops & Cabinets in Naples, FL",
    title: "Quartz Countertops & Cabinets in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Quartz countertops, countertop installation, and cabinet installation or refacing in Naples and Collier County. Call (239) 200-1991.",
    category: "Countertops & Cabinets",
    intro:
      "Counters and cabinets are the two surfaces that decide whether a kitchen reads finished or dated, and they are tightly coupled: the counter can only be as level as the cabinets beneath it. Clever Builders installs quartz and stone countertops, new cabinetry, and cabinet refacing across Naples, sequencing them so the template happens after the boxes are set and shimmed.",
    localHeading: "Check the boxes before you reface",
    local:
      "Refacing makes sense when the cabinet boxes are sound and the layout works. It does not when the boxes are particleboard that has already swelled at the sink base, which is a common find in Naples kitchens where a slow supply leak went unnoticed under Florida humidity. We open the sink cabinet and check before recommending either path. On the counter side, quartz belongs indoors only, because the resin binder that makes it non-porous also makes it vulnerable to the UV on an open lanai.",
  },
  {
    slug: "outdoor-living",
    name: "Outdoor Living",
    h1: "Outdoor Living Contractor in Naples, FL",
    title: "Outdoor Kitchens, Lanais & Pool Baths in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Outdoor kitchens, lanai and patio remodeling, screen enclosures, outdoor showers, and pool baths in Naples and Collier County. Call (239) 200-1991.",
    category: "Outdoor Living",
    intro:
      "The lanai is the room most Naples homeowners actually live in, and it is usually the space finished with the least care when the house was built. Clever Builders builds outdoor kitchens, remodels lanais and patios, repairs screen enclosures, and adds pool baths and outdoor showers throughout Collier County.",
    localHeading: "Salt air decides the materials, and slope decides the rest",
    local:
      "Standard stainless is not one material. Coastal Naples properties need 304 grade or better on anything exposed, and ordinary cabinet hardware shows rust within a season near the water. We avoid wood framing inside outdoor cabinet boxes entirely in favor of masonry or marine polymer. The other recurring issue is slope: a patio slab that has settled toward the house pushes water back at the threshold during a summer storm, and no amount of new tile fixes that. We check the fall across a deck before pricing any finish.",
  },
  {
    slug: "closets-and-storage",
    name: "Closets & Storage",
    h1: "Closet Organizers & Storage in Naples, FL",
    title: "Closet Organizers & Custom Storage in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Custom closet organizers, walk-in closet systems, and laundry room storage built in Naples and Collier County. Call (239) 200-1991.",
    category: "Closets & Storage",
    intro:
      "Storage is where square footage is either used or wasted. Clever Builders builds closet organizer systems, walk-in and reach-in closets, and laundry room storage throughout Naples, sized to the room rather than assembled from a kit.",
    localHeading: "Ventilation matters in a Florida closet",
    local:
      "A sealed, unconditioned closet in Naples humidity is where leather and linen go to develop problems. On exterior-wall closets especially, we look at whether the space gets any air exchange at all and add a vent or a louvered door where it does not. It is a detail that never appears in a closet design catalog, and it is the difference between a closet that stays fresh and one that smells musty by August.",
  },
  {
    slug: "painting-and-drywall",
    name: "Painting & Drywall",
    h1: "Painting & Drywall in Naples, FL",
    title: "Interior Painting, Drywall & Ceilings in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Interior and exterior painting, drywall repair, popcorn ceiling removal, and trim work in Naples and Collier County. Call (239) 200-1991.",
    category: "Painting & Drywall",
    intro:
      "Paint and drywall are judged on whether you can see where the work happened. Clever Builders paints interiors and exteriors, hangs and repairs drywall, removes popcorn ceilings, and installs trim across Naples, with the patching, caulking, and texture matching that make the repair disappear instead of announcing itself.",
    localHeading: "Most repairs here start as a water event",
    local:
      "Nearly every drywall repair we do in Naples traces back to a roof leak, a window that failed under wind-driven rain, or a supply line in a wall. We find and resolve the source before new board goes up and let the cavity dry rather than sealing moisture inside it, because closing a damp wall in this climate guarantees a second, larger repair. The same logic applies to a bathroom ceiling that keeps spotting, which is almost always ventilation rather than paint.",
  },
  {
    slug: "bathroom-remodeling",
    name: "Bathroom Remodeling",
    h1: "Bathroom Remodeling in Naples, FL",
    title: "Bathroom Remodeling in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Bathroom remodeling in Naples and Collier County. Walk-in showers, tub conversions, accessible bathrooms, and full renovations. Call (239) 200-1991.",
    category: "Bathroom Remodeling",
    intro:
      "Bathrooms are small rooms with a high concentration of trades, which is why they go wrong more often than larger projects. Clever Builders remodels guest baths, primary suites, and pool baths throughout Naples, from a walk-in shower conversion to a full gut, managing the waterproofing, tile, and subcontractor scheduling so the room comes back together in one continuous run.",
    localHeading: "Humidity is the deciding factor here",
    local:
      "Southwest Florida humidity punishes a bathroom that was finished quickly. Waterproofing behind tile, a properly sloped pan, and an exhaust fan actually vented to the exterior rather than into an attic are what keep a Naples bathroom intact at year ten. We build the wet areas to that standard whether or not it is visible in the finished room. The other early decision is the drain: moving one on a slab home means saw-cutting concrete, so keeping fixtures in place is the single largest cost lever on the project.",
  },
  {
    slug: "kitchen-remodeling",
    name: "Kitchen Remodeling",
    h1: "Kitchen Remodeling in Naples, FL",
    title: "Kitchen Remodeling in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Full kitchen remodels in Naples and Collier County. Cabinets, countertops, backsplash, lighting, and layout changes. Call (239) 200-1991.",
    category: "Kitchen Remodeling",
    intro:
      "A kitchen remodel is usually the largest interior project a Naples homeowner takes on, and the one where sequencing matters most. Clever Builders handles the whole job under one contract: demolition, framing changes, cabinets, counters, backsplash, and the final punch list, with Felix Gonzalez running the job rather than a rotating project manager.",
    localHeading: "The island decides the schedule",
    local:
      "Most Naples homes are slab-on-grade, which means adding an island with a sink or moving the existing one involves cutting and re-pouring concrete rather than simply running pipe under a floor. That single decision often separates a four-week remodel from an eight-week one, so it is worth settling before anything is ordered. Seasonal residents frequently schedule kitchen work for the summer while they are north, which also happens to be when lead times on cabinets and stone are shortest.",
  },
  {
    slug: "flooring",
    name: "Flooring",
    h1: "Flooring Installation in Naples, FL",
    title: "Hardwood, Vinyl Plank & Tile Flooring in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Hardwood, luxury vinyl plank, and tile flooring installed in Naples and Collier County, chosen for Florida humidity. Call (239) 200-1991.",
    category: "Flooring",
    intro:
      "Flooring in Southwest Florida has to tolerate humidity and a concrete slab that holds moisture, which rules out several products that work perfectly well further north. Clever Builders installs hardwood, luxury vinyl plank, and tile across Naples, with the substrate preparation and moisture control that decide whether a floor stays flat.",
    localHeading: "Test the slab before choosing the floor",
    local:
      "Moisture moving up through a Naples slab will delaminate laminate, lift the edges of vinyl plank, and cup solid hardwood across every board. The answer is a proper vapor barrier and moisture testing, not a thicker product. Engineered hardwood, with its cross-laid core, is what we recommend over slab in almost every Collier County home. Large-format tile adds a second requirement: the slab has to be genuinely flat, because a quarter inch of deviation produces lippage you can feel underfoot on a 24-inch tile.",
  },
  {
    slug: "home-additions",
    name: "Home Additions & Conversions",
    h1: "Home Additions & Remodeling in Naples, FL",
    title: "Home Additions, Conversions & Whole Home Remodels in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Room additions, garage conversions, in-law suites, condo renovations, and whole home remodels in Naples and Collier County. Call (239) 200-1991.",
    category: "Home Additions & Conversions",
    intro:
      "Adding or converting space is where remodeling becomes real construction: foundations, framing, roof tie-ins, and a permit set that has to survive Collier County review. Clever Builders builds additions, converts garages, creates in-law suites, and renovates whole homes and condos across Naples under a single contract.",
    localHeading: "Zoning and HOA rules set the envelope",
    local:
      "Two things determine what is possible before anything is drawn: how close you can build to the property line under your zoning, and what your HOA or condo association will approve. Anything newly enclosed also has to meet current wind-borne debris requirements, which generally means impact-rated windows and doors even on a house that predates the rule. Garage conversions carry an extra constraint, since many Naples neighborhoods require a covered parking space to remain.",
  },
  {
    slug: "impact-windows",
    name: "Impact Windows & Doors",
    h1: "Hurricane Impact Windows & Doors in Naples, FL",
    title: "Hurricane Impact Windows & Doors in Naples, FL | Clever Builders LLC",
    metaDescription:
      "Impact-rated window and door installation in Naples and Collier County, permitted and installed to product approval. Call (239) 200-1991.",
    category: "Impact Windows & Doors",
    scopeNote:
      "Impact products are installed to the manufacturer's Florida Product Approval and the conditions of the issued permit. Engineering and product approvals are provided by the manufacturer and, where required, a licensed engineer.",
    intro:
      "Collier County sits in a wind-borne debris region, which means replacement windows and doors have to be impact rated and installed exactly as their product approval specifies. Clever Builders installs impact windows, sliders, and entry doors across Naples, pulling the permit and installing to the approval so the work passes inspection and performs in a storm.",
    localHeading: "Installation is what gets inspected",
    local:
      "An impact window is only rated as installed. The product approval specifies fastener type, spacing, and embedment into the structure, and Collier County inspectors check exactly that. A correct window installed with the wrong fasteners fails both the inspection and, more importantly, the storm. Flashing matters just as much: wind-driven rain finds any opening sealed with caulk instead of properly flashed, and on doors the failure is almost always at the sill rather than the glass.",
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
