"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { FlagVnIcon } from "@/components/icons/FlagVnIcon";
import { ChevronDownIcon } from "@/components/icons/ChevronDownIcon";
import type { TranslationKeys } from "@/types/i18n";

const languages = [
  { code: "vi", label: "VN" },
  { code: "en", label: "EN" },
] as const;

export function LanguageSelector({
  currentLang,
  translations,
}: {
  currentLang: string;
  translations: TranslationKeys;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentLanguage =
    languages.find((l) => l.code === currentLang) || languages[0];

  const handleSelect = useCallback(
    (langCode: string) => {
      setIsOpen(false);
      const params = new URLSearchParams(searchParams.toString());
      params.set("lang", langCode);
      router.replace(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  // Close on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        setIsOpen(true);
        setFocusedIndex(0);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setFocusedIndex((prev) =>
          prev < languages.length - 1 ? prev + 1 : 0
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setFocusedIndex((prev) =>
          prev > 0 ? prev - 1 : languages.length - 1
        );
        break;
      case "Enter":
        e.preventDefault();
        if (focusedIndex >= 0) {
          handleSelect(languages[focusedIndex].code);
        }
        break;
      case "Escape":
        e.preventDefault();
        setIsOpen(false);
        break;
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`${translations.langVi === "VN" ? "Language" : "Ngôn ngữ"}: ${currentLanguage.label}`}
        className="flex items-center gap-1 px-4 h-14 rounded cursor-pointer transition-colors duration-150 hover:bg-white/10 focus:outline-2 focus:outline-white/50 focus:outline-offset-2"
      >
        <FlagVnIcon className="w-6 h-6" />
        <span className="font-montserrat text-base font-bold leading-6 tracking-[0.15px] text-white">
          {currentLanguage.label}
        </span>
        <ChevronDownIcon
          className={`w-6 h-6 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label="Language"
          className="absolute right-0 top-full mt-1 bg-[#0B0F12] border border-[#2E3940] rounded shadow-lg overflow-hidden min-w-[100px] transition-all duration-200 ease-out"
          onKeyDown={handleKeyDown}
        >
          {languages.map((lang, index) => (
            <li
              key={lang.code}
              role="option"
              aria-selected={lang.code === currentLang}
              className={`px-4 py-3 text-white text-sm font-bold cursor-pointer transition-colors duration-150 hover:bg-white/10 ${
                lang.code === currentLang ? "bg-white/5" : ""
              } ${focusedIndex === index ? "bg-white/10" : ""}`}
              onClick={() => handleSelect(lang.code)}
            >
              {lang.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
