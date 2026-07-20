export interface Neighbourhood {
  name: string;
  description: string;
}

export interface LifestyleFacet {
  label: string;
  description: string;
}

export interface VideoTour {
  videoId: string;
  videoTitle: string;
  heading: string;
  intro: string;
}

export interface Area {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  cardBlurb: string;
  metaDescription: string;
  heroImage: string;
  secondaryImage: string;
  paragraphs: string[];
  focus: string;
  buyerNote: string;
  sellerNote: string;
  lifestyle: LifestyleFacet[];
  // Populate as real, confirmed neighbourhood detail becomes available.
  // Shape: { name: 'Galt', description: 'Short, specific note about the area.' }
  neighbourhoods: Neighbourhood[];
  videoTour?: VideoTour;
}

export const areas: Area[] = [
  {
    slug: 'cambridge',
    name: 'Cambridge',
    region: 'Waterloo Region',
    tagline: 'Home Base',
    cardBlurb: "Where I live and work day to day, with established neighbourhoods, newer communities and homes along the Grand River.",
    metaDescription: "Buying or selling in Cambridge, Ontario? Adnan Khan lives and works here daily, with firsthand knowledge of Galt, Preston, and Hespeler.",
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      "Cambridge isn't a market I fly in and out of, it's home. The city came together in 1973 when Galt, Preston, and Hespeler amalgamated, and each of those old downtowns still has its own character, from converted mill buildings to quiet postwar streets near the river.",
      "Because I'm here every day, I usually already know a listing, a street, or a building before it lands on my desk. That local familiarity doesn't replace due diligence, but it does mean fewer surprises for you along the way."
    ],
    focus: "You want an agent who actually lives and works here, not one who's just licensed to.",
    buyerNote: "If you're buying in Cambridge, I usually start by asking whether you want an older character home in Galt, Preston, or Hespeler, or something newer further out. Each of those cores has a different feel and a different price point, and knowing which one you're picturing changes where we look first.",
    sellerNote: "Selling in Cambridge means pricing against comparables that can vary a lot street to street, especially in the older cores. I walk the property with you, tell you honestly what's likely to move buyers and what isn't, and price it to sell rather than to sit.",
    lifestyle: [
      { label: 'Getting Around', description: "Highway 401 runs along the north side of the city, so commuting toward Kitchener, Guelph, or the GTA is straightforward for most residents. Around the older cores, a lot of daily errands are still walkable." },
      { label: 'Housing Styles', description: "Expect a real mix: converted mill buildings and century homes close to the Grand River, postwar bungalows further out, and newer subdivisions on the edges of the city." },
      { label: 'Green Space & Downtown', description: "The Grand River trail system runs through the city and is one of the things people mention most once they've lived here a while. Galt's downtown core has kept a lot of its original brick and stone buildings." },
      { label: 'Who It Tends To Suit', description: "People who want small-city pace without giving up highway access to the rest of the region, and who don't mind some variation in housing stock from block to block." },
    ],
    neighbourhoods: [],
    videoTour: {
      videoId: 'V8VuR2pqfFg',
      videoTitle: 'A walkthrough of a home on Blossomfield Crescent in Galt, Cambridge',
      heading: 'A Walkthrough In Galt',
      intro: "A short walkthrough on Blossomfield Crescent, in the west end of Galt, one of the three original cores that make up Cambridge.",
    },
  },
  {
    slug: 'waterloo',
    name: 'Waterloo',
    region: 'Waterloo Region',
    tagline: 'Just Next Door',
    cardBlurb: "A growing university and technology city with condos, family neighbourhoods and a wide range of housing options.",
    metaDescription: "Buying or selling in Waterloo, Ontario? Adnan Khan helps you navigate student rentals near the universities and family homes across the city.",
    heroImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1920&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1576941089067-2de3c901e126?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      "Waterloo sits right beside Cambridge in the same region, but it plays by different rules: the University of Waterloo and Wilfrid Laurier University keep a steady flow of student rental demand, while the tech sector anchored around the city draws buyers looking for family homes near good schools.",
      "That split means a two-minute drive can take you from a street of purpose-built student housing to a quiet subdivision, and pricing a home well depends on knowing which side of that line you're on."
    ],
    focus: "You're weighing a rental property near the universities against a long-term family home.",
    buyerNote: "Buying near the universities is a different conversation than buying a family home in Waterloo, and I ask early which one you're actually after. Rental potential, walk distance to campus, and school catchments matter for different reasons depending on which buyer you are.",
    sellerNote: "If you're selling close to the universities, timing around the academic year can affect who's looking. Further from campus, it's a more typical family-buyer market. I price and market each differently rather than using one playbook for both.",
    lifestyle: [
      { label: 'Getting Around', description: "The ION light rail runs through Waterloo and connects into Kitchener, which matters if you're weighing a car-free commute. The city also connects to the 401 corridor through Kitchener and Cambridge." },
      { label: 'Housing Styles', description: "Purpose-built student housing and rental units cluster near the universities, while the rest of the city has a fairly typical suburban mix of detached and semi-detached homes." },
      { label: 'Green Space & Downtown', description: "Uptown Waterloo has a walkable core with shops and restaurants, and there are several parks and trail connections spread through the residential areas." },
      { label: 'Who It Tends To Suit', description: "Investors looking at student rentals, tech workers wanting to be close to the office parks, and families who want good access to schools without being in Kitchener or Cambridge." },
    ],
    neighbourhoods: [],
    videoTour: {
      videoId: 'bpg9smr2XbM',
      videoTitle: 'A walkthrough of a home on Redfox Road in Waterloo',
      heading: 'A Walkthrough In Waterloo',
      intro: "This tour on Redfox Road shows the kind of established, family-oriented street you'll find away from the university core.",
    },
  },
  {
    slug: 'toronto',
    name: 'Toronto',
    region: 'Greater Toronto Area',
    tagline: 'A Different Pace',
    cardBlurb: "Canada's largest real estate market, with everything from downtown condos to established family neighbourhoods.",
    metaDescription: "Buying or selling in Toronto? Adnan Khan brings a careful process to the GTA's faster pace, with direct advice on financing, timing, and offers.",
    heroImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      "Toronto moves faster than the Waterloo Region markets I'm based in, and I treat it that way: offers get prepared earlier, financing gets confirmed sooner, and there's less room to think it over once a good property comes up.",
      "I take on Toronto clients selectively rather than trying to cover every neighbourhood in the city. If it's not an area I know well enough to advise you properly, I'll say so upfront and help you find someone who does."
    ],
    focus: "You want direct, no-pressure advice in a market that moves fast.",
    buyerNote: "In Toronto, preparation matters more than anywhere else I work. I make sure your financing is confirmed and your must-haves are clear before we start touring, because good listings don't stay available long enough to sort that out afterward.",
    sellerNote: "Selling in Toronto rewards a property that's priced and presented correctly from day one. I'd rather set an honest asking price and manage the process carefully than chase a number that stalls the listing.",
    lifestyle: [
      { label: 'Getting Around', description: "The TTC subway and streetcar network covers most of the city, and Union Station is the hub for GO trains heading out to the surrounding regions. Traffic on the Gardiner and the DVP is a real factor for anyone commuting by car." },
      { label: 'Housing Styles', description: "Housing stock varies enormously by neighbourhood, from century homes and semis in the older core to high-rise condo towers downtown and along the waterfront." },
      { label: 'Green Space & Downtown', description: "Toronto has a large network of parks and ravines, and the downtown core itself is dense with a distinct character block by block." },
      { label: 'Who It Tends To Suit', description: "Buyers and sellers who are comfortable moving quickly and want direct, straightforward advice rather than a slow, hand-holding process." },
    ],
    neighbourhoods: [],
  },
  {
    slug: 'oakville',
    name: 'Oakville',
    region: 'Greater Toronto Area',
    tagline: 'Higher Stakes',
    cardBlurb: "A lakeside community known for established neighbourhoods, strong schools and higher-value homes.",
    metaDescription: "Buying or selling in Oakville, Ontario? Adnan Khan brings a detail-first process to this Lake Ontario community's higher-value homes and sharp buyers.",
    heroImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      "Oakville, on Lake Ontario in Halton Region, tends to have a higher price ceiling than the markets I work in day to day, and the buyers and sellers there usually expect more precision: accurate comparables, sharp staging, and paperwork that holds up to scrutiny.",
      "I bring the same process I use everywhere else, just with a closer eye on detail, because at this price range small mistakes cost more."
    ],
    focus: "You want a careful, detail-first process instead of a high-volume one.",
    buyerNote: "At Oakville's price points, small details in a property matter more, so I spend extra time on comparables and condition before you make an offer, not after.",
    sellerNote: "Selling in Oakville rewards sharp presentation and accurate paperwork. Buyers here tend to do their homework, so I make sure the listing holds up to that level of scrutiny from the first showing.",
    lifestyle: [
      { label: 'Getting Around', description: "The QEW and Highway 403 both run through Oakville, and GO train service connects into Toronto along the lakeshore line, which is a big part of why so many residents commute into the city for work." },
      { label: 'Housing Styles', description: "Oakville runs from large detached homes on mature, tree-lined streets to newer builds further from the lake, with a noticeably higher price ceiling than the Waterloo Region markets I work in day to day." },
      { label: 'Green Space & Downtown', description: "The Lake Ontario waterfront and the historic downtown core near Lakeshore Road are a big part of Oakville's identity, along with several parks along Sixteen Mile Creek." },
      { label: 'Who It Tends To Suit', description: "Buyers and sellers who want a careful, detail-first process and who are comfortable at a higher price range than Waterloo Region." },
    ],
    neighbourhoods: [],
  },
  {
    slug: 'london',
    name: 'London',
    region: 'Southwestern Ontario',
    tagline: 'Further Afield',
    cardBlurb: "A growing Southwestern Ontario city with a mix of student housing, family neighbourhoods and newer developments.",
    metaDescription: "Buying or selling in London, Ontario? Adnan Khan works London's market on its own timeline, separate from the GTA, with local support when you need it.",
    heroImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      "London is far enough from the Greater Toronto Area that its market runs on its own timeline. It's home to Western University and a regional hospital and business base, and prices there haven't tracked the GTA the way closer commuter towns have.",
      "I work with London clients less often than those in Waterloo Region, so I'm upfront about bringing in a local resource for anything hyper-specific, like street-level school catchments, while still handling the negotiation and process end to end."
    ],
    focus: "You're relocating between London and Waterloo Region and want one agent for both.",
    buyerNote: "London's market runs on its own timeline, separate from the GTA, so I make sure you're comparing it against the right benchmarks rather than assuming it behaves like Toronto or Waterloo Region.",
    sellerNote: "I work with fewer London sellers than Waterloo Region ones, so I'm upfront early about that. I still handle negotiation and the process end to end, and I bring in a local resource for anything hyper-specific I don't have firsthand.",
    lifestyle: [
      { label: 'Getting Around', description: "Highway 401 runs directly through London, making it a natural stop between Toronto and Windsor. Local transit is run by the London Transit Commission and covers most of the city." },
      { label: 'Housing Styles', description: "Western University anchors a large student rental market in the north end, while the rest of the city has a broad mix of family homes, from older character streets closer to downtown to newer subdivisions further out." },
      { label: 'Green Space & Downtown', description: "London has an extensive river valley trail system along the Thames, and a downtown core that's seen a fair amount of reinvestment in recent years." },
      { label: 'Who It Tends To Suit', description: "Clients relocating between London and Waterloo Region, and anyone looking for a market where prices haven't tracked the GTA as closely." },
    ],
    neighbourhoods: [],
  },
  {
    slug: 'mississauga',
    name: 'Mississauga',
    region: 'Greater Toronto Area',
    tagline: 'Dense and Diverse',
    cardBlurb: "A large and diverse market offering high-rise condos, established subdivisions and newer communities.",
    metaDescription: "Buying or selling in Mississauga, Ontario? Adnan Khan helps you weigh a Square One condo against a subdivision home, or plan a move near Pearson.",
    heroImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop',
    paragraphs: [
      "Mississauga is one of the biggest cities in the country by population, and it doesn't have a single housing story: condo towers near Square One sit a short drive from detached homes in older, quieter subdivisions, often with very different buyers competing for each.",
      "Its size next to Toronto's airport and business corridors also brings in a lot of relocation and investment buyers, so I spend extra time upfront figuring out which of those categories you actually fall into before we set a strategy."
    ],
    focus: "You're comparing a condo against a house, or relocating to the area for work.",
    buyerNote: "The first thing I figure out with Mississauga buyers is whether you're actually comparing a condo near Square One against a detached home in one of the older subdivisions, because those are two different searches with different pricing logic.",
    sellerNote: "Mississauga sellers benefit from a clear read on which buyer pool they're in, condo, relocation, or investor, since each responds to a different kind of marketing and pricing. I figure that out with you before we list.",
    lifestyle: [
      { label: 'Getting Around', description: "Mississauga sits at the crossing point of the 401, 403, 407, and QEW, and several GO train stations run through the city along with local MiWay transit. Pearson Airport is also within city limits, which shapes a lot of the relocation demand I see." },
      { label: 'Housing Styles', description: "Condo towers cluster around Square One and the major transit corridors, while older subdivisions further from downtown offer detached and semi-detached homes at a range of price points." },
      { label: 'Green Space & Downtown', description: "Square One and the surrounding City Centre area function as Mississauga's downtown, and the Lake Ontario waterfront along Port Credit and Lakeview adds a quieter character on the south side of the city." },
      { label: 'Who It Tends To Suit', description: "Buyers comparing condo living against a house, investors, and people relocating for work near the airport or the business corridors along the 401 and 403." },
    ],
    neighbourhoods: [],
  },
];

export const getAreaBySlug = (slug: string): Area | undefined =>
  areas.find((area) => area.slug === slug);
