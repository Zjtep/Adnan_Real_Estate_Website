export interface BlogSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface BlogFAQ {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  author: string;
  publishDate: string;
  updatedDate: string;
  readTime: string;
  heroImage: string;
  intro: string;
  sections: BlogSection[];
  faqs: BlogFAQ[];
  relatedAreaSlug?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'first-time-home-buyer-guide-cambridge-ontario',
    title: "A First-Time Buyer's Guide to Cambridge, Ontario",
    metaTitle: "First-Time Home Buyer's Guide to Cambridge, Ontario | Adnan Khan",
    metaDescription:
      "Buying your first home in Cambridge, Ontario? Here's what to know about the local market, budgeting beyond the down payment, and avoiding common first-time buyer mistakes.",
    excerpt:
      "Everything a first-time buyer should know before searching in Cambridge, from understanding Galt, Preston and Hespeler to budgeting for the costs beyond your down payment.",
    category: 'Buying a Home',
    author: 'Adnan Khan',
    publishDate: '2026-07-20',
    updatedDate: '2026-07-20',
    readTime: '8 min read',
    heroImage:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80',
    intro:
      "Every first-time buyer I sit down with asks some version of the same question: where do I even start? Cambridge rewards buyers who take the time to understand it before they start touring, because the city isn't one market, it's three older cores and a ring of newer subdivisions, each with its own pricing logic. This guide walks through what I cover with first-time buyers before we ever book a showing.",
    sections: [
      {
        heading: 'Why Cambridge Is Worth a Serious Look',
        paragraphs: [
          "Cambridge sits on the 401 corridor between Kitchener-Waterloo and the GTA, which makes it a practical choice for buyers who need highway access without paying GTA prices for it. It also came together in 1973 from three separate towns, Galt, Preston, and Hespeler, and each one kept its own downtown, its own architecture, and its own character, so the city doesn't behave like one uniform market the way a newer subdivision-only town often does. For a first-time buyer, that history matters more than it might seem. A century home near the Grand River in Galt and a postwar bungalow in Hespeler can sit minutes apart and price very differently, driven as much by the character of the core as by square footage. Knowing which core actually fits your budget and lifestyle, rather than just clicking into whichever listing shows up first in your search, is what narrows things down fast and saves you from touring homes that were never realistically in play.",
        ],
      },
      {
        heading: 'Get To Know Galt, Preston, and Hespeler First',
        paragraphs: [
          "Before you set foot in a showing, I usually walk first-time buyers through the basics of each core so the search has some structure behind it. Galt has the most character housing and the most walkable downtown, with converted mill buildings, older brick homes, and a setting close to the river that a lot of buyers fall for immediately. Preston sits centrally between the other two and tends to offer a middle ground on price. Hespeler, on the east side, mixes older streets near its own small downtown with newer development further out, which suits buyers who want some flexibility between character and low-maintenance construction. None of these is objectively better, they just suit different priorities. If walkability and character matter more to you than square footage, that points one direction. If you'd rather have a newer build with fewer maintenance surprises down the road, that points another, and there's no wrong answer as long as it matches how you actually want to live.",
        ],
      },
      {
        heading: 'Get Pre-Approved Before You Fall in Love With a Listing',
        paragraphs: [
          "A mortgage pre-approval does two things at once: it tells you your real, working budget instead of a rough guess based on what you think you can afford, and it makes your offer credible the moment you're ready to write one. Sellers and their agents take an offer more seriously when it's backed by a lender who has already reviewed your income, debts, and credit, rather than a buyer who's still hoping the numbers will work out. I'd much rather a first-time buyer get this sorted before we start touring than after they've already fallen for a home they don't end up qualifying for, because that kind of disappointment is entirely avoidable. If you don't already have a mortgage broker or lender you trust, I can point you toward a few people I've worked with repeatedly and trust to give straight answers. It costs you nothing to have that conversation early, and it puts you in a much stronger position once you do find the right home.",
        ],
      },
      {
        heading: 'Budget For More Than Just the Down Payment',
        paragraphs: [
          "The down payment gets all the attention, but it's rarely the only cost that catches first-time buyers off guard once an accepted offer turns into a closing date. Before you set a maximum purchase price, it's worth building real room into your budget for everything that comes with closing, not just the number on the agreement of purchase and sale. I walk every first-time buyer through this list early, before they've fallen in love with a specific home, because it's much easier to plan for these costs upfront than to scramble for them in the final weeks before closing. Some of these are fixed and predictable, others depend on the specific property and how it inspects, but none of them should come as a surprise if we've talked through your budget properly from the start. Here's what I make sure every buyer has accounted for before we get serious about a price range.",
        ],
        list: [
          'Ontario land transfer tax (Cambridge buyers only pay the provincial portion, not a municipal one)',
          'Legal fees and disbursements for closing',
          'A home inspection, which I recommend on nearly every resale purchase',
          'Title insurance and adjustments for prepaid property tax or utilities',
          'Moving costs and any immediate repairs or updates',
        ],
      },
      {
        heading: "Ask About the FHSA and the Home Buyers' Plan",
        paragraphs: [
          "Two federal programs are worth raising with your mortgage broker or accountant early, well before you're deep into a search, because both can meaningfully change how much you're able to put down. The First Home Savings Account, or FHSA, lets first-time buyers save toward a down payment with some real tax advantages built in, functioning a bit like a hybrid between a TFSA and an RRSP. The Home Buyers' Plan works differently, allowing a withdrawal from an existing RRSP toward a first home, which can be useful if you've already been saving for retirement and want to redirect some of that toward getting into the market sooner. Contribution limits, withdrawal rules, and repayment timelines can change, and the right combination of the two depends heavily on your income, your timeline, and how much you've already saved, so I always suggest confirming the current details with a mortgage professional or accountant rather than relying on something you read once and assumed still applied.",
        ],
      },
      {
        heading: 'What to Expect During Showings and Offers',
        paragraphs: [
          "Cambridge doesn't move at the same frantic pace as Toronto, but that doesn't mean it's slow across the board, well-priced homes in Galt's core or in popular family pockets can still attract multiple offers within days of hitting the market. I'll give you an honest read on how a specific listing is likely to move, based on comparable sales and current buyer activity in that pocket, before you write anything, so you're never just guessing at how competitive a situation you're walking into. When it's time to make an offer, I walk you through the conditions that actually protect you, financing, inspection, and anything specific to the property itself, and explain in plain terms what each one means for your negotiating position. That's different from just having you sign wherever I point and hoping it works out. My job is to make sure you understand every term you're agreeing to, not just that the paperwork gets done.",
        ],
      },
      {
        heading: 'Common First-Time Buyer Mistakes to Avoid',
        paragraphs: [
          "Most of the regrets I hear about from first-time buyers, after the fact, trace back to a handful of avoidable mistakes rather than bad luck or a market that moved against them. A lot of it comes down to decisions made under pressure, during a showing, in the middle of a bidding situation, or just from not having the full picture before a search even started. Some of it is simply not knowing what to ask, or assuming that whatever a friend or online forum said applies to your specific situation, your budget, and your risk tolerance. I walk through these patterns with every first-time buyer I work with, not to scare anyone off, but because seeing them laid out in advance makes it much easier to avoid repeating them once you're actually in the middle of a search and moving quickly. Here are the ones I see most often, in no particular order.",
        ],
        list: [
          'Shopping above your pre-approval "just to see" and getting attached to homes you can\'t actually afford',
          'Skipping the home inspection to make an offer more competitive without understanding the risk',
          'Underestimating closing costs and moving expenses on top of the down payment',
          'Choosing a neighbourhood based on price alone without considering commute, schools, or resale',
          'Waiving conditions because a friend or online forum said it was normal, without weighing your own risk tolerance',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much do I need for a down payment in Cambridge?',
        answer:
          'Minimum down payments in Canada are set federally and scale with the purchase price, generally starting at 5% for lower-priced homes. The exact figure depends on where a Cambridge home falls in that scale, so I usually run the numbers with you against a specific price range rather than a flat rule.',
      },
      {
        question: 'Which part of Cambridge is best for a first-time buyer?',
        answer:
          "It depends on what you're optimizing for. Galt tends to suit buyers who want character and walkability, Preston often offers a middle ground on price, and Hespeler can work well for buyers who want a quieter setting with easier access to newer builds. I'll walk through the tradeoffs based on your budget and priorities.",
      },
      {
        question: 'Do I really need a home inspection?',
        answer:
          "I recommend one on almost every resale purchase, especially for first-time buyers. It's a relatively small cost compared to the purchase price, and it either gives you peace of mind or surfaces issues you can negotiate on or walk away from before you're committed.",
      },
      {
        question: 'How long does buying a first home in Cambridge usually take?',
        answer:
          "It varies a lot depending on how quickly you find the right property and how competitive that specific listing is. Some buyers are under contract within a few weeks of starting; others take a few months to find the right fit. I'll give you a realistic sense of timing once we start looking together.",
      },
      {
        question: "I'm relocating to Cambridge from outside the area, can you still help?",
        answer:
          'Yes. I regularly work with buyers relocating to Cambridge and the Waterloo Region and can coordinate virtual tours and remote consultations so you can search seriously before you arrive in person.',
      },
    ],
    relatedAreaSlug: 'cambridge',
  },
];

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug);

export const getOtherPosts = (slug: string, limit = 3): BlogPost[] =>
  blogPosts.filter((post) => post.slug !== slug).slice(0, limit);
