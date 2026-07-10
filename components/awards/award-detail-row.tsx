import Image from "next/image";
import type { Locale } from "@/lib/i18n/config";
import type { Award } from "@/lib/awards/awards-data";
import type { AwardsPageStrings } from "@/lib/i18n/dictionaries/awards-page-content";
import { AWARD_DETAILS, bi } from "@/lib/awards/awards-detail";

interface AwardDetailRowProps {
  award: Award;
  locale: Locale;
  labels: AwardsPageStrings;
  index: number;
}

/**
 * One award category block — Figma "Award system" section. Orb + name +
 * description + quantity + value, alternating orb side by index.
 * TODO(award-art): the orb is a CSS placeholder for the real award graphic.
 */
export default function AwardDetailRow({ award, locale, labels, index }: AwardDetailRowProps) {
  const d = AWARD_DETAILS[award.slug];
  const orbRight = index % 2 === 1;

  const orb = (
    <div className="flex justify-center">
      {/* Real Figma orb, cropped from the frame render (node coords per award block). */}
      <Image
        src={`/awards/orb-${award.slug}.png`}
        alt={award.title}
        width={360}
        height={392}
        unoptimized
        className="w-full max-w-[360px] rounded-2xl ring-1 ring-white/10"
      />
    </div>
  );

  const content = (
    <div>
      <h2 className="flex items-center gap-2 text-2xl font-extrabold text-[#FFD98A] sm:text-3xl">
        <span aria-hidden>🏆</span> {award.title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-white/80">{bi(d.description, locale)}</p>

      <p className="mt-6 text-white/90">
        <span aria-hidden className="text-[#FFD98A]">🏆</span> {labels.quantityLabel}{" "}
        <b className="text-lg text-[#FFD98A]">{d.quantity}</b>{" "}
        <span className="text-white/60">{bi(d.quantityUnit, locale)}</span>
      </p>

      {d.values.map((v, i) => (
        <div key={i} className="mt-4">
          <p className="text-white/90">
            <span aria-hidden className="text-[#FFD98A]">🎖️</span> {labels.valueLabel}
          </p>
          <p className="text-2xl font-extrabold text-[#FFD98A]">{v.amount}</p>
          <p className="text-sm text-white/60">{bi(v.note, locale)}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div id={award.slug} className="grid scroll-mt-24 items-center gap-8 border-b border-white/5 py-14 lg:grid-cols-2">
      {orbRight ? (
        <>
          <div className="order-2 lg:order-1">{content}</div>
          <div className="order-1 lg:order-2">{orb}</div>
        </>
      ) : (
        <>
          {orb}
          {content}
        </>
      )}
    </div>
  );
}
