/**
 * Structured-data (JSON-LD) helpers. Keep markup factual: no ratings,
 * reviews or business locations that don't exist.
 */
import { SITE, MARKETS } from "../consts";

export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const abs = (path: string) => new URL(path, SITE.url).href;

export interface Crumb {
  name: string;
  href: string;
}

export function breadcrumbLd(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.href),
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceLd(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  price?: number | null;
  /** Who the service is for, e.g. "Digital agencies". */
  audience?: string;
}) {
  return {
    "@type": "Service",
    "@id": `${abs(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: abs(opts.path),
    provider: { "@id": PERSON_ID },
    // Delivered remotely; these are client markets, not business locations.
    areaServed: MARKETS.map((name) => ({ "@type": "Country", name })),
    availableLanguage: ["English", "French"],
    ...(opts.audience ? { audience: { "@type": "BusinessAudience", audienceType: opts.audience } } : {}),
    ...(typeof opts.price === "number"
      ? {
          offers: {
            "@type": "Offer",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: opts.price,
              priceCurrency: "USD",
            },
          },
        }
      : {}),
  };
}

export function webPageLd(opts: { path: string; name: string; description: string; type?: string; locale?: string }) {
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: opts.locale ?? "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
  };
}
