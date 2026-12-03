import type { MetadataRoute } from "next";
import { seoConfig } from "@/config/seo";

export default function robots(): MetadataRoute.Robots {
  const rules: MetadataRoute.Robots["rules"] = {
    userAgent: "*",
    allow: "/",
  };

  if (seoConfig.siteUrl) {
    return {
      rules,
      sitemap: `${seoConfig.siteUrl}/sitemap.xml`,
      host: seoConfig.siteUrl,
    };
  }

  return {
    rules,
  };
}
