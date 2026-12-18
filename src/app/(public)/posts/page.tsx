import type { Metadata } from "next";
import { PostList } from "@/components/blog/PostList";
import { getPublishedPosts } from "@/features/posts/post.queries";
import { generateListMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = generateListMetadata({
  title: "글 목록",
  description: "모든 게시글을 확인하세요.",
  path: "/posts",
});

export default async function PostsPage() {
  const posts = await getPublishedPosts();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-[672px] px-6 py-20"
    >
      <h1 className="mb-12 text-[clamp(2.25rem,8vw,3.5rem)] font-extrabold leading-none tracking-[-0.04em] text-[var(--foreground)]">
        글 목록
      </h1>

      {posts.length === 0 ? (
        <p className="text-[var(--muted)] text-sm">
          아직 게시된 글이 없습니다.
        </p>
      ) : (
        <PostList posts={posts} />
      )}
    </main>
  );
}
