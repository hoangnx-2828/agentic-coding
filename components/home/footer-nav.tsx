"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface FooterLink {
  label: string;
  href: string;
}

/** True when `href` is the current route (prefix match for sub-routes). */
function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

/**
 * Footer titles — every item is route-aware; the CURRENT page's title is framed
 * in a rounded rectangle (per the footer design), the rest are plain white.
 * `display:contents` lets the links join the footer's justify-between row so
 * they spread across the full width.
 */
export default function FooterNav({ links }: { links: FooterLink[] }) {
  const pathname = usePathname();

  return (
    <nav className="contents">
      {links.map((l) => {
        const active = isActive(pathname, l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "rounded-md bg-white/[0.06] px-5 py-2.5 text-[#FFEA9E] ring-1 ring-white/15"
                : "px-2 text-white transition-colors hover:text-[#FFEA9E]"
            }
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
