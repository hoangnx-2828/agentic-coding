import Image from "next/image";
import { Montserrat } from "next/font/google";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getEventStartMs } from "@/lib/event/event-config";
import { getMenuContent } from "@/lib/i18n/dictionaries/menu-content";
import SiteHeader from "@/components/home/site-header";
import HeroSection from "@/components/home/hero-section";
import RootFurtherSection from "@/components/home/root-further-section";
import AwardsSection from "@/components/home/awards-section";
import KudosSection from "@/components/home/kudos-section";
import SiteFooter from "@/components/home/site-footer";
import QuickWidget from "@/components/home/quick-widget";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-montserrat",
});

/**
 * Homepage — Figma "Homepage SAA" (i87tDx10uM). Public landing after login.
 * TODO(auth): the header shows an authenticated user (notifications + account);
 * gate/personalize once the session is wired into the homepage.
 */
export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.home;
  const targetMs = getEventStartMs();
  // Server-render timestamp handed to the client so SSR and first client render
  // agree (no hydration flash). Intentional in an RSC — evaluated once per request.
  // eslint-disable-next-line react-hooks/purity
  const initialNowMs = Date.now();
  const countdownLabels = {
    days: dict.countdown.days,
    hours: dict.countdown.hours,
    minutes: dict.countdown.minutes,
  };

  return (
    <div className={`${montserrat.variable} flex min-h-screen flex-col bg-[#00101A] text-white`}>
      <SiteHeader locale={locale} t={t} />
      <main className="flex-1">
        {/* The clean key visual (1512×1392, art only — no text/UI baked in) spans
            BOTH the hero and the Root Further narrative, exactly like the design.
            All UI on top is real DOM, so the art can scale at any viewport. */}
        <div className="relative bg-[#00101A]">
          <Image
            src="/keyvisual/kv-hero.jpg"
            alt=""
            fill
            priority
            aria-hidden
            className="select-none object-cover object-right-top"
          />
          {/* Fade the key-visual art into the page navy from top → bottom, so the
              art reads clearly behind the hero but the Root Further narrative
              below sits on solid #00101A (design B4). */}
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
            style={{
              background:
                "linear-gradient(to bottom, transparent 0px, transparent 460px, rgba(0,16,26,0.55) 700px, #00101A 940px)",
            }}
          />
          <HeroSection
            t={t}
            countdownLabels={countdownLabels}
            targetMs={targetMs}
            initialNowMs={initialNowMs}
          />
          <RootFurtherSection t={t.rootFurther} />
        </div>
        <AwardsSection locale={locale} t={t.awards} />
        <KudosSection t={t.kudos} />
      </main>
      <SiteFooter t={t} />
      <QuickWidget
        labels={{ quickWidget: t.a11y.quickWidget, rules: getMenuContent(locale).rules, writeKudos: getMenuContent(locale).writeKudos }}
      />
    </div>
  );
}
