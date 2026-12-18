import { PublicFooter } from "@/components/blog/PublicFooter";
import { PublicNav } from "@/components/blog/PublicNav";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-[var(--foreground)] px-3 py-2 text-sm font-medium text-[var(--background)] transition-transform focus:translate-y-0"
      >
        본문으로 건너뛰기
      </a>
      <header className="sticky top-0 z-50 border-t-[6px] border-t-[var(--accent)] border-b border-b-[var(--border)] bg-[var(--background)]/85 backdrop-blur-sm">
        <div className="mx-auto flex h-[var(--header-height)] w-full max-w-[672px] items-center justify-between px-6">
          <PublicNav />
        </div>
      </header>
      {children}
      <PublicFooter />
    </>
  );
}
