import { firm, services, partners } from "./site";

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
      "Chartered Accountancy firm in Gurugram offering audit, income tax, GST, company registration, accounting, payroll, NRI taxation and business advisory services.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sector 65",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: firm.geo.latitude,
      longitude: firm.geo.longitude,
    },
    telephone: firm.phones.map((p) => p.href),
    email: firm.email,
    areaServed: ["Gurugram", "Delhi NCR", "India"],
    openingHours: firm.openingHours,
    ...(firm.sameAs.length ? { sameAs: firm.sameAs } : {}),
    founder: partners.map((p) => ({
      "@type": "Person",
      name: p.name,
      jobTitle: p.role,
      ...(p.linkedin ? { sameAs: [p.linkedin] } : {}),
    })),
    knowsAbout: services.map((s) => s.title),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Chartered Accountancy Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.summary,
          url: `${base}/services#${s.slug}`,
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
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: base + item.path,
    })),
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

export function articleJsonLd(
  siteUrl: URL | string,
  article: { title: string; description: string; slug: string; pubDate: Date; updatedDate?: Date }
) {
  const base = siteUrl.toString().replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: `${base}/insights/${article.slug}`,
    datePublished: article.pubDate.toISOString(),
    dateModified: (article.updatedDate ?? article.pubDate).toISOString(),
    author: { "@type": "Organization", name: firm.name },
    publisher: {
      "@type": "Organization",
      name: firm.name,
      logo: { "@type": "ImageObject", url: `${base}/logo.svg` },
    },
    mainEntityOfPage: `${base}/insights/${article.slug}`,
  };
}
