import { GITHUB_URL, RSS_PATH, SITE_NAME } from "@/lib/site/config";

const linkClass =
  "text-[var(--muted)] transition-colors duration-150 hover:text-[var(--foreground)]";

export function PublicFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--border)]">
      <div className="mx-auto flex w-full max-w-[672px] flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm">
        <p className="font-mono text-[0.75rem] text-[var(--muted)]">
          © {new Date().getFullYear()} {SITE_NAME}
        </p>
        <ul className="flex list-none items-center gap-5">
          <li>
            <a href={RSS_PATH} className={linkClass}>
              RSS
            </a>
          </li>
          <li>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer me"
              className={linkClass}
            >
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
