import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TagBadge } from "@/components/blog/TagBadge";
import { ArticleJsonLd } from "@/components/seo/JsonLd";
import {
  getAdjacentPosts,
  getPostBySlug,
  getPublishedPostSlugs,
} from "@/features/posts/post.queries";
import { MarkdownRenderer } from "@/lib/markdown/render";
import { estimateReadingMinutes } from "@/lib/markdown/utils";
import { generatePostMetadata } from "@/lib/seo/metadata";
import { formatDate } from "@/lib/utils/date";

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

function wasUpdatedLater(publishedAt: string | null, updatedAt: string) {
  if (!publishedAt) return false;
  return (
    new Date(updatedAt).getTime() - new Date(publishedAt).getTime() > ONE_DAY_MS
  );
}

export const revalidate = 60;
export const dynamicParams = true;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const slugs = await getPublishedPostSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return generatePostMetadata(post);
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const adjacent = post.published_at
    ? await getAdjacentPosts(post.published_at).catch(() => null)
    : null;
  const readingMinutes = estimateReadingMinutes(post.content ?? "");
  const showUpdated = wasUpdatedLater(post.published_at, post.updated_at);
  const hasAdjacent = Boolean(adjacent?.previous || adjacent?.next);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-[672px] px-6 py-16"
    >
      <ArticleJsonLd
        title={post.title}
        description={post.meta_description ?? post.excerpt ?? ""}
        slug={post.slug}
        publishedAt={post.published_at}
        updatedAt={post.updated_at}
        imageUrl={post.thumbnail_url}
        keywords={post.tags.map((tag) => tag.name)}
        section={post.category?.name}
      />

      <article>
        {/* Header */}
        <header className="mb-12">
          {post.category && (
            <Link
              href={`/categories/${post.category.slug}`}
              className="mb-4 inline-block text-sm font-semibold text-[var(--accent)] underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:decoration-[var(--accent)]"
            >
              {post.category.name}
            </Link>
          )}

          <h1 className="text-[clamp(2rem,6vw,3rem)] font-extrabold leading-[1.15] tracking-[-0.035em] [word-break:keep-all] text-[var(--foreground)]">
            {post.title}
          </h1>

          {(post.meta_description ?? post.excerpt) && (
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-[var(--muted)]">
              {post.meta_description ?? post.excerpt}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.75rem] text-[var(--muted)]">
            {post.published_at && (
              <time dateTime={post.published_at}>
                {formatDate(post.published_at)}
              </time>
            )}
            {showUpdated && (
              <>
                <span aria-hidden="true" className="text-[var(--border)]">
                  ·
                </span>
                <span>
                  수정{" "}
                  <time dateTime={post.updated_at}>
                    {formatDate(post.updated_at)}
                  </time>
                </span>
              </>
            )}
            <span aria-hidden="true" className="text-[var(--border)]">
              ·
            </span>
            <span>{readingMinutes}분 읽기</span>
          </div>

          {post.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <TagBadge key={tag.slug} name={tag.name} slug={tag.slug} />
              ))}
            </div>
          )}

          {/* Divider */}
          <div className="mt-8 h-[3px] w-12 bg-[var(--accent)]" />
        </header>

        {/* Body */}
        {post.content && (
          <MarkdownRenderer
            content={post.content}
            className="prose max-w-none"
          />
        )}
      </article>

      {/* Previous / next */}
      {adjacent && hasAdjacent && (
        <nav
          aria-label="이전 글과 다음 글"
          className="mt-16 grid gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
        >
          {adjacent.previous ? (
            <Link
              href={`/posts/${adjacent.previous.slug}`}
              rel="prev"
              className="group flex flex-col gap-1"
            >
              <span className="font-mono text-[0.6875rem] text-[var(--muted)]">
                ← 이전 글
              </span>
              <span className="text-[0.9375rem] font-medium leading-snug text-[var(--foreground)] transition-colors duration-150 group-hover:text-[var(--accent)]">
                {adjacent.previous.title}
              </span>
            </Link>
          ) : (
            // 다음 글을 오른쪽 칸에 두기 위한 자리. 한 줄로 쌓이는 모바일에서는 빈 칸이 생기지 않게 숨긴다.
            <span aria-hidden="true" className="hidden sm:block" />
          )}
          {adjacent.next && (
            <Link
              href={`/posts/${adjacent.next.slug}`}
              rel="next"
              className="group flex flex-col gap-1 sm:text-right"
            >
              <span className="font-mono text-[0.6875rem] text-[var(--muted)]">
                다음 글 →
              </span>
              <span className="text-[0.9375rem] font-medium leading-snug text-[var(--foreground)] transition-colors duration-150 group-hover:text-[var(--accent)]">
                {adjacent.next.title}
              </span>
            </Link>
          )}
        </nav>
      )}

      {/* Back link — 위에 이전/다음 글 영역이 있으면 그 구분선을 함께 쓴다. */}
      <div
        className={
          hasAdjacent ? "mt-10" : "mt-12 border-t border-[var(--border)] pt-8"
        }
      >
        <Link
          href="/posts"
          className="text-sm text-[var(--muted)] transition-colors duration-150 hover:text-[var(--accent)]"
        >
          ← 글 목록으로
        </Link>
      </div>
    </main>
  );
}
