export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001"
).replace(/\/$/, "");
export const SITE_NAME = "jae.tech";
export const SITE_TAGLINE = "작업 기록과 회고";
export const SITE_DESCRIPTION =
  "직접 만들고 부딪히며 배운 것들의 작업 기록과 회고를 남기는 개발 블로그";
export const AUTHOR_NAME = "jae";
export const GITHUB_URL = "https://github.com/jae-tech";
export const RSS_PATH = "/api/rss";

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function ogImageUrl(slug?: string): string {
  return slug ? `/api/og?slug=${encodeURIComponent(slug)}` : "/api/og";
}

/** 페이지 metadata의 alternates는 layout 값을 덮어쓰므로 각 페이지에 함께 넣는다. */
export const RSS_ALTERNATE_TYPES = {
  "application/rss+xml": [{ url: RSS_PATH, title: SITE_NAME }],
};
