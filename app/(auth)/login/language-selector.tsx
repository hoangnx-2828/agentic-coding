"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

type Locale = "vi" | "en";

const OPTIONS: { locale: Locale; label: string; flagSrc: string }[] = [
  { locale: "vi", label: "VN", flagSrc: "/login/flag-vn.png" },
  { locale: "en", label: "EN", flagSrc: "/login/flag-en.png" },
];

export interface LanguageSelectorProps {
  /** Active locale. Defaults to Vietnamese, matching the design's default state. */
  locale?: Locale;
  /**
   * Persists the chosen locale, e.g. the `setLocale` server action. Wired by
   * the Login screen via `setLocaleAction={setLocale}`; optional so the
   * component still renders (read-only) without it.
   */
  setLocaleAction?: (locale: Locale) => void | Promise<void>;
}

/** Header VN/EN language dropdown — flag icon + code + chevron, per Figma "mms_A.2_Language". */
export default function LanguageSelector({
  locale = "vi",
  setLocaleAction,
}: LanguageSelectorProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const active = OPTIONS.find((option) => option.locale === locale) ?? OPTIONS[0];

  function handleSelect(next: Locale) {
    setOpen(false);
    if (next === locale) return;
    startTransition(async () => {
      // Persist the cookie server-side, THEN force the client router to refetch
      // the current route's RSC — otherwise the client Router Cache can serve a
      // stale render (e.g. badge tooltips) in the previous language.
      await setLocaleAction?.(next);
      router.refresh();
    });
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        disabled={isPending}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={`flex items-center gap-1.5 px-3 py-3 text-white transition-colors disabled:opacity-60 ${
          open ? "rounded-t-md bg-[#2B3138]" : "rounded hover:bg-white/10"
        }`}
      >
        <Image src={active.flagSrc} alt="" width={24} height={24} unoptimized className="shrink-0 rounded-[2px]" />
        <span
          className="text-base font-bold tracking-[0.15px]"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          {active.label}
        </span>
        <Image
          src="/login/chevron-down.png"
          alt=""
          width={16}
          height={16}
          unoptimized
          className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label="Language"
          className="absolute right-0 top-full z-10 min-w-full overflow-hidden whitespace-nowrap rounded-b-md border-t border-white/10 bg-[#0B0F12] shadow-lg ring-1 ring-white/10"
        >
          {/* Active language stays in the toggle above; list only the others,
              so the open panel reads VN (top) + EN — one panel, no duplicate. */}
          {OPTIONS.filter((option) => option.locale !== locale).map((option) => (
            <li key={option.locale} role="option" aria-selected={false}>
              <button
                type="button"
                onClick={() => handleSelect(option.locale)}
                className="flex w-full items-center gap-1.5 px-3 py-3 text-white transition-colors hover:bg-white/10"
              >
                <Image src={option.flagSrc} alt="" width={24} height={24} unoptimized className="shrink-0 rounded-[2px]" />
                <span
                  className="text-base font-bold tracking-[0.15px]"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {option.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
