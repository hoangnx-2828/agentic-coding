import Image from "next/image";
import Link from "next/link";
import { getLocale } from "@/lib/i18n/get-locale";
import { Montserrat } from "next/font/google";
import { Robot404Illustration } from "@/components/errors/robot-404-illustration";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "700", "800"],
  variable: "--font-montserrat",
});

const ERROR_COPY = {
  vi: {
    line1: "Tài nguyên bạn đang tìm kiếm không tồn tại",
    line2: "hoặc đã bị xóa.",
    back: "← Quay lại trang chủ",
  },
  en: {
    line1: "The resource you're looking for doesn't exist",
    line2: "or has been removed.",
    back: "← Back to home",
  },
} as const;


/**
 * Global 404 — Next.js App Router renders this for any unmatched route
 * (root `app/not-found.tsx` handles unmatched URLs app-wide since v13.3).
 */
export default async function NotFound() {
  const locale = await getLocale();
  // Fall back to the default (vi) copy for any unrecognized locale.
  const copy = ERROR_COPY[locale] ?? ERROR_COPY.vi;
  return (
    <main
      className={`${montserrat.variable} relative flex min-h-screen items-center justify-center overflow-hidden bg-[#00101A]`}
    >
      <Image
        src="/keyvisual/kv-hero.jpg"
        alt=""
        fill
        priority
        aria-hidden
        className="select-none object-cover object-center opacity-25"
      />
      <div className="absolute inset-0 bg-[#00101A]/60" />

      <div
        className="relative z-10 flex flex-col items-center gap-10 px-6 text-center"
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        <h1 className="text-[56px] font-extrabold tracking-wide text-white">
          NOT FOUND
        </h1>

        <div className="flex items-center justify-center gap-4 sm:gap-8">
          <span className="text-[280px] font-extrabold leading-none text-[#F1E4CE]">4</span>
          <div className="w-[220px] sm:w-[320px] lg:w-[380px]">
            <Robot404Illustration />
          </div>
          <span className="text-[280px] font-extrabold leading-none text-[#F1E4CE]">4</span>
        </div>

        <p className="text-xl font-bold text-white">
          {copy.line1}
          <br />
          {copy.line2}
        </p>

        <Link href="/" className="mt-6 text-sm text-white/60 hover:text-white">
          {copy.back}
        </Link>
      </div>
    </main>
  );
}
