
import type { MetadataRoute } from "next";
import { productPages, productPath, siteUrl } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://hoazen.store",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...productPages.map(({ slug }) => ({ url: siteUrl(productPath(slug)) })),
  ];
}
