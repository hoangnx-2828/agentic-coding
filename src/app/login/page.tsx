import { redirect } from "next/navigation";
import { createClient } from "@/libs/supabase/server";
import { getTranslations } from "@/libs/i18n";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { HeroSection } from "@/components/login/HeroSection";
import { LoginButton } from "@/components/login/LoginButton";
import { LanguageSelector } from "@/components/common/LanguageSelector";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const params = await searchParams;
  const lang = params.lang || "vi";
  const t = getTranslations(lang);
  return { title: t.pageTitle };
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; error?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  const params = await searchParams;
  const lang = params.lang || "vi";
  const translations = getTranslations(lang);

  return (
    <div className="relative w-full min-h-screen bg-[#00101A] overflow-hidden">
      <h1 className="sr-only">SAA 2025 Login</h1>

      <Header>
        <LanguageSelector currentLang={lang} translations={translations} />
      </Header>

      <main>
        <HeroSection translations={translations} />

        {/* Login Button — positioned over the hero */}
        <div className="absolute z-[3] px-4 md:px-12 lg:px-36 bottom-32 md:bottom-36 lg:bottom-40">
          <div className="pl-0 md:pl-4">
            <LoginButton translations={translations} />
          </div>
        </div>
      </main>

      <Footer translations={translations} />

      <noscript>
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#00101A] text-white p-8 text-center">
          {translations.noscriptMessage}
        </div>
      </noscript>
    </div>
  );
}
