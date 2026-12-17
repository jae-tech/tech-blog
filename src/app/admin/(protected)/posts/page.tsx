import Link from "next/link";
import { PostRowActions } from "@/components/admin/PostRowActions";
import { getAdminPosts } from "@/features/posts/post.admin-queries";
import type { PostStatus } from "@/lib/supabase/types";
import { formatDate } from "@/lib/utils/date";

const STATUS_LABEL: Record<PostStatus, string> = {
  published: "발행됨",
  draft: "초안",
  archived: "보관됨",
};

const STATUS_COLOR: Record<PostStatus, string> = {
  published: "text-[var(--success)]",
  draft: "text-[var(--muted)]",
  archived: "text-[var(--muted)]",
};

const FILTERS: { value: PostStatus | "all"; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "published", label: "발행됨" },
  { value: "draft", label: "초안" },
  { value: "archived", label: "보관됨" },
];

function parseFilter(value: string | string[] | undefined): PostStatus | "all" {
  const v = Array.isArray(value) ? value[0] : value;
  return v === "published" || v === "draft" || v === "archived" ? v : "all";
}

export default async function AdminPostsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const filter = parseFilter((await searchParams).status);
  const allPosts = await getAdminPosts();
  const posts =
    filter === "all" ? allPosts : allPosts.filter((p) => p.status === filter);

  const counts: Record<PostStatus | "all", number> = {
    all: allPosts.length,
    published: allPosts.filter((p) => p.status === "published").length,
    draft: allPosts.filter((p) => p.status === "draft").length,
    archived: allPosts.filter((p) => p.status === "archived").length,
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-[var(--foreground)]">
          글 목록
        </h1>
        <Link
          href="/admin/posts/new"
          className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--background)] transition-opacity hover:opacity-90"
        >
          새 글 작성
        </Link>
      </div>

      {/* Summary */}
      <dl className="mb-6 grid grid-cols-3 gap-3">
        {(["published", "draft", "archived"] as const).map((status) => (
          <div
            key={status}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
          >
            <dt className="text-xs text-[var(--muted)]">
              {STATUS_LABEL[status]}
            </dt>
            <dd className="mt-1 font-mono text-lg text-[var(--foreground)]">
              {counts[status]}
            </dd>
          </div>
        ))}
      </dl>

      {/* Filter */}
      <nav
        aria-label="상태 필터"
        className="mb-2 flex flex-wrap gap-1 border-b border-[var(--border)]"
      >
        {FILTERS.map((f) => (
          <Link
            key={f.value}
            href={
              f.value === "all"
                ? "/admin/posts"
                : `/admin/posts?status=${f.value}`
            }
            aria-current={filter === f.value ? "page" : undefined}
            className="-mb-px border-b-2 border-transparent px-3 py-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)] aria-[current=page]:border-[var(--accent)] aria-[current=page]:font-medium aria-[current=page]:text-[var(--foreground)]"
          >
            {f.label}{" "}
            <span className="font-mono text-xs">{counts[f.value]}</span>
          </Link>
        ))}
      </nav>

      {posts.length === 0 ? (
        <p className="py-6 text-sm text-[var(--muted)]">
          {filter === "all"
            ? "작성된 글이 없습니다."
            : "이 상태의 글이 없습니다."}
        </p>
      ) : (
        <div className="flex flex-col divide-y divide-[var(--border)]">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex flex-wrap items-center justify-between gap-4 py-4"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <Link
                  href={`/admin/posts/${post.id}/edit`}
                  className="truncate text-sm font-medium text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
                >
                  {post.title}
                </Link>
                <div className="flex items-center gap-3 font-mono text-xs text-[var(--muted)]">
                  <span className={STATUS_COLOR[post.status]}>
                    {STATUS_LABEL[post.status] ?? post.status}
                  </span>
                  {post.category && <span>{post.category.name}</span>}
                  <span>수정 {formatDate(post.updated_at)}</span>
                </div>
              </div>
              <div className="flex flex-shrink-0 items-center gap-3">
                {post.status === "published" && (
                  <Link
                    href={`/posts/${post.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                  >
                    보기 →
                  </Link>
                )}
                <Link
                  href={`/admin/posts/${post.id}/edit`}
                  className="text-xs text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                >
                  수정
                </Link>
                <PostRowActions
                  postId={post.id}
                  title={post.title}
                  status={post.status}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
