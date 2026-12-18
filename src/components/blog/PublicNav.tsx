"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/posts", label: "글" },
  { href: "/tags", label: "태그" },
];

export function PublicNav() {
  const pathname = usePathname();

  return (
    <>
      <Link
        href="/"
        aria-current={pathname === "/" ? "page" : undefined}
        className="text-[1.25rem] font-extrabold tracking-[-0.04em] text-[var(--foreground)] transition-colors duration-150 hover:text-[var(--accent)]"
      >
        jae.tech
      </Link>
      <nav aria-label="주요 탐색">
        <ul className="flex list-none items-center gap-6">
          {items.map((item) => {
            const current =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className="text-sm text-[var(--muted)] transition-colors duration-150 hover:text-[var(--foreground)] aria-[current=page]:font-semibold aria-[current=page]:text-[var(--foreground)] aria-[current=page]:underline aria-[current=page]:decoration-[var(--accent)] aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-[6px]"
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
