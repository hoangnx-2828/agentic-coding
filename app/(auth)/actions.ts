"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import type { GoogleLoginActionState } from "./login/google-login-button";

// Email/password sign-in is intentionally not exposed in-app — the Login
// screen is Google-only per Figma. Supabase's email/password auth stays
// enabled server-side (see supabase/config.toml `enable_signup`) so that
// Google OAuth can still create new users on first sign-in.

/** Sign out and return to the login page. */
export async function signout() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  revalidatePath("/", "layout");
  redirect("/login");
}

/**
 * Start Google OAuth (the Login screen's only sign-in method, per Figma).
 * Redirects to Google, which returns to /auth/callback to complete the session.
 */
export async function signInWithGoogle(
  _prevState: GoogleLoginActionState,
  _formData: FormData,
): Promise<GoogleLoginActionState> {
  const supabase = await createClient();
  // Prefer the trusted configured site URL over the request's `origin` header
  // (which is client-controlled) so the OAuth redirect can't be spoofed.
  // Falls back to `origin` for local dev where the env var may be unset.
  const headersList = await headers();
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ??
    headersList.get("origin") ??
    "http://localhost:3000";

  // No query string here — GoTrue matches the redirect allow-list exactly;
  // "?next=/" made it fall back to site_url (skipping the callback route).
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${origin}/auth/callback` },
  });

  if (error) {
    // Surface init errors (e.g. provider not configured) in the button.
    return { error: error.message };
  }
  if (data.url) {
    redirect(data.url); // hand off to Google; callback completes the session
  }
  return null;
}
