"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { signout } from "@/app/(auth)/actions";

interface AccountMenuProps {
  labels: { profile: string; dashboard: string; logout: string; account: string };
  /** Show the admin-only Dashboard entry (Figma "Dropdown-profile Admin"). */
  isAdmin?: boolean;
}

const PersonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-6 8-6s8 2 8 6" strokeLinecap="round" />
  </svg>
);
const GridIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <circle cx="6" cy="6" r="2.2" /><circle cx="12" cy="6" r="2.2" /><circle cx="18" cy="6" r="2.2" />
    <circle cx="6" cy="12" r="2.2" /><circle cx="12" cy="12" r="2.2" /><circle cx="18" cy="12" r="2.2" />
  </svg>
);
const ChevronRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Header account menu — Figma "Dropdown-profile" / "Dropdown-profile Admin". */
export default function AccountMenu({ labels, isAdmin = false }: AccountMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const row = "flex items-center justify-between gap-6 px-4 py-3 text-base font-bold text-white transition-colors";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={labels.account}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-full text-white ring-1 ring-white/20 transition-colors hover:bg-white/10"
      >
        <PersonIcon />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-full z-20 mt-2 min-w-[180px] overflow-hidden rounded-xl bg-[#0B0F12] shadow-xl ring-1 ring-white/10"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          <Link href="/profile" role="menuitem" className={`${row} bg-[#2B3138]`} onClick={() => setOpen(false)}>
            <span className="flex items-center gap-2">{labels.profile}</span>
            <PersonIcon />
          </Link>
          {isAdmin ? (
            <Link href="/dashboard" role="menuitem" className={`${row} hover:bg-white/10`} onClick={() => setOpen(false)}>
              {/* TODO(dashboard): admin dashboard route not built yet. */}
              <span>{labels.dashboard}</span>
              <GridIcon />
            </Link>
          ) : null}
          <form action={signout}>
            <button type="submit" role="menuitem" className={`${row} w-full hover:bg-white/10`}>
              <span>{labels.logout}</span>
              <ChevronRight />
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
