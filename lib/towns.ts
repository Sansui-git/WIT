/**
 * =============================================================================
 *  TOWN PAGES — one page per community at /service-areas/<slug>
 * =============================================================================
 *  Each town below gets its own page, built from this file.
 *
 *  Rules for this content (same as the rest of the site):
 *   - Only say things that are true. No invented job counts, customer names,
 *     reviews, or "we have installed X tubs in this town" claims.
 *   - Each town's wording is written for that town, not copied with the name
 *     swapped. Google ignores pages that are the same text with a new name.
 *   - When you have a real finished job in a town, add it here: a real photo
 *     and a sentence about the work make these pages much stronger.
 *
 *  To add a town: copy one block, change the slug, name and wording, and add
 *  the town's name to `serviceAreas` in lib/site.ts if it is not there yet.
 * =============================================================================
 */

export interface Town {
  /** URL part, e.g. "sherwood-park" gives /service-areas/sherwood-park */
  slug: string;
  name: string;
  /** One line under the page title. */
  intro: string;
  /** Short text for Google's result snippet (about 150 characters). */
  metaDescription: string;
  /** Where the town is and how we serve it. Two short paragraphs. */
  about: string[];
  /** What homes here are usually like, and what that means for a bathroom. */
  homesHeading: string;
  homes: string[];
  /** Neighbourhoods and parts of town named on the page. */
  neighbourhoods: string[];
  /** How the free in-home visit works for this town. */
  visit: string;
  /** Nearby communities also served from here. */
  nearby: string[];
  /** Questions people in this town ask. Shown on the page and given to Google. */
  faqs: { question: string; answer: string }[];
}

export const towns: Town[] = [
  // ---------------------------------------------------------------------------
  {
    slug: "edmonton",
    name: "Edmonton",
    intro:
      "Walk-in bathtubs, walk-in showers, and tub-to-shower conversions, supplied and installed in Edmonton homes by a local Alberta company.",
    metaDescription:
      "Walk-in tubs and walk-in showers installed in Edmonton homes. Free in-home consultation, clear written quote, and help with Alberta funding programs.",
    about: [
      "Edmonton is home base for us. We visit homes in every part of the city, from the older central neighbourhoods to the newer communities on the south and west sides, and everything is handled by one local company: the visit, the written quote, the installation, and the support afterward.",
      "If bathing has started to feel risky for you or for a parent, the first step is simple. We come to the house, look at the bathroom, and talk through what would make it safer. There is no charge for the visit and no pressure to decide.",
    ],
    homesHeading: "What we see in Edmonton bathrooms",
    homes: [
      "Many Edmonton neighbourhoods are full of bungalows and bi-levels built from the 1950s through the 1970s. Most have one main bathroom with a standard five-foot bathtub set between three walls. That is the easiest kind of bathroom to upgrade: a walk-in tub or a walk-in shower can usually go in the same space, without moving walls.",
      "In a bi-level, the main bathroom is up a half flight of stairs, and in many older bungalows the bathroom door is narrow. We look at both during the visit, because how you get to the bathroom matters as much as the tub itself.",
      "Condos and apartments are welcome too. Buildings often have their own rules about renovation work and water shut-offs, so we help you check what your building needs before anything is booked.",
    ],
    neighbourhoods: [
      "Mill Woods",
      "Riverbend",
      "Terwillegar",
      "Castle Downs",
      "Clareview",
      "Bonnie Doon",
      "Westmount",
      "Glenora",
      "Capilano",
      "Londonderry",
      "Jasper Place",
      "Windermere",
    ],
    visit:
      "We are based in the Edmonton area, so visits in the city are usually easy to arrange on a weekday, with Saturdays available by appointment.",
    nearby: ["St. Albert", "Sherwood Park", "Beaumont", "Fort Saskatchewan"],
    faqs: [
      {
        question: "Do you install walk-in tubs everywhere in Edmonton?",
        answer:
          "Yes. We serve every part of Edmonton, north and south of the river, including the older central neighbourhoods and the newer communities at the edges of the city. If you are not sure whether we come to you, call us and we will tell you right away.",
      },
      {
        question: "Will a walk-in tub fit in an older Edmonton bungalow?",
        answer:
          "In most cases, yes. Many older Edmonton homes have a standard five-foot bathtub, and several walk-in tubs are made to fit that same space. We measure the bathroom, the doorway, and the route into the house during the free in-home visit, so you know for certain before any work is booked.",
      },
      {
        question: "Can you install a walk-in tub or shower in an Edmonton condo?",
        answer:
          "Often, yes. Condo buildings usually have rules about renovation hours, elevator bookings, and shutting off water, and some need approval from the condo board. We help you find out what your building requires and plan the work around it.",
      },
      {
        question: "Is there funding for Edmonton seniors who need a safer bathroom?",
        answer:
          "There can be. Alberta's Seniors Home Adaptation and Repair Program (SHARP) offers eligible seniors a low-interest home-equity loan with no monthly payments, and the federal Home Accessibility Tax Credit can return up to $3,000 at tax time. Our Financing & Funding page explains each program, and we can help you see which may apply to you.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "sherwood-park",
    name: "Sherwood Park",
    intro:
      "Walk-in bathtubs and walk-in showers for homes in Sherwood Park and across Strathcona County, installed by a local Alberta company.",
    metaDescription:
      "Walk-in tubs and walk-in showers for Sherwood Park and Strathcona County homes. Free in-home visit, clear written quote, help with Alberta funding.",
    about: [
      "Sherwood Park sits right on Edmonton's east side, so it is one of the communities we visit most easily. We serve the whole hamlet as well as the acreages and smaller communities of Strathcona County around it.",
      "Many people here have lived in the same house for decades and want to stay in it. A bathroom that is safe to use on your own is often the change that makes that possible, and it is the kind of work we do every day.",
    ],
    homesHeading: "Homes in Sherwood Park and the county",
    homes: [
      "The older parts of Sherwood Park were built in the 1960s and 1970s, with bungalows, bi-levels, and split-levels that usually have a standard bathtub in the main bathroom. Those tubs can normally be replaced with a walk-in tub or a walk-in shower in the same space.",
      "Newer homes often have a larger ensuite with a deep soaker tub that has become hard to climb into, or a separate tub and shower. Either can be changed for something safer, and we will show you the options that suit the room.",
      "On an acreage, your water may come from a well or a cistern. A walk-in tub uses more hot water than an ordinary bath, so during the visit we look at your hot water tank and your water supply and tell you plainly whether a tub or a shower makes more sense.",
    ],
    neighbourhoods: [
      "Sherwood Heights",
      "Brentwood",
      "Glen Allan",
      "Mills Haven",
      "Woodbridge Farms",
      "Nottingham",
      "Clarkdale Meadows",
      "Summerwood",
      "Ardrossan",
      "Rural Strathcona County",
    ],
    visit:
      "Sherwood Park is a short drive for us, so in-home visits are usually easy to book on a weekday, with Saturdays available by appointment.",
    nearby: ["Edmonton", "Ardrossan", "Fort Saskatchewan", "Beaumont"],
    faqs: [
      {
        question: "Do you serve acreages in Strathcona County, or only Sherwood Park?",
        answer:
          "Both. We visit homes in Sherwood Park and on acreages and in smaller communities across Strathcona County, including Ardrossan. If you are outside the hamlet, call us with your location and we will confirm.",
      },
      {
        question: "My home is on a well or cistern. Can I still have a walk-in tub?",
        answer:
          "Often you can, but it is worth checking first. A walk-in tub uses more hot water than a regular bath, so we look at the size of your hot water tank and your water supply during the free visit. If a tub is not a good fit, a walk-in shower uses much less water and gives you the same safe, low entry.",
      },
      {
        question: "Can my large soaker tub be replaced with something safer?",
        answer:
          "Yes. A deep soaker tub is one of the hardest tubs to get in and out of. It can usually be replaced with a walk-in tub, which keeps the warm soak but adds a door and a seat, or with a walk-in shower that has a low or level entry.",
      },
      {
        question: "Are Sherwood Park seniors eligible for Alberta's SHARP loan?",
        answer:
          "SHARP is a provincial program, so it is open to eligible seniors anywhere in Alberta, including Sherwood Park and Strathcona County. It offers a low-interest home-equity loan with no monthly payments, and it lists bathroom projects and walk-in tubs among its examples. Our Financing & Funding page has the details.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "st-albert",
    name: "St. Albert",
    intro:
      "Walk-in bathtubs, walk-in showers, and tub-to-shower conversions for St. Albert homes, with a free in-home visit and a clear written quote.",
    metaDescription:
      "Walk-in tubs and walk-in showers installed in St. Albert. Free in-home consultation, clear written quote, and help with Alberta seniors funding.",
    about: [
      "St. Albert borders Edmonton on the northwest, and we are there regularly. We serve the whole city, from the established neighbourhoods near the Sturgeon River to the newer areas in the north.",
      "A lot of St. Albert families are helping a parent stay in the home they raised their children in. If that is you, we are glad to meet with you and your parent together, answer every question, and leave you with a written quote to think over in your own time.",
    ],
    homesHeading: "Homes in St. Albert",
    homes: [
      "St. Albert grew quickly from the 1960s through the 1980s, and many of its homes are bungalows, bi-levels, and two-storeys from those years. The main bathroom usually has a standard five-foot tub, which can be replaced with a walk-in tub or a walk-in shower without rebuilding the room.",
      "In a two-storey house, the only full bathroom is often upstairs. We look at the stairs and the route to the bathroom as part of the visit. Sometimes the better answer is a safer bathroom on the main floor, and we will say so if that is what we see.",
      "For adult-living condos and bungalow villas, we help you check the building's renovation rules before any work is planned.",
    ],
    neighbourhoods: [
      "Grandin",
      "Braeside",
      "Sturgeon Heights",
      "Akinsdale",
      "Forest Lawn",
      "Lacombe Park",
      "Woodlands",
      "Deer Ridge",
      "Erin Ridge",
      "Heritage Lakes",
    ],
    visit:
      "St. Albert is close to us, so in-home visits are usually easy to arrange on a weekday, with Saturdays available by appointment.",
    nearby: ["Edmonton", "Morinville", "Gibbons", "Spruce Grove"],
    faqs: [
      {
        question: "Can you meet with me and my parent together in St. Albert?",
        answer:
          "Yes, and we encourage it. Many of our visits include an adult son or daughter. We explain everything to both of you in plain language, and nobody is asked to decide on the day.",
      },
      {
        question: "The only full bathroom is upstairs. Can you still help?",
        answer:
          "Usually, yes. We look at the stairs and how you reach the bathroom, then talk through the options. That may be a walk-in tub or shower upstairs, or changing a main-floor bathroom so that everything you need is on one level.",
      },
      {
        question: "How long will my bathroom be out of use?",
        answer:
          "It depends on the bathroom and what is being installed, so we do not give a single number for every home. After the in-home visit we tell you how long your installation should take, before you agree to anything, so you can plan around it.",
      },
      {
        question: "Does the Home Accessibility Tax Credit apply in St. Albert?",
        answer:
          "Yes. It is a federal tax credit, so it applies anywhere in Canada. People 65 or older, or eligible for the disability tax credit, can claim up to $20,000 of eligible renovation costs a year, worth up to $3,000 back on their taxes. A walk-in tub or shower that reduces the risk of a fall is the kind of work it is meant for.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "spruce-grove",
    name: "Spruce Grove",
    intro:
      "Walk-in bathtubs and walk-in showers for homes in Spruce Grove, Stony Plain, and Parkland County, installed by a local Alberta company.",
    metaDescription:
      "Walk-in tubs and walk-in showers for Spruce Grove, Stony Plain and Parkland County homes. Free in-home visit and help with Alberta funding programs.",
    about: [
      "Spruce Grove is a short drive west of Edmonton along Highway 16A. We serve the city itself, Stony Plain next door, and the acreages and lake properties of Parkland County.",
      "You do not need to come into Edmonton for anything. We bring the measuring tape, the options, and the answers to your kitchen table, and you receive a written quote for your own bathroom.",
    ],
    homesHeading: "Homes in Spruce Grove and Parkland County",
    homes: [
      "Much of Spruce Grove was built from the 1970s onward, so many homes have a standard bathtub in the main bathroom and a second bathroom or ensuite. A standard tub can usually be replaced with a walk-in tub or a walk-in shower in the same space.",
      "If your home has two bathrooms, it is worth thinking about which one to change. We often suggest the one closest to the bedroom you use, with the fewest steps to reach it at night.",
      "On an acreage or at the lake, water often comes from a well or a cistern. Because a walk-in tub uses more hot water than a regular bath, we check your hot water tank and water supply during the visit and give you a straight answer about what will work.",
    ],
    neighbourhoods: [
      "Brookwood",
      "Woodhaven",
      "Millgrove",
      "Linkside",
      "Harvest Ridge",
      "Spruce Ridge",
      "Stony Plain",
      "Acheson",
      "Parkland County acreages",
    ],
    visit:
      "We book Spruce Grove, Stony Plain, and Parkland County visits by appointment, usually on a weekday, with Saturdays available on request.",
    nearby: ["Stony Plain", "Acheson", "Edmonton", "St. Albert"],
    faqs: [
      {
        question: "Do you serve Stony Plain and Parkland County as well as Spruce Grove?",
        answer:
          "Yes. We visit homes in Spruce Grove, Stony Plain, and across Parkland County, including acreages. Call us with your location and we will confirm.",
      },
      {
        question: "Is there a charge for coming out to Spruce Grove?",
        answer:
          "No. The in-home consultation is free, wherever you are in our service area. We look at your bathroom, measure, answer your questions, and give you a written quote with no obligation.",
      },
      {
        question: "We have two bathrooms. Which one should get the walk-in tub or shower?",
        answer:
          "Usually the one you can reach most easily from your bedroom, with the fewest steps on the way. We look at both during the visit and tell you which is the simpler and safer one to change.",
      },
      {
        question: "Can a walk-in shower go where my bathtub is now?",
        answer:
          "In most bathrooms, yes. This is called a tub-to-shower conversion. We take out the old bathtub and build a walk-in shower in the same space, with a low or level entry, a seat, grab bars, and a handheld shower.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "leduc",
    name: "Leduc",
    intro:
      "Walk-in bathtubs and walk-in showers for homes in Leduc and the communities around it, with a free in-home visit and a clear written quote.",
    metaDescription:
      "Walk-in tubs and walk-in showers installed in Leduc, Beaumont, Nisku, Devon and Calmar. Free in-home visit, written quote, help with Alberta funding.",
    about: [
      "Leduc is straight south of Edmonton on Highway 2, beside the airport. We serve the city and its neighbours: Beaumont, Nisku, Devon, Calmar, and the farms and acreages of Leduc County.",
      "Whether you are planning ahead or a fall has already given the family a scare, we can come out, look at the bathroom, and explain what would make it safer, in plain language and at your pace.",
    ],
    homesHeading: "Homes in Leduc",
    homes: [
      "Leduc's older neighbourhoods have bungalows and bi-levels with a standard bathtub in the main bathroom. These are usually simple to upgrade: a walk-in tub or a walk-in shower can go where the old tub is now.",
      "The newer areas on the south and west sides have more two-storey homes, where the full bathrooms are upstairs. We look at the stairs and the route to the bathroom during the visit, and we will tell you honestly if a main-floor option would serve you better.",
      "On farms and acreages in Leduc County, we also check the hot water tank and the water supply, since a walk-in tub uses more hot water than a regular bath.",
    ],
    neighbourhoods: [
      "Corinthia Park",
      "Willow Park",
      "Caledonia Park",
      "South Park",
      "Meadowview Park",
      "Windrose",
      "Bridgeport",
      "Southfork",
      "Nisku",
      "Leduc County",
    ],
    visit:
      "We book Leduc-area visits by appointment, usually on a weekday, with Saturdays available on request.",
    nearby: ["Beaumont", "Nisku", "Devon", "Calmar", "Edmonton"],
    faqs: [
      {
        question: "Do you serve Beaumont, Devon, and Calmar too?",
        answer:
          "Yes. Along with Leduc we visit homes in Beaumont, Nisku, Devon, Calmar, and rural Leduc County. If you are nearby and not sure, call us and we will confirm.",
      },
      {
        question: "My parent lives in Leduc and I live elsewhere. Can you keep me informed?",
        answer:
          "Yes. With your parent's permission we are happy to include you by phone during the visit, and to send the written quote to both of you, so the family can decide together.",
      },
      {
        question: "Does a walk-in tub need a bigger hot water tank?",
        answer:
          "Sometimes. A walk-in tub holds more water than a regular bath, so the size of your hot water tank matters. We check it during the free in-home visit and tell you before you agree to anything whether your current tank will do the job.",
      },
      {
        question: "Can Leduc seniors use the RAMP grant for a bathroom?",
        answer:
          "RAMP is an Alberta grant for lower-income people who use a wheelchair, seniors who use a four-wheel walker on an ongoing basis, or people with certain progressive conditions. It is open across the province, including Leduc, but bathroom work is decided case by case. The program asks for two contractor quotes, and we are happy to provide one.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "camrose",
    name: "Camrose",
    intro:
      "Walk-in bathtubs and walk-in showers for homes in Camrose, with a free in-home visit booked by appointment.",
    metaDescription:
      "Walk-in tubs and walk-in showers for Camrose homes. Free in-home visit by appointment, clear written quote, and help with Alberta seniors funding.",
    about: [
      "Camrose is about an hour southeast of Edmonton, and it has long been a place where people choose to retire. Many homeowners here want the same thing: to keep living comfortably in their own home, without worrying about a fall in the bathroom.",
      "We make the drive for a free in-home visit, so you do not need to travel or send photos. We look at your bathroom in person, measure, and leave you with a written quote.",
    ],
    homesHeading: "Homes in Camrose",
    homes: [
      "Camrose has a wide mix of homes: older houses near the centre of town, bungalows from the 1960s and 1970s, and newer adult-living bungalows and condos. Most main bathrooms have a standard bathtub that can be replaced with a walk-in tub or a walk-in shower in the same space.",
      "In an adult-living community or a condo, there may be rules about renovation work. We help you check what your building or association needs before anything is booked.",
      "If you have already moved the bedroom to the main floor, tell us. It helps us work out which bathroom is the right one to change.",
    ],
    neighbourhoods: [
      "Downtown Camrose",
      "Augustana",
      "Duggan Park",
      "Valleyview",
      "Century Meadows",
      "Victoria Park",
      "Camrose County",
    ],
    visit:
      "Camrose is a longer drive for us, so visits there are booked by appointment. Call us and we will find a day that suits you.",
    nearby: ["Leduc", "Beaumont", "Edmonton"],
    faqs: [
      {
        question: "Do you really come all the way to Camrose?",
        answer:
          "Yes. Camrose is part of our service area. Because it is about an hour from Edmonton, we book Camrose visits by appointment. Call us and we will find a day that suits you.",
      },
      {
        question: "Is the in-home visit still free in Camrose?",
        answer:
          "Yes. The consultation is free and there is no obligation. We look at your bathroom, measure, answer your questions, and give you a written quote.",
      },
      {
        question: "Who do I call if I need help after the installation?",
        answer:
          "You call us directly, at the same number. We stand behind our work, and if you have a question or a concern after your installation, we will help.",
      },
      {
        question: "Can Camrose seniors apply for Alberta's SHARP loan?",
        answer:
          "Yes. SHARP is a provincial program, open to eligible seniors anywhere in Alberta. It is a low-interest home-equity loan of up to $40,000 with no monthly payments, and it lists bathroom projects and walk-in tubs among its examples. Our Financing & Funding page explains who qualifies.",
      },
    ],
  },
];

/** Look up a town by its URL part. */
export function getTown(slug: string): Town | undefined {
  return towns.find((t) => t.slug === slug);
}

/** The page address for a community name, or undefined if it has no page. */
export function townHref(name: string): string | undefined {
  const town = towns.find((t) => t.name === name);
  return town ? `/service-areas/${town.slug}` : undefined;
}
