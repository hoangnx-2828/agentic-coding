import type { Locale } from "@/lib/i18n/config";

const UNITS: { limit: number; div: number; vi: string; en: [string, string] }[] = [
  { limit: 60, div: 1, vi: "giây trước", en: ["second ago", "seconds ago"] },
  { limit: 3600, div: 60, vi: "phút trước", en: ["minute ago", "minutes ago"] },
  { limit: 86400, div: 3600, vi: "giờ trước", en: ["hour ago", "hours ago"] },
  { limit: 604800, div: 86400, vi: "ngày trước", en: ["day ago", "days ago"] },
  { limit: 2592000, div: 604800, vi: "tuần trước", en: ["week ago", "weeks ago"] },
  { limit: 31536000, div: 2592000, vi: "tháng trước", en: ["month ago", "months ago"] },
  { limit: Infinity, div: 31536000, vi: "năm trước", en: ["year ago", "years ago"] },
];

/** "15 minutes ago" — design-style relative timestamps. */
export function timeAgo(iso: string, locale: Locale, nowMs = Date.now()): string {
  const seconds = Math.max(1, Math.floor((nowMs - new Date(iso).getTime()) / 1000));
  const unit = UNITS.find((u) => seconds < u.limit) ?? UNITS[UNITS.length - 1];
  const value = Math.max(1, Math.floor(seconds / unit.div));
  if (locale === "vi") return `${value} ${unit.vi}`;
  return `${value} ${value === 1 ? unit.en[0] : unit.en[1]}`;
}
