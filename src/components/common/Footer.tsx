import type { TranslationKeys } from "@/types/i18n";

export function Footer({ translations }: { translations: TranslationKeys }) {
  return (
    <footer className="absolute bottom-0 w-full px-4 md:px-12 lg:px-[90px] py-6 md:py-8 lg:py-10 border-t border-[#2E3940] flex items-center justify-center z-[3]">
      <span className="font-['Montserrat_Alternates'] text-sm md:text-base font-bold leading-6 text-white text-center">
        {translations.footerCopyright}
      </span>
    </footer>
  );
}
