import Image from "next/image";
import type { TranslationKeys } from "@/types/i18n";

export function HeroSection({ translations, children }: { translations: TranslationKeys; children?: React.ReactNode }) {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#00101A]">
      {/* Background Image */}
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Left Gradient Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)",
        }}
      />

      {/* Bottom Gradient Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)",
        }}
      />

      {/* Content */}
      <div className="relative z-[2] flex flex-col justify-center h-full px-4 py-12 md:px-12 md:py-16 lg:px-36 lg:py-24 pt-24 md:pt-28 lg:pt-32">
        <div className="flex flex-col gap-20">
          {/* Key Visual */}
          <Image
            src="/images/root-further.png"
            alt="ROOT FURTHER - SAA 2025"
            width={451}
            height={200}
            className="w-full max-w-[300px] md:max-w-[380px] lg:max-w-[451px] h-auto"
          />

          {/* Content Block */}
          <div className="flex flex-col gap-6 pl-0 md:pl-4">
            {/* Description Text */}
            <p className="max-w-[480px] font-montserrat text-base md:text-lg lg:text-xl font-bold leading-7 md:leading-9 lg:leading-10 tracking-[0.5px] text-white whitespace-pre-line">
              {translations.heroDescription}
            </p>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
