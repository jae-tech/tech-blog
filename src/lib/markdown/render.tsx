"use client";

import ReactMarkdown, { type Components } from "react-markdown";
import rehypeAutoLinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

const markdownComponents: Components = {
  // 스크롤 가능한 영역은 키보드로도 스크롤할 수 있도록 포커스를 받는다.
  table: ({ node: _node, ...props }) => (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be keyboard reachable
    <div className="table-scroll" tabIndex={0}>
      <table {...props} />
    </div>
  ),
};

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({
  content,
  className,
}: MarkdownRendererProps) {
  return (
    <div className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug, rehypeAutoLinkHeadings]}
        components={markdownComponents}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
