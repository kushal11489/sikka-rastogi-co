import type { CatalogCategory, CatalogService } from "./types";
import { startupCategory, startupServices } from "./startup";
import { registrationsCategory, registrationsServices } from "./registrations";
import { gstCategory, gstServices } from "./gst";
import { incomeTaxCategory, incomeTaxServices } from "./income-tax";
import { mcaCategory, mcaServices } from "./mca";
import { virtualCfoCategory, virtualCfoServices } from "./virtual-cfo";
import { nriFemaCategory, nriFemaServices } from "./nri-fema";
import { estatePlanningCategory, estatePlanningServices } from "./estate-planning";
import { consultationCategory, consultationServices } from "./consultation";
import { othersCategory, othersServices } from "./others";

export type { CatalogCategory, CatalogService, ProcessStep, ServiceFaq } from "./types";

/**
 * Feature flag for customer reviews on service detail pages.
 * Set to `true` once verified client testimonials are ready to display.
 */
export const SHOW_CUSTOMER_REVIEWS = false;

export const catalogCategories: CatalogCategory[] = [
  startupCategory,
  registrationsCategory,
  gstCategory,
  incomeTaxCategory,
  mcaCategory,
  virtualCfoCategory,
  nriFemaCategory,
  estatePlanningCategory,
  consultationCategory,
  othersCategory,
];

export const allCatalogServices: CatalogService[] = [
  ...startupServices,
  ...registrationsServices,
  ...gstServices,
  ...incomeTaxServices,
  ...mcaServices,
  ...virtualCfoServices,
  ...nriFemaServices,
  ...estatePlanningServices,
  ...consultationServices,
  ...othersServices,
];

export function getCategoryBySlug(slug: string): CatalogCategory | undefined {
  return catalogCategories.find((c) => c.slug === slug);
}

export function getServiceBySlug(slug: string): CatalogService | undefined {
  return allCatalogServices.find((s) => s.slug === slug);
}

export function getServicesByCategory(categorySlug: string): CatalogService[] {
  return allCatalogServices.filter((s) => s.categorySlug === categorySlug);
}

export interface SearchableItem {
  title: string;
  slug: string;
  categoryLabel: string;
  tagline: string;
  type: "category" | "service";
}

export const catalogSearchIndex: SearchableItem[] = [
  ...catalogCategories.map((c) => ({
    title: c.heading,
    slug: c.slug,
    categoryLabel: c.label,
    tagline: c.description,
    type: "category" as const,
  })),
  ...allCatalogServices.map((s) => {
    const cat = getCategoryBySlug(s.categorySlug);
    return {
      title: s.title,
      slug: s.slug,
      categoryLabel: cat?.label ?? s.categorySlug,
      tagline: s.tagline,
      type: "service" as const,
    };
  }),
];
