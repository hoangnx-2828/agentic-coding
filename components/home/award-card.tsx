import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { type Award, awardDescription } from "@/lib/awards/awards-data";

interface AwardCardProps {
  award: Award;
  locale: Locale;
  detailLabel: string;
}

/**
 * One award category card — Figma C2.x. The glowing "orb" is rendered in CSS as
 * a placeholder for the design's bespoke award artwork.
 * TODO(award-art): swap the CSS orb for the real per-award graphic when available.
 */
export default function AwardCard({ award, locale, detailLabel }: AwardCardProps) {
  const href = `/awards#${award.slug}`; // jumps to the award's block on the Award Information page.

  return (
    <div className="group flex flex-col" style={{ fontFamily: "var(--font-montserrat)" }}>
      <Link
        href={href}
        className="block overflow-hidden rounded-2xl ring-1 ring-white/10 transition-transform duration-200 group-hover:-translate-y-1 group-hover:ring-[#FFD98A]/40"
      >
        {/* Real Figma orb (cropped from frame render). */}
        <Image
          src={`/awards/orb-${award.slug}.png`}
          alt={award.title}
          width={360}
          height={392}
          unoptimized
          className="w-full"
        />
      </Link>

      <h3 className="mt-4 text-lg font-bold text-white">{award.title}</h3>
      <p className="mt-1 line-clamp-2 text-sm leading-6 text-white/60">
        {awardDescription(award, locale)}
      </p>
      <Link
        href={href}
        className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-white/80 transition-colors hover:text-white"
      >
        {detailLabel}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
          <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </div>
  );
}
