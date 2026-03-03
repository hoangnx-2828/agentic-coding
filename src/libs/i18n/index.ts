import type { TranslationKeys } from "@/types/i18n";
import vi from "./vi.json";
import en from "./en.json";

const dictionaries: Record<string, TranslationKeys> = { vi, en };

const SUPPORTED_LANGS = ["vi", "en"] as const;
const DEFAULT_LANG = "vi";

export type SupportedLang = (typeof SUPPORTED_LANGS)[number];

export function getTranslations(lang: string): TranslationKeys {
  if (SUPPORTED_LANGS.includes(lang as SupportedLang)) {
    return dictionaries[lang];
  }
  return dictionaries[DEFAULT_LANG];
}

export function isValidLang(lang: string): lang is SupportedLang {
  return SUPPORTED_LANGS.includes(lang as SupportedLang);
}
