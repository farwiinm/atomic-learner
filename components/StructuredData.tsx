import JsonLd from "./JsonLd";
import { BUSINESS_NAME, EMAIL, PRICES, SITE_URL, SOCIAL_LINKS } from "@/content/site";
import { contactPoint, orgId } from "@/lib/seo";

/** Site-wide: the organisation and the website. */
export default function StructuredData() {
  return (
    <JsonLd
      data={[
        {
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "@id": orgId,
          name: BUSINESS_NAME,
          url: SITE_URL,
          logo: `${SITE_URL}/icon.svg`,
          description:
            "Live one-to-one online tutoring for Cambridge and Edexcel students. Chemistry, Biology, Maths, Physics, Computer Science and ICT.",
          email: EMAIL,
          sameAs: SOCIAL_LINKS.map((s) => s.url),
          priceRange: `USD ${PRICES[0].usd} - USD ${PRICES[1].usd}`,
          knowsLanguage: "en",
          contactPoint,
        },
        { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: BUSINESS_NAME, inLanguage: "en", publisher: { "@id": orgId } },
      ]}
    />
  );
}
