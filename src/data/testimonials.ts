export type Testimonial = {
  id: number;
  name: string;
  location: string;
  text: string;
  shortText: string;
  rating: number;
};

// Real, verbatim excerpts from Adnan's Google Business Profile reviews.
// Full reviews: https://www.google.com/maps?cid=2572326089795767621
// Reviewer names shortened to first name + last initial. Keep quotes verbatim;
// trim only with clean sentence cuts, never reword.
export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Ahmad S.',
    location: 'Kitchener, ON',
    text: "Working with Adnan as our realtor in Kitchener was an outstanding experience from start to finish. His attention to detail and organization truly set him apart. Every step was carefully planned, and nothing was ever overlooked. We always felt like a priority, not just another transaction.",
    shortText: "An outstanding experience from start to finish. His attention to detail set him apart, and we always felt like a priority, not just another transaction.",
    rating: 5,
  },
  {
    id: 2,
    name: 'Adeel A.',
    location: 'Repeat client, 4 transactions',
    text: "He has helped me through four real estate transactions, both buying and selling, and every single time he has delivered outstanding results. Adnan consistently gets the best possible price, whether I'm selling or buying, and he does it with professionalism, honesty, and deep market knowledge.",
    shortText: "He has helped me through four transactions, buying and selling, and delivered outstanding results every time, with professionalism, honesty, and deep market knowledge.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Thalia C.',
    location: 'First-time buyer',
    text: "Adnan was amazing to work with while my boyfriend and I were looking for our first home. He was always available to answer questions, book showings that worked with our busy schedules, and guide us through the process. It could've been really stressful and overwhelming, but he made everything feel easy.",
    shortText: "Adnan was amazing to work with on our first home. It could've been really stressful and overwhelming, but he made everything feel easy.",
    rating: 5,
  },
  {
    id: 4,
    name: 'Jon W.',
    location: 'First-time buyer',
    text: "I cannot thank Adnan enough for helping me find my first home. Adnan took the time to understand what I was looking for and showed me properties that fit my needs and budget. He was always available to answer my questions and guide me through the process. I found my dream home and I couldn't be happier.",
    shortText: "I cannot thank Adnan enough for helping me find my first home. He understood exactly what I was looking for and was always available to guide me.",
    rating: 5,
  },
  {
    id: 5,
    name: 'Eric T.',
    location: 'Buyer and seller, repeat client',
    text: "With his help, I bought my first home in 2019, and this year he helped me buy my dream property. From start to finish, Adnan made buying a house so easy. Adnan treats every real estate transaction as if it were his own. He genuinely cares about getting you the best deal.",
    shortText: "He helped me buy my first home in 2019 and my dream property this year. Adnan treats every transaction as if it were his own.",
    rating: 5,
  },
  {
    id: 6,
    name: 'Gayatri G.',
    location: 'Google review',
    text: "He is always ready to answer any questions that we have. If he doesn't have the answers to our legal questions, he reaches out to his legal contacts and gets it for us. He goes above and beyond to help us. His market knowledge is outstanding. Would definitely recommend him.",
    shortText: "He is always ready to answer any question, and reaches out to his contacts for anything he doesn't know. His market knowledge is outstanding.",
    rating: 5,
  },
];
