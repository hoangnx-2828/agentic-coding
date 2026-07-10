import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { isSiteOpen } from "@/lib/event/event-config";

// Route prefixes that require an authenticated user (pages that create/show
// personal data). Read-only pages (/, /kudos, /awards, /rules) stay public.
const PROTECTED_PREFIXES = ["/notes", "/kudos/write", "/notifications"];
// Exact routes that require auth. "/profile" (own profile, with Secret Box
// actions) is gated, but "/profile/{id}" — viewing another Sunner from the
// Kudos search — stays public.
const PROTECTED_EXACT = ["/profile"];
// Auth pages an already-authenticated user should be bounced away from.
const AUTH_ROUTES = ["/login", "/signup"];
// Reachable while the prelaunch countdown is still running.
const PRELAUNCH_ALLOWED = ["/countdown", "/auth", "/login"];

/**
 * Next 16 request interceptor (replaces `middleware.ts`; Node.js runtime).
 * Refreshes the Supabase session cookie on every request and guards routes.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  // Safety net: if the OAuth code ever lands outside /auth/callback (e.g. the
  // auth server fell back to site_url), forward it to the callback so the
  // session still gets established.
  const { pathname: path } = request.nextUrl;
  const oauthCode = request.nextUrl.searchParams.get("code");
  if (oauthCode && !path.startsWith("/auth/")) {
    const cb = new URL("/auth/callback", request.url);
    cb.searchParams.set("code", oauthCode);
    cb.searchParams.set("next", path);
    return NextResponse.redirect(cb);
  }

  // Prelaunch gate (feature table item 11): until the site opens, every page
  // redirects to the countdown. Unlocks automatically when it reaches zero.
  if (!isSiteOpen() && !PRELAUNCH_ALLOWED.some((p) => path.startsWith(p))) {
    return NextResponse.redirect(new URL("/countdown", request.url));
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Revalidates the token with the auth server and refreshes cookies if needed.
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  // GoTrue definitively rejected the session cookie (stale signing keys after
  // a Supabase reset, tampered/unrecoverable token — HTTP 400/401/403). Drop
  // it from BOTH the forwarded request and the browser, or every data page
  // would keep sending the dead Bearer to PostgREST and crash with a query
  // error. Network failures (no HTTP status) keep the cookie — signing the
  // user out over a blip would be wrong.
  const authStatus = (authError as { status?: number } | null)?.status ?? 0;
  if (authError && !user && [400, 401, 403].includes(authStatus)) {
    // Match ONLY the session cookie and its chunked variants
    // (sb-<ref>-auth-token, sb-<ref>-auth-token.0/.1) — NOT the PKCE
    // sb-<ref>-auth-token-code-verifier, which the OAuth callback still needs
    // to complete exchangeCodeForSession (deleting it breaks every login).
    const SESSION_COOKIE = /^sb-.*-auth-token(\.\d+)?$/;
    const stale = request.cookies.getAll().filter((c) => SESSION_COOKIE.test(c.name));
    if (stale.length) {
      for (const { name } of stale) request.cookies.delete(name);
      response = NextResponse.next({ request });
      // Empty value + maxAge 0 = immediate expiry (same as a delete).
      for (const { name } of stale) response.cookies.set(name, "", { maxAge: 0, path: "/" });
    }
  }

  const { pathname } = request.nextUrl;

  // A redirect must carry the cookies accumulated on `response` (session
  // refresh via setAll, or the stale-cookie clearing above) — a fresh
  // NextResponse.redirect() would drop those Set-Cookie headers.
  const redirectCarrying = (to: string) => {
    const r = NextResponse.redirect(new URL(to, request.url));
    for (const c of response.cookies.getAll()) r.cookies.set(c);
    return r;
  };

  const needsAuth =
    PROTECTED_EXACT.includes(pathname) || PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));
  if (!user && needsAuth) {
    return redirectCarrying("/login");
  }

  if (user && AUTH_ROUTES.includes(pathname)) {
    return redirectCarrying("/");
  }

  return response;
}

export const config = {
  // Everything except Next internals and static image assets.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
