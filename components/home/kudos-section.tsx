import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

interface KudosSectionProps {
  t: Dictionary["home"]["kudos"];
}

/**
 * Sun* Kudos promo block — Figma sections D1/D2.
 * TODO(kudos-art): the right panel approximates the design's KUDOS key visual
 * with the logo + wordmark + a CSS gold sweep; replace with the real graphic.
 */
export default function KudosSection({ t }: KudosSectionProps) {
  return (
    <section
      id="kudos"
      className="scroll-mt-24 bg-[#00101A] px-6 pb-20 sm:px-10 lg:px-36"
      style={{ fontFamily: "var(--font-montserrat)" }}
    >
      {/* Real Figma asset: MM_MEDIA_Kudos Background (node I335:12023;313:8416). */}
      <div
        className="relative grid overflow-hidden rounded-3xl bg-[#0a0f14] bg-cover bg-center ring-1 ring-white/10 lg:grid-cols-2"
        style={{ backgroundImage: "url(/home/kudos-bg.png)" }}
      >
        <div className="flex flex-col gap-4 p-8 sm:p-12">
          <p className="text-sm font-medium text-white/60">{t.label}</p>
          <h2 className="text-4xl font-extrabold text-white sm:text-5xl">{t.title}</h2>
          <p className="text-xs font-bold uppercase tracking-wide text-[#FFEA9E]">{t.subtitle}</p>
          <p className="max-w-md text-sm leading-6 text-white/70">{t.description}</p>
          <Link
            href="/kudos"
            className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg bg-[#FFEA9E] px-6 py-3 text-sm font-bold text-[#00101A] transition-shadow hover:shadow-[0_8px_24px_rgba(255,234,158,0.35)]"
          >
            {t.detail}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
              <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* Real Figma asset: MM_MEDIA_Logo/Kudos (node I335:12023;329:2948). */}
        <div className="relative flex min-h-[220px] items-center justify-center p-8">
          <Image
            src="/home/kudos-logo.svg"
            alt="Sun* Kudos"
            width={383}
            height={72}
            unoptimized
            className="h-auto w-[240px] sm:w-[300px]"
          />
        </div>
      </div>
    </section>
  );
}
