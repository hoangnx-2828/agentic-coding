import type { Locale } from "@/lib/i18n/config";

/** Physical BTC gifts revealed when the 6-icon collection completes (design mock). */
export const BTC_GIFTS = [
  { key: "ao-phong-saa", image: "/gifts/ao-phong-saa.jpg", vi: "1 Áo phông SAA", en: "1 SAA T-shirt" },
  { key: "lot-chuot-root-further", image: "/gifts/lot-chuot-root-further.jpg", vi: "Lót chuột Root Further", en: "Root Further mouse pad" },
  { key: "ly-su-root-further", image: "/gifts/ly-su-root-further.jpg", vi: "Ly sứ Root Further", en: "Root Further ceramic mug" },
] as const;

export type BtcGiftKey = (typeof BTC_GIFTS)[number]["key"];

export function giftByKey(key: string | null | undefined) {
  return BTC_GIFTS.find((g) => g.key === key) ?? null;
}

export function giftLabel(key: string, locale: Locale): string {
  const gift = giftByKey(key);
  return gift ? gift[locale] : key;
}
