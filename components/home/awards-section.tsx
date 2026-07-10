import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { AWARDS } from "@/lib/awards/awards-data";
import AwardCard from "./award-card";

interface AwardsSectionProps {
  locale: Locale;
  t: Dictionary["home"]["awards"];
}

/** Awards system grid — Figma sections C1 + C2. 3 columns desktop, 2 tablet, 1 mobile. */
export default function AwardsSection({ locale, t }: AwardsSectionProps) {
  return (
    <section
      id="awards"
      className="scroll-mt-24 bg-[#00101A] px-6 py-16 sm:px-10 lg:px-36 lg:py-24"
      style={{ fontFamily: "var(--font-montserrat)" }}
    >
      <p className="text-sm text-white/50">{t.caption}</p>
      <h2 className="mt-4 border-t border-white/10 pt-6 text-3xl font-extrabold text-[#FFEA9E] sm:text-4xl">
        {t.title}
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {AWARDS.map((award) => (
          <AwardCard key={award.id} award={award} locale={locale} detailLabel={t.detail} />
        ))}
      </div>
    </section>
  );
}
