import type { Metadata } from "next";
import Link from "next/link";
import { PostList } from "@/components/blog/PostList";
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
      <section aria-labelledby="intro-title" className="mb-20 pt-6">
        <h1
          id="intro-title"
          className="text-[clamp(3rem,13vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-[var(--foreground)]"
        >
          {SITE_NAME}
        </h1>
        <p className="mt-6 max-w-[30rem] text-[1.0625rem] leading-relaxed text-[var(--muted)] [text-wrap:balance] [word-break:keep-all]">
          직접 만들고 부딪히며 배운 것들을 기록합니다. 무엇을 만들었고, 어디서
          막혔고, 다음엔 무엇을 다르게 할지 남겨 둡니다.
        </p>
      </section>

      {/* Recent posts */}
      <section aria-labelledby="recent-title">
        <div className="mb-6 flex items-baseline justify-between">
          <h2
            id="recent-title"
            className="text-xl font-bold tracking-tight text-[var(--foreground)]"
          >
            최근 글
          </h2>
          {posts.length > 0 && (
            <Link
              href="/posts"
              className="text-sm text-[var(--muted)] underline decoration-[var(--border)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
            >
              전체 보기
            </Link>
          )}
        </div>

        {posts.length === 0 ? (
          <p className="py-5 text-sm text-[var(--muted)]">
            아직 게시된 글이 없습니다.
          </p>
        ) : (
          <PostList posts={posts} />
        )}
      </section>
    </main>
  );
}
