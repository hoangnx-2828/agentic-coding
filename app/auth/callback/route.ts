import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isSafeInternalPath } from "@/lib/http/safe-internal-path";

/**
 * Google OAuth callback. Supabase redirects here with a `code`; we exchange it
 * for a session (cookies) and redirect to `next` (defaults to the Kudos home).
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next") ?? "/";
  // Only allow same-origin relative paths — prevents open-redirect (protocol-
  // relative "//evil.com" and backslash "/\evil.com" both rejected).
  const next = isSafeInternalPath(nextParam) ? nextParam : "/";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // Auth failed or was cancelled — localized spec error message.
  const locale = await getLocale();
  const message = (await getDictionary(locale)).login.error;
  return NextResponse.redirect(
    `${origin}/login?error=${encodeURIComponent(message)}`,
  );
}
