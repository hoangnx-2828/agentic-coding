import type { BrowserContext } from "@playwright/test";

/**
 * E2E auth helper — LOCAL TEST TOOLING ONLY.
 *
 * The app has NO seeded loginable account: the only real way into the site is
 * Google OAuth, which can't be driven headlessly. For authed E2E we therefore
 * sign up a throwaway user at runtime against the LOCAL GoTrue (which
 * auto-confirms), and inject its session cookie. This user is NOT part of the
 * seed and only ever exists on the local Supabase — it never touches cloud and
 * never mutates seed data (the app auto-provisions its own empty profile).
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "http://127.0.0.1:54321";
/** @supabase/ssr cookie name for the local project (host 127.0.0.1 → ref "127"). */
const AUTH_COOKIE = "sb-127-auth-token";

/** Stable throwaway local test account — created on first run, reused after. */
const E2E_EMAIL = process.env.E2E_USER_EMAIL ?? "e2e-tester@local.test";
const E2E_PASSWORD = process.env.E2E_USER_PASSWORD ?? "e2e-local-only-password";

function anonKey(): string {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!key) throw new Error("NEXT_PUBLIC_SUPABASE_ANON_KEY is not set (playwright.config loads .env.local).");
  return key;
}

interface GoTrueSession {
  access_token: string;
  token_type: string;
  expires_in: number;
  expires_at: number;
  refresh_token: string;
  user: unknown;
}

/** Sign the throwaway test user in (password grant), creating it via sign-up on first run. */
export async function getDemoSession(): Promise<GoTrueSession> {
  const headers = { apikey: anonKey(), "Content-Type": "application/json" };
  const body = JSON.stringify({ email: E2E_EMAIL, password: E2E_PASSWORD });

  // Reuse the account if it already exists…
  const grant = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, { method: "POST", headers, body });
  if (grant.ok) return grant.json();

  // …otherwise create it (local GoTrue auto-confirms and returns a session).
  const signup = await fetch(`${SUPABASE_URL}/auth/v1/signup`, { method: "POST", headers, body });
  if (!signup.ok) throw new Error(`E2E sign-up failed: ${signup.status} ${await signup.text()}`);
  const session = await signup.json();
  if (session.access_token) return session;

  // Confirmation required (non-default): fall back to a password grant.
  const retry = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, { method: "POST", headers, body });
  if (!retry.ok) throw new Error(`E2E login failed after sign-up: ${retry.status} ${await retry.text()}`);
  return retry.json();
}

/** Encode a session the way @supabase/ssr stores it: `base64-<base64url(json)>`. */
export function encodeAuthCookie(s: GoTrueSession): string {
  const session = {
    access_token: s.access_token,
    token_type: s.token_type,
    expires_in: s.expires_in,
    expires_at: s.expires_at,
    refresh_token: s.refresh_token,
    user: s.user,
  };
  return "base64-" + Buffer.from(JSON.stringify(session)).toString("base64url");
}

/** Inject the auth (+ locale) cookies so `context` is treated as a signed-in Sunner. */
export async function signInAsDemo(
  context: BrowserContext,
  baseURL = "http://localhost:3000",
  locale: "vi" | "en" = "vi",
): Promise<void> {
  const session = await getDemoSession();
  await context.addCookies([
    { name: AUTH_COOKIE, value: encodeAuthCookie(session), url: baseURL },
    { name: "NEXT_LOCALE", value: locale, url: baseURL },
  ]);
}
