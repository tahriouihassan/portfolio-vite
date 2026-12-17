import type { PriceKey } from "../pricing";

/**
 * A dedicated service page, published at /<slug>/.
 * Write each page for one specific buyer and problem; don't copy
 * paragraphs between pages (search engines treat that as duplicate content).
 */
export interface ServicePage {
  /** URL segment: "laravel-rescue" → /laravel-rescue/ */
  slug: string;
  order: number;
  /** Icon name from src/components/Icon.astro. */
  icon: string;
  /** Short name for cards, menus and the services hub. */
  name: string;
  /** One or two sentences for cards and the services hub. */
  summary: string;
  /** Hub grouping. */
  group: "build" | "fix" | "run" | "lead";
  /** Preselects the contact form (/contact/?service=...). */
  contactService: string;
  /** Which entry of src/data/pricing.ts this page sells. */
  price: PriceKey;
  /** Name of the first paid step, shown next to the price line. */
  entryOffer: string;
  seo: { title: string; description: string };
  hero: { eyebrow: string; h1: string; lead: string; cta: string };
  pains: { heading: string; items: string[] };
  included: { heading: string; items: { title: string; body: string }[] };
  excluded: { heading: string; items: string[] };
  deliverables: { heading: string; items: string[] };
  experience: { heading: string; body: string; points: string[] };
  scenarios: { heading: string; items: { title: string; body: string }[] };
  process: { heading: string; steps: { title: string; body: string }[] };
  faq: { q: string; a: string }[];
  /** Project slugs with case studies. */
  caseStudies: string[];
  /** Other service slugs, or "agencies" / "for-founders". */
  related: string[];
  /**
   * Client reviews to show (ids from src/content/testimonials/, file name
   * without .yaml). Pick the ones whose project context fits this page.
   */
  reviews?: string[];
  closing: { heading: string; body: string };
  /** French card text for the /fr/services/ hub (the page itself is English). */
  fr: { name: string; summary: string };
}
