"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { NotificationView } from "@/lib/notifications/notifications-dal";
import type { NotificationStrings } from "@/lib/i18n/dictionaries/notification-content";
import NotificationItem from "./notification-item";

export interface NotificationBellProps {
  items: (NotificationView & { message: string; timeLabel: string })[];
  unreadCount: number;
  labels: NotificationStrings & { bell: string };
  markReadAction: (id: number) => Promise<void>;
}

/** Header bell + dropdown panel (Figma "Notifications" overlay). */
export default function NotificationBell({ items, unreadCount, labels, markReadAction }: NotificationBellProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={labels.bell}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.7 21a2 2 0 0 1-3.4 0" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {unreadCount > 0 ? (
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" aria-hidden />
        ) : null}
      </button>

      {open ? (
        <div
          className="absolute right-0 top-full z-30 mt-3 w-[420px] overflow-hidden rounded-b-xl bg-[#101720] shadow-2xl ring-1 ring-white/10"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          <div className="flex items-center justify-between px-5 py-4">
            <h2 className="text-xl font-extrabold text-white">{labels.title}</h2>
            <span className="flex items-center gap-3">
              <Link href="/notifications" onClick={() => setOpen(false)} className="text-sm font-bold text-white hover:text-[#FFD98A]">
                {labels.viewAll}
              </Link>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden>
                <path d="M4 6h16M7 12h13M10 18h10" strokeLinecap="round" />
              </svg>
            </span>
          </div>
          <div className="max-h-[70vh] divide-y divide-white/10 overflow-y-auto">
            {items.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-white/60">{labels.empty}</p>
            ) : (
              items.map((n) => (
                <NotificationItem
                  key={n.id}
                  notification={n}
                  message={n.message}
                  timeLabel={n.timeLabel}
                  standardsLabel={labels.standardsLink}
                  markReadAction={markReadAction}
                />
              ))
            )}
          </div>

          {/* View-all footer (mirrors the header link, per request). */}
          {items.length > 0 ? (
            <Link
              href="/notifications"
              onClick={() => setOpen(false)}
              className="block border-t border-white/10 px-5 py-3.5 text-center text-sm font-bold text-white transition-colors hover:bg-white/5 hover:text-[#FFD98A]"
            >
              {labels.viewAll}
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
