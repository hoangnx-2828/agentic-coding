import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { CountdownTimer } from "@/components/countdown/countdown-timer";

interface HeroSectionProps {
  t: Dictionary["home"];
  countdownLabels: { days: string; hours: string; minutes: string };
  targetMs: number;
  initialNowMs: number;
}

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
    <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Homepage hero — key visual, ROOT FURTHER, countdown, event info, CTAs (Figma section 3.5 / B1–B3). */
export default function HeroSection({ t, countdownLabels, targetMs, initialNowMs }: HeroSectionProps) {
  return (
    // Hero content over the shared clean key visual (rendered by the parent
    // wrapper in app/page.tsx) — pure DOM layout, nothing baked, no ghosting.
    <section className="relative min-h-[880px] overflow-hidden pt-20">
      <div
        className="relative z-10 mx-auto mt-[104px] flex w-full max-w-[1512px] flex-col gap-10 px-6 sm:px-10 lg:px-36"
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        <Image
          src="/keyvisual/root-further-wordmark.png"
          alt={t.hero.comingSoon}
          width={451}
          height={200}
          priority
          className="h-auto w-[280px] sm:w-[380px] lg:w-[451px]"
        />

        {/* Figma Frame 523: countdown block + event info, 16px apart (gap-4). */}
        <div className="flex flex-col gap-4">
          {/* TODO(coming-soon): hide this label once the countdown reaches zero (spec B1.2). */}
          <p className="text-2xl font-bold leading-8 text-white">{t.hero.comingSoon}</p>
          {/* The countdown is a link to the full-screen prelaunch page (/countdown). */}
          <Link
            href="/countdown"
            aria-label={t.hero.comingSoon}
            className="block w-fit rounded-2xl transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD98A]/60"
          >
            <CountdownTimer
              targetMs={targetMs}
              initialNowMs={initialNowMs}
              labels={countdownLabels}
              size="sm"
            />
          </Link>
          {/* Measured off the design render: labels white bold 16px, values gold
              bold 24px (band y624-640), livestream line solid white bold (y663-673). */}
          <div className="text-base text-white">
            <p className="flex flex-wrap items-baseline gap-x-16 gap-y-1 font-bold">
              <span>
                {t.hero.timeLabel} <span className="text-2xl text-[#FFD98A]">{t.hero.timeValue}</span>
              </span>
              <span>
                {t.hero.locationLabel} <span className="text-2xl text-[#FFD98A]">{t.hero.locationValue}</span>
              </span>
            </p>
            <p className="mt-2 text-[17px] font-bold">{t.hero.livestream}</p>
          </div>
        </div>

        {/* CTA — 60px-tall buttons, 40px apart; button top y720, label ~20px bold
            (text band y743-757 in the design render). */}
        <div className="flex flex-wrap gap-10">
          <Link
            href="/#awards"
            className="inline-flex h-[60px] w-[276px] items-center gap-2 rounded-lg bg-[#FFEA9E] px-6 text-[22px] font-bold text-[#00101A] transition-shadow hover:shadow-[0_8px_24px_rgba(255,234,158,0.35)]"
          >
            {t.hero.aboutAwards}
            <ArrowIcon />
          </Link>
          <Link
            href="/kudos"
            className="inline-flex h-[60px] w-[254px] items-center gap-2 rounded-lg px-6 text-[22px] font-bold text-white ring-1 ring-white/40 transition-colors hover:bg-white/10"
          >
            {t.hero.aboutKudos}
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
