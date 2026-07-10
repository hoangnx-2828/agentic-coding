import Image from "next/image";
import { Montserrat, Montserrat_Alternates } from "next/font/google";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { setLocale } from "@/app/actions/set-locale";
import { signInWithGoogle } from "../actions";
import GoogleLoginButton from "./google-login-button";
import LanguageSelector from "./language-selector";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "700"],
  variable: "--font-montserrat",
});

const montserratAlternates = Montserrat_Alternates({
  subsets: ["latin", "vietnamese"],
  weight: ["700"],
  variable: "--font-montserrat-alternates",
});

interface LoginPageProps {
  searchParams: Promise<{ error?: string }>;
}

/** Login screen — Sun* Annual Awards 2025, Google-only sign-in. Figma: mms_A/B/C/D. */
export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;
  const locale = await getLocale();
  const t = (await getDictionary(locale)).login;

  return (
    // Art-only backdrop: the key visual (exported from MoMorph) contains NO
    // text/buttons/UI, so it can scale freely at any viewport width — every UI
    // element is real DOM laid out with flex; nothing can ever double-render.
    <main
      className={`${montserrat.variable} ${montserratAlternates.variable} relative flex h-screen flex-col overflow-hidden bg-[#0C1926]`}
    >
      {/* Design: solid navy on the left MELTING into the art on the right —
          the art occupies ~2/3 and its left edge fades into the base color. */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[72%]" aria-hidden>
        <Image
          src="/keyvisual/kv-hero.jpg"
          alt=""
          fill
          priority
          className="select-none object-cover object-[70%_58%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C1926] via-[#0C1926]/45 via-35% to-transparent" />
      </div>
      {/* z-20: must sit above the full-height content section (z-10), or the
          language dropdown becomes unclickable. */}
      {/* Figma: header fades from navy (left) to transparent (right). */}
      <header className="absolute inset-x-0 top-0 z-20 h-20 border-b border-white/10 bg-gradient-to-r from-[#0A1520] via-[#0A1520]/75 to-[#050809]/60">
        <div className="flex h-full w-full items-center justify-between gap-6 px-6 sm:px-10 lg:px-36">
          <Image
            src="/login/logo.png"
            alt="Sun* Annual Awards 2025"
            width={52}
            height={48}
            priority
            unoptimized
          />
          <LanguageSelector locale={locale} setLocaleAction={setLocale} />
        </div>
      </header>

      <section className="relative z-10 flex h-full w-full flex-col items-start justify-center gap-10 px-6 py-24 sm:px-10 lg:gap-20 lg:px-36">
        <Image
          src="/keyvisual/root-further-wordmark.png"
          alt={t.title}
          width={451}
          height={200}
          priority
          className="h-auto w-[240px] sm:w-[320px] lg:w-[451px]"
        />

        <div className="flex max-w-[480px] flex-col items-start gap-6 lg:ml-4">
          <p
            className="text-lg font-bold leading-snug tracking-[0.5px] text-white lg:text-[20px] lg:leading-[40px]"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            {t.subtitle}
            <br />
            {t.tagline}
          </p>

          <GoogleLoginButton error={error} action={signInWithGoogle} pendingLabel={t.loading} />
        </div>
      </section>

      {/* Figma: footer fades from transparent (top) to navy (bottom). */}
      <footer className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-center border-t border-white/10 bg-gradient-to-b from-[#050809]/60 to-[#0A1520] px-6 py-6 sm:px-12 lg:h-[91px] lg:px-[90px] lg:py-0">
        <p
          className="text-center text-base font-bold leading-tight text-white"
          style={{ fontFamily: "var(--font-montserrat-alternates)" }}
        >
          {t.footer}
        </p>
      </footer>
    </main>
  );
}
