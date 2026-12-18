import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostList } from "@/components/blog/PostList";
import { getPublishedPosts } from "@/features/posts/post.queries";
import { getTagBySlug } from "@/features/tags/tag.queries";
import { generateListMetadata } from "@/lib/seo/metadata";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tag = await getTagBySlug(slug);
  if (!tag) return {};
  return generateListMetadata({
    title: `#${tag.name}`,
    description: `${tag.name} 태그가 달린 글 목록`,
    path: `/tags/${slug}`,
  });
}

export default async function TagPage({ params }: Props) {
  const { slug } = await params;
  const tag = await getTagBySlug(slug);
  if (!tag) notFound();

  const posts = await getPublishedPosts({ tagSlug: slug });

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-[672px] px-6 py-20"
    >
      <h1 className="mb-10 text-[clamp(2.25rem,8vw,3.5rem)] font-extrabold leading-none tracking-[-0.04em] text-[var(--foreground)]">
        #{tag.name}
      </h1>

      {posts.length === 0 ? (
        <p className="text-[var(--muted)] text-sm">이 태그의 글이 없습니다.</p>
      ) : (
        <PostList posts={posts} />
      )}
    </main>
  );
}
