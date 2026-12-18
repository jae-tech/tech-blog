import { PostCard } from "@/components/blog/PostCard";
import type { PostListItem } from "@/features/posts/post.types";

interface PostListProps {
  posts: PostListItem[];
}

function groupByYear(posts: PostListItem[]) {
  const groups = new Map<string, PostListItem[]>();
  for (const post of posts) {
    const year = post.published_at
      ? String(new Date(post.published_at).getFullYear())
      : "작성 중";
    groups.set(year, [...(groups.get(year) ?? []), post]);
  }
  return [...groups.entries()];
}

/** 연도별로 묶은 글 목록. 연도는 왼쪽에 큰 숫자로, 글은 날짜 + 제목 한 줄로 보여준다. */
export function PostList({ posts }: PostListProps) {
  return (
    <div className="flex flex-col gap-10">
      {groupByYear(posts).map(([year, items]) => (
        <section
          key={year}
          aria-label={`${year}년 글`}
          className="grid gap-x-8 sm:grid-cols-[5.5rem_1fr]"
        >
          <div
            aria-hidden="true"
            className="pt-3 font-mono text-[2.25rem] font-medium leading-none tracking-tighter text-[var(--border)] sm:sticky sm:top-20 sm:self-start"
          >
            {year}
          </div>
          <div className="border-t-2 border-[var(--foreground)]">
            {items.map((post) => (
              <PostCard key={post.id} post={post} compactDate />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
