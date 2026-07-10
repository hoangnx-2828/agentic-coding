import type { Locale } from "@/lib/i18n/config";

export interface AwardsPageStrings {
  caption: string;
  title: string;
  quantityLabel: string;
  valueLabel: string;
}

/** Per-screen i18n for the Award Information page (Figma zFYDgyj_pD). */
export const awardsPageContent: Record<Locale, AwardsPageStrings> = {
  vi: {
    caption: "Sun* Annual Awards 2025",
    title: "Hệ thống giải thưởng SAA 2025",
    quantityLabel: "Số lượng giải thưởng:",
    valueLabel: "Giá trị giải thưởng:",
  },
  en: {
    caption: "Sun* Annual Awards 2025",
    title: "SAA 2025 Awards System",
    quantityLabel: "Number of awards:",
    valueLabel: "Award value:",
  },
};

export const getAwardsPageContent = (locale: Locale): AwardsPageStrings =>
  awardsPageContent[locale] ?? awardsPageContent.vi;
