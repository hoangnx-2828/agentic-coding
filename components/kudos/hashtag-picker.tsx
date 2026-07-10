"use client";

import { useEffect, useRef, useState } from "react";

// Preset hashtags — Figma "Dropdown list hashtag" (p9zO-c4a4x).
// TODO(hashtags): load from Supabase / a shared tag list.
const PRESET = [
  "High-perorming",
  "BE PROFESSIONAL",
  "BE OPTIMISTIC",
  "BE A TEAM",
  "THINK OUTSIDE THE BOX",
  "GET RISKY",
  "GO FAST",
  "WASSHOI",
];

interface HashtagPickerProps {
  selected: string[];
  onChange: (next: string[]) => void;
  max?: number;
  addLabel: string;
  maxLabel: string;
}

const Check = () => (
  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FFD98A] text-[#1a1a1a]">
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

/** Multi-select hashtag dropdown (checkmark on selected). */
export default function HashtagPicker({ selected, onChange, max = 5, addLabel, maxLabel }: HashtagPickerProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const toggle = (h: string) => {
    if (selected.includes(h)) onChange(selected.filter((x) => x !== h));
    else if (selected.length < max) onChange([...selected, h]);
  };

  return (
    <div ref={ref} className="relative flex flex-wrap items-center gap-2" style={{ fontFamily: "var(--font-montserrat)" }}>
      {selected.map((h) => (
        <span key={h} className="flex items-center gap-1 rounded-full bg-[#FCE38A] px-3 py-1 text-sm font-medium text-[#1a1a1a]">
          #{h}
          <button type="button" onClick={() => toggle(h)}>✕</button>
        </span>
      ))}

      {selected.length < max ? (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col items-start rounded-lg border border-[#D9CBA6] bg-white px-4 py-2 text-left"
        >
          <span className="text-sm font-bold text-[#1a1a1a]">+ {addLabel}</span>
          <span className="text-xs text-[#9b9384]">{maxLabel}</span>
        </button>
      ) : null}

      {open ? (
        <ul className="absolute left-0 top-full z-30 mt-2 max-h-72 w-72 overflow-auto rounded-xl bg-[#0B0F12] py-1 shadow-xl ring-1 ring-white/10">
          {PRESET.map((h) => {
            const on = selected.includes(h);
            return (
              <li key={h}>
                <button
                  type="button"
                  onClick={() => toggle(h)}
                  className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm font-bold transition-colors ${
                    on ? "bg-[#2B3138] text-white" : "text-white/80 hover:bg-white/10"
                  }`}
                >
                  <span>#{h}</span>
                  {on ? <Check /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
