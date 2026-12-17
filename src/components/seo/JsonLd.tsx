import {
  AUTHOR_NAME,
  absoluteUrl,
  GITHUB_URL,
  ogImageUrl,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site/config";

function JsonLdScript({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: trusted JSON-LD, `<` escaped
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const author = {
  "@type": "Person",
  name: AUTHOR_NAME,
  url: GITHUB_URL,
  sameAs: [GITHUB_URL],
};

interface ArticleJsonLdProps {
  title: string;
  description: string;
  slug: string;
  publishedAt: string | null;
  updatedAt: string;
  imageUrl?: string | null;
  keywords?: string[];
  section?: string | null;
}

export function ArticleJsonLd({
  title,
  description,
  slug,
  publishedAt,
  updatedAt,
  imageUrl,
  keywords = [],
  section,
}: ArticleJsonLdProps) {
  const url = absoluteUrl(`/posts/${slug}`);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: publishedAt ?? updatedAt,
    dateModified: updatedAt,
    inLanguage: "ko-KR",
    author,
    publisher: { "@type": "Person", name: AUTHOR_NAME, url: GITHUB_URL },
    image: imageUrl ?? absoluteUrl(ogImageUrl(slug)),
    isPartOf: { "@type": "Blog", name: SITE_NAME, url: SITE_URL },
    ...(keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
    ...(section ? { articleSection: section } : {}),
  };

  return <JsonLdScript schema={schema} />;
}

export function WebsiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: "ko-KR",
        author,
      },
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/#blog`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: "ko-KR",
        author,
      },
    ],
  };

  return <JsonLdScript schema={schema} />;
}
