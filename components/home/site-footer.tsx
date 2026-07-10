import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import FooterNav, { type FooterLink } from "./footer-nav";

interface SiteFooterProps {
  t: Dictionary["home"];
}

/** Homepage footer — Figma section 7. Logo · nav titles (current page framed) · copyright. */
export default function SiteFooter({ t }: SiteFooterProps) {
  const links: FooterLink[] = [
    { label: t.nav.about, href: "/" },
    { label: t.nav.awards, href: "/awards" },
    { label: t.nav.kudos, href: "/kudos" },
    { label: t.nav.standards, href: "/standards" },
  ];

  return (
    <footer
      className="border-t border-white/10 bg-gradient-to-b from-[#050809]/60 to-[#0A1520] px-6 py-6 sm:px-10 lg:px-16"
      style={{ fontFamily: "var(--font-montserrat)" }}
    >
      {/* One wide row: logo · the four titles · copyright, spread across the
          full footer width (justify-between). Titles are larger + bold; the
          FooterNav uses display:contents so its links join this flex row.
          Copyright inherits the row's text-base/font-bold/text-white so it is
          styled exactly like the nav titles (Figma section 7). */}
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-base font-bold text-white lg:justify-between">
        <Link href="/" aria-label="Sun* Annual Awards 2025" className="shrink-0">
          <Image src="/login/logo.png" alt="Sun* Annual Awards 2025" width={52} height={48} />
        </Link>
        <FooterNav links={links} />
        <p className="px-2 text-white">{t.footer.copyright}</p>
      </div>
    </footer>
  );
}
