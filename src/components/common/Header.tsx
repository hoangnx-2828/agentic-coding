import Image from "next/image";
import type { ReactNode } from "react";

export function Header({ children }: { children?: ReactNode }) {
  return (
    <header className="fixed top-0 w-full h-[60px] md:h-20 px-4 md:px-12 lg:px-36 py-3 bg-[#0B0F12]/80 flex items-center justify-between z-50">
      {/* Logo */}
      <Image
        src="/images/saa-logo.png"
        alt="Sun Annual Awards 2025"
        width={52}
        height={56}
        className="w-10 h-9 md:w-[52px] md:h-14"
      />

      {/* Right slot — LanguageSelector will be injected here in US2 */}
      {children}
    </header>
  );
}
