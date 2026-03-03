"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/libs/supabase/client";
import { GoogleIcon } from "@/components/icons/GoogleIcon";
import type { TranslationKeys } from "@/types/i18n";

export function LoginButton({ translations }: { translations: TranslationKeys }) {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const redirect = searchParams.get("redirect");

  const handleLogin = async () => {
    setIsLoggingIn(true);
    const supabase = createClient();

    const redirectTo = new URL("/auth/callback", window.location.origin);
    if (redirect) {
      redirectTo.searchParams.set("redirect", redirect);
    }

    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: redirectTo.toString(),
      },
    });

    if (oauthError) {
      setIsLoggingIn(false);
    }
  };

  const errorMessage = error === "unauthorized"
    ? translations.errorUnauthorized
    : error
      ? translations.errorGeneric
      : null;

  return (
    <div className="flex flex-col gap-3">
      {errorMessage && (
        <div className="text-red-400 text-sm" role="alert">
          {errorMessage}
        </div>
      )}
      <button
        onClick={handleLogin}
        disabled={isLoggingIn}
        className="flex items-center gap-2 px-6 py-4 bg-[#FFEA9E] rounded-lg font-montserrat text-[22px] font-bold leading-7 text-[#00101A] cursor-pointer transition-all duration-200 ease-out hover:bg-[#FFE27A] hover:shadow-[0_4px_12px_rgba(255,234,158,0.3)] hover:-translate-y-px active:bg-[#FFD94D] active:translate-y-0 focus:outline-2 focus:outline-[#FFEA9E] focus:outline-offset-2 disabled:bg-[#9CA3AF] disabled:text-[#6B7280] disabled:cursor-not-allowed disabled:opacity-70 disabled:transform-none disabled:shadow-none w-full max-w-[305px] md:w-auto md:min-w-[305px] h-[52px] md:h-[60px] text-[18px] md:text-[22px]"
        role="button"
      >
        <span>{isLoggingIn ? translations.loginButtonLoading : translations.loginButton}</span>
        {!isLoggingIn && <GoogleIcon className="w-6 h-6" />}
        {isLoggingIn && (
          <svg className="w-6 h-6 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
      </button>
    </div>
  );
}
