"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Avatar } from "@/components/profile/profile-bits";

export interface RecipientEntry {
  id: string;
  name: string;
  code: string;
  department: string;
  avatar_url?: string | null;
}

interface RecipientSearchDropdownProps {
  directory: RecipientEntry[];
  placeholder: string;
  onSelect: (entry: RecipientEntry | null) => void;
  /** Committed on mount when the form is deep-linked from a profile (?to={id}). */
  initialSelected?: RecipientEntry;
}

/** Diacritic-insensitive search: an unaccented query matches accented names. */
const fold = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();

/**
 * Recipient search — Figma "Recipient dropdown list for sending Kudos":
 * type-to-filter list with avatar, name and employee code.
 */
/** Items rendered initially and per scroll-triggered page. */
const PAGE = 20;

export default function RecipientSearchDropdown({ directory, placeholder, onSelect, initialSelected }: RecipientSearchDropdownProps) {
  const [query, setQuery] = useState(initialSelected ? `${initialSelected.name} (${initialSelected.code})` : "");
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<RecipientEntry | null>(initialSelected ?? null);
  const [visible, setVisible] = useState(PAGE);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  // Full match set — the whole directory when nothing is being searched (empty
  // query, OR the input still shows the committed pick's "Name (code)" label,
  // so re-clicking to change recipient reopens the whole list instead of an
  // empty one). No 8-item cap; a name/code search narrows it otherwise.
  const matches = useMemo(() => {
    const pickedLabel = picked ? `${picked.name} (${picked.code})` : null;
    const q = fold(query.trim());
    if (!q || query === pickedLabel) return directory;
    return directory.filter((d) => fold(d.name).includes(q) || fold(d.code).includes(q));
  }, [directory, query, picked]);

  // Reset the window whenever the result set or open-state changes.
  useEffect(() => setVisible(PAGE), [query, open]);

  const shown = matches.slice(0, visible);

  // Infinite scroll: reveal the next page as the list nears its bottom.
  const onScroll = (e: React.UIEvent<HTMLUListElement>) => {
    const el = e.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 48) {
      setVisible((v) => (v < matches.length ? v + PAGE : v));
    }
  };

  const pick = (entry: RecipientEntry) => {
    setPicked(entry);
    setQuery(`${entry.name} (${entry.code})`);
    setOpen(false);
    onSelect(entry);
  };

  const onChange = (value: string) => {
    setQuery(value);
    setOpen(true);
    if (picked) {
      // Editing the text invalidates the previous pick.
      setPicked(null);
      onSelect(null);
    }
  };

  return (
    <div ref={ref} className="relative">
      <input
        value={query}
        onChange={(e) => onChange(e.target.value)}
        // Select the committed label on focus so typing immediately replaces it
        // with a fresh search; the list also reopens (see `matches`).
        onFocus={(e) => {
          setOpen(true);
          if (picked) e.currentTarget.select();
        }}
        placeholder={placeholder}
        className="w-full rounded-lg border border-[#D9CBA6] bg-white px-4 py-3 text-[#1a1a1a] placeholder:text-[#9b9384] focus:border-[#C8A64B] focus:outline-none"
      />
      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#1a1a1a]" aria-hidden>
        ▾
      </span>

      {open && shown.length > 0 ? (
        <ul
          onScroll={onScroll}
          className="absolute left-0 right-0 top-full z-30 mt-1 max-h-72 overflow-auto rounded-xl bg-[#0B0F12] py-1 shadow-xl ring-1 ring-white/10"
        >
          {shown.map((d) => (
            <li key={d.id}>
              <button
                type="button"
                onClick={() => pick(d)}
                className="flex w-full items-center gap-3 px-3 py-2 text-left transition-colors hover:bg-white/10"
              >
                <Avatar name={d.name} size={36} src={d.avatar_url} />
                <span>
                  <span className="block text-sm font-bold leading-tight text-white">{d.name}</span>
                  <span className="block text-xs text-white/50">{d.code}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
