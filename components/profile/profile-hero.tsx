import Image from "next/image";
import Link from "next/link";
import type { ProfileStrings } from "@/lib/i18n/dictionaries/profile-content";
import type { Locale } from "@/lib/i18n/config";
import type { HeroTier } from "@/lib/kudos/kudos-dal";
import { COLLECTIBLE_ICONS } from "@/lib/i18n/dictionaries/rules-content";
import { Avatar, HeroBadge } from "./profile-bits";
import SecretBoxButton from "./secret-box-button";

export interface ProfileHeroData {
  name: string;
  code: string;
  tier: HeroTier;
  avatarUrl: string | null;
  /** Collectible icon keys revealed by opened Secret Boxes (see rules-content). */
  collectedIcons: string[];
  stats: {
    kudosReceived: number;
    kudosSent: number;
    heartsReceived: number;
    secretBoxOpened: number;
    secretBoxUnopened: number;
  };
}

interface ProfileHeroProps {
  t: ProfileStrings;
  locale: Locale;
  sb: { title: string; giftTitle: string; hint: string; remaining: string };
  data: ProfileHeroData;
  /**
   * Server action forwarded to the Secret Box modal. Omit for someone else's
   * profile — the "Open Secret Box" button is hidden when absent.
   */
  openBoxAction?: React.ComponentProps<typeof SecretBoxButton>["openAction"];
  /** Overrides the icon-collection heading (someone else's profile → "…của {name}"). */
  iconCollectionLabel?: string;
  /**
   * When set (another Sunner's profile), a "send them a kudo" CTA replaces the
   * private stats card + Secret Box — matching the public-profile design.
   */
  cta?: { label: string; href: string };
}

/** Profile banner + icon collection + stats card — Figma "My Profile" top. DB-backed. */
export default function ProfileHero({ t, locale, sb, data, openBoxAction, iconCollectionLabel, cta }: ProfileHeroProps) {
  const s = data.stats;
  const rows = [
    { label: t.kudosReceived, value: s.kudosReceived },
    { label: t.kudosSent, value: s.kudosSent },
    { label: t.heartsReceived, value: s.heartsReceived },
    { label: t.secretBoxOpened, value: s.secretBoxOpened, gap: true },
    { label: t.secretBoxUnopened, value: s.secretBoxUnopened },
  ];

  return (
    <section style={{ fontFamily: "var(--font-montserrat)" }}>
      {/* Banner — clean key-visual art (no UI baked in); avatar/name/badge/icons
          are all real DOM (avatar Ø190 @ y198 per the design). */}
      <div className="relative flex min-h-[620px] flex-col items-center overflow-hidden bg-[#00101A] pb-6 pt-[198px]">
        <Image
          src="/keyvisual/kv-hero.jpg"
          alt=""
          fill
          aria-hidden
          className="select-none object-cover object-[center_30%]"
        />
        {/* Soft dim so the light art never fights the name/stats text. */}
        <div className="absolute inset-0 bg-[#00101A]/30" aria-hidden />
        <div className="relative flex flex-col items-center">
        <Avatar name={data.name} size={190} src={data.avatarUrl} />
        {/* Name measured off the design render: 36px, glyph top y424. */}
        <h1 className="mt-[30px] text-4xl font-extrabold text-[#FFD98A]">{data.name}</h1>
        <div className="mt-3 flex items-center gap-2 text-white/80">
          <span className="text-base font-bold">{data.code}</span>
          <span className="text-white/40" aria-hidden>·</span>
          <HeroBadge tier={data.tier} locale={locale} />
        </div>

        {/* Icon collection — DB-backed (secret_box_opens). Circles measured off
            the design render: Ø64, 96px pitch. Collected slots show the real
            collectible art; un-collected stay dark. */}
        <div className="mt-[37px] flex gap-8">
          {COLLECTIBLE_ICONS.map((icon) =>
            data.collectedIcons.includes(icon.key) ? (
              <Image
                key={icon.key}
                src={`/kudos/icons/${icon.key}.png`}
                alt={icon.label}
                width={64}
                height={64}
                unoptimized
                className="h-16 w-16 rounded-full object-cover ring-2 ring-white/90"
              />
            ) : (
              // Empty slot, matching the mock: #323231 disc with a white rim.
              <span key={icon.key} title={icon.label} className="h-16 w-16 rounded-full bg-[#323231] ring-2 ring-white/90" aria-hidden />
            ),
          )}
        </div>
        <p className="mt-8 text-base font-bold text-white">{iconCollectionLabel ?? t.iconCollection}</p>
        </div>
      </div>

      {cta ? (
        /* Another Sunner's profile: a "send them a kudo" CTA stands in for the
           private stats card (design "Profile người khác"). */
        <div className="bg-[#00101A] px-6 pb-8 pt-10 sm:px-10 lg:px-36">
          <Link
            href={cta.href}
            className="mx-auto flex max-w-xl items-center justify-center gap-3 rounded-2xl bg-[#0B0F12] px-6 py-5 text-base font-bold text-white ring-1 ring-white/10 transition-colors hover:ring-[#FFD98A]/60"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
              <path d="M12 20h9" strokeLinecap="round" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" strokeLinejoin="round" />
            </svg>
            <span className="text-center">{cta.label}</span>
          </Link>
        </div>
      ) : (
        /* Own profile: private stats card + Secret Box. */
        <div className="bg-[#00101A] px-6 pb-8 pt-10 sm:px-10 lg:px-36">
          <div className="mx-auto max-w-xl rounded-2xl bg-[#0B0F12] p-6 ring-1 ring-white/10">
            {rows.map((r) => (
              <div key={r.label} className={`flex items-center justify-between py-2 ${r.gap ? "mt-3 border-t border-white/10 pt-4" : ""}`}>
                <span className="text-sm text-white/80">{r.label}</span>
                <span className="text-lg font-extrabold text-[#FFD98A]">{r.value}</span>
              </div>
            ))}
            {openBoxAction ? (
              <SecretBoxButton
                openLabel={t.openSecretBox}
                title={sb.title}
                giftTitle={sb.giftTitle}
                hint={sb.hint}
                remainingLabel={sb.remaining}
                count={s.secretBoxUnopened}
                locale={locale}
                openAction={openBoxAction}
              />
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
