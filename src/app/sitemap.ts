import type { MetadataRoute } from "next";
import { getCategories } from "@/features/categories/category.queries";
import {
  getPublishedPostSitemapEntries,
  type PostSitemapEntry,
} from "@/features/posts/post.queries";
import { getTags } from "@/features/tags/tag.queries";
import { absoluteUrl } from "@/lib/site/config";

async function safely<T>(load: () => Promise<T[]>): Promise<T[]> {
  try {
    return await load();
  } catch {
    // 빌드 타임 등 Supabase 접근 불가 시 해당 항목은 생략
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, tags, categories] = await Promise.all([
    safely<PostSitemapEntry>(getPublishedPostSitemapEntries),
    safely(getTags),
    safely(getCategories),
  ]);

  const latest = posts[0]?.updated_at
    ? new Date(posts[0].updated_at)
    : new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: latest, priority: 1 },
    { url: absoluteUrl("/posts"), lastModified: latest, priority: 0.9 },
    { url: absoluteUrl("/tags"), lastModified: latest, priority: 0.5 },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/posts/${post.slug}`),
    lastModified: new Date(post.updated_at ?? post.published_at ?? Date.now()),
    priority: 0.8,
  }));

  const tagRoutes: MetadataRoute.Sitemap = tags.map((tag) => ({
    url: absoluteUrl(`/tags/${tag.slug}`),
    priority: 0.4,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((category) => ({
    url: absoluteUrl(`/categories/${category.slug}`),
    priority: 0.5,
  }));

  return [...staticRoutes, ...postRoutes, ...categoryRoutes, ...tagRoutes];
}
