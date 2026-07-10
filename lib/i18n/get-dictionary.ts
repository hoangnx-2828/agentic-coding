import type { Locale } from "./config";

/** Shape of a translation dictionary. Keep vi/en dictionaries in sync with this. */
export type Dictionary = {
  login: {
    title: string;
    subtitle: string;
    tagline: string;
    googleButton: string;
    loading: string;
    error: string;
    footer: string;
  };
  language: {
    vi: string;
    en: string;
  };
  countdown: {
    title: string;
    days: string;
    hours: string;
    minutes: string;
    backHome: string;
  };
  home: {
    nav: { about: string; awards: string; kudos: string; standards: string };
    hero: {
      comingSoon: string;
      timeLabel: string;
      timeValue: string;
      locationLabel: string;
      locationValue: string;
      livestream: string;
      aboutAwards: string;
      aboutKudos: string;
    };
    rootFurther: {
      paragraphs: string[];
      quote: string;
      quoteAuthor: string;
    };
    awards: {
      caption: string;
      title: string;
      detail: string;
    };
    kudos: {
      label: string;
      title: string;
      subtitle: string;
      description: string;
      detail: string;
    };
    footer: { copyright: string };
    a11y: { notifications: string; account: string; quickWidget: string };
  };
};

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  vi: () => import("./dictionaries/vi").then((m) => m.vi),
  en: () => import("./dictionaries/en").then((m) => m.en),
};

/** Load the dictionary for a locale (falls back to Vietnamese). */
export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return (dictionaries[locale] ?? dictionaries.vi)();
}
