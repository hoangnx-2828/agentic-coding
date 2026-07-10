"use client";

import { useEffect, useRef, useState } from "react";

interface SelectDropdownProps {
  options: string[];
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
  /**
   * Chip title (e.g. "Hashtag" / "Department"). Shown on the button while the
   * neutral FIRST option ("All") is active; once a real option is picked the
   * button displays the picked value instead.
   */
  label?: string;
}

/**
 * Dark single-select dropdown (active item highlighted) — Figma "Dropdown Hashtag
 * filter" (JWpsISMAaM) + "Dropdown Department" (WXK5AYB_rG). Reusable filter/select.
 */
export default function SelectDropdown({ options, defaultValue, onChange, className = "", label }: SelectDropdownProps) {
  const [value, setValue] = useState(defaultValue ?? options[0]);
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

  const pick = (v: string) => {
    setValue(v);
    setOpen(false);
    onChange?.(v);
  };

  // Label titles the chip only in the neutral (first-option) state; a real
  // selection is always surfaced on the button.
  const display = label && value === options[0] ? label : value;

  return (
    <div ref={ref} className={`relative ${className}`} style={{ fontFamily: "var(--font-montserrat)" }}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 rounded-lg bg-[#0B0F12] px-4 py-2 text-sm font-medium text-white ring-1 ring-white/10 hover:bg-white/5"
      >
        {display}
        <span className={`transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
      </button>

      {open ? (
        <ul role="listbox" className="absolute right-0 top-full z-30 mt-2 max-h-64 min-w-full overflow-auto rounded-xl bg-[#0B0F12] py-1 shadow-xl ring-1 ring-white/10">
          {options.map((opt) => (
            <li key={opt} role="option" aria-selected={opt === value}>
              <button
                type="button"
                onClick={() => pick(opt)}
                className={`block w-full px-4 py-2.5 text-left text-sm font-bold transition-colors ${
                  opt === value ? "bg-[#2B3138] text-white" : "text-white/80 hover:bg-white/10"
                }`}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
