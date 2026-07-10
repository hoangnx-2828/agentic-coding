import Image from "next/image";
import { Montserrat } from "next/font/google";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getAwardsPageContent } from "@/lib/i18n/dictionaries/awards-page-content";
import { AWARDS } from "@/lib/awards/awards-data";
import SiteHeader from "@/components/home/site-header";
import SiteFooter from "@/components/home/site-footer";
import KudosSection from "@/components/home/kudos-section";
import AwardDetailRow from "@/components/awards/award-detail-row";
import AwardsSidebarNav from "@/components/awards/awards-sidebar-nav";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-montserrat",
});

/**
 * Award Information — Figma "Award system" (zFYDgyj_pD). Target of the homepage
 * award "Details" links (#<slug> anchors).
 * TODO(scroll-spy): highlight the active sidebar item on scroll (currently static).
 */
export default async function AwardsPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = getAwardsPageContent(locale);

  return (
    <div className={`${montserrat.variable} flex min-h-screen flex-col bg-[#00101A] text-white`}>
      <SiteHeader locale={locale} t={dict.home} />

      {/* Banner — clean key-visual art (no text baked in) + DOM wordmark/caption/title. */}
      <section className="relative flex min-h-[583px] items-end overflow-hidden bg-[#00101A] pt-20">
        <Image
          src="/keyvisual/kv-hero.jpg"
          alt=""
          fill
          priority
          aria-hidden
          className="select-none object-cover object-[center_35%]"
        />
        {/* Bottom scrim so the gold title stays readable over the bright art. */}
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#00101A] via-[#00101A]/50 to-transparent" aria-hidden />
        <div className="absolute inset-x-0 top-0 z-10 mx-auto hidden h-full max-w-[1440px] lg:block" aria-hidden>
          <Image
            src="/keyvisual/root-further-wordmark.png"
            alt="ROOT FURTHER"
            width={451}
            height={200}
            className="absolute left-36 top-[150px] h-auto w-[338px]"
          />
        </div>
        {/* Measured off the design render: caption 24px (cap y462-478), title 56px
            (baseline y570, span 922px) — the DOM must sit exactly on its baked twin. */}
        <div className="relative z-10 w-full px-6 pb-0 text-center sm:px-10 lg:px-36" style={{ fontFamily: "var(--font-montserrat)" }}>
          <p className="text-2xl tracking-wide text-white/90">{t.caption}</p>
          <h1 className="mt-8 text-4xl font-extrabold text-[#FFD98A] sm:text-[56px] sm:leading-[64px]">{t.title}</h1>
        </div>
      </section>

      <main className="flex-1 px-6 pb-10 pt-[120px] sm:px-10 lg:px-36" style={{ fontFamily: "var(--font-montserrat)" }}>
        <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-x-20">
          {/* Sidebar nav — scroll-spy highlights the section in view. */}
          <AwardsSidebarNav items={AWARDS.map((a) => ({ slug: a.slug, title: a.title }))} />

          {/* Award detail rows */}
          <div>
            {AWARDS.map((award, i) => (
              <AwardDetailRow key={award.slug} award={award} locale={locale} labels={t} index={i} />
            ))}
          </div>
        </div>
      </main>

      <KudosSection t={dict.home.kudos} />
      <SiteFooter t={dict.home} />
    </div>
  );
}
