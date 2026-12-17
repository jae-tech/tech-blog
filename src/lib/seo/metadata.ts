import type { Metadata } from "next";
import {
  absoluteUrl,
  ogImageUrl,
  RSS_ALTERNATE_TYPES,
  SITE_NAME,
} from "@/lib/site/config";
import type { PostWithRelations } from "@/lib/supabase/types";

const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

export function generatePostMetadata(post: PostWithRelations): Metadata {
  const title = post.meta_title ?? post.title;
  const description = post.meta_description ?? post.excerpt ?? "";
  const url = absoluteUrl(`/posts/${post.slug}`);
  const image = post.thumbnail_url
    ? { url: post.thumbnail_url }
    : { url: ogImageUrl(post.slug), ...OG_IMAGE_SIZE, alt: title };

  return {
    title,
    description,
    alternates: { canonical: url, types: RSS_ALTERNATE_TYPES },
    keywords: post.tags.map((tag) => tag.name),
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "ko_KR",
      publishedTime: post.published_at ?? undefined,
      modifiedTime: post.updated_at,
      tags: post.tags.map((tag) => tag.name),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

/**
 * 목록 페이지 메타데이터. 사이트명은 root layout의 title template이 붙인다.
 */
export function generateListMetadata(options: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(options.path);
  const ogTitle = `${options.title} — ${SITE_NAME}`;
  return {
    title: options.title,
    description: options.description,
    alternates: { canonical: url, types: RSS_ALTERNATE_TYPES },
    openGraph: {
      type: "website",
      title: ogTitle,
      description: options.description,
      url,
      siteName: SITE_NAME,
      locale: "ko_KR",
      images: [{ url: ogImageUrl(), ...OG_IMAGE_SIZE, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: options.description,
      images: [ogImageUrl()],
    },
  };
}
