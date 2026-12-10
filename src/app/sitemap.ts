import type { MetadataRoute } from "next";
import { getCategories, getPublishedPosts } from "@/lib/data/public";
import { siteUrl } from "@/lib/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories] = await Promise.all([getPublishedPosts(1000), getCategories()]);

  return [
    { url: siteUrl, changeFrequency: "daily", priority: 1 },
    ...posts.map((post) => ({
      url: `${siteUrl}/artigo/${post.slug}`,
      lastModified: post.published_at ?? undefined,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...categories.map((category) => ({
      url: `${siteUrl}/categoria/${category.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
  ];
}
