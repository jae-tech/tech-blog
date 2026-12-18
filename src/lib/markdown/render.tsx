// "use client"를 두지 않는다: 공개 글 페이지에서는 서버 컴포넌트로 렌더되어
// 마크다운 라이브러리가 브라우저로 내려가지 않고, 관리자 미리보기(클라이언트)에서는 그대로 클라이언트에서 렌더된다.
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeAutoLinkHeadings, {
  type Options as AutoLinkOptions,
} from "rehype-autolink-headings";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

// 제목 끝에 보이는 "#" 링크를 붙여 섹션 주소를 복사할 수 있게 한다.
// 제목 자체에 id가 있으므로 링크는 보조 기술과 탭 순서에서 뺀다.
const autoLinkOptions: AutoLinkOptions = {
  behavior: "append",
  properties: {
    className: ["heading-anchor"],
    ariaHidden: "true",
    tabIndex: -1,
  },
  content: { type: "text", value: "#" },
};

// 본문 속 HTML(<kbd>, <details> 등)을 렌더하되 GitHub 기준 허용 목록으로 정리한다.
// remark-gfm 각주가 이미 "user-content-" 접두사를 붙이므로 id에 접두사를 한 번 더 붙이지 않는다.
const sanitizeSchema = { ...defaultSchema, clobberPrefix: "" };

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
        rehypePlugins={[
          rehypeRaw,
          // sanitize는 HTML을 만드는 플러그인보다 먼저 둔다 (이후 단계 결과가 지워지지 않도록).
          [rehypeSanitize, sanitizeSchema],
          rehypeSlug,
          [rehypeAutoLinkHeadings, autoLinkOptions],
          // 언어가 지정된 코드 블록만 강조한다 (자동 감지는 끈 기본값 유지).
          rehypeHighlight,
        ]}
        components={markdownComponents}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
