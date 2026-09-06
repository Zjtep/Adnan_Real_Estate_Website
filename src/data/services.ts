// Draft service-page content — written in Adnan's voice, modelled on the
// existing area and guide copy. No unverified figures. Adnan should review and
// adjust the specifics (programs, percentages, local detail) before publish.

export interface ServiceSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceLink {
  label: string;
  href: string;
}

export interface ServicePage {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  heroSubtitle: string;
  heroImage: string;
  serviceType: string;
  intro: string;
  sections: ServiceSection[];
  faqs: ServiceFAQ[];
  relatedLinks: ServiceLink[];
}

export const servicePages: ServicePage[] = [
  {
    slug: 'first-time-buyers',
    name: 'First-Time Buyers',
    metaTitle: 'First-Time Home Buyer Agent in Cambridge, Ontario | Adnan Khan',
    metaDescription:
      'Buying your first home in Cambridge or the Waterloo Region? Adnan Khan walks first-time buyers through budgeting, programs, offers and closing, one step at a time.',
    eyebrow: 'For First-Time Buyers',
    h1: 'Buying Your First Home in the Waterloo Region',
    heroSubtitle:
      'A clear, unhurried process for first-time buyers in Cambridge and across the Waterloo Region.',
    heroImage: '/images/myidealrealtor__1749596416_3652201906556217702_8288248211.jpg',
    serviceType: 'First-time home buyer representation',
    intro:
      "Buying your first home comes with a stack of questions nobody hands you a list for. This page covers how I work with first-time buyers in Cambridge and the Waterloo Region, from the first conversation to the day you get the keys, so you know what the process looks like before you start.",
    sections: [
      {
        heading: 'Start With the Numbers, Not the Listings',
        paragraphs: [
          "The first conversation I have with a first-time buyer is almost never about a specific house. It's about what you can actually carry comfortably each month, which is usually a different number than the one a lender will approve you for. A mortgage pre-approval is the right starting point: it tells you your ceiling, locks a rate for a set window, and makes your offer credible when you do find the right place. If you don't already have a mortgage professional, I can point you to a few brokers I've worked with.",
          "It also helps to know the costs that sit on top of the purchase price before they surprise you. Land transfer tax, legal fees, a home inspection, title insurance, and moving costs all land around closing, and condos add a status certificate review. I'll walk through a full breakdown for your price range during our first meeting so the budget you're shopping with is the real one.",
        ],
      },
      {
        heading: 'What Your Budget Actually Buys in Cambridge',
        paragraphs: [
          "Cambridge isn't one market. It came together from three older towns, Galt, Preston, and Hespeler, and each core has its own character and price pattern, with a ring of newer subdivisions around the edges. A character home near the Grand River in Galt and a newer townhome further out can sit at similar prices for very different reasons, and knowing which trade-off you're making, older charm with more upkeep versus newer construction with fewer surprises, narrows the search quickly.",
          "Once I know your budget and what matters most to you, I can tell you fairly fast which neighbourhoods and property types are realistically in range, and which ones aren't, so you're not spending weekends touring homes that were never going to work.",
        ],
      },
      {
        heading: 'Programs Worth Knowing About',
        paragraphs: [
          "There are a few programs aimed specifically at first-time buyers in Ontario, and you may be eligible for one or more of them depending on your situation:",
          "The exact rules, limits, and eligibility for these change over time, so confirm the current details with your mortgage professional or accountant before you count on any of them. I can flag which ones tend to apply to buyers in your position, but the numbers should come from someone licensed to give that advice.",
        ],
        list: [
          "The Ontario land transfer tax refund for first-time buyers, which can offset part or all of the provincial land transfer tax.",
          "The federal Home Buyers' Plan, which lets eligible first-time buyers withdraw from an RRSP toward a down payment.",
          "The First Home Savings Account (FHSA), a registered account for saving toward a first home with tax advantages.",
        ],
      },
      {
        heading: 'The Offer, Without the Panic',
        paragraphs: [
          "When you find the right place, we put together an offer that protects you: usually a financing condition, a home inspection condition, and, for a condo, a condition to review the status certificate. We talk through the deposit, the closing date, and where the price should land based on recent comparable sales, not asking prices.",
          "In a competitive situation there's real pressure to drop conditions or stretch the number. I'll tell you honestly what I think the house is worth and what the risk is if we push, and I would rather lose a house than watch you overpay for one or waive a protection you needed.",
        ],
      },
      {
        heading: "After You're Under Contract",
        paragraphs: [
          "Once your offer is accepted, there's a short, busy stretch: the inspection happens, your lender finalizes the financing, your lawyer handles the title and paperwork, and we do a walkthrough before closing to confirm the home is in the condition you agreed to. I stay in the loop on all of it and coordinate with the other side so nothing slips.",
          "I also work alongside a full team at Shaw Realty Group, Brokerage, coordinators and support staff, which means the details between acceptance and keys get handled properly rather than squeezed in around showings.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need to be pre-approved before we start looking?',
        answer:
          "It's not required to have the first conversation, but a mortgage pre-approval tells you your real budget and makes your offer more competitive once you find the right home. If you don't have a mortgage professional, Adnan can refer you to a few he's worked with.",
      },
      {
        question: 'How much do I really need upfront?',
        answer:
          'In Canada, the minimum down payment depends on the purchase price and generally ranges from 5% to 20%. On top of that, budget for land transfer tax, legal fees, a home inspection, title insurance, and moving costs. Adnan will walk through a full breakdown for your price range.',
      },
      {
        question: 'What first-time buyer programs apply in Ontario?',
        answer:
          "Depending on your situation you may be eligible for the Ontario first-time buyer land transfer tax refund, the federal Home Buyers' Plan (RRSP withdrawal), or a First Home Savings Account. The rules change, so confirm current eligibility and limits with your mortgage professional or accountant.",
      },
      {
        question: 'How long does it take from first showing to closing?',
        answer:
          'It varies with how quickly you find the right home and how your financing is structured. Once you know what you want, offers to closing often run 30 to 90 days. Adnan will give you a realistic timeline for your specific search.',
      },
      {
        question: "I'm moving to the area from somewhere else, can you still help?",
        answer:
          'Yes. Adnan regularly works with buyers relocating to Cambridge and the Waterloo Region and can coordinate virtual tours, video walkthroughs, and remote consultations.',
      },
      {
        question: 'Is there any cost to talk with you first?',
        answer:
          "No. An initial conversation is free and no-obligation, whether you're months away from buying or ready to start touring.",
      },
    ],
    relatedLinks: [
      { label: 'How Adnan works with buyers', href: '/buyers' },
      { label: 'Cambridge area guide', href: '/areas/cambridge' },
      {
        label: "First-time buyer's guide to Cambridge",
        href: '/blog/first-time-home-buyer-guide-cambridge-ontario',
      },
      { label: 'Get in touch', href: '/contact' },
    ],
  },
  {
    slug: 'investors',
    name: 'Investors',
    metaTitle: 'Investment Property Realtor in Cambridge, Ontario | Adnan Khan',
    metaDescription:
      'Buying a rental or investment property in Cambridge or the Waterloo Region? Adnan Khan helps investors run the numbers, check unit legality, and build a portfolio.',
    eyebrow: 'For Investors',
    h1: 'Investment Property in Cambridge and the Waterloo Region',
    heroSubtitle:
      'Representation for rental and investment buyers, focused on the numbers, the tenant pool, and the exit.',
    heroImage: '/images/myidealrealtor__1749596416_3652201906421933613_8288248211.jpg',
    serviceType: 'Real estate investment property representation',
    intro:
      "I work with investors as well as people buying a home to live in, and they're different jobs. An investment purchase lives or dies on the numbers, the tenant pool, and how you eventually get out, not on whether the kitchen photographs well. This page covers how I approach investment property in Cambridge and the Waterloo Region.",
    sections: [
      {
        heading: 'Why the Waterloo Region for a Rental',
        paragraphs: [
          "The Waterloo Region has a few things working in a landlord's favour: two universities in Waterloo that keep student rental demand steady, a technology employment base, direct Highway 401 access to the GTA, and prices that have historically sat below Toronto's. Within the region, Cambridge often offers better entry pricing than Kitchener-Waterloo for a comparable property.",
          "None of that makes any single purchase a good investment on its own. It's the backdrop, and the specific deal still has to work on its own numbers.",
        ],
      },
      {
        heading: 'The Numbers I Run Before You Offer',
        paragraphs: [
          "Before you make an offer on a rental, we work through the real operating picture, not just the list price versus a rent estimate:",
          "If a deal only works when every assumption goes right, low vacancy, no major repairs, rents at the top of the range, it isn't really a deal. I'd rather tell you that early than help you into it.",
        ],
        list: [
          'Purchase price against actual comparable rents in that neighbourhood, not optimistic ones.',
          'Cash flow after mortgage, property tax, insurance, utilities you cover, and condo fees if any.',
          'A vacancy and turnover allowance, and a maintenance and capital reserve.',
          'Property management cost if you plan to use one, or a realistic value on your own time if you self-manage.',
          'What the property is likely worth to the next buyer, and who that buyer is.',
        ],
      },
      {
        heading: 'Property Types and What They Attract',
        paragraphs: [
          "Student rentals near the Waterloo campuses tend to show a higher gross yield but come with more turnover, more wear, and municipal licensing rules to follow. Legal duplexes and homes with a second self-contained unit spread your risk across two tenancies. Single-family homes in established family neighbourhoods usually yield less but attract longer, steadier tenancies. Condos and townhomes cut down on maintenance but the monthly fees take a bite out of the margin.",
          "Which of these fits depends on how hands-on you want to be and how you're financing the purchase. We figure that out before we start looking, not after.",
        ],
      },
      {
        heading: 'Make Sure the Second Unit Is Actually Legal',
        paragraphs: [
          "A lot of properties are advertised with an \"in-law suite\" or a basement apartment that has \"been rented for years.\" That is not the same as a legal unit. Ontario now allows additional residential units on many properties, but the unit still has to meet the Ontario Building Code and Fire Code, and in many municipalities it has to be registered or licensed.",
          "Before you count rental income from a second unit, I want to know whether it's legal, whether it can be made legal, and what that would cost. An illegal unit is a financing problem, an insurance problem, and a liability problem, not just a paperwork detail.",
        ],
      },
      {
        heading: 'Purchase Plus Improvements',
        paragraphs: [
          "If a property needs work, whether that's adding a legal second unit or updating a tired house, a purchase plus improvements mortgage can fold the renovation cost into the mortgage based on the home's value after the work is done, rather than making you pay for it separately in cash.",
          "It has rules: the work has to be quoted up front, funds are released after it's completed and inspected, and there are limits on how much you can add. Your mortgage broker sets the exact terms; my role is to spot the properties where this approach actually makes sense and help you plan the scope.",
        ],
      },
      {
        heading: 'Managing It, or Not',
        paragraphs: [
          "You can self-manage or hire a property manager. A manager typically charges a percentage of collected rent plus a placement fee for finding tenants, and takes over screening, maintenance calls, and rent collection. Self-managing keeps that cost but it's a real job, especially with student turnover.",
          "Either way, plan around Ontario's Residential Tenancies Act and the realities of the Landlord and Tenant Board: rent increase limits, the process and timelines for ending a tenancy, and how long disputes can take. Going in with clear expectations there prevents most of the surprises new landlords run into.",
        ],
      },
      {
        heading: 'Building a Portfolio Over Time',
        paragraphs: [
          "Most investors I work with don't buy everything at once. They buy one property, let it season, refinance to pull equity back out, and use that toward the next one. That works better when you're dealing with one agent who already knows what you own, what your financing looks like, and what you're trying to build, so opportunities get filtered before they reach you.",
          "On the sale side, remember that Canada has no like-kind exchange: selling a rental is a taxable event, and the principal residence exemption doesn't cover investment property. Loop in your accountant before you sell so the tax isn't a surprise.",
        ],
      },
      {
        heading: "You're Working With a Team",
        paragraphs: [
          "Turning a unit over, coordinating a renovation, or getting a property rent-ready is easier with support behind it. I work alongside a full team at Shaw Realty Group, Brokerage, including coordinators and trades contacts, so the practical side of getting a property producing income doesn't fall entirely on you.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Cambridge or Kitchener-Waterloo better for a first rental?',
        answer:
          "It depends on your budget and strategy. Cambridge often has a lower entry price for a comparable property, while areas near the Waterloo campuses have stronger student-rental demand and higher turnover. Adnan will help you weigh the two against what you're trying to achieve.",
      },
      {
        question: 'What kind of return should I expect?',
        answer:
          "There's no standard number, and anyone who quotes you one without seeing the property is guessing. Returns depend on purchase price, financing, rent, vacancy, and how much work the property needs. Adnan runs the actual numbers with you before you make an offer.",
      },
      {
        question: 'How do I know a basement apartment is legal?',
        answer:
          "\"Rented for years\" doesn't mean legal. A second unit has to meet the Ontario Building Code and Fire Code, and often has to be registered or licensed with the municipality. Adnan helps you check the status before you rely on that rental income.",
      },
      {
        question: 'What is purchase plus improvements and who is it for?',
        answer:
          "It's a mortgage that folds renovation costs into the loan based on the home's after-repair value. It suits investors adding a legal unit or updating a property to raise its rent and value. Your mortgage broker sets the terms; Adnan helps identify the right properties and plan the work.",
      },
      {
        question: 'Do you work with out-of-town investors?',
        answer:
          'Yes. Adnan works with investors based outside the region and can provide detailed video walkthroughs, run the numbers remotely, and coordinate inspections and management so you can buy with confidence from a distance.',
      },
      {
        question: 'Do you help on the sale side too?',
        answer:
          "Yes, Adnan represents investors selling as well as buying. Keep in mind that selling a rental in Canada is a taxable event and there's no like-kind exchange to defer it, so involve your accountant early in the planning.",
      },
    ],
    relatedLinks: [
      { label: 'Cambridge area guide', href: '/areas/cambridge' },
      { label: 'Waterloo area guide', href: '/areas/waterloo' },
      { label: 'How Adnan works with buyers', href: '/buyers' },
      { label: 'How Adnan works with sellers', href: '/sellers' },
      { label: 'Get in touch', href: '/contact' },
    ],
  },
];

export const getServiceBySlug = (slug: string): ServicePage | undefined =>
  servicePages.find((page) => page.slug === slug);
