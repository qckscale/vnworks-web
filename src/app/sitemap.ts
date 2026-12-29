import type { MetadataRoute } from "next";
import { categoryHref, getArbeten, usedCategories } from "@/content/arbeten";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const arbeten = await getArbeten();

  return [
    { url: siteUrl },
    { url: `${siteUrl}/arbeten` },
    ...usedCategories(arbeten).map((category) => ({ url: `${siteUrl}${categoryHref(category)}` })),
    ...arbeten.map(({ slug, updatedAt }) => ({
      url: `${siteUrl}/arbeten/${slug}`,
      lastModified: updatedAt,
    })),
  ];
}
