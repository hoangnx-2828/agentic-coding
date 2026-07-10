import Image from "next/image";
import Link from "next/link";
import type { KudosPageStrings } from "@/lib/i18n/dictionaries/kudos-page-content";
import ProfileSearch, { type ProfileSearchEntry } from "./kudos-profile-search";

interface KudosHeroProps {
  t: KudosPageStrings;
  directory: ProfileSearchEntry[];
}

/**
 * Kudos hero — art-only key visual (no baked UI): gold caption + KUDOS lockup
 * upper-left, two action pills across the bottom (write prompt + profile search).
 */
export default function KudosHero({ t, directory }: KudosHeroProps) {
  return (
    // No overflow-hidden on the section: the profile-search dropdown must
    // extend past its bottom edge. The art/gradient layers are all
    // inset-bound, so nothing actually overflows.
    <section className="relative bg-[#00101A]">
      {/* Art fades in from the left navy so text/pills stay legible. */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[78%]" aria-hidden>
        <Image src="/keyvisual/kv-hero.jpg" alt="" fill priority className="select-none object-cover object-[60%_45%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#00101A] via-[#00101A]/55 via-30% to-transparent" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#00101A] via-transparent to-transparent" aria-hidden />

      <div
        className="relative flex min-h-[440px] flex-col justify-between gap-10 px-6 py-12 sm:px-10 lg:px-36"
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        <div>
          <p className="text-2xl font-extrabold text-[#FFD98A] sm:text-3xl">{t.heroCaption}</p>
          <Image
            src="/home/kudos-logo.svg"
            alt="KUDOS"
            width={383}
            height={74}
            priority
            className="mt-4 h-auto w-[300px] sm:w-[420px] lg:w-[520px]"
          />
        </div>

        <div className="flex flex-col gap-4 lg:flex-row">
          <Link
            href="/kudos/write"
            className="flex flex-1 items-center gap-3 rounded-full border border-white/40 bg-white/5 px-6 py-4 backdrop-blur-sm transition-colors hover:border-[#FFD98A]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" aria-hidden>
              <path d="M12 20h9" strokeLinecap="round" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" strokeLinejoin="round" />
            </svg>
            <span className="text-sm font-bold text-white">{t.writePrompt}</span>
          </Link>
          <div className="lg:w-[38%]">
            <ProfileSearch directory={directory} placeholder={t.searchProfile} emptyLabel={t.searchProfileEmpty} />
          </div>
        </div>
      </div>
    </section>
  );
}
