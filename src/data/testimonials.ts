import items from './testimonials.json';

export type Testimonial = {
  name: string;
  location: string;
  text: string;
  rating: number;
};

// Edited through Pages CMS (see /.pages.yml).
// Real, verbatim excerpts from Adnan's Google Business Profile reviews.
// Full reviews: https://www.google.com/maps?cid=2572326089795767621
// Reviewer names shortened to first name + last initial. Keep quotes verbatim;
// trim only with clean sentence cuts, never reword.
export const testimonials: Testimonial[] = items;
