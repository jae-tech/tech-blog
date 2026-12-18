import Link from "next/link";
import type { PostListItem } from "@/features/posts/post.types";

interface PostCardProps {
  post: PostListItem;
  /** 연도 묶음 안에서는 연도를 생략하고 월.일만 보여준다. */
  compactDate?: boolean;
}

function dateParts(iso: string) {
  const date = new Date(iso);
  const pad = (value: number) => String(value).padStart(2, "0");
  const monthDay = `${pad(date.getMonth() + 1)}.${pad(date.getDate())}`;
  return { year: String(date.getFullYear()), monthDay };
}

export function PostCard({ post, compactDate = false }: PostCardProps) {
  const parts = post.published_at ? dateParts(post.published_at) : null;

  return (
    <article className="group border-b border-[var(--border)] last:border-0">
      <Link
        href={`/posts/${post.slug}`}
        className="flex items-baseline gap-5 py-4 sm:gap-8"
      >
        <time
          dateTime={post.published_at ?? undefined}
          className="w-[4.5rem] shrink-0 font-mono text-[0.8125rem] tabular-nums text-[var(--muted)]"
        >
          {parts &&
            (compactDate ? parts.monthDay : `${parts.year}.${parts.monthDay}`)}
        </time>
        <span className="text-[1.1875rem] font-semibold leading-snug tracking-tight text-[var(--foreground)] underline decoration-transparent decoration-2 underline-offset-[0.3em] transition-colors duration-150 group-hover:text-[var(--accent)] group-hover:decoration-[var(--accent)]">
          {post.title}
        </span>
      </Link>
    </article>
  );
}
