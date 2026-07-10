"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavLinkItem {
  key: string;
  href: string;
  label: string;
}

/** True when `href` is the current route (prefix match for sub-routes). */
function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

/** Header nav with route-aware active state (gold underline on the current tab). */
export default function NavLinks({ items }: { items: NavLinkItem[] }) {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-6 md:flex" style={{ fontFamily: "var(--font-montserrat)" }}>
      {items.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          aria-current={isActive(pathname, item.href) ? "page" : undefined}
          className={
            isActive(pathname, item.href)
              ? "border-b-2 border-[#FFEA9E] pb-1 text-sm font-bold text-[#FFEA9E]"
              : "pb-1 text-sm font-medium text-white/80 transition-colors hover:text-white"
          }
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
