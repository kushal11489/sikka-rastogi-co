export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: string;
  detail: string;
}

export interface KeyConsideration {
  title: string;
  detail: string;
}

export interface CustomSectionBullet {
  label?: string;
  text: string;
}

export interface CustomSection {
  heading: string;
  intro?: string;
  paragraphs?: string[];
  bullets?: CustomSectionBullet[];
}

export interface CatalogService {
  slug: string;
  title: string;
  categorySlug: string;
  tagline: string;
  overview: string;
  /** Optional multi-paragraph detailed overview & statutory context for enriched pages. */
  overviewParagraphs?: string[];
  authority: string;
  timeline: string;
  benefits: string[];
  eligibility: string[];
  documents: string[];
  process: ProcessStep[];
  /** Optional practical comparisons or key structural considerations. */
  keyConsiderations?: KeyConsideration[];
  /** Optional topic-specific deep-dive sections tailored to each individual service. */
  customSections?: CustomSection[];
  /** Optional post-registration / ongoing compliance obligations, due dates and penalties. */
  postCompliance?: string[];
  faqs: ServiceFaq[];
  /** Set true when a dedicated Astro page already exists at `src/pages/<slug>.astro`. */
  customRoute?: boolean;
  /** Optional display price (used only where explicitly enabled, e.g. Online CA Consultation). */
  priceDisplay?: string;
}

export interface CatalogCategory {
  slug: string;
  label: string;
  heading: string;
  description: string;
  dropdownColumns?: 1 | 2 | 3;
  faqs: ServiceFaq[];
}
