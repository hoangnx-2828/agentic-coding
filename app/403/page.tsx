import Image from "next/image";
import Link from "next/link";
import { getLocale } from "@/lib/i18n/get-locale";
import { Montserrat } from "next/font/google";
import { AccessDeniedIllustration } from "@/components/errors/access-denied-illustration";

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


/** Access-denied page shown when a user hits a route they aren't permitted to view. */
export default async function AccessDeniedPage() {
  const copy = ERROR_COPY[await getLocale()];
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
        <h1 className="text-[56px] font-extrabold text-white">Access Denied</h1>

        <div className="w-[280px] sm:w-[360px] lg:w-[430px]">
          <AccessDeniedIllustration />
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
