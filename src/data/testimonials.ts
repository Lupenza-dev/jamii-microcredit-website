/**
 * ⚠️ PLACEHOLDER TESTIMONIALS. NOT REAL CUSTOMERS.
 *
 * These entries exist only to show the layout. They MUST be replaced with real
 * client testimonials, used with the clients' written consent, before launch.
 * Do not publish invented testimonials as if they were real.
 *
 * The quote and occupation text live in messages/{en,sw}.json → `testimonials.items.<id>`.
 * While `isPlaceholder` is true the site shows a visible "sample" label on the section.
 */
export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Optional photo in /public/images/testimonials/. Initials are shown if absent. */
  avatar?: string;
}

export const testimonialsArePlaceholders = true;

export const testimonials: Testimonial[] = [
  { id: "t1", name: "Mama Neema", location: "Kariakoo, Dar es Salaam", rating: 5 },
  { id: "t2", name: "Juma K.", location: "Mbezi, Dar es Salaam", rating: 5 },
  { id: "t3", name: "Upendo Women's Group", location: "Arusha", rating: 5 },
  { id: "t4", name: "Grace M.", location: "Dodoma", rating: 4 },
  { id: "t5", name: "Hassan A.", location: "Mwanza", rating: 5 },
];
