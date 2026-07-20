export interface GuideSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface GuideFAQ {
  question: string;
  answer: string;
}

export interface Guide {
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
  sections: GuideSection[];
  faqs: GuideFAQ[];
}

export const guides: Guide[] = [
  {
    slug: 'complete-guide-to-selling-your-home',
    title: 'Your Complete Guide to Selling a Home',
    metaTitle: 'Your Complete Guide to Selling a Home | Adnan Khan',
    metaDescription:
      "A walkthrough of exactly what happens when you list with Adnan Khan, from the Coming Soon sign to accepting an offer, so you know what to expect at every stage.",
    excerpt:
      "Listing your home is a process, not a single event. Here's exactly what happens at each stage, from the Coming Soon sign to accepting an offer.",
    category: 'Selling Your Home',
    author: 'Adnan Khan',
    publishDate: '2026-07-20',
    updatedDate: '2026-07-20',
    readTime: '7 min read',
    heroImage:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1920&q=80',
    intro:
      "Listing your home is a process, not a single event, and most of the stress I see from sellers comes from not knowing what's supposed to happen next. So here's the whole picture, in order: what happens before we're live, what happens once you're on the market, and what I'm looking at with you when offers come in.",
    sections: [
      {
        heading: 'Stage One: Coming Soon',
        paragraphs: [
          "Before your home ever hits Realtor.ca, there's a lead-up period I call Coming Soon, and it does a lot of the heavy lifting for how your listing performs once it's live.",
        ],
        list: [
          "Sign Install: We place a For Sale sign in your yard with a 'Coming Soon' rider before we go live on Realtor.ca, so neighbours and passersby know something's happening before the official launch.",
          'Lock Box & Key: Showings run through a Bluetooth lockbox that records exactly who accessed the property and when, so you always know who has been through your home.',
          "Stager: A professional stager helps present your home as a neutral, move-in-ready space so buyers can picture themselves living there, not the way you've been living there.",
          "Photographer: A professional photographer captures your home's best features for the listing, because photos are what get a buyer to click on your listing in the first place.",
        ],
      },
      {
        heading: 'Stage Two: For Sale on Realtor.ca',
        paragraphs: [
          "Once we go live, your home is marketed as widely as possible and showings are managed so nothing falls through the cracks.",
        ],
        list: [
          "Live on Realtor.ca: Your home is listed on both the local board and the GTA board, which means two listings on Realtor.ca instead of one, doubling your exposure to buyers and agents searching in either market.",
          "Showings: Showings are booked and confirmed through a 24/7 centralized system, so agents can request a time and get a fast answer without back-and-forth phone tag.",
          'Open Houses: When it makes sense for your property, open houses add exposure and can create a sense of urgency and competition among buyers, which sometimes leads to stronger offers.',
        ],
      },
      {
        heading: 'Stage Three: Accepting an Offer',
        paragraphs: [
          "When an offer comes in, price is only one piece of what we look at together. I walk every seller through the same set of questions before we decide how to respond.",
        ],
        list: [
          'Price: Does this offer reflect the return you need on your investment, based on current market data?',
          'Closing Date: Does the proposed closing work with your moving timeline and financial plans?',
          'Conditions: What financing, inspection, or other conditions is the buyer asking for, and how much risk does each one carry?',
          "Buyer Screening: Is the buyer's financing pre-approved and credible, or is there more risk of the deal falling through?",
          "Market Updates: What does current, up-to-date market data say about whether this offer is strong, fair, or worth countering?",
          'Negotiation: Where is there room to negotiate terms, whether that\'s price, closing date, or conditions, to get you a better outcome?',
        ],
      },
      {
        heading: "You're Backed By a Full Team, Not Just One Agent",
        paragraphs: [
          "When you list with me, you're not relying on one person juggling every part of the sale. I work alongside a team at Shaw Realty Group, Brokerage that includes coordinators, marketers, stagers, photographers, cleaners, and handyperson services, so the details that make a listing perform well actually get the attention they need.",
          "My job is to be your single point of contact through all of it, making sure the strategy, the pricing, and the negotiation are handled with your interests front and centre.",
        ],
      },
    ],
    faqs: [
      {
        question: "What does 'Coming Soon' actually mean for my listing?",
        answer:
          "It's the lead-up period before your home goes live on Realtor.ca. We install a sign, get the lockbox set up, and bring in a stager and photographer, so that when your listing does go live, it launches with strong photos and generates interest right away instead of trickling out.",
      },
      {
        question: 'Why would my home be listed on two MLS systems?',
        answer:
          "Cambridge sits close enough to the GTA that listing on both the local board and the Toronto Regional Real Estate Board's system gives your home two separate listings on Realtor.ca, which means more agents and buyers searching in different regions can find it.",
      },
      {
        question: 'Do I have to do an open house?',
        answer:
          "No, it depends on the property and the strategy that makes sense for it. When we do use one, it's because the added exposure and buyer competition is likely to work in your favour, not because it's a default step.",
      },
      {
        question: "What happens if I get more than one offer?",
        answer:
          "I'll walk you through each one side by side on price, closing date, conditions, and how credible the financing is, and give you a clear read on which offer actually serves you best, not just which number is highest.",
      },
      {
        question: 'How involved is the Shaw Realty Group team in my sale?',
        answer:
          "You deal with me directly from our first conversation through closing, but behind the scenes I lean on the brokerage's coordinators, marketers, stagers, and photographers so every part of your listing gets specialist attention instead of being squeezed into one agent's schedule.",
      },
    ],
  },
  {
    slug: 'top-10-reasons-to-sell-your-home-in-summer-ontario',
    title: 'Top 10 Reasons to Sell Your Home in Summer in Ontario',
    metaTitle: 'Top 10 Reasons to Sell Your Home in Summer in Ontario | Adnan Khan',
    metaDescription:
      "Thinking of listing in Cambridge or the Waterloo Region this summer? Here are the top 10 reasons summer is one of the strongest times of year to sell in Ontario.",
    excerpt:
      "Longer days, sharper curb appeal, and motivated buyers racing the school year. Here's why summer is one of the best times to list in Cambridge and the Waterloo Region.",
    category: 'Selling Your Home',
    author: 'Adnan Khan',
    publishDate: '2026-07-20',
    updatedDate: '2026-07-20',
    readTime: '6 min read',
    heroImage:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80',
    intro:
      "As the days get longer and warmer across Cambridge and the Waterloo Region, the local market picks up right along with them. Every year, sellers ask me whether summer is really a good time to list, and every year my answer is the same: for the right property, priced right, summer is one of the strongest windows of the year. Here are the top 10 reasons why.",
    sections: [
      {
        heading: '1. Longer Daylight Hours Mean More Showings',
        paragraphs: [
          "Longer days and warmer evenings mean I can fit more showings, and more evening showings, into a single week. Buyers who work full-time during the day get a real chance to see your home in good light without rushing home from work first.",
        ],
      },
      {
        heading: '2. Your Home Shows at Its Best',
        paragraphs: [
          "Lawns are green, gardens are in bloom, and if you've got a deck, patio, or pool, summer is when they actually sell the lifestyle instead of just sitting under a tarp. Coming after spring cleanup, most homes are genuinely in their best shape of the year to hit the market.",
        ],
      },
      {
        heading: '3. Families Are Racing the School Year',
        paragraphs: [
          "Listing in summer lets buyers complete their search and get moved in before the new school year starts in September. That deadline creates real urgency, families with kids don't want to switch schools mid-year, so they move with purpose instead of browsing indefinitely.",
        ],
      },
      {
        heading: '4. Less Competition on the Ground in Some Pockets',
        paragraphs: [
          "Inventory doesn't disappear in summer, but in certain Cambridge neighbourhoods, fewer comparable listings can mean your home stands out instead of getting lost in a sea of nearly identical options. When that happens, it opens the door to pricing more competitively and, in the right conditions, multiple buyers competing for the same home.",
        ],
      },
      {
        heading: '5. More Buyers Have Time to Look',
        paragraphs: [
          "A lot of buyers take vacation time in summer, which means more availability for weekday showings and open houses instead of everything being squeezed into a Saturday afternoon. More available buyers means more traffic through your door.",
        ],
      },
      {
        heading: "6. Waterloo Region's Tech and Education Sectors Move on a Summer Clock",
        paragraphs: [
          "Between the University of Waterloo, Wilfrid Laurier, and the region's tech employers, a lot of relocations and job transfers land in the summer months, timed around new roles starting in the fall. That's a steady source of motivated, often out-of-town buyers searching Cambridge specifically because of the commute to Kitchener-Waterloo.",
        ],
      },
      {
        heading: '7. Moving Day Is Just Easier',
        paragraphs: [
          "No ice on the driveway, no shoveling a path for the movers, no worrying about a snowstorm pushing your closing date. Summer moves are more predictable, and that predictability matters when you're coordinating a closing, movers, and often a second move on the buy side at the same time.",
        ],
      },
      {
        heading: '8. Your Comparables Are Fresh',
        paragraphs: [
          "By summer, we've usually got a full spring's worth of sales data to price against, real closed comparables in your specific pocket of Galt, Preston, or Hespeler, rather than guessing off a slower winter market. That makes it easier to price accurately from day one instead of chasing the market with reductions.",
        ],
      },
      {
        heading: '9. Buyers Can Picture Themselves Living There Right Away',
        paragraphs: [
          "It's easier for a buyer to imagine summer barbecues on your patio when they're touring it in July than when they're picturing it under snow. Outdoor living space photographs and shows better in summer than in almost any other season, which matters most for homes where the backyard is a selling feature.",
        ],
      },
      {
        heading: '10. You Can Close Before the Fall Market Gets Crowded',
        paragraphs: [
          "September and October tend to bring a wave of new listings back onto the market after the summer lull. Listing and closing in summer means you're not competing with that fall inventory bump, and you're not still carrying two properties, or a bridge loan, into the busier fall season.",
        ],
      },
    ],
    faqs: [
      {
        question: 'Is summer really better than spring for selling in Cambridge?',
        answer:
          "Spring gets more attention nationally, but in Cambridge and the Waterloo Region, summer holds up well because of the school-year deadline and the steady stream of relocations tied to the local tech and education sectors. The right season depends on your specific property and timeline, which is something I'll walk through with you directly.",
      },
      {
        question: 'Does a pool or patio actually add value if I list in summer?',
        answer:
          "It doesn't necessarily change your home's appraised value, but it absolutely helps buyers connect emotionally with the property, and that emotional connection often shows up in how competitively they bid.",
      },
      {
        question: 'Will my home take longer to sell if I list in July or August instead of May?',
        answer:
          "Not necessarily. Serious buyers keep searching all summer, especially those working against the September school deadline. What matters more than the exact month is pricing it correctly against fresh, current comparables.",
      },
      {
        question: 'Should I wait until fall if my home needs a bit of work first?',
        answer:
          "If a few weeks of prep gets you into the market while summer demand and daylight are still working in your favour, that's usually worth it. I'll give you an honest read on what's worth fixing before we list and what isn't.",
      },
      {
        question: "What's the biggest mistake sellers make listing in summer?",
        answer:
          "Overpricing based on a neighbour's sale from a different season, or assuming a nice lawn alone will carry a listing. Staging, photography, and accurate pricing still matter just as much in summer as any other time of year.",
      },
    ],
  },
];

export const getGuideBySlug = (slug: string): Guide | undefined =>
  guides.find((guide) => guide.slug === slug);

export const getOtherGuides = (slug: string, limit = 3): Guide[] =>
  guides.filter((guide) => guide.slug !== slug).slice(0, limit);
