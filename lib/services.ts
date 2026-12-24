export type Faq = { q: string; a: string }

export type Service = {
  slug: string
  name: string
  category: string
  title: string
  metaDescription: string
  intro: string
  includes: string[]
  localHeading: string
  local: string
  faqs: Faq[]
  related: string[]
  scopeNote?: string
}

export const SERVICE_CATEGORIES = ["Kitchen Remodeling", "Bathroom Remodeling", "Flooring", "Plumbing & Electrical", "Home Additions & Conversions", "Outdoor Living", "Painting & Drywall", "Countertops & Cabinets", "Impact Windows & Doors", "Closets & Storage"]

export const services: Service[] = [
  {
    "slug": "kitchen-remodeling",
    "name": "Kitchen Remodeling",
    "category": "Kitchen Remodeling",
    "title": "Kitchen Remodeling in Naples, FL | Clever Builders LLC",
    "metaDescription": "Full kitchen remodels in Naples and Collier County. Cabinets, countertops, tile, lighting, and layout changes by a licensed general contractor. Call (239) 200-1991.",
    "intro": "A kitchen remodel is usually the largest interior project a Naples homeowner takes on, and it is the one where sequencing matters most. Clever Builders handles the whole job under one contract: demolition, any framing changes, cabinets, counters, tile, and the final punch list. You deal with Felix Gonzalez directly rather than a rotating cast of project managers.",
    "includes": [
      "Demolition and haul-away",
      "Layout changes, including removing or relocating non-structural walls",
      "Cabinet installation, replacement, or refacing",
      "Countertop templating and installation",
      "Backsplash and floor tile",
      "Coordination of licensed electrical and plumbing subcontractors",
      "Permitting through Collier County where required"
    ],
    "localHeading": "What a Naples kitchen remodel involves",
    "local": "Most Naples homes are slab-on-grade, which means moving a sink or adding an island with a drain involves cutting and re-pouring concrete rather than simply running pipe under a floor. That single decision often separates a four-week remodel from an eight-week one, so it is worth settling early. Seasonal residents frequently schedule kitchen work for the summer months while they are north, which also happens to be when lead times on cabinets and stone are shortest.",
    "faqs": [
      {
        "q": "How long does a kitchen remodel take in Naples?",
        "a": "A cosmetic remodel that keeps the existing layout typically runs three to five weeks. Moving plumbing or removing a wall pushes it closer to eight. Cabinet lead time, not labor, is usually the longest single item."
      },
      {
        "q": "Do I need a permit to remodel my kitchen in Collier County?",
        "a": "Cosmetic work such as cabinets and counters generally does not. Electrical changes, plumbing relocation, and any structural alteration do. We pull the permits that apply to your scope."
      }
    ],
    "related": [
      "cabinet-installation-refacing",
      "countertop-installation",
      "tile-installation",
      "whole-home-remodeling"
    ]
  },
  {
    "slug": "bathroom-remodeling",
    "name": "Bathroom Remodeling",
    "category": "Bathroom Remodeling",
    "title": "Bathroom Remodeling in Naples, FL | Clever Builders LLC",
    "metaDescription": "Bathroom remodels across Naples and Collier County, from guest baths to full primary suites. Licensed general contractor, CGC1538203. Call (239) 200-1991.",
    "intro": "Bathrooms are small rooms with a high concentration of trades, which is why they go wrong more often than larger projects. Clever Builders remodels guest baths, primary suites, and pool baths throughout Naples, managing the tile, waterproofing, fixtures, and subcontractor scheduling so the room comes back together in one continuous run rather than in stops and starts.",
    "includes": [
      "Full demolition down to studs where needed",
      "Shower pan and waterproofing assembly",
      "Floor, wall, and shower tile",
      "Vanity, mirror, and fixture installation",
      "Exhaust ventilation sized for the room",
      "Licensed plumbing and electrical subcontractors",
      "Accessibility features where requested"
    ],
    "localHeading": "Humidity is the deciding factor here",
    "local": "Southwest Florida humidity punishes a bathroom that was finished quickly. Waterproofing behind tile, a properly sloped pan, and an exhaust fan actually vented to the exterior rather than into an attic are what keep a Naples bathroom intact at year ten. We build the wet areas to that standard whether or not it is visible in the finished room, because the failures show up as tile that loosens and drywall that softens at the base.",
    "faqs": [
      {
        "q": "Can you remodel a bathroom in a Naples condo?",
        "a": "Yes. Condo work requires association approval, scheduled elevator and work hours, and often a specific sound-rated underlayment. We handle the association paperwork alongside the permit."
      },
      {
        "q": "What does a bathroom remodel cost in Naples?",
        "a": "It depends almost entirely on whether the plumbing moves and what tile is selected. We give a fixed written scope and price after walking the room rather than quoting a range over the phone."
      }
    ],
    "related": [
      "custom-showers",
      "tub-to-shower-conversion",
      "bathroom-safety-seniors",
      "tile-installation"
    ]
  },
  {
    "slug": "custom-showers",
    "name": "Custom Showers",
    "category": "Bathroom Remodeling",
    "title": "Custom Shower Installation in Naples, FL | Clever Builders LLC",
    "metaDescription": "Custom tile showers built in Naples and Collier County. Curbless, low-threshold, and frameless glass showers by a licensed general contractor. Call (239) 200-1991.",
    "intro": "A custom shower is built, not purchased. The pan is sloped on site, the walls are waterproofed before a single tile goes up, and the niches and benches are framed to the dimensions of the room rather than to a catalog. Clever Builders builds custom showers throughout Naples, including curbless and low-threshold designs for homeowners planning to stay in the house.",
    "includes": [
      "Sloped mortar or pre-formed pan",
      "Full waterproofing membrane on pan and walls",
      "Tile in any format, including large-format and mosaic",
      "Recessed niches, benches, and corner shelves",
      "Curbless and low-threshold entries",
      "Frameless glass coordination",
      "Blocking for grab bars, installed or set for later"
    ],
    "localHeading": "Build the blocking even if you skip the bar",
    "local": "The least expensive thing we can do during a Naples shower build is add plywood blocking behind the tile where a grab bar would eventually go. It costs almost nothing while the wall is open and it is the difference between a straightforward install later and reopening finished tile. Given that roughly a third of Collier County residents are 65 or older, we recommend it on nearly every shower we build regardless of the homeowner's current age.",
    "faqs": [
      {
        "q": "What is a curbless shower?",
        "a": "A shower with no raised lip at the entry, so the floor runs continuously into the shower. It requires recessing or sloping the subfloor and careful drain placement, which is why it is decided before demolition rather than after."
      },
      {
        "q": "How long does a custom shower take?",
        "a": "Roughly two to three weeks. Waterproofing and mortar both need cure time that cannot be compressed, and the glass is measured only after the tile is finished."
      }
    ],
    "related": [
      "tub-to-shower-conversion",
      "bathroom-remodeling",
      "tile-installation",
      "grab-bar-installation"
    ]
  },
  {
    "slug": "tile-installation",
    "name": "Tile Installation",
    "category": "Flooring",
    "title": "Tile Installation in Naples, FL | Clever Builders LLC",
    "metaDescription": "Professional floor, wall, and shower tile installation in Naples and Collier County. Large-format, porcelain, and natural stone. Call (239) 200-1991.",
    "intro": "Tile is the default floor in Southwest Florida and the detail that most visibly separates careful work from rushed work. Clever Builders installs floor, wall, and shower tile across Naples, including large-format porcelain, natural stone, and mosaic, with attention to the parts nobody photographs: substrate flatness, layout planning, and movement joints.",
    "includes": [
      "Floor, wall, shower, and backsplash tile",
      "Large-format porcelain and natural stone",
      "Substrate preparation and self-leveling where required",
      "Dry layout to center the pattern and avoid thin edge cuts",
      "Movement joints at perimeters and transitions",
      "Grouting, sealing, and transition strips"
    ],
    "localHeading": "Flatness matters more with large tile",
    "local": "Large-format tile has become the standard look in Naples, and it is far less forgiving than the smaller tile it replaced. A slab that is out of flat by a quarter inch will produce lippage you can feel underfoot with a 24-inch tile, so we level the substrate first rather than trying to compensate in the mortar bed. On slab-on-grade homes we also check for existing cracks, because a moving crack telegraphs straight through new tile within a season.",
    "faqs": [
      {
        "q": "Can you tile over existing tile?",
        "a": "Sometimes, if the existing tile is well bonded and the resulting floor height still works at doors and transitions. We check bond and height before recommending it, because the failure mode is the whole assembly letting go at once."
      },
      {
        "q": "Do you install natural stone?",
        "a": "Yes, including marble and travertine. Stone needs sealing and a different setting material than porcelain, and some stone is not suitable for shower floors."
      }
    ],
    "related": [
      "luxury-vinyl-plank",
      "hardwood-flooring",
      "custom-showers",
      "bathroom-remodeling"
    ]
  },
  {
    "slug": "luxury-vinyl-plank",
    "name": "Luxury Vinyl Plank Flooring",
    "category": "Flooring",
    "title": "Luxury Vinyl Plank Flooring in Naples, FL | Clever Builders LLC",
    "metaDescription": "Luxury vinyl plank and laminate flooring installed in Naples and Collier County. Waterproof options suited to Florida humidity. Call (239) 200-1991.",
    "intro": "Luxury vinyl plank has largely replaced laminate in Naples homes for one reason: it tolerates water. Clever Builders installs LVP and laminate throughout Collier County, including the underlayment, moisture barrier, and transition details that determine whether a floating floor stays flat and quiet.",
    "includes": [
      "Luxury vinyl plank and tile",
      "Laminate in dry areas",
      "Moisture barrier over concrete slab",
      "Self-leveling compound where the slab is uneven",
      "Expansion gaps at walls and transitions",
      "Baseboard or quarter-round reinstallation",
      "Removal and disposal of existing flooring"
    ],
    "localHeading": "Slab moisture is the thing to test for",
    "local": "Concrete slabs in Southwest Florida hold moisture, and moisture pushing up through a slab will delaminate laminate and lift the edges of a vinyl plank floor. The fix is a proper vapor barrier under the floor, not a thicker plank. We also leave real expansion gaps at the perimeter, because a floating floor installed tight to the wall will buckle in the middle of the room once summer humidity arrives.",
    "faqs": [
      {
        "q": "Is vinyl plank waterproof?",
        "a": "The plank itself generally is. The seams and the subfloor beneath are not, so standing water from a leak still needs to be addressed quickly even on a waterproof floor."
      },
      {
        "q": "Can vinyl plank go over tile?",
        "a": "Often yes, provided the grout lines are filled and the surface is flat. Deep grout joints will eventually show through as a pattern in the new floor if they are skipped."
      }
    ],
    "related": [
      "hardwood-flooring",
      "tile-installation",
      "baseboard-trim-work",
      "whole-home-remodeling"
    ]
  },
  {
    "slug": "electrical-upgrades",
    "name": "Electrical Upgrades & Rewiring",
    "category": "Plumbing & Electrical",
    "title": "Electrical Upgrades & Rewiring in Naples, FL | Clever Builders LLC",
    "metaDescription": "Remodel-related electrical upgrades in Naples and Collier County, performed by licensed electrical subcontractors under general contractor supervision. Call (239) 200-1991.",
    "scopeNote": "Clever Builders LLC is a Certified General Contractor. Electrical work is performed by independently licensed electrical subcontractors working under our supervision and our permit.",
    "intro": "Most electrical work on a remodel is driven by the remodel itself: new circuits for an island, recessed lighting in a ceiling that is already open, or a panel that cannot carry what the new kitchen needs. Clever Builders coordinates that scope as part of the overall project in Naples and Collier County, using licensed electrical subcontractors so the work is inspected and closed out properly.",
    "includes": [
      "Added circuits for kitchen and bath remodels",
      "Recessed and under-cabinet lighting",
      "Switch, outlet, and fixture relocation",
      "GFCI and AFCI protection where code requires it",
      "Panel evaluation and upgrade coordination",
      "Rewiring of older homes during renovation",
      "Permit and inspection management"
    ],
    "localHeading": "Older Naples homes and aluminum branch wiring",
    "local": "Homes in Naples built in the 1960s and 1970s sometimes have aluminum branch circuit wiring, which is not a defect in itself but does require specific connectors and terminations when devices are replaced. It tends to surface mid-remodel when outlets come off the wall. We would rather find it during the walkthrough than during demolition, so we look for it early on any older home.",
    "faqs": [
      {
        "q": "Does Clever Builders do the electrical work itself?",
        "a": "No. A Florida Certified General Contractor does not self-perform electrical work. We contract licensed electricians, supervise the scope, and carry it on our permit so you have one point of responsibility."
      },
      {
        "q": "Do I need a panel upgrade?",
        "a": "Only if the existing panel lacks capacity or available spaces for what the remodel adds. The electrician evaluates it before the scope is priced rather than assuming either way."
      }
    ],
    "related": [
      "plumbing-upgrades",
      "kitchen-remodeling",
      "whole-home-remodeling",
      "room-additions"
    ]
  },
  {
    "slug": "plumbing-upgrades",
    "name": "Plumbing Upgrades & Repairs",
    "category": "Plumbing & Electrical",
    "title": "Plumbing Upgrades & Repairs in Naples, FL | Clever Builders LLC",
    "metaDescription": "Remodel-related plumbing in Naples and Collier County, performed by licensed plumbing subcontractors under general contractor supervision. Call (239) 200-1991.",
    "scopeNote": "Clever Builders LLC is a Certified General Contractor. Plumbing work is performed by independently licensed plumbing subcontractors working under our supervision and our permit.",
    "intro": "Plumbing is usually the item that determines a remodel's schedule and budget. Moving a shower drain or relocating a kitchen sink on a slab home is concrete work before it is pipe work. Clever Builders scopes that honestly up front for Naples projects and brings in licensed plumbing subcontractors to perform it.",
    "includes": [
      "Fixture relocation for kitchen and bath remodels",
      "Shower and tub drain modification",
      "Supply line replacement during renovation",
      "Water heater replacement coordination",
      "Shutoff valve and trim replacement",
      "Slab cutting and patching where drains move",
      "Permit and inspection management"
    ],
    "localHeading": "Slab-on-grade changes the math",
    "local": "There are almost no basements in Collier County. Drain lines run inside the concrete slab, so relocating a fixture means saw-cutting the slab, trenching, re-piping, inspecting, and re-pouring before any finish work begins. Keeping fixtures in their existing locations is the single largest cost lever on a Naples bathroom remodel, and it is worth knowing that before the layout is finalized rather than after.",
    "faqs": [
      {
        "q": "Does Clever Builders do the plumbing itself?",
        "a": "No. A Florida Certified General Contractor does not self-perform plumbing. We contract licensed plumbers, supervise the work, and carry it under our permit."
      },
      {
        "q": "How much more does moving a shower drain cost?",
        "a": "Meaningfully more than leaving it, because it adds slab demolition, inspection, and concrete patching to the schedule. We price it as a clear line item so you can decide whether the layout change is worth it."
      }
    ],
    "related": [
      "electrical-upgrades",
      "bathroom-remodeling",
      "kitchen-remodeling",
      "tub-to-shower-conversion"
    ]
  },
  {
    "slug": "bathroom-safety-seniors",
    "name": "Bathroom Safety Installations for Seniors",
    "category": "Bathroom Remodeling",
    "title": "Senior Bathroom Safety Installation in Naples, FL | Clever Builders LLC",
    "metaDescription": "Bathroom safety modifications for seniors in Naples and Collier County. Grab bars, curbless showers, comfort-height fixtures, and better lighting. Call (239) 200-1991.",
    "intro": "More falls happen in the bathroom than anywhere else in the house, and most of the fixes are modest construction rather than medical equipment. Clever Builders installs bathroom safety modifications throughout Naples: anchored grab bars, slip-resistant floors, low or zero threshold showers, comfort-height toilets, and lighting that works at three in the morning.",
    "includes": [
      "Grab bars anchored to framing or solid blocking",
      "Curbless and low-threshold shower conversion",
      "Slip-resistant floor tile",
      "Comfort-height toilet installation",
      "Hand-held shower and adjustable slide bar",
      "Shower bench or built-in seat",
      "Improved and motion-activated lighting",
      "Lever handles in place of knobs"
    ],
    "localHeading": "Collier County is building for this",
    "local": "Roughly 34.3 percent of Collier County residents are 65 or older, against a national median age of 39.2 compared to the county's 53.3. Bathroom safety work is not a niche request here, it is ordinary remodeling. Most of our clients are not responding to an injury. They are making a deliberate decision to stay in the house, and the work is far easier to do on that timeline than on a discharge timeline.",
    "faqs": [
      {
        "q": "Can grab bars be installed without opening the wall?",
        "a": "Sometimes, if a bar can land on studs where it is actually needed. When it cannot, we open a small section of tile or drywall and add blocking. A bar screwed into tile alone will pull out under real weight."
      },
      {
        "q": "Does insurance or Medicare pay for this?",
        "a": "Original Medicare generally does not cover home modifications. Some Medicare Advantage plans, VA benefits, and long-term care policies do. We provide itemized documentation for whatever you submit."
      }
    ],
    "related": [
      "grab-bar-installation",
      "aging-in-place-modifications",
      "tub-to-shower-conversion",
      "doorway-widening"
    ]
  },
  {
    "slug": "hardwood-flooring",
    "name": "Hardwood & Engineered Wood Floors",
    "category": "Flooring",
    "title": "Hardwood & Engineered Wood Flooring in Naples, FL | Clever Builders LLC",
    "metaDescription": "Engineered and solid hardwood flooring installed in Naples and Collier County, selected for Southwest Florida humidity. Call (239) 200-1991.",
    "intro": "Wood floors behave differently in Southwest Florida than they do up north, and the product that works in a Michigan house is often the wrong choice here. Clever Builders installs engineered and solid hardwood in Naples homes, with the acclimation and moisture testing that keep boards from cupping once the humidity swings.",
    "includes": [
      "Engineered hardwood over concrete slab",
      "Solid hardwood where the subfloor allows",
      "On-site acclimation before installation",
      "Slab moisture testing and vapor retarder",
      "Glue-down, nail-down, and floating installation",
      "Stair treads and transitions",
      "Baseboard and shoe molding reinstallation"
    ],
    "localHeading": "Engineered is usually the right answer in Naples",
    "local": "Solid hardwood installed directly over a Naples slab is a risk, because the slab holds moisture and solid wood responds to it across the full width of every board. Engineered flooring, with its cross-laid core, moves far less and is the product we recommend for most Collier County homes. We also acclimate material in the house before installing it, since boards delivered from a cool warehouse into a humid home will move after they are nailed down.",
    "faqs": [
      {
        "q": "Can I have hardwood on a concrete slab?",
        "a": "Engineered hardwood, yes, glued or floated over a vapor retarder. Solid hardwood over slab requires a plywood subfloor system that raises the floor height and is rarely worth it here."
      },
      {
        "q": "Will wood floors cup in Florida?",
        "a": "They can if the slab moisture was never tested or the material was never acclimated. Both steps are cheap insurance against replacing the floor."
      }
    ],
    "related": [
      "luxury-vinyl-plank",
      "tile-installation",
      "baseboard-trim-work",
      "whole-home-remodeling"
    ]
  },
  {
    "slug": "room-additions",
    "name": "Room Additions",
    "category": "Home Additions & Conversions",
    "title": "Room Additions in Naples, FL | Clever Builders LLC",
    "metaDescription": "Room additions in Naples and Collier County. Bedrooms, offices, and expanded living space built under permit by a licensed general contractor. Call (239) 200-1991.",
    "intro": "A room addition is the point where a remodel becomes real construction: foundation, framing, roof tie-in, and a permit set that has to survive Collier County review. Clever Builders builds additions in Naples from the slab up, including the design coordination and engineering that has to happen before anyone breaks ground.",
    "includes": [
      "Foundation and slab work",
      "Framing and roof tie-in to the existing structure",
      "Window and door openings to current code",
      "Coordination with engineers and designers",
      "Collier County permitting and inspections",
      "Licensed electrical and plumbing subcontractors",
      "Interior finish to match the existing house"
    ],
    "localHeading": "Setbacks and impact ratings decide what is possible",
    "local": "Before a Naples addition is designed, two things determine the envelope: how close you can build to the property line under your zoning and, in many cases, what your HOA will approve. Everything enclosed also has to meet current wind-borne debris requirements, which generally means impact-rated windows and doors even though the rest of the house may predate that rule. We get those answers before drawings are commissioned rather than after.",
    "faqs": [
      {
        "q": "How long does an addition take?",
        "a": "Plan on three to six months from signed contract to final inspection, with permitting and engineering taking a meaningful share of that before construction starts."
      },
      {
        "q": "Will the addition match the existing house?",
        "a": "Matching roofline, stucco texture, and finishes is part of the scope. Exact tile or stucco matches on an older house are sometimes impossible, and we flag that during the walkthrough rather than at the end."
      }
    ],
    "related": [
      "mother-in-law-suite",
      "garage-conversions",
      "whole-home-remodeling",
      "impact-windows"
    ]
  },
  {
    "slug": "garage-conversions",
    "name": "Garage Conversions",
    "category": "Home Additions & Conversions",
    "title": "Garage Conversion in Naples, FL | Clever Builders LLC",
    "metaDescription": "Garage conversions in Naples and Collier County. Turn a garage into a bedroom, office, gym, or in-law suite under permit. Call (239) 200-1991.",
    "intro": "Converting a garage is the least expensive way to add conditioned square footage, because the slab, walls, and roof already exist. Clever Builders converts garages across Naples into bedrooms, offices, gyms, and guest suites, handling the insulation, egress, and climate control that turn an unconditioned box into a room that is comfortable in August.",
    "includes": [
      "Insulating and finishing walls and ceiling",
      "Raising and leveling the slab where it slopes to the door",
      "Replacing the overhead door with a wall, window, or french doors",
      "Egress window installation where a bedroom is created",
      "HVAC extension or a dedicated mini-split",
      "Flooring, trim, and interior finish",
      "Collier County permitting"
    ],
    "localHeading": "Parking requirements and HOA rules come first",
    "local": "Some Naples neighborhoods and most HOAs require a covered parking space, which means a conversion either needs a replacement carport or is not permitted at all. That is a zoning question we resolve before any design work. The second Naples-specific issue is the slab: garage floors are poured with a slope toward the door, so creating a level finished floor means either self-leveling compound or a framed subfloor.",
    "faqs": [
      {
        "q": "Can a converted garage be used as a bedroom?",
        "a": "Yes, if it has code-compliant egress, proper ceiling height, and conditioned air. Egress usually means adding a window of a specific size and sill height, which is part of the permitted scope."
      },
      {
        "q": "Will it affect my home's value?",
        "a": "It depends on the neighborhood. Where covered parking is expected, losing it can cut against you. Where square footage dominates, it generally helps. Worth discussing before you commit."
      }
    ],
    "related": [
      "room-additions",
      "mother-in-law-suite",
      "whole-home-remodeling",
      "closet-organizer"
    ]
  },
  {
    "slug": "outdoor-kitchens",
    "name": "Outdoor Kitchen Installation",
    "category": "Outdoor Living",
    "title": "Outdoor Kitchen Installation in Naples, FL | Clever Builders LLC",
    "metaDescription": "Custom outdoor kitchens built in Naples and Collier County, with materials chosen for salt air and year-round sun. Call (239) 200-1991.",
    "intro": "Naples is one of the few places where an outdoor kitchen gets used most of the year, which is exactly why the materials matter more here than almost anywhere else. Clever Builders builds outdoor kitchens on lanais and pool decks across Collier County, using assemblies that survive salt air, sun, and the daily humidity cycle.",
    "includes": [
      "Masonry or marine-grade polymer cabinet structure",
      "Countertops in granite, quartzite, or porcelain",
      "Built-in grill, vent hood, and appliance cutouts",
      "Outdoor-rated sink and refrigerator rough-ins",
      "Weatherproof outlets and task lighting via licensed electricians",
      "Gas line coordination via licensed plumbers",
      "Tile, stone, or stucco finish"
    ],
    "localHeading": "Salt air eats the wrong materials",
    "local": "Standard stainless is not one material. Coastal Naples properties need 304 grade or better on anything exposed, and ordinary cabinet hardware will show rust within a season near the water. We also avoid wood framing in outdoor cabinet boxes entirely in favor of masonry or marine polymer, because a wood box inside a stone-faced outdoor kitchen is a hidden failure waiting on the first real storm.",
    "faqs": [
      {
        "q": "Do I need a permit for an outdoor kitchen?",
        "a": "If it involves gas, electrical, plumbing, or any structural work, yes. A freestanding grill cart does not. We pull what the scope requires."
      },
      {
        "q": "Can you build one under an existing lanai?",
        "a": "Usually yes. The limits are ventilation for the grill and whether the existing screen enclosure or roof can accommodate a hood, which we check on site."
      }
    ],
    "related": [
      "patio-lanai-remodeling",
      "pool-bath",
      "countertop-installation",
      "electrical-upgrades"
    ]
  },
  {
    "slug": "patio-lanai-remodeling",
    "name": "Patio & Lanai Remodeling",
    "category": "Outdoor Living",
    "title": "Patio & Lanai Remodeling in Naples, FL | Clever Builders LLC",
    "metaDescription": "Lanai and patio remodeling in Naples and Collier County. Resurfacing, tile, ceilings, lighting, and enclosure upgrades. Call (239) 200-1991.",
    "intro": "The lanai is the room most Naples homeowners actually live in, and it is usually the one finished with the least care when the house was built. Clever Builders remodels lanais and patios throughout Collier County: resurfacing decks, replacing tile, finishing ceilings, upgrading lighting, and rebuilding the transition between inside and out.",
    "includes": [
      "Deck resurfacing and outdoor-rated tile",
      "Tongue-and-groove or stucco ceiling finishes",
      "Outdoor fans and lighting via licensed electricians",
      "Column and railing rebuilds",
      "Screen enclosure repair coordination",
      "Sliding and impact door replacement",
      "Drainage correction at the slab edge"
    ],
    "localHeading": "Water should run away from the house",
    "local": "The most common lanai problem we find in Naples is not cosmetic, it is slope. A patio slab that has settled toward the house will push water back at the threshold during a summer afternoon storm, and no amount of new tile fixes that. We check the fall across the deck before pricing finishes, because correcting drainage underneath is the part that determines whether the new surface lasts.",
    "faqs": [
      {
        "q": "Can you tile over an existing patio slab?",
        "a": "Yes, if the slab is sound and sloped correctly. Cracks need to be addressed first, since an active crack will reappear through new tile."
      },
      {
        "q": "Do you repair screen enclosures?",
        "a": "We coordinate enclosure repair and rescreening alongside the rest of the lanai work so it is scheduled in the right order."
      }
    ],
    "related": [
      "outdoor-kitchens",
      "pool-bath",
      "tile-installation",
      "impact-windows"
    ]
  },
  {
    "slug": "interior-painting",
    "name": "Interior Painting",
    "category": "Painting & Drywall",
    "title": "Interior Painting in Naples, FL | Clever Builders LLC",
    "metaDescription": "Interior painting in Naples and Collier County, with proper prep, repair, and coatings suited to Florida humidity. Call (239) 200-1991.",
    "intro": "Paint is mostly preparation. Clever Builders paints interiors across Naples as part of larger remodels and as standalone work, which means patching, caulking, and priming get the same attention as the finish coats. The difference shows at the lines and in how the wall looks in three years.",
    "includes": [
      "Wall and ceiling patching before paint",
      "Caulking at trim, corners, and transitions",
      "Stain-blocking primer where needed",
      "Two finish coats on walls and ceilings",
      "Trim, door, and baseboard enamel",
      "Mildew-resistant coatings in baths and laundry",
      "Full masking and daily cleanup"
    ],
    "localHeading": "Bathrooms and ceilings need different paint",
    "local": "Naples humidity makes standard flat ceiling paint a poor choice in bathrooms and laundry rooms, where it will spot within a year or two. We use mildew-resistant coatings in those rooms and address the underlying ventilation at the same time, because repainting a ceiling that keeps getting damp is a maintenance cycle rather than a repair. On exterior-facing walls we also look for the real source before painting over any staining.",
    "faqs": [
      {
        "q": "Do you paint occupied homes?",
        "a": "Yes. We work room by room with full masking and clean up each day so the house stays livable throughout."
      },
      {
        "q": "How long before I can move furniture back?",
        "a": "Walls are generally ready the next day. Enamel on trim and doors needs longer to fully harden, so we stage the work to avoid marking fresh surfaces."
      }
    ],
    "related": [
      "drywall-installation-repair",
      "baseboard-trim-work",
      "cabinet-installation-refacing",
      "whole-home-remodeling"
    ]
  },
  {
    "slug": "cabinet-installation-refacing",
    "name": "Cabinet Installation & Refacing",
    "category": "Countertops & Cabinets",
    "title": "Cabinet Installation & Refacing in Naples, FL | Clever Builders LLC",
    "metaDescription": "New cabinet installation and cabinet refacing in Naples and Collier County. Kitchens, baths, laundry, and built-ins. Call (239) 200-1991.",
    "intro": "Refacing and replacing are two different projects with two different price tags, and the right answer depends on the condition of the boxes you already have. Clever Builders installs new cabinetry and refaces existing cabinets throughout Naples, and will tell you plainly which one your kitchen actually warrants.",
    "includes": [
      "New cabinet installation, stock or semi-custom",
      "Refacing with new doors, drawer fronts, and veneer",
      "Cabinet removal and disposal",
      "Shimming and leveling to the floor and wall",
      "Crown, light rail, and filler detailing",
      "Soft-close hinge and slide upgrades",
      "Hardware installation"
    ],
    "localHeading": "Check the boxes before you reface",
    "local": "Refacing makes sense when the cabinet boxes are solid and the layout works. It does not make sense when the boxes are particleboard that has already swelled at the sink base, which is a common find in Naples kitchens where a slow supply leak went unnoticed under Florida humidity. We open the sink cabinet and check the boxes before recommending either path, because refacing a failing box just puts a new door on a problem.",
    "faqs": [
      {
        "q": "Is refacing much cheaper than replacing?",
        "a": "Typically yes, often substantially, since the boxes, countertops, and plumbing all stay. The savings disappear if the layout needs to change."
      },
      {
        "q": "Can you match existing cabinets for an addition?",
        "a": "Sometimes closely, rarely perfectly, especially on older finishes. We usually suggest a deliberate contrast rather than a near-miss match."
      }
    ],
    "related": [
      "kitchen-remodeling",
      "countertop-installation",
      "closet-organizer",
      "laundry-room-remodeling"
    ]
  },
  {
    "slug": "countertop-installation",
    "name": "Countertop Installation",
    "category": "Countertops & Cabinets",
    "title": "Countertop Installation in Naples, FL | Clever Builders LLC",
    "metaDescription": "Quartz, granite, and solid surface countertop installation in Naples and Collier County. Templating, fabrication, and install. Call (239) 200-1991.",
    "intro": "Countertops are the most visible surface in a kitchen and the least forgiving of a cabinet run that is out of level. Clever Builders installs quartz, granite, and solid surface counters across Naples, coordinating templating and fabrication so the seams land where they should and the overhangs are actually supported.",
    "includes": [
      "Laser templating after cabinets are set",
      "Quartz, granite, quartzite, and solid surface",
      "Sink and cooktop cutouts",
      "Edge profile selection",
      "Seam placement planned around the sink and range",
      "Bracket support for overhangs and islands",
      "Backsplash in matching or contrasting material"
    ],
    "localHeading": "Support the overhang properly",
    "local": "Island overhangs are the detail most often undersized. Stone needs real support past about ten inches of unsupported overhang, and a Naples kitchen island built for counter seating frequently exceeds that. Hidden steel brackets handle it cleanly, but they have to be installed before the stone arrives, not after someone notices flex. We plan that at template rather than on install day.",
    "faqs": [
      {
        "q": "Quartz or granite in a Florida kitchen?",
        "a": "Both perform well indoors. Quartz needs no sealing and is more uniform; granite and quartzite handle heat better. For outdoor kitchens, quartz is not appropriate because UV will discolor it."
      },
      {
        "q": "How long between template and installation?",
        "a": "Usually one to two weeks for fabrication. The kitchen stays without counters during that window, which is normal and worth planning around."
      }
    ],
    "related": [
      "kitchen-remodeling",
      "cabinet-installation-refacing",
      "outdoor-kitchens",
      "bathroom-remodeling"
    ]
  },
  {
    "slug": "drywall-installation-repair",
    "name": "Drywall Installation & Repair",
    "category": "Painting & Drywall",
    "title": "Drywall Installation & Repair in Naples, FL | Clever Builders LLC",
    "metaDescription": "Drywall installation, patching, and texture matching in Naples and Collier County. Water damage repair and full rooms. Call (239) 200-1991.",
    "intro": "Drywall work is judged entirely on whether you can see where it happened. Clever Builders hangs, finishes, and repairs drywall throughout Naples, from single patches after a leak to full rooms during a remodel, with texture matching that blends into the surrounding wall rather than announcing itself.",
    "includes": [
      "New drywall hang and finish",
      "Patching after leaks or demolition",
      "Texture matching, including knockdown and orange peel",
      "Ceiling repair and popcorn removal",
      "Moisture-resistant board in wet areas",
      "Corner bead and trim detail",
      "Prime-ready finish or full paint"
    ],
    "localHeading": "Fix the cause before closing the wall",
    "local": "Nearly every drywall repair we do in Naples starts as a water event: a roof leak, a window that failed under wind-driven rain, or a supply line in a wall. We find and resolve the source before new board goes up, and we let the cavity dry rather than sealing moisture inside it. Closing a damp wall in this climate guarantees a second repair, usually larger than the first.",
    "faqs": [
      {
        "q": "Can you match my existing texture?",
        "a": "In most cases yes. Knockdown and orange peel both match well. Heavy or unusual hand textures sometimes read slightly differently, so we sample on the wall before committing."
      },
      {
        "q": "Do you remove popcorn ceilings?",
        "a": "Yes. On homes built before the 1980s, material should be tested for asbestos before disturbance, which we arrange through a licensed testing firm."
      }
    ],
    "related": [
      "interior-painting",
      "baseboard-trim-work",
      "waterproofing-mold-prevention",
      "whole-home-remodeling"
    ]
  },
  {
    "slug": "baseboard-trim-work",
    "name": "Baseboard & Trim Work",
    "category": "Painting & Drywall",
    "title": "Baseboard & Trim Installation in Naples, FL | Clever Builders LLC",
    "metaDescription": "Baseboard, casing, crown molding, and trim carpentry in Naples and Collier County. Call (239) 200-1991.",
    "intro": "Trim is the finish layer that makes a remodel look finished. Clever Builders installs baseboard, door and window casing, crown molding, and custom millwork throughout Naples, with the caulking and filling that make joints disappear instead of opening up a season later.",
    "includes": [
      "Baseboard installation and replacement",
      "Door and window casing",
      "Crown molding and ceiling trim",
      "Shoe molding and quarter round",
      "Wainscoting and accent walls",
      "Closet and shelving trim",
      "Caulking, filling, and paint-ready finish"
    ],
    "localHeading": "MDF, moisture, and where not to use it",
    "local": "MDF trim takes paint beautifully and costs less than wood, which is why it is everywhere. It also swells permanently if it gets wet, so we do not use it at the base of a bathroom wall, in a laundry room, or anywhere on a lanai. In those Naples locations we specify PVC or finger-jointed wood instead. It is a small material decision that determines whether the baseboard is still crisp in five years.",
    "faqs": [
      {
        "q": "What baseboard height suits a Naples home?",
        "a": "Five and a quarter inches reads well with the eight to nine foot ceilings common here. Taller ceilings carry taller base comfortably."
      },
      {
        "q": "Can you add trim without repainting the whole room?",
        "a": "Often. We can prime and paint the new trim in place, though a color match on older walls is not always exact."
      }
    ],
    "related": [
      "interior-painting",
      "drywall-installation-repair",
      "closet-organizer",
      "hardwood-flooring"
    ]
  },
  {
    "slug": "waterproofing-mold-prevention",
    "name": "Waterproofing & Mold Prevention",
    "category": "Bathroom Remodeling",
    "title": "Waterproofing & Mold Prevention in Naples, FL | Clever Builders LLC",
    "metaDescription": "Construction waterproofing and moisture control in Naples and Collier County. Shower assemblies, wet walls, and ventilation done right. Call (239) 200-1991.",
    "scopeNote": "This is construction waterproofing and moisture control performed as part of remodeling work. Mold assessment and mold remediation are separately licensed services in Florida, and we refer those to a licensed mold assessor or remediator.",
    "intro": "Mold in Southwest Florida is a moisture problem before it is a biology problem. Clever Builders builds the assemblies that keep water where it belongs during Naples remodels: waterproofed shower systems, properly detailed wet walls, correct ventilation, and materials that tolerate humidity instead of feeding it.",
    "includes": [
      "Waterproofing membranes on shower pans and walls",
      "Moisture-resistant board in wet areas",
      "Exhaust fans vented to the exterior, not the attic",
      "Sealing penetrations at plumbing and fixtures",
      "Correct flashing at windows and doors during replacement",
      "Drainage correction at patios and thresholds",
      "Material selection that tolerates humidity"
    ],
    "localHeading": "Ventilation is the part people skip",
    "local": "A surprising number of Naples bathrooms have an exhaust fan that terminates in the attic rather than through the roof or soffit. All that does is move humid air into an enclosed space, which is how attic sheathing and ceiling drywall end up with problems that look like a roof leak. We check fan termination on every bathroom we touch. It is a cheap correction during a remodel and an expensive one afterward.",
    "faqs": [
      {
        "q": "Do you perform mold remediation?",
        "a": "No. Florida licenses mold assessment and remediation separately. We build and detail assemblies to prevent moisture intrusion, and we refer remediation to a licensed specialist when existing mold is found."
      },
      {
        "q": "Why does my bathroom ceiling keep spotting?",
        "a": "Almost always ventilation rather than paint. If the fan is undersized, not run long enough, or vented into the attic, repainting only resets the clock."
      }
    ],
    "related": [
      "bathroom-remodeling",
      "custom-showers",
      "drywall-installation-repair",
      "tile-installation"
    ]
  },
  {
    "slug": "aging-in-place-modifications",
    "name": "Aging-in-Place Modifications",
    "category": "Bathroom Remodeling",
    "title": "Aging-in-Place Modifications in Naples, FL | Clever Builders LLC",
    "metaDescription": "Aging-in-place home modifications in Naples and Collier County. Accessible bathrooms, widened doorways, ramps, and safer layouts. Call (239) 200-1991.",
    "intro": "Aging in place is a construction decision made ahead of need. Clever Builders modifies Naples homes so they keep working as mobility changes: accessible bathrooms, wider doorways, level entries, better lighting, and hardware that does not require a strong grip. The work is ordinary remodeling, done with a specific outcome in mind.",
    "includes": [
      "Curbless showers and accessible bathrooms",
      "Doorway widening to 32 or 36 inches of clear passage",
      "Threshold ramps and level entries",
      "Grab bars and reinforced blocking",
      "Lever handles and rocker switches",
      "Improved lighting at stairs, halls, and baths",
      "Slip-resistant flooring",
      "Main-floor laundry relocation"
    ],
    "localHeading": "The demographic case in Collier County",
    "local": "Collier County's median age is 53.3 against a national median of 39.2, and about 142,800 residents, roughly 34.3 percent of the county, are 65 or older. This is one of the oldest counties in the country, and its housing stock was largely built without any of this in mind. Most of our aging-in-place clients are planning years ahead, which is by far the cheapest time to do the work.",
    "faqs": [
      {
        "q": "Should I do this before I need it?",
        "a": "Yes, and it is both cheaper and less disruptive. Modifications done on a schedule cost less than the same work done urgently after a hospital discharge."
      },
      {
        "q": "Can modifications be done without the house looking institutional?",
        "a": "Easily. Modern grab bars double as towel bars, curbless showers read as high-end design, and wider doorways are invisible once trimmed. Nothing here has to look clinical."
      }
    ],
    "related": [
      "bathroom-safety-seniors",
      "doorway-widening",
      "grab-bar-installation",
      "tub-to-shower-conversion"
    ]
  },
  {
    "slug": "tub-to-shower-conversion",
    "name": "Tub to Walk-In Shower Conversion",
    "category": "Bathroom Remodeling",
    "title": "Tub to Walk-In Shower Conversion in Naples, FL | Clever Builders LLC",
    "metaDescription": "Convert a tub to a walk-in or curbless shower in Naples and Collier County. Licensed general contractor, CGC1538203. Call (239) 200-1991.",
    "intro": "Stepping over a tub wall is the single most common reason Naples homeowners call us about a bathroom. Converting that tub to a walk-in shower removes the obstacle entirely, and in most bathrooms it also makes the room feel larger. Clever Builders handles these conversions start to finish, typically in under two weeks.",
    "includes": [
      "Tub removal and disposal",
      "Drain relocation via licensed plumbers",
      "New sloped and waterproofed shower pan",
      "Low-threshold or fully curbless entry",
      "Tile walls, floor, and niche",
      "Grab bar blocking and installation",
      "Glass panel or door",
      "Hand-held shower on a slide bar"
    ],
    "localHeading": "The drain is the real work",
    "local": "A tub drain and a shower drain are not in the same place, and in a Naples slab home that means saw-cutting concrete, re-piping, passing inspection, and patching before tile can start. This is why a conversion is not a weekend job and why the one-day bath companies are generally installing an acrylic liner over the existing assembly instead. Done properly, the conversion is a permanent rebuild of the wet area.",
    "faqs": [
      {
        "q": "Should I keep at least one tub in the house?",
        "a": "If you may sell to families with young children, keeping one tub somewhere in the house is worth considering. If the primary bath has the only tub and you never use it, converting it is usually the better call."
      },
      {
        "q": "How long will I be without the bathroom?",
        "a": "Typically ten to fourteen days, with the slab and waterproofing cure times accounting for much of it."
      }
    ],
    "related": [
      "custom-showers",
      "bathroom-safety-seniors",
      "aging-in-place-modifications",
      "bathroom-remodeling"
    ]
  },
  {
    "slug": "whole-home-remodeling",
    "name": "Whole Home Remodeling",
    "category": "Home Additions & Conversions",
    "title": "Whole Home Remodeling in Naples, FL | Clever Builders LLC",
    "metaDescription": "Whole home remodeling in Naples and Collier County. Full interior renovations managed end to end by a licensed general contractor. Call (239) 200-1991.",
    "intro": "A whole home remodel is a sequencing problem more than a construction problem. Clever Builders renovates entire Naples homes, often for buyers who just closed on a property built in the 1980s or 1990s and want everything addressed in one continuous run rather than room by room over several years.",
    "includes": [
      "Full interior demolition",
      "Layout reconfiguration and non-structural wall removal",
      "Kitchen and all bathrooms",
      "Flooring throughout",
      "New trim, doors, and interior finishes",
      "Licensed electrical and plumbing subcontractors",
      "Impact window and door replacement where included",
      "Single permit and schedule covering the whole scope"
    ],
    "localHeading": "Do it before you move in",
    "local": "The best time for a whole home remodel in Naples is the window between closing and moving in, and for seasonal owners the summer months are the natural slot. An empty house lets trades overlap rather than queue, which routinely takes months off the schedule and avoids the far more expensive version where a family lives through demolition. Lead times on cabinets, stone, and impact glass are also shortest in the off season.",
    "faqs": [
      {
        "q": "Is it cheaper to remodel everything at once?",
        "a": "Per room, generally yes. Mobilization, permitting, and demolition are shared across the whole scope instead of repeated for each project."
      },
      {
        "q": "How long does a whole home remodel take?",
        "a": "For a typical Naples single-family home, roughly three to six months depending on whether structural changes and impact window replacement are included."
      }
    ],
    "related": [
      "kitchen-remodeling",
      "bathroom-remodeling",
      "condo-remodeling",
      "room-additions"
    ]
  },
  {
    "slug": "condo-remodeling",
    "name": "Condo Remodeling",
    "category": "Home Additions & Conversions",
    "title": "Condo Remodeling in Naples, FL | Clever Builders LLC",
    "metaDescription": "Condo renovations in Naples and Collier County. Association approvals, sound requirements, and building rules handled. Call (239) 200-1991.",
    "intro": "Remodeling a Naples condo involves a second approval process that single-family work does not: the association. Clever Builders renovates condominiums throughout Collier County and handles the architectural review packet, the certificate of insurance, the building's work-hour restrictions, and the elevator scheduling alongside the actual construction.",
    "includes": [
      "Association architectural review submittals",
      "Certificate of insurance naming the association",
      "Kitchen and bathroom renovation",
      "Sound-rated underlayment meeting building requirements",
      "Impact window and slider replacement where permitted",
      "Protected access routes through common areas",
      "Work scheduled inside permitted hours"
    ],
    "localHeading": "The rules are the project constraint",
    "local": "Most Naples condo buildings restrict work to specific months and hours, require a sound transmission rating under any hard flooring, and limit what can change on anything facing a common element. Seasonal buildings often confine renovations to the summer entirely. We read your association's documents before pricing, because a schedule that ignores those rules is not a schedule, and a flooring assembly that fails the building's rating gets torn out.",
    "faqs": [
      {
        "q": "Will my association let me put in tile?",
        "a": "Usually yes, subject to a minimum sound rating on the underlayment. We specify an assembly that meets your building's documented requirement and submit it with the approval packet."
      },
      {
        "q": "How far ahead should I plan a condo remodel?",
        "a": "Several months. Association review alone can take weeks, and most buildings only permit work during the off season."
      }
    ],
    "related": [
      "whole-home-remodeling",
      "kitchen-remodeling",
      "bathroom-remodeling",
      "luxury-vinyl-plank"
    ]
  },
  {
    "slug": "grab-bar-installation",
    "name": "Grab Bar Installation",
    "category": "Bathroom Remodeling",
    "title": "Grab Bar Installation in Naples, FL | Clever Builders LLC",
    "metaDescription": "Properly anchored grab bar installation in Naples and Collier County. Secured to framing or added blocking, not just tile. Call (239) 200-1991.",
    "intro": "A grab bar is only as strong as what sits behind the wall. Clever Builders installs grab bars throughout Naples anchored into framing or into blocking we add, so the bar holds under the sudden full-body load it exists for rather than the gentle pull it gets tested with.",
    "includes": [
      "Locating framing and assessing the wall",
      "Adding solid blocking where no framing exists",
      "Installation in showers, beside toilets, and at entries",
      "Stainless, bronze, and designer finishes",
      "Towel bar and shelf styles that double as grab bars",
      "Angled, vertical, and horizontal placement",
      "Tile repair where the wall is opened"
    ],
    "localHeading": "Why tile anchors are not enough",
    "local": "The failure we see most in Naples homes is a bar fastened into tile and drywall with plastic anchors. It feels solid when pushed and pulls out when someone's full weight lands on it, which is the only moment that matters. A properly installed bar is rated to hold 250 pounds, and that rating depends entirely on reaching framing or blocking. If we cannot reach either, we open the wall and add it rather than installing something that only looks right.",
    "faqs": [
      {
        "q": "Where should grab bars go?",
        "a": "At minimum, one inside the shower on the control wall and one at the entry. A vertical bar at the entry helps with the step in; a horizontal or angled bar supports standing. Placement should match how the person actually moves."
      },
      {
        "q": "Can bars be installed without damaging the tile?",
        "a": "Often yes, when framing happens to land where the bar is needed. When it does not, we open a small area and repair the tile afterward."
      }
    ],
    "related": [
      "bathroom-safety-seniors",
      "aging-in-place-modifications",
      "custom-showers",
      "tub-to-shower-conversion"
    ]
  },
  {
    "slug": "doorway-widening",
    "name": "Doorway Widening",
    "category": "Bathroom Remodeling",
    "title": "Doorway Widening in Naples, FL | Clever Builders LLC",
    "metaDescription": "Doorway widening for wheelchair and walker access in Naples and Collier County. Framing, drywall, and trim finished to match. Call (239) 200-1991.",
    "intro": "A standard interior door leaves about 30 inches of clear opening once the door and stops are accounted for, which is not enough for a wheelchair and tight for a walker. Clever Builders widens doorways in Naples homes to 32 or 36 inches of actual clear passage and finishes the opening so it looks original rather than modified.",
    "includes": [
      "Assessment of whether the wall is load bearing",
      "Header installation where structure requires it",
      "Reframing the opening to the target width",
      "Relocating switches and outlets via licensed electricians",
      "Drywall, texture matching, and paint",
      "New door, casing, and hardware",
      "Offset hinges where only an inch or two is needed"
    ],
    "localHeading": "Load bearing or not decides the cost",
    "local": "Widening an interior partition in a Naples home is straightforward. Widening a load-bearing wall means a properly sized header and, in some cases, an engineer's input, which changes both the price and the permit. We determine which you have before quoting. Many Collier County homes also run electrical through the wall beside the door, so relocating a switch is a routine part of the scope rather than a surprise.",
    "faqs": [
      {
        "q": "How wide does a doorway need to be for a wheelchair?",
        "a": "Thirty-two inches of clear opening is the usual minimum and thirty-six is comfortable. Clear width is measured with the door open, not the rough framing."
      },
      {
        "q": "Is there a cheaper option than reframing?",
        "a": "Yes. Swing-clear offset hinges move the door fully out of the opening and can recover about two inches for a fraction of the cost. Where two inches is enough, we recommend them first."
      }
    ],
    "related": [
      "aging-in-place-modifications",
      "bathroom-safety-seniors",
      "drywall-installation-repair",
      "room-additions"
    ]
  },
  {
    "slug": "impact-windows",
    "name": "Hurricane Impact Windows",
    "category": "Impact Windows & Doors",
    "title": "Hurricane Impact Window Installation in Naples, FL | Clever Builders LLC",
    "metaDescription": "Impact-rated window and door installation in Naples and Collier County, permitted and installed to product approval. Call (239) 200-1991.",
    "scopeNote": "Impact products are installed to the manufacturer's Florida Product Approval and the conditions of the issued permit. Engineering and product approvals are provided by the manufacturer and, where required, a licensed engineer.",
    "intro": "Collier County sits in a wind-borne debris region, which means replacement windows and doors have to be impact rated and installed exactly as their product approval specifies. Clever Builders installs impact windows, sliders, and entry doors across Naples, pulling the permit and installing to the approval so the work passes inspection and performs in a storm.",
    "includes": [
      "Impact-rated window and slider replacement",
      "Impact entry and french door installation",
      "Permitting with product approval documentation",
      "Installation to the manufacturer's fastening schedule",
      "Proper flashing and waterproofing at the opening",
      "Stucco and interior trim repair after install",
      "Inspection coordination"
    ],
    "localHeading": "Installation is what gets inspected",
    "local": "An impact window is only rated as installed. The product approval specifies fastener type, spacing, and embedment into the structure, and inspectors in Collier County check exactly that. A correct window installed with the wrong fasteners fails both the inspection and, more importantly, the storm. The second detail that matters here is flashing: wind-driven rain finds any opening that was sealed with caulk instead of properly flashed.",
    "faqs": [
      {
        "q": "Do impact windows reduce insurance premiums?",
        "a": "Often, through wind mitigation credits. You need the permit documentation and a wind mitigation inspection afterward to claim them, so keep the paperwork we provide."
      },
      {
        "q": "Can I replace just a few windows?",
        "a": "Yes. Each opening is permitted and inspected on its own, so a phased replacement is entirely workable."
      }
    ],
    "related": [
      "room-additions",
      "patio-lanai-remodeling",
      "whole-home-remodeling",
      "waterproofing-mold-prevention"
    ]
  },
  {
    "slug": "laundry-room-remodeling",
    "name": "Laundry Room Remodeling",
    "category": "Closets & Storage",
    "title": "Laundry Room Remodeling in Naples, FL | Clever Builders LLC",
    "metaDescription": "Laundry room remodels and relocations in Naples and Collier County. Cabinets, counters, sinks, and ventilation. Call (239) 200-1991.",
    "intro": "Laundry rooms in Naples homes are often an afterthought: a closet off the garage with no counter and no storage. Clever Builders remodels and relocates laundry rooms across Collier County, adding folding surface, cabinetry, a sink, and the ventilation that keeps the room from pushing humidity into the rest of the house.",
    "includes": [
      "Cabinetry and open shelving",
      "Folding counter over front-load machines",
      "Utility sink installation via licensed plumbers",
      "Stacked or side-by-side reconfiguration",
      "Dryer venting corrected to the exterior",
      "Moisture-resistant flooring and trim",
      "Relocation to the main floor where feasible",
      "Drain pan and shutoff upgrades"
    ],
    "localHeading": "Dryer venting and garage laundry",
    "local": "A great many Naples laundry areas sit in or beside the garage, and two things routinely need correcting there: a dryer vent that runs too far or has too many bends to actually exhaust, and the absence of a drain pan under a washer sitting above finished flooring. Both are inexpensive during a remodel. A long, kinked dryer duct in Florida humidity is also a genuine fire concern, not only an efficiency one.",
    "faqs": [
      {
        "q": "Can the laundry move to the main floor?",
        "a": "Usually yes, given a location with access to supply, drain, venting, and power. The drain is typically the constraint on a slab home."
      },
      {
        "q": "Is a utility sink worth adding?",
        "a": "If there is room, most homeowners say it is the single most useful addition to the room."
      }
    ],
    "related": [
      "cabinet-installation-refacing",
      "plumbing-upgrades",
      "closet-organizer",
      "aging-in-place-modifications"
    ]
  },
  {
    "slug": "closet-organizer",
    "name": "Closet Organizers & Custom Closets",
    "category": "Closets & Storage",
    "title": "Closet Organizers & Custom Closets in Naples, FL | Clever Builders LLC",
    "metaDescription": "Custom closet systems and built-in storage in Naples and Collier County. Walk-ins, reach-ins, pantries, and built-in cabinetry. Call (239) 200-1991.",
    "intro": "Storage is where square footage is either used or wasted. Clever Builders builds custom closets and built-in storage throughout Naples: walk-in systems, reach-in conversions, pantries, window seats, and built-in cabinetry sized to the room rather than assembled from a kit.",
    "includes": [
      "Walk-in closet systems",
      "Reach-in closet conversion with double hanging",
      "Pantry shelving and pull-outs",
      "Built-in bookcases and media cabinetry",
      "Window seats with storage",
      "Garage and utility shelving",
      "Lighting inside closets via licensed electricians",
      "Trim and paint to match the room"
    ],
    "localHeading": "Ventilation matters in a Florida closet",
    "local": "A sealed, unconditioned closet in Naples humidity is where leather and linen go to develop problems. On exterior-wall closets especially, we look at whether the space gets any air exchange at all and add a vent or louvered door where it does not. It is a detail that never appears in a closet design catalog and it is the difference between a closet that stays fresh and one that smells musty by August.",
    "faqs": [
      {
        "q": "Custom build or a closet kit?",
        "a": "Kits work in standard rectangular reach-ins. Custom earns its cost in walk-ins, angled rooms, and anywhere you want full-height use of an unusual wall."
      },
      {
        "q": "Can you add lighting inside a closet?",
        "a": "Yes, through licensed electricians, typically with a door-activated switch or motion sensor."
      }
    ],
    "related": [
      "cabinet-installation-refacing",
      "baseboard-trim-work",
      "garage-conversions",
      "laundry-room-remodeling"
    ]
  },
  {
    "slug": "mother-in-law-suite",
    "name": "Mother-in-Law Suite Additions",
    "category": "Home Additions & Conversions",
    "title": "Mother-in-Law Suite Construction in Naples, FL | Clever Builders LLC",
    "metaDescription": "In-law suite additions and conversions in Naples and Collier County. Private bedroom, bath, and living space built under permit. Call (239) 200-1991.",
    "intro": "Multigenerational living is common in Collier County, often because an aging parent is moving closer to family. Clever Builders builds in-law suites in Naples as additions, garage conversions, or reconfigurations of existing space, with a private bedroom, full accessible bathroom, and in many cases a kitchenette and separate entrance.",
    "includes": [
      "New addition or conversion of existing space",
      "Private bedroom with code-compliant egress",
      "Full bathroom built accessible from the start",
      "Kitchenette where zoning permits",
      "Separate exterior entrance",
      "Dedicated HVAC or mini-split",
      "Sound separation from the main house",
      "Collier County permitting and inspections"
    ],
    "localHeading": "Zoning decides whether it is a kitchen",
    "local": "The line between a permitted in-law suite and a separate dwelling unit usually comes down to the kitchen and the entrance, and Collier County zoning along with your HOA documents determine what is allowed on your specific parcel. We confirm that before design, because a suite designed with a full kitchen that cannot be permitted has to be redrawn. Building the bathroom accessible from day one also costs far less than retrofitting it in five years.",
    "faqs": [
      {
        "q": "Can I add a full kitchen?",
        "a": "It depends on your zoning district and HOA. A kitchenette without a full range is permitted more broadly than a complete second kitchen. We verify your parcel before drawings."
      },
      {
        "q": "Addition or garage conversion?",
        "a": "Conversion is cheaper because the structure exists. An addition gives better placement and natural light. Parking requirements often decide it for you."
      }
    ],
    "related": [
      "room-additions",
      "garage-conversions",
      "aging-in-place-modifications",
      "bathroom-safety-seniors"
    ]
  },
  {
    "slug": "pool-bath",
    "name": "Pool Baths",
    "category": "Outdoor Living",
    "title": "Pool Bath Construction in Naples, FL | Clever Builders LLC",
    "metaDescription": "Pool bath additions and outdoor showers built in Naples and Collier County, with materials chosen for sun and salt air. Call (239) 200-1991.",
    "intro": "A pool bath keeps wet feet out of the house, which in a Naples home with light flooring is worth more than it sounds. Clever Builders builds pool baths and outdoor showers across Collier County, either as additions off the lanai or by converting an existing bath to open outward.",
    "includes": [
      "Pool bath addition or conversion with exterior access",
      "Outdoor shower with hot and cold supply",
      "Outdoor-rated fixtures and hardware",
      "Non-slip tile or stone surfaces",
      "Privacy walls and enclosures",
      "Drainage designed away from the structure",
      "Licensed plumbing and electrical subcontractors",
      "Permitting and inspections"
    ],
    "localHeading": "Specify hardware for salt air",
    "local": "An outdoor shower on a Naples property near the water is in a corrosive environment year round. Standard chrome and ordinary stainless pit and stain quickly; marine-grade stainless or solid brass holds up. The other detail that matters is drainage, which needs to carry water decisively away from the foundation rather than letting it pool against the slab edge where it will eventually find the wall.",
    "faqs": [
      {
        "q": "Does an outdoor shower need hot water?",
        "a": "Not strictly, but almost everyone wants it. Running a hot supply is straightforward while the wall is open and difficult to add later."
      },
      {
        "q": "Can an existing bathroom become a pool bath?",
        "a": "Often, if it sits on an exterior wall near the lanai. Adding a door outward is usually simpler than building an entire addition."
      }
    ],
    "related": [
      "patio-lanai-remodeling",
      "outdoor-kitchens",
      "bathroom-remodeling",
      "custom-showers"
    ]
  },
  {
    "slug": "quartz-countertops",
    "name": "Quartz Countertops",
    "category": "Countertops & Cabinets",
    "title": "Quartz Countertops in Naples, FL | Clever Builders LLC",
    "metaDescription": "Quartz countertop fabrication and installation in Naples and Collier County. Templating, seam planning, and supported overhangs. Call (239) 200-1991.",
    "intro": "Quartz has become the default counter in Naples kitchens because it needs no sealing and arrives consistent, slab to slab. Clever Builders templates, fabricates, and installs quartz counters across Collier County, planning the seams and the support before the stone is cut rather than discovering the problem on install day.",
    "includes": [
      "Laser templating once cabinets are set and level",
      "Slab selection and seam placement planned around sink and range",
      "Sink, cooktop, and faucet cutouts",
      "Edge profile selection",
      "Hidden steel brackets for island overhangs",
      "Removal and disposal of existing counters",
      "Matching quartz backsplash or full-height slab"
    ],
    "localHeading": "Quartz indoors, not on the lanai",
    "local": "Quartz is the right choice inside a Naples home and the wrong one outside it. The resin binder that makes quartz non-porous also makes it vulnerable to UV, so a quartz counter on an open lanai will yellow and can warp under direct Southwest Florida sun. For outdoor kitchens we specify granite, quartzite, or porcelain instead. Inside, the detail that matters most is overhang support: anything past about ten inches of unsupported stone needs steel, and a Naples island built for counter seating usually exceeds that.",
    "faqs": [
      {
        "q": "Quartz or granite?",
        "a": "Quartz needs no sealing and looks more uniform. Granite and quartzite tolerate heat better and are the correct choice outdoors. Indoors it is mostly an appearance decision."
      },
      {
        "q": "How long between template and install?",
        "a": "Usually one to two weeks for fabrication. The kitchen is without counters during that window, which is normal and worth planning around."
      }
    ],
    "related": [
      "countertop-installation",
      "cabinet-installation-refacing",
      "kitchen-remodeling",
      "backsplash-installation"
    ]
  },
  {
    "slug": "backsplash-installation",
    "name": "Backsplash Installation",
    "category": "Kitchen Remodeling",
    "title": "Backsplash Installation in Naples, FL | Clever Builders LLC",
    "metaDescription": "Kitchen and bath backsplash installation in Naples and Collier County. Tile, mosaic, and full-height slab. Call (239) 200-1991.",
    "intro": "A backsplash is a small area where every cut sits at eye level, which is why it rewards careful layout far more than expensive tile. Clever Builders installs backsplashes throughout Naples in tile, mosaic, and full-height stone, planning the layout around outlets and the range rather than starting in a corner and hoping.",
    "includes": [
      "Tile, mosaic, glass, and natural stone",
      "Full-height slab backsplash in matching counter material",
      "Layout planned around outlets, range, and window trim",
      "Outlet box extension and cover coordination",
      "Edge trim or mitered returns at terminations",
      "Grout and sealing",
      "Removal of existing backsplash"
    ],
    "localHeading": "Lay out around the outlets, not the corner",
    "local": "The giveaway on a rushed backsplash is a row of cut tiles butting awkwardly into outlets, or a sliver cut at the most visible end of the run. We dry-lay the field first so the cuts land where they are least noticeable and the pattern stays centered on the range. In Naples kitchens with a window over the sink, the return into the jamb is the other detail worth getting right, since that is where the eye lands from the dining side.",
    "faqs": [
      {
        "q": "Can a backsplash go over existing tile?",
        "a": "Technically yes, but the added thickness usually fouls the outlets and the counter return. We almost always recommend removing the old tile first."
      },
      {
        "q": "Full-height slab or tile?",
        "a": "Slab reads seamless and is easier to clean, and it costs considerably more. Tile gives far more design range. Both work; it is a budget and look decision."
      }
    ],
    "related": [
      "quartz-countertops",
      "kitchen-remodeling",
      "tile-installation",
      "countertop-installation"
    ]
  },
  {
    "slug": "walk-in-shower",
    "name": "Walk-In Showers",
    "category": "Bathroom Remodeling",
    "title": "Walk-In Shower Installation in Naples, FL | Clever Builders LLC",
    "metaDescription": "Walk-in shower installation in Naples and Collier County. Low-threshold and curbless tile showers built to last. Call (239) 200-1991.",
    "intro": "A walk-in shower is the single most requested change in a Naples bathroom remodel. Clever Builders builds them as real tile showers, with a sloped pan, full waterproofing, and a threshold low enough to step over without thinking, or no threshold at all.",
    "includes": [
      "Sloped and waterproofed shower pan",
      "Low-threshold or fully curbless entry",
      "Tile walls, floor, niches, and bench",
      "Linear or center drain placement",
      "Frameless glass panel or door",
      "Hand-held shower on a slide bar",
      "Blocking for grab bars, installed or set for later"
    ],
    "localHeading": "Curbless means floor work, not just fixtures",
    "local": "A genuinely curbless shower needs the floor to drop where the shower sits, which on a Naples slab home means recessing the concrete rather than building the rest of the bathroom up. That decision is made before demolition, not after, because retrofitting it later means starting over. A low-threshold entry at an inch or two achieves most of the same benefit at a fraction of the work, and is what we recommend when the slab makes a true curbless build impractical.",
    "faqs": [
      {
        "q": "Do I need a door?",
        "a": "Not always. A fixed glass panel with a long enough wet area contains spray without a door, which is easier to clean and easier to walk through."
      },
      {
        "q": "How long does it take?",
        "a": "Two to three weeks. Mortar and waterproofing cure times cannot be compressed, and the glass is measured only after the tile is finished."
      }
    ],
    "related": [
      "tub-to-shower-conversion",
      "custom-showers",
      "bathroom-remodeling",
      "grab-bar-installation"
    ]
  },
  {
    "slug": "bathtub-replacement",
    "name": "Bathtub Replacement",
    "category": "Bathroom Remodeling",
    "title": "Bathtub Replacement in Naples, FL | Clever Builders LLC",
    "metaDescription": "Bathtub replacement and tub surround installation in Naples and Collier County. Call (239) 200-1991.",
    "intro": "Replacing a tub sounds like swapping a fixture and rarely is. The surround, the valve, and often the subfloor come into it once the old tub is out. Clever Builders replaces bathtubs across Naples and rebuilds the surround properly rather than caulking over whatever was behind the old one.",
    "includes": [
      "Removal and disposal of the existing tub",
      "New alcove, drop-in, or freestanding tub",
      "Valve and trim replacement via licensed plumbers",
      "Tile or solid surround",
      "Waterproofing behind the surround",
      "Subfloor repair where water has reached it",
      "Access panel for the drain where required"
    ],
    "localHeading": "What we find behind the old surround",
    "local": "On Naples homes built in the 1980s and 1990s, the wall behind a tub surround is frequently ordinary drywall with no waterproofing, and after thirty years of Florida humidity it is often soft at the bottom course. That is the real reason a tub swap takes longer than people expect. We open it, let it dry, and rebuild with moisture-resistant board and a proper membrane, because closing it back up damp just moves the repair a few years out.",
    "faqs": [
      {
        "q": "Should I replace the tub or convert to a shower?",
        "a": "If you never use the tub and nobody in the house bathes a small child, converting is usually the better value. Keeping one tub somewhere in the house is worth considering for resale."
      },
      {
        "q": "Can you install a freestanding tub?",
        "a": "Yes, though it usually requires relocating the drain and the filler, which on a slab home means concrete work. We price that separately so the choice is clear."
      }
    ],
    "related": [
      "tub-to-shower-conversion",
      "bathroom-remodeling",
      "walk-in-shower",
      "plumbing-upgrades"
    ]
  },
  {
    "slug": "house-painting",
    "name": "House Painting",
    "category": "Painting & Drywall",
    "title": "House Painting in Naples, FL | Clever Builders LLC",
    "metaDescription": "Interior and exterior house painting in Naples and Collier County, with coatings specified for sun and humidity. Call (239) 200-1991.",
    "intro": "Paint in Southwest Florida is a maintenance item, not a one-time decision. Sun, salt, and humidity work on a finish continuously. Clever Builders paints houses across Naples with the preparation and the coatings that decide whether you repaint in four years or in twelve.",
    "includes": [
      "Interior and exterior painting",
      "Pressure washing and surface preparation",
      "Stucco crack repair and patching before coating",
      "Caulking at windows, doors, and trim",
      "Primer where the substrate or color change requires it",
      "Elastomeric and acrylic coatings for stucco",
      "Trim, door, soffit, and fascia work"
    ],
    "localHeading": "Elastomeric is not automatically the answer",
    "local": "Elastomeric coatings are heavily marketed in Southwest Florida because they bridge hairline stucco cracks, and on the right wall they work well. On a wall that is holding moisture, they can trap it and blister, because the coating is far less permeable than the stucco beneath it. The deciding question is whether the wall is dry and why it cracked, which is worth answering before choosing the product. A west-facing Naples wall also takes a different beating than a shaded north elevation, and spending the better coating where the sun actually lands is cheaper than coating everything in it.",
    "faqs": [
      {
        "q": "How often should a Naples house be repainted?",
        "a": "Exterior stucco typically runs seven to twelve years depending on exposure and the coating used. West and south elevations go first."
      },
      {
        "q": "Do you paint occupied homes?",
        "a": "Yes. Interior work goes room by room with full masking and daily cleanup so the house stays livable."
      }
    ],
    "related": [
      "interior-painting",
      "drywall-installation-repair",
      "baseboard-trim-work",
      "waterproofing-mold-prevention"
    ]
  },
  {
    "slug": "popcorn-ceiling-removal",
    "name": "Popcorn Ceiling Removal",
    "category": "Painting & Drywall",
    "title": "Popcorn Ceiling Removal in Naples, FL | Clever Builders LLC",
    "metaDescription": "Popcorn ceiling removal and refinishing in Naples and Collier County, with asbestos testing on older homes. Call (239) 200-1991.",
    "intro": "Removing a popcorn ceiling is the fastest way to make a dated Naples house read current, and it is messier than almost anyone expects. Clever Builders removes and refinishes ceilings across Collier County with full containment, and tests before disturbing anything on an older home.",
    "includes": [
      "Asbestos testing on homes built before the 1980s",
      "Full floor, wall, and fixture containment",
      "Scraping and skim coating to a smooth finish",
      "Knockdown or orange peel texture if preferred",
      "Ceiling repair where the drywall is damaged",
      "Priming and two finish coats",
      "Debris removal and cleanup"
    ],
    "localHeading": "Test before you scrape",
    "local": "Popcorn texture applied before the early 1980s can contain asbestos, and Naples has a substantial stock of homes from exactly that era. Scraping it dry puts fibers into the air throughout the house. The test is inexpensive and fast, and we arrange it through a licensed testing firm before any work begins. If it comes back positive, removal becomes a licensed abatement job and we refer it out rather than handling it ourselves.",
    "faqs": [
      {
        "q": "How do I know if my ceiling has asbestos?",
        "a": "Age is the indicator, testing is the answer. Homes built before the early 1980s should be tested. We arrange it before scheduling the work."
      },
      {
        "q": "Smooth or new texture?",
        "a": "Smooth is the current preference in Naples and shows every imperfection, so it takes more skim coat. A light knockdown is more forgiving and still reads modern."
      }
    ],
    "related": [
      "drywall-installation-repair",
      "interior-painting",
      "house-painting",
      "baseboard-trim-work"
    ]
  },
  {
    "slug": "outdoor-shower",
    "name": "Outdoor Showers",
    "category": "Outdoor Living",
    "title": "Outdoor Shower Installation in Naples, FL | Clever Builders LLC",
    "metaDescription": "Outdoor shower construction in Naples and Collier County, built with marine-grade hardware for salt air. Call (239) 200-1991.",
    "intro": "An outdoor shower keeps sand and chlorine out of the house, which in a Naples home with light flooring pays for itself in wear. Clever Builders builds outdoor showers across Collier County with hot and cold supply, real drainage, and hardware chosen to survive the environment it sits in.",
    "includes": [
      "Hot and cold water supply via licensed plumbers",
      "Marine-grade stainless or solid brass fixtures",
      "Tile, stone, or composite wall finishes",
      "Privacy walls, screens, or enclosures",
      "Slip-resistant floor surface",
      "Drainage routed away from the foundation",
      "Accessible shutoff for the rare cold snap"
    ],
    "localHeading": "Chrome will not survive here",
    "local": "Standard chrome and builder-grade stainless pit within a season on a coastal Naples property. Marine-grade stainless or solid brass costs more up front and is the only thing that still looks right in year five. The second detail is drainage: water has to be carried decisively away from the slab edge, because an outdoor shower that puddles against the foundation will eventually find its way into the wall.",
    "faqs": [
      {
        "q": "Does it need hot water?",
        "a": "Not strictly, but nearly everyone wants it, and running the hot supply is far easier while the wall is open than adding it later."
      },
      {
        "q": "Do I need a permit?",
        "a": "Plumbing work requires one. We pull what the scope requires and handle the inspection."
      }
    ],
    "related": [
      "pool-bath",
      "patio-lanai-remodeling",
      "outdoor-kitchens",
      "plumbing-upgrades"
    ]
  },
  {
    "slug": "screen-enclosure",
    "name": "Screen & Lanai Enclosures",
    "category": "Outdoor Living",
    "title": "Screen & Lanai Enclosure Repair in Naples, FL | Clever Builders LLC",
    "metaDescription": "Lanai and pool cage screen enclosure repair, rescreening, and rebuilds in Naples and Collier County. Call (239) 200-1991.",
    "intro": "Screen enclosures are what make a Naples lanai usable, and they take the full force of every storm season. Clever Builders repairs, rescreens, and rebuilds lanai and pool cage enclosures across Collier County, coordinating the work alongside any other outdoor remodeling so it is sequenced correctly.",
    "includes": [
      "Rescreening panels or full enclosures",
      "Screen type selection, including no-see-um and pet-resistant mesh",
      "Frame repair and member replacement",
      "Fastener and anchor replacement",
      "Door and latch repair or replacement",
      "Kickplate installation",
      "Coordination with lanai and deck remodeling"
    ],
    "localHeading": "Rescreen after the other work, not before",
    "local": "The sequencing mistake we see most often is rescreening a Naples lanai and then deciding to retile the deck or add an outdoor kitchen, which means trades working inside fresh screen and almost always a repair afterward. Screen goes last. On materials, standard mesh is cheapest and no-see-um mesh is what most Collier County homeowners actually want given how close the evenings get, though it cuts airflow noticeably and should be a deliberate trade-off.",
    "faqs": [
      {
        "q": "Repair or replace the whole enclosure?",
        "a": "Individual panels and members are routinely replaceable. A frame with widespread corrosion at the anchors is usually past the point where piecemeal repair is economical."
      },
      {
        "q": "What screen should I choose?",
        "a": "Standard mesh for maximum airflow, no-see-um mesh if the evening bugs are the problem, pet mesh at ground level where a dog pushes on it."
      }
    ],
    "related": [
      "patio-lanai-remodeling",
      "outdoor-kitchens",
      "pool-bath",
      "hurricane-doors"
    ]
  },
  {
    "slug": "hurricane-doors",
    "name": "Hurricane Impact Doors",
    "category": "Impact Windows & Doors",
    "title": "Hurricane Impact Door Installation in Naples, FL | Clever Builders LLC",
    "metaDescription": "Impact-rated entry, french, and sliding door installation in Naples and Collier County, installed to product approval. Call (239) 200-1991.",
    "intro": "Doors are the largest openings in most Naples homes and the ones most likely to fail in a storm. Clever Builders installs impact-rated entry doors, french doors, and sliding glass doors across Collier County, permitted and installed to the manufacturer's product approval.",
    "includes": [
      "Impact-rated entry and french doors",
      "Impact sliding glass door replacement",
      "Permitting with product approval documentation",
      "Installation to the manufacturer's fastening schedule",
      "Flashing and waterproofing at the opening",
      "Threshold and sill pan detailing",
      "Stucco and interior trim repair after installation"
    ],
    "localHeading": "The sill pan is where doors leak",
    "local": "An impact door that passes its wind rating can still let water in, and in Naples the failure almost always happens at the sill rather than the glass. Wind-driven rain is pushed horizontally and upward at a threshold, so the sill pan and the end dams have to be installed before the door goes in. There is no way to add them afterward without pulling the door back out. That detail is invisible in a finished install and is the difference between a dry hallway and an annual callback.",
    "faqs": [
      {
        "q": "Do impact doors reduce insurance premiums?",
        "a": "Often, through wind mitigation credits, but you need the permit documentation and a wind mitigation inspection to claim them. Keep the paperwork we provide."
      },
      {
        "q": "Can I replace just the sliders?",
        "a": "Yes. Each opening is permitted and inspected on its own, so phased replacement is entirely workable."
      }
    ],
    "related": [
      "impact-windows",
      "patio-lanai-remodeling",
      "screen-enclosure",
      "room-additions"
    ]
  },
  {
    "slug": "remodeling-contractor",
    "name": "Remodeling Contractor",
    "category": "Home Additions & Conversions",
    "title": "Remodeling Contractor in Naples, FL | Clever Builders LLC",
    "metaDescription": "Licensed remodeling contractor serving Naples and Collier County. One contract, one schedule, one point of responsibility. Call (239) 200-1991.",
    "intro": "Most remodeling problems are not craft problems, they are coordination problems: tile sets before the plumber reroughs, counters template against cabinets that were never leveled, nobody pulled the permit. Clever Builders works as the remodeling contractor on Naples projects, carrying the permit, the schedule, and the subcontractors under one contract.",
    "includes": [
      "Single contract covering the full scope",
      "Collier County permitting and inspection management",
      "Scheduling and supervision of all subcontractors",
      "Licensed electrical and plumbing subcontractors",
      "Written scope and fixed pricing before work starts",
      "Daily site protection and cleanup",
      "Punch list completion and final walkthrough"
    ],
    "localHeading": "Why owner-builder goes wrong here",
    "local": "Homeowners in Naples sometimes pull an owner-builder permit to save the contractor's margin, and the usual outcome is not a cost overrun but a schedule collapse. Trades will not wait on each other for someone who cannot hold them to a sequence, and in a seasonal market the good subs simply move to the next job rather than come back. The other recurring issue is condo and HOA paperwork, where association review runs on its own calendar regardless of your construction schedule.",
    "faqs": [
      {
        "q": "Do you take small projects?",
        "a": "We take whole rooms and up. For sub-$5,000 handyman work you are better served by a handyman, and we will say so rather than pad a quote."
      },
      {
        "q": "How do you price?",
        "a": "A written fixed scope and price after walking the project, not a range over the phone. Changes are priced in writing before they are made."
      }
    ],
    "related": [
      "whole-home-remodeling",
      "kitchen-remodeling",
      "bathroom-remodeling",
      "condo-remodeling"
    ]
  }
]

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}

export function servicesByCategory(): { category: string; items: Service[] }[] {
  return SERVICE_CATEGORIES.map((category) => ({
    category,
    items: services.filter((s) => s.category === category),
  }))
}
