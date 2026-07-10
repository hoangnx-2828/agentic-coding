import type { HeroTier } from "@/lib/kudos/kudos-dal";
import type { Locale } from "@/lib/i18n/config";
import { getRulesContent } from "@/lib/i18n/dictionaries/rules-content";

const TIER_STYLE: Record<HeroTier, string> = {
  "New Hero": "bg-[#1e293b] text-[#93c5fd] ring-[#3b82f6]/50",
  "Rising Hero": "bg-[#14251c] text-[#86efac] ring-[#22c55e]/50",
  "Super Hero": "bg-[#2a1414] text-[#fca5a5] ring-[#ef4444]/50",
  "Legend Hero": "bg-gradient-to-r from-[#3a2a0a] to-[#1a1206] text-[#FFD98A] ring-[#f59e0b]/60",
};

const TIER_ORDER: HeroTier[] = ["New Hero", "Rising Hero", "Super Hero", "Legend Hero"];

/**
 * Hero tier pill badge (small emblem + tier name) with the design's hover
 * tooltip: tier name + "X people sent you Kudos" + description.
 * Tooltip copy comes from the rules content, localized.
 */
export function HeroBadge({ tier, locale = "vi" }: { tier: HeroTier; locale?: Locale }) {
  const info = getRulesContent(locale).heroTiers[TIER_ORDER.indexOf(tier)];
  return (
    <span className="group relative inline-flex">
      <span className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[13px] font-bold ring-1 ${TIER_STYLE[tier]}`}>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.3 5.8 20.9l1.6-6.8L2.2 8.9l6.9-.6z" />
        </svg>
        {tier}
      </span>
      {info ? (
        <span
          role="tooltip"
          className="invisible absolute left-1/2 top-full z-40 mt-2 w-72 -translate-x-1/2 rounded-xl bg-[#0B0F12] p-4 text-left opacity-0 shadow-2xl ring-1 ring-white/10 transition-opacity duration-150 group-hover:visible group-hover:opacity-100"
        >
          <span className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[13px] font-bold ring-1 ${TIER_STYLE[tier]}`}>
            {tier}
          </span>
          <span className="mt-2 block text-sm font-bold text-white">{info.range}</span>
          <span className="mt-1 block text-sm leading-5 text-white/70">{info.desc}</span>
        </span>
      ) : null}
    </span>
  );
}

const AVATAR_GRADIENTS = [
  "from-[#f59e0b] to-[#b45309]",
  "from-[#8b5cf6] to-[#6d28d9]",
  "from-[#0ea5e9] to-[#0369a1]",
  "from-[#ec4899] to-[#be185d]",
];

/** Placeholder avatar — initials on a gradient. TODO(avatar): real user photo. */
export function Avatar({ name, size = 40, src }: { name: string; size?: number; src?: string | null }) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- decorative fixed-size avatar
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover ring-2 ring-white/20"
        style={{ width: size, height: size }}
      />
    );
  }
  const initials = name
    .split(" ")
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  const gradient = AVATAR_GRADIENTS[name.length % AVATAR_GRADIENTS.length];
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${gradient} font-bold text-white ring-2 ring-white/20`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </span>
  );
}
