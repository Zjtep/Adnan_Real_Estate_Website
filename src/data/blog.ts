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
          "Cambridge sits on the 401 corridor between Kitchener-Waterloo and the GTA, which makes it a practical choice for buyers who need highway access without GTA pricing. It also came together in 1973 from three separate towns, Galt, Preston, and Hespeler, and each one kept its own downtown and its own character.",
          "For a first-time buyer, that history matters more than it might seem. A century home near the Grand River in Galt and a postwar bungalow in Hespeler can be minutes apart and priced very differently, so knowing which core fits your budget and lifestyle narrows the search fast.",
        ],
      },
      {
        heading: 'Get To Know Galt, Preston, and Hespeler First',
        paragraphs: [
          "Before you set foot in a showing, I usually walk first-time buyers through the basics of each core. Galt has the most character housing and the most walkable downtown, with converted mill buildings and older brick homes close to the river. Preston sits centrally and tends to offer a middle ground on price. Hespeler, on the east side, has a mix of older streets near its own small downtown and newer development further out.",
          "None of these is objectively better, they just suit different priorities. If walkability and character matter more to you than square footage, that points one direction. If you want a newer build with fewer maintenance surprises, that points another.",
        ],
      },
      {
        heading: 'Get Pre-Approved Before You Fall in Love With a Listing',
        paragraphs: [
          "A mortgage pre-approval does two things: it tells you your real, working budget instead of a guess, and it makes your offer credible the moment you're ready to write one. I'd rather a buyer get this sorted before we start touring than after they've already found a home they don't end up qualifying for.",
          "If you don't already have a mortgage broker or lender, I can point you toward a few I trust. It costs you nothing to have the conversation early.",
        ],
      },
      {
        heading: 'Budget For More Than Just the Down Payment',
        paragraphs: [
          "The down payment gets all the attention, but it's rarely the only cost that catches first-time buyers off guard. Before you set a maximum purchase price, build in room for the closing costs that come with it.",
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
          "Two federal programs are worth raising with your mortgage broker or accountant early: the First Home Savings Account (FHSA), which lets first-time buyers save toward a down payment with some tax advantages, and the Home Buyers' Plan, which allows a withdrawal from an RRSP toward a first home.",
          "Contribution limits and rules can change, and the right combination depends on your income and timeline, so I always suggest confirming current details with a mortgage professional or accountant rather than relying on a rule of thumb.",
        ],
      },
      {
        heading: 'What to Expect During Showings and Offers',
        paragraphs: [
          "Cambridge doesn't move at the same pace as Toronto, but well-priced homes in Galt's core or in popular family pockets can still attract multiple offers. I'll give you an honest read on how a specific listing is likely to move before you write anything, so you're not guessing.",
          "When it's time to make an offer, I walk you through the conditions that actually protect you, financing, inspection, and anything specific to the property, and explain what each one means for your negotiating position rather than just having you sign where I point.",
        ],
      },
      {
        heading: 'Common First-Time Buyer Mistakes to Avoid',
        paragraphs: [
          "Most of the regrets I hear about from first-time buyers trace back to a handful of avoidable mistakes:",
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
