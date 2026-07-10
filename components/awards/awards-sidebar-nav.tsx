"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export interface AwardsSidebarItem {
  slug: string;
  title: string;
}

/**
 * Sticky sidebar for the award detail rows with scroll-spy: the item whose
 * section is currently in view gets the gold active style (spec: menu follows
 * scrolling). Sections are matched by their #slug element ids.
 */
export default function AwardsSidebarNav({ items }: { items: AwardsSidebarItem[] }) {
  const [active, setActive] = useState(items[0]?.slug ?? "");

  useEffect(() => {
    // Active = the LAST section whose top has crossed the reading line
    // (~240px under the fixed header), i.e. the one currently being read.
    const onScroll = () => {
      let current = items[0]?.slug ?? "";
      for (const item of items) {
        const el = document.getElementById(item.slug);
        if (el && el.getBoundingClientRect().top <= 240) current = item.slug;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  return (
    <nav className="hidden lg:block">
      <ul className="sticky top-28 space-y-4">
        {items.map((a) => (
          <li key={a.slug}>
            <Link
              href={`#${a.slug}`}
              aria-current={active === a.slug ? "true" : undefined}
              onClick={() => setActive(a.slug)}
              className={`flex items-center gap-2 text-sm transition-colors ${
                active === a.slug ? "font-bold text-[#FFD98A]" : "text-white/70 hover:text-white"
              }`}
            >
              <span aria-hidden>🏆</span> {a.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
