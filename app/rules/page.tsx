import Image from "next/image";
import Link from "next/link";
import { Montserrat } from "next/font/google";
import { getLocale } from "@/lib/i18n/get-locale";
import {
  getRulesContent,
  COLLECTIBLE_ICONS,
  HERO_TIER_STYLES,
} from "@/lib/i18n/dictionaries/rules-content";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-montserrat",
});

/**
 * Rules — Figma "Rules UPDATE" (b1Filzi9i6). A right-side drawer in the
 * design; rendered here as a standalone right-aligned panel for direct review.
 * TODO(drawer): mount as a real slide-in drawer over the homepage / Kudos flow.
 * TODO(icon-art): the 6 collectible icons + Hero badges use CSS placeholders.
 */
export default async function RulesPage() {
  const locale = await getLocale();
  const t = getRulesContent(locale);
  const heading = "mt-6 text-xl font-extrabold uppercase leading-tight text-[#FFD98A]";
  // Body copy measured off the design render: 16px on a 24px rhythm.
  const body = "mt-3 text-base leading-6 text-white/80";

  return (
    <main className={`${montserrat.variable} relative min-h-screen overflow-hidden bg-[#00101A]`}>
      {/* Clean key-visual art behind the right-side rules panel, like the design. */}
      <Image
        src="/keyvisual/kv-hero.jpg"
        alt=""
        fill
        aria-hidden
        className="select-none object-cover object-top opacity-60"
      />
      <div
        className="relative z-10 ml-auto flex min-h-screen w-full max-w-[540px] flex-col bg-[#0A0F14] px-7 pb-10 pt-[25px] ring-1 ring-white/10"
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        {/* Title measured off the design render: ~44px, glyph top y33. */}
        <h1 className="text-[44px] font-extrabold leading-[52px] text-[#FFD98A]">{t.title}</h1>

        {/* Section 1 — Hero badges */}
        <h2 className={heading}>{t.section1Title}</h2>
        <p className={body}>{t.section1Intro}</p>
        {/* Tier pitch measured off the design render: ~88px per item. */}
        <ul className="mt-5 space-y-3">
          {t.heroTiers.map((tier, i) => (
            <li key={tier.name}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ring-1 ${HERO_TIER_STYLES[i]}`}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.3 5.8 20.9l1.6-6.8L2.2 8.9l6.9-.6z" />
                  </svg>
                  {tier.name}
                </span>
                <span className="text-sm font-bold text-white">{tier.range}</span>
              </div>
              <p className="mt-1 text-sm leading-6 text-white/70">{tier.desc}</p>
            </li>
          ))}
        </ul>

        {/* Section 2 — Collectible icons */}
        <h2 className={heading}>{t.section2Title}</h2>
        <p className={body}>{t.section2Intro}</p>
        <div className="mt-8 grid grid-cols-3 gap-x-4 gap-y-8">
          {COLLECTIBLE_ICONS.map((icon) => (
            <div key={icon.key} className="flex flex-col items-center text-center">
              {/* Real Figma collectible icon, cropped from the frame render. */}
              <Image
                src={`/kudos/icons/${icon.key}.png`}
                alt={icon.label}
                width={80}
                height={80}
                unoptimized
                className="h-20 w-20 rounded-full object-cover shadow-lg ring-1 ring-white/15"
              />
              <span className="mt-2 text-xs font-bold uppercase leading-tight text-white/80">{icon.label}</span>
            </div>
          ))}
        </div>
        <p className={body}>{t.section2Outro}</p>

        {/* Section 3 — People's Kudos */}
        <h2 className={heading}>{t.section3Title}</h2>
        <p className={body}>{t.section3Body}</p>

        <div className="mt-10 grid grid-cols-[1fr_2fr] gap-4">
          <Link href="/" className="flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-bold text-white ring-1 ring-white/40 hover:bg-white/10">
            ✕ {t.close}
          </Link>
          <Link href="/kudos/write" className="flex items-center justify-center gap-2 rounded-lg bg-[#FCE38A] px-6 py-3 font-bold text-[#1a1a1a] hover:brightness-95">
            ✎ {t.writeKudos}
          </Link>
        </div>
      </div>
    </main>
  );
}
