import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Före lansering är det noindex i layout.tsx som håller Google ute. Den syns bara om sidan får läsas.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/studio" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
