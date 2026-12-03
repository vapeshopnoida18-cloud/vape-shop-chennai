import type { MetadataRoute } from "next";
import { seoConfig } from "@/config/seo";
import { CATALOG_ITEMS } from "@/data/catalog";
import { CHENNAI_HUBS, CHENNAI_LOCALITIES } from "@/data/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!seoConfig.siteUrl) {
    return [];
  }

  const productEntries: MetadataRoute.Sitemap = CATALOG_ITEMS.map((item) => ({
    url: `${seoConfig.siteUrl}/products/${item.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const locationSlugs = new Set<string>([
    ...CHENNAI_LOCALITIES.map((l) => l.slug),
    ...CHENNAI_HUBS.map((h) => h.slug),
  ]);

  const locationEntries: MetadataRoute.Sitemap = [...locationSlugs].map(
    (slug) => ({
      url: `${seoConfig.siteUrl}/locations/${slug}`,
      changeFrequency: "weekly",
      priority: 0.75,
    })
  );

  return [
    {
      url: `${seoConfig.siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${seoConfig.siteUrl}/locations`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${seoConfig.siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...locationEntries,
    ...productEntries,
  ];
}
