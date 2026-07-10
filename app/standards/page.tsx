import Image from "next/image";
import { Montserrat } from "next/font/google";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getStandardsContent } from "@/lib/i18n/dictionaries/standards-content";
import SiteHeader from "@/components/home/site-header";
import SiteFooter from "@/components/home/site-footer";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-montserrat",
});

/**
 * Community + Security Standards — "General Standards". Linked from the site
 * footer and from the Write Kudo composer's "Community Standards" link.
 */
export default async function StandardsPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = getStandardsContent(locale);

  const heading = "mt-16 text-[40px] font-extrabold leading-[48px] text-[#FFD98A]";

  return (
    <div className={`${montserrat.variable} flex min-h-screen flex-col bg-[#00101A] text-white`}>
      <SiteHeader locale={locale} t={dict.home} />

      {/* Banner — key visual + ROOT FURTHER wordmark, same treatment as the Awards page. */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#00101A] pt-20">
        <Image
          src="/keyvisual/kv-hero.jpg"
          alt=""
          fill
          priority
          aria-hidden
          className="select-none object-cover object-right-top"
        />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#00101A] via-[#00101A]/50 to-transparent" aria-hidden />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-36">
          <Image
            src="/keyvisual/root-further-wordmark.png"
            alt="ROOT FURTHER"
            width={451}
            height={200}
            className="h-auto w-[380px]"
          />
        </div>
      </section>

      <main className="flex-1 px-6 sm:px-10 lg:px-36" style={{ fontFamily: "var(--font-montserrat)" }}>
        <div className="mx-auto max-w-[1440px]">
          <div className="max-w-[900px]">
            {/* Section 1 — Community Standards */}
            <h1 className={heading}>{t.section1Title}</h1>
            <p className="mt-6 text-base font-bold leading-7 text-[#FFD98A]">{t.section1Intro}</p>
            <p className="mt-2 text-base font-bold leading-7 text-white">{t.section1Warning}</p>
            <ol className="mt-6 list-decimal space-y-2 pl-8 leading-7 text-white/90 marker:text-white">
              {t.section1Items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>

            {/* Section 2 — Security Standards */}
            <h2 className={`${heading} mt-14`}>{t.section2Title}</h2>
            <p className="mt-2 text-base font-bold leading-7 text-white">{t.section2Intro}</p>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-white/90">
              {t.section2Bullets.map((bullet, i) => (
                <li key={i}>
                  <span className="font-bold">{bullet.label}</span> {bullet.body}
                </li>
              ))}
            </ul>
            <p className="mb-20 mt-8 font-bold text-[#FFD98A]">{t.section2Support}</p>
          </div>
        </div>
      </main>

      <SiteFooter t={dict.home} />
    </div>
  );
}
