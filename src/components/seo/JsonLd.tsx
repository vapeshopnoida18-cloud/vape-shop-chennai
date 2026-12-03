import type { Graph } from "schema-dts";
import { seoConfig } from "@/config/seo";
import { FAQ_ITEMS } from "@/data/catalog";

export function JsonLd() {
  const baseUrl = seoConfig.siteUrl;
  const orgId = baseUrl ? `${baseUrl}/#organization` : "#organization";
  const websiteId = baseUrl ? `${baseUrl}/#website` : "#website";
  const webpageId = baseUrl ? `${baseUrl}/#webpage` : "#webpage";

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: seoConfig.brandName,
        logo: baseUrl ? `${baseUrl}/logo.png` : "/logo.png",
        ...(baseUrl ? { url: `${baseUrl}/` } : {}),
        ...(seoConfig.email ? { email: seoConfig.email } : {}),
        ...(seoConfig.phone ? { telephone: seoConfig.phone } : {}),
        areaServed: {
          "@type": "City",
          name: seoConfig.city,
          containedInPlace: {
            "@type": "State",
            name: seoConfig.region,
          },
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: seoConfig.brandName,
        ...(baseUrl ? { url: `${baseUrl}/` } : {}),
        inLanguage: seoConfig.language,
        publisher: {
          "@id": orgId,
        },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        name: seoConfig.title,
        description: seoConfig.description,
        ...(baseUrl ? { url: `${baseUrl}/` } : {}),
        inLanguage: seoConfig.language,
        isPartOf: {
          "@id": websiteId,
        },
        about: {
          "@id": orgId,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  const json = JSON.stringify(graph).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
