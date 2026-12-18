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
  // 긴 코드 줄은 가로 스크롤되므로 표와 같은 이유로 포커스를 받는다.
  pre: ({ node: _node, ...props }) => (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be keyboard reachable
    <pre tabIndex={0} {...props} />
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
