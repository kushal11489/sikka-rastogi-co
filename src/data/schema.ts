import { firm, partners } from "./site";
import { catalogCategories, allCatalogServices } from "./catalog";

export function organizationJsonLd(siteUrl: URL | string) {
  const base = siteUrl.toString().replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": `${base}/#organization`,
    name: firm.name,
    alternateName: firm.shortName,
    url: base + "/",
    logo: `${base}/logo.svg`,
    image: `${base}/og-image.png`,
    description:
      "Chartered Accountancy firm in Sector 65, Gurugram offering startup incorporation, GST, income tax, MCA/ROC compliance, Virtual CFO, NRI/FEMA advisory, estate planning, valuation and Net Worth Certification.",
    address: {
      "@type": "PostalAddress",
      streetAddress: firm.streetAddress,
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: firm.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: firm.geo.latitude,
      longitude: firm.geo.longitude,
    },
    hasMap: firm.mapsLink,
    telephone: firm.phones.map((p) => p.href),
    email: firm.email,
    areaServed: [
      "Sector 65, Gurugram",
      "Golf Course Extension Road, Gurugram",
      "Gurugram",
      "Delhi NCR",
      "India",
    ],
    openingHours: firm.openingHours,
    ...(firm.sameAs.length ? { sameAs: firm.sameAs } : {}),
    founder: partners.map((p) => ({
      "@type": "Person",
      name: p.name,
      jobTitle: p.role,
      ...(p.photo ? { image: `${base}${p.photo}` } : {}),
      ...(p.linkedin ? { sameAs: [p.linkedin] } : {}),
    })),
    knowsAbout: catalogCategories.map((c) => c.heading),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Chartered Accountancy Services",
      itemListElement: allCatalogServices.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.tagline,
          url: `${base}/${s.slug}/`,
        },
      })),
    },
  };
}

export function breadcrumbJsonLd(siteUrl: URL | string, items: { name: string; path: string }[]) {
  const base = siteUrl.toString().replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => {
      const normalized = item.path === "/" ? "/" : item.path.endsWith("/") ? item.path : `${item.path}/`;
      return {
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: base + normalized,
      };
    }),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
