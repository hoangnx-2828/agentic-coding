import Image from "next/image";
import Link from "next/link";
import { Montserrat } from "next/font/google";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getEventStartMs, getSiteOpenMs, isSiteOpen } from "@/lib/event/event-config";
import { CountdownStage } from "@/components/countdown/countdown-stage";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "700"],
  variable: "--font-montserrat",
});

/**
 * Prelaunch countdown page — Figma "Countdown - Prelaunch page" (8PJQswPZmU).
 * Counts to the SITE open instant; proxy.ts redirects every page here while
 * the gate is closed (nav-lock, feature table item 11). Once the site is open
 * this page keeps counting toward the EVENT itself.
 */
export default async function CountdownPage() {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).countdown;
  const targetMs = isSiteOpen() ? getEventStartMs() : getSiteOpenMs();
  // Server-render timestamp handed to the client so SSR and first client render
  // agree (no hydration flash). Intentional in an RSC — evaluated once per request.
  // eslint-disable-next-line react-hooks/purity
  const initialNowMs = Date.now();

  return (
    <main
      className={`${montserrat.variable} relative flex min-h-screen justify-center overflow-hidden bg-[#00101A]`}
    >
      {/* Clean key visual (art only, exported from MoMorph) — scales freely. */}
      <Image
        src="/keyvisual/kv-countdown.jpg"
        alt=""
        fill
        priority
        aria-hidden
        className="select-none object-cover object-center"
      />
      {/* Semi-transparent dim for text readability (spec item 0.1). */}
      <div className="absolute inset-0 bg-[#00101A]/40" />

      {/* Home button — return to the landing page (design has no chrome, so this
          is a light glassy pill top-left). */}
      <Link
        href="/"
        aria-label={t.backHome}
        className="absolute left-6 top-6 z-20 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-white/20"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 10v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {t.backHome}
      </Link>
      {/* Clock block sits at ~30% viewport height in the design (title top y324/1077). */}
      <div className="relative z-10 w-full px-6 pt-[calc(29vh+7px)]">
        <CountdownStage
          title={t.title}
          targetMs={targetMs}
          initialNowMs={initialNowMs}
          labels={{ days: t.days, hours: t.hours, minutes: t.minutes }}
          size="lg"
        />
      </div>
    </main>
  );
}
