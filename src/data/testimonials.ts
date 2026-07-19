export type Testimonial = {
  id: number;
  name: string;
  location: string;
  text: string;
  shortText: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah & Michael Thompson',
    location: 'Cambridge, ON',
    text: 'Adnan made our home buying experience seamless and stress-free. His knowledge of the Cambridge market is unmatched, and he helped us find our dream home within our budget. We couldn\'t be happier!',
    shortText: 'Adnan made our home buying experience seamless. His market knowledge is unmatched and helped us find our dream home!',
    rating: 5
  },
  {
    id: 2,
    name: 'David Chen',
    location: 'Waterloo, ON',
    text: 'Working with Adnan to sell our property was an absolute pleasure. He marketed our home beautifully and we received multiple offers within days. His professionalism and expertise are truly exceptional.',
    shortText: 'Working with Adnan was a pleasure. We received multiple offers within days. His professionalism is exceptional!',
    rating: 5
  },
  {
    id: 3,
    name: 'Jennifer Martinez',
    location: 'Kitchener, ON',
    text: 'Adnan\'s dedication to his clients is remarkable. He was always available to answer our questions and guided us through every step of the process. We highly recommend him to anyone looking to buy or sell.',
    shortText: 'Adnan\'s dedication is remarkable. Always available and guided us through every step. Highly recommend!',
    rating: 5
  },
  {
    id: 4,
    name: 'Robert & Elizabeth Johnson',
    location: 'Cambridge, ON',
    text: 'As first-time home buyers, we were nervous about the process. Adnan\'s patience and expertise put us at ease. He truly cares about his clients and goes above and beyond to ensure satisfaction.',
    shortText: 'As first-time buyers, Adnan\'s patience and expertise put us at ease. He truly cares about his clients!',
    rating: 5
  }
];
