"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Avatar } from "@/components/profile/profile-bits";

export interface ProfileSearchEntry {
  id: string;
  name: string;
  code: string;
  avatarUrl?: string | null;
}

interface ProfileSearchProps {
  directory: ProfileSearchEntry[];
  placeholder: string;
  emptyLabel: string;
}

/** Diacritic-insensitive fold, mirrors recipient-search-dropdown's `fold()`. */
const DIACRITIC_START = 0x0300;
const DIACRITIC_END = 0x036f;
const fold = (s: string) =>
  s
    .normalize("NFD")
    .split("")
    .filter((ch) => {
      const c = ch.codePointAt(0) ?? 0;
      return c < DIACRITIC_START || c > DIACRITIC_END;
    })
    .join("")
    .replace(/đ/gi, "d")
    .toLowerCase();

/**
 * Hero "Search Sunner profile" pill — type a name/code, pick a Sunner and jump
 * to their public profile (/profile/{id}).
 */
/** Matches rendered initially and per scroll-triggered page. */
const PAGE = 20;

export default function ProfileSearch({ directory, placeholder, emptyLabel }: ProfileSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE);
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Empty query shows nothing (this is a jump-to-profile search box, not a
  // browse list). Matches are NOT capped — the whole result set is reachable
  // via infinite scroll, not truncated to a fixed 8.
  const matches = useMemo(() => {
    const q = fold(query.trim());
    if (!q) return [];
    return directory.filter((e) => fold(e.name).includes(q) || fold(e.code).includes(q));
  }, [query, directory]);

  // Reset the window on every new query.
  useEffect(() => setVisible(PAGE), [query]);

  const shown = matches.slice(0, visible);
  const onScroll = (e: React.UIEvent<HTMLUListElement>) => {
    const el = e.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 48) {
      setVisible((v) => (v < matches.length ? v + PAGE : v));
    }
  };

  const go = (id: string) => {
    setOpen(false);
    setQuery("");
    router.push(`/profile/${id}`);
  };

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-3 rounded-full border border-white/40 bg-white/5 px-6 py-4 backdrop-blur-sm focus-within:border-[#FFD98A]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
        </svg>
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            blurTimer.current = setTimeout(() => setOpen(false), 150);
          }}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm font-bold text-white outline-none placeholder:font-bold placeholder:text-white/70"
        />
      </div>

      {open && query.trim() ? (
        <ul
          onScroll={onScroll}
          className="absolute left-0 right-0 top-full z-30 mt-2 max-h-80 overflow-auto rounded-2xl bg-[#0B0F12] p-2 shadow-2xl ring-1 ring-white/10"
          onMouseDown={() => {
            if (blurTimer.current) clearTimeout(blurTimer.current);
          }}
        >
          {shown.length === 0 ? (
            <li className="px-4 py-3 text-sm text-white/60">{emptyLabel}</li>
          ) : (
            shown.map((e) => (
              <li key={e.id}>
                <button
                  type="button"
                  onClick={() => go(e.id)}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-white/10"
                >
                  <Avatar name={e.name} size={36} src={e.avatarUrl} />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-white">{e.name}</span>
                    <span className="block text-xs text-white/50">{e.code}</span>
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
