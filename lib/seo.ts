import type { Metadata } from "next";
import { BUSINESS_NAME, EMAIL, PRICES, SITE_URL } from "@/content/site";

/** One place for page metadata: title, description, canonical, social cards, robots. */
export function pageMeta({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url === SITE_URL ? `${SITE_URL}/` : url },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { type: "website", siteName: BUSINESS_NAME, locale: "en", title, description, url, images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: ["/twitter-image"] },
  };
}

/** Structured data helpers. Render with <JsonLd data={...} />. */
export const orgId = `${SITE_URL}/#organization`;

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: BUSINESS_NAME, path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceLd({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Online tutoring",
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": orgId },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: PRICES[0].usd,
      highPrice: PRICES[1].usd,
      offerCount: PRICES.length,
    },
  };
}

export const contactPoint = { "@type": "ContactPoint", contactType: "customer support", email: EMAIL, availableLanguage: "English" };
