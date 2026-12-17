export function extractExcerpt(markdown: string, maxLength = 160): string {
  const text = markdown
    .replace(/^#{1,6}\s+.+$/gm, "")
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`{1,3}[^`]*`{1,3}/g, "")
    .replace(/[*_~`>#-]/g, "")
    .replace(/\n+/g, " ")
    .trim();

  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

export function extractHeadings(
  markdown: string,
): { level: number; text: string; id: string }[] {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const headings: { level: number; text: string; id: string }[] = [];

  for (const match of markdown.matchAll(headingRegex)) {
    const level = match[1].length;
    const text = match[2].trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    headings.push({ level, text, id });
  }

  return headings;
}

const CHARS_PER_MINUTE = 500;
const CODE_LINES_PER_MINUTE = 40;

/**
 * 한국어 기준 읽는 시간(분). 본문은 글자 수, 코드 블록은 줄 수로 계산한다.
 */
export function estimateReadingMinutes(markdown: string): number {
  let codeLines = 0;
  const prose = markdown.replace(/```[\s\S]*?```/g, (block) => {
    codeLines += block.split("\n").length - 2;
    return "";
  });
  const chars = prose
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`~-]/g, "")
    .replace(/\s+/g, "").length;

  const minutes =
    chars / CHARS_PER_MINUTE + Math.max(codeLines, 0) / CODE_LINES_PER_MINUTE;
  return Math.max(1, Math.round(minutes));
}
