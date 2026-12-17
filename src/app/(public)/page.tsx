import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/blog/PostCard";
import { WebsiteJsonLd } from "@/components/seo/JsonLd";
import { getPublishedPosts } from "@/features/posts/post.queries";
import {
  RSS_ALTERNATE_TYPES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/site/config";

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME} — ${SITE_TAGLINE}` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/", types: RSS_ALTERNATE_TYPES },
};

export default async function HomePage() {
  const posts = await getPublishedPosts({ limit: 8 });

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-[672px] px-6 py-16"
    >
      <WebsiteJsonLd />

      {/* Intro */}
      <section aria-labelledby="intro-title" className="mb-16">
        <p className="mb-3 font-mono text-[0.6875rem] uppercase tracking-widest text-[var(--accent)]">
          {SITE_TAGLINE}
        </p>
        <h1
          id="intro-title"
          className="text-[2rem] font-semibold tracking-tight text-[var(--foreground)]"
        >
          {SITE_NAME}
        </h1>
        <p className="mt-4 max-w-[34rem] text-[1rem] leading-relaxed text-[var(--muted)]">
          직접 만들고 부딪히며 배운 것들을 기록합니다. 무엇을 만들었고, 어디서
          막혔고, 다음엔 무엇을 다르게 할지 남겨 둡니다.
        </p>
      </section>

      {/* Recent posts */}
      <section aria-labelledby="recent-title">
        <div className="mb-2 flex items-baseline justify-between border-b border-[var(--border)] pb-3">
          <h2
            id="recent-title"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            최근 글
          </h2>
          {posts.length > 0 && (
            <Link
              href="/posts"
              className="text-sm text-[var(--muted)] transition-colors duration-150 hover:text-[var(--accent)]"
            >
              전체 보기 →
            </Link>
          )}
        </div>

        {posts.length === 0 ? (
          <p className="py-5 text-sm text-[var(--muted)]">
            아직 게시된 글이 없습니다.
          </p>
        ) : (
          <div className="flex flex-col">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
