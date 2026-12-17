import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { getPostBySlug } from "@/features/posts/post.queries";
import { loadOgFont } from "@/lib/seo/og-font";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site/config";
import { formatDate } from "@/lib/utils/date";

const SIZE = { width: 1200, height: 630 };
const COLORS = {
  background: "#fafaf9",
  foreground: "#1a1a1c",
  muted: "#62625c",
  border: "#d4d4cc",
  accent: "#c2410c",
};

async function loadPostSummary(slug: string | null) {
  if (!slug) return null;
  try {
    const post = await getPostBySlug(slug);
    if (!post) return null;
    return {
      title: post.meta_title ?? post.title,
      category: post.category?.name ?? null,
      date: post.published_at ? formatDate(post.published_at) : null,
    };
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  const post = await loadPostSummary(slug);

  const title = post?.title ?? SITE_NAME;
  const eyebrow = post?.category ?? SITE_TAGLINE;
  const footer = post?.date ? `${SITE_NAME} · ${post.date}` : SITE_NAME;

  const font = await loadOgFont(`${title}${eyebrow}${footer}`);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "80px 88px",
        backgroundColor: COLORS.background,
        borderTop: `12px solid ${COLORS.accent}`,
        fontFamily: font ? "Noto Sans KR" : "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 28,
          color: COLORS.accent,
          letterSpacing: 2,
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: title.length > 40 ? 56 : 68,
          fontWeight: 700,
          lineHeight: 1.25,
          color: COLORS.foreground,
          letterSpacing: -1,
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: "flex",
          paddingTop: 28,
          borderTop: `2px solid ${COLORS.border}`,
          fontSize: 28,
          color: COLORS.muted,
        }}
      >
        {footer}
      </div>
    </div>,
    {
      ...SIZE,
      fonts: font
        ? [{ name: "Noto Sans KR", data: font, weight: 700, style: "normal" }]
        : undefined,
      headers: {
        "Cache-Control":
          "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      },
    },
  );
}
