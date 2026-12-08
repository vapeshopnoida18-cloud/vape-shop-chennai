import type { MetadataRoute } from "next";
import { seoConfig } from "@/config/seo";
import { CATALOG_ITEMS, COLLECTION_PAGES } from "@/data/catalog";
import { getAllLocationSlugs } from "@/data/locations";

const LAST_CONTENT_UPDATE = "2026-12-08";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = seoConfig.siteUrl;

  const collectionEntries: MetadataRoute.Sitemap = COLLECTION_PAGES.map(
    (col) => ({
      url: `${siteUrl}/collections/${col.slug}`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.85,
    })
  );

  const locationEntries: MetadataRoute.Sitemap = getAllLocationSlugs().map(
    (slug) => ({
      url: `${siteUrl}/locations/${slug}`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  const productEntries: MetadataRoute.Sitemap = CATALOG_ITEMS.map((item) => ({
    url: `${siteUrl}/products/${item.slug}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "weekly",
    priority: 0.75,
    images: [`${siteUrl}${item.image}`],
  }));

  return [
    {
      url: `${siteUrl}/`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${siteUrl}/banner/banner1.png`,
        `${siteUrl}/opengraph-image`,
      ],
    },
    {
      url: `${siteUrl}/products`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/locations`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...collectionEntries,
    {
      url: `${siteUrl}/contact`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...locationEntries,
    ...productEntries,
  ];
}
