import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest, NextResponse } from "next/server";

vi.mock("@supabase/ssr", () => ({
  createServerClient: vi.fn(),
}));
vi.mock("@/lib/event/event-config", () => ({
  isSiteOpen: vi.fn(),
}));

import { proxy } from "@/proxy";
import { createServerClient } from "@supabase/ssr";
import { isSiteOpen } from "@/lib/event/event-config";

/**
 * Build a fake NextRequest for testing. The real Next.js API is complex,
 * so we construct a minimal object that proxy() can work with.
 */
function createFakeRequest(
  options: {
    pathname?: string;
    code?: string;
    user?: Record<string, unknown> | null;
    cookies?: Record<string, string>;
  } = {}
): any {
  const {
    pathname = "/",
    code,
    user = null,
    cookies = {},
  } = options;

  const url = new URL(`http://localhost:3000${pathname}`);
  if (code) {
    url.searchParams.set("code", code);
  }

  const cookiesObj = {
    getAll: () =>
      Object.entries(cookies).map(([name, value]) => ({ name, value })),
    set: vi.fn(),
  };

  return {
    nextUrl: url,
    url: url.toString(),
    cookies: cookiesObj,
  } as unknown as NextRequest;
}

describe("proxy (Next.js middleware)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("OAuth code forwarding", () => {
    it("forwards OAuth code from non-/auth path to /auth/callback", async () => {
      const request = createFakeRequest({
        pathname: "/notes",
        code: "auth_code_123",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      // proxy should redirect to /auth/callback with code forwarded
      expect(response.status).toBe(307); // redirect status
      const location = response.headers.get("location");
      expect(location).toContain("/auth/callback");
      expect(location).toContain("code=auth_code_123");
      expect(location).toContain("next=%2Fnotes"); // encoded /notes
    });

    it("does not forward code if already in /auth path", async () => {
      const request = createFakeRequest({
        pathname: "/auth/callback",
        code: "auth_code_123",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      // Should continue to callback without redirect
      expect(response.status).toBe(200); // normal response
    });

    it("forwards code from root path", async () => {
      const request = createFakeRequest({
        pathname: "/",
        code: "oauth_code_xyz",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      const location = response.headers.get("location");
      expect(location).toContain("/auth/callback");
      expect(location).toContain("code=oauth_code_xyz");
      expect(location).toContain("next=%2F");
    });
  });

  describe("Prelaunch countdown gate", () => {
    it("redirects to /countdown when site is closed and path is not allowed", async () => {
      const request = createFakeRequest({
        pathname: "/notes",
        user: { id: "user123" },
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: { id: "user123" } }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(false); // Site is closed

      const response = await proxy(request);

      expect(response.status).toBe(307); // redirect
      const location = response.headers.get("location");
      expect(location).toContain("/countdown");
    });

    it("allows /countdown during prelaunch", async () => {
      const request = createFakeRequest({
        pathname: "/countdown",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(false);

      const response = await proxy(request);

      expect(response.status).toBe(200); // allowed
    });

    it("allows /auth routes during prelaunch", async () => {
      const request = createFakeRequest({
        pathname: "/auth/callback",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(false);

      const response = await proxy(request);

      expect(response.status).toBe(200);
    });

    it("allows /login during prelaunch", async () => {
      const request = createFakeRequest({
        pathname: "/login",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(false);

      const response = await proxy(request);

      expect(response.status).toBe(200);
    });

    it("allows all routes when site is open", async () => {
      const request = createFakeRequest({
        pathname: "/notes",
        user: { id: "user123" },
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: { id: "user123" } }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true); // Site is open

      const response = await proxy(request);

      // Should not redirect to countdown
      expect(response.status).toBe(200);
    });
  });

  describe("Protected route authentication", () => {
    it("redirects to /login when user is not authenticated on protected /notes", async () => {
      const request = createFakeRequest({
        pathname: "/notes",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(307); // redirect
      const location = response.headers.get("location");
      expect(location).toContain("/login");
    });

    it("allows authenticated user on /notes", async () => {
      const request = createFakeRequest({
        pathname: "/notes",
        user: { id: "user123" },
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: { id: "user123" } }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(200);
    });

    it("protects /kudos/write route", async () => {
      const request = createFakeRequest({
        pathname: "/kudos/write",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(307);
      const location = response.headers.get("location");
      expect(location).toContain("/login");
    });

    it("protects /notifications route", async () => {
      const request = createFakeRequest({
        pathname: "/notifications",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(307);
      const location = response.headers.get("location");
      expect(location).toContain("/login");
    });

    it("protects /profile exact route", async () => {
      const request = createFakeRequest({
        pathname: "/profile",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(307);
      const location = response.headers.get("location");
      expect(location).toContain("/login");
    });

    it("allows unauthenticated user on /profile/{id}", async () => {
      const request = createFakeRequest({
        pathname: "/profile/user123",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      // /profile/{id} is public, not /profile exact
      expect(response.status).toBe(200);
    });

    it("allows unauthenticated user on public /kudos", async () => {
      const request = createFakeRequest({
        pathname: "/kudos",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(200);
    });

    it("allows unauthenticated user on root /", async () => {
      const request = createFakeRequest({
        pathname: "/",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(200);
    });
  });

  describe("Auth route bounce for authenticated users", () => {
    it("redirects authenticated user away from /login", async () => {
      const request = createFakeRequest({
        pathname: "/login",
        user: { id: "user123" },
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: { id: "user123" } }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(307);
      const location = response.headers.get("location");
      expect(location).toContain("/");
      expect(location).not.toContain("/login");
    });

    it("redirects authenticated user away from /signup", async () => {
      const request = createFakeRequest({
        pathname: "/signup",
        user: { id: "user456" },
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: { id: "user456" } }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(307);
      const location = response.headers.get("location");
      expect(location).toContain("/");
    });

    it("allows unauthenticated user on /login", async () => {
      const request = createFakeRequest({
        pathname: "/login",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(200);
    });
  });

  describe("Supabase session management", () => {
    it("calls getUser to refresh session", async () => {
      const mockGetUser = vi.fn(async () => ({
        data: { user: { id: "user123" } },
        error: null,
      }));

      const mockSupabase = {
        auth: { getUser: mockGetUser },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const request = createFakeRequest({
        pathname: "/",
        user: { id: "user123" },
      });

      await proxy(request);

      expect(mockGetUser).toHaveBeenCalledOnce();
    });

    it("passes cookies to Supabase client", async () => {
      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const request = createFakeRequest({
        pathname: "/",
        cookies: { "sb-token": "abc123" },
      });

      await proxy(request);

      expect(createServerClient).toHaveBeenCalledOnce();
      const [, , config] = (createServerClient as any).mock.calls[0];
      expect(config.cookies).toBeDefined();
      expect(config.cookies.getAll).toBeDefined();
    });
  });

  describe("Normal request pass-through", () => {
    it("allows normal public request to pass through", async () => {
      const request = createFakeRequest({
        pathname: "/awards",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(200);
    });

    it("allows normal authenticated request to pass through", async () => {
      const request = createFakeRequest({
        pathname: "/notes",
        user: { id: "user123" },
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: { id: "user123" } }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(200);
    });

    it("handles /rules public route", async () => {
      const request = createFakeRequest({
        pathname: "/rules",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(200);
    });
  });

  describe("Edge cases and combinations", () => {
    it("prioritizes OAuth code forward over prelaunch gate", async () => {
      const request = createFakeRequest({
        pathname: "/notes",
        code: "oauth_123",
        user: null,
      });

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(false); // Prelaunch

      const response = await proxy(request);

      // Should forward to /auth/callback, not /countdown
      const location = response.headers.get("location");
      expect(location).toContain("/auth/callback");
    });

    it("handles request with multiple query params", async () => {
      const request = createFakeRequest({
        pathname: "/notes",
        code: "code_abc",
        user: null,
      });
      // Manually add another query param to the URL
      (request as any).nextUrl.searchParams.set("other", "param");

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: null })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      const location = response.headers.get("location");
      expect(location).toContain("code=code_abc");
    });
  });

  describe("Supabase cookie callbacks (setAll and getAll)", () => {
    it("calls getAll to retrieve existing cookies", async () => {
      const mockGetAllCookies = vi.fn(() => [
        { name: "sb-token", value: "existing123" },
      ]);

      const mockSetCookie = vi.fn();
      const mockRequestCookies = {
        getAll: mockGetAllCookies,
        set: mockSetCookie,
      };

      const mockResponseCookies = {
        set: vi.fn(),
      };

      let capturedCookiesObj: any;

      const mockGetUser = vi.fn(async () => {
        // Call getAll from the captured cookies object
        capturedCookiesObj.getAll();
        return { data: { user: null }, error: null };
      });

      (createServerClient as any).mockImplementation(
        (url: string, key: string, config: any) => {
          // Capture the cookies object passed to createServerClient
          capturedCookiesObj = config.cookies;
          return {
            auth: {
              getUser: mockGetUser,
            },
          };
        }
      );
      (isSiteOpen as any).mockReturnValue(true);

      const request = createFakeRequest({
        pathname: "/",
        cookies: { "sb-token": "existing123" },
      });
      (request as any).cookies = mockRequestCookies;

      await proxy(request);

      expect(mockGetAllCookies).toHaveBeenCalled();
    });

    it("calls setAll to update cookies from auth server", async () => {
      const mockRequestCookies = {
        getAll: vi.fn(() => []),
        set: vi.fn(),
      };

      const mockResponseCookies = {
        set: vi.fn(),
      };

      let capturedCookiesObj: any;

      const mockGetUser = vi.fn(async () => {
        // Simulate Supabase calling setAll with new cookies
        capturedCookiesObj.setAll([
          {
            name: "sb-new-token",
            value: "refreshed456",
            options: { maxAge: 3600 },
          },
        ]);
        return { data: { user: null }, error: null };
      });

      (createServerClient as any).mockImplementation(
        (url: string, key: string, config: any) => {
          capturedCookiesObj = config.cookies;
          return {
            auth: {
              getUser: mockGetUser,
            },
          };
        }
      );
      (isSiteOpen as any).mockReturnValue(true);

      const request = createFakeRequest({ pathname: "/" });
      (request as any).cookies = mockRequestCookies;

      // Create a mock next response to capture response.cookies.set calls
      const originalNextResponse = NextResponse.next;
      let capturedResponseInstance: any;

      // Mock NextResponse.next to return an object we can inspect
      vi.spyOn(NextResponse, "next").mockImplementation((opts: any) => {
        capturedResponseInstance = {
          status: 200,
          headers: new Map(),
          cookies: {
            set: vi.fn(),
          },
        };
        return capturedResponseInstance as any;
      });

      await proxy(request);

      // Verify that setAll was invoked
      expect(mockGetUser).toHaveBeenCalled();
      // Verify request.cookies.set was called with the cookie data
      expect(mockRequestCookies.set).toHaveBeenCalledWith("sb-new-token", "refreshed456");
    });
  });

  describe("stale/invalid auth cookie", () => {
    // A session cookie GoTrue rejects (stale signing keys after a Supabase
    // reset, tampered token) must be dropped — otherwise every data page
    // forwards the dead Bearer to PostgREST and crashes with a query error.
    beforeEach(() => {
      // The setAll suite spies NextResponse.next with a stub; restore the real
      // implementation so these tests observe genuine response cookies.
      vi.restoreAllMocks();
    });
    it("clears rejected auth cookies and continues as signed-out", async () => {
      const request = createFakeRequest({
        pathname: "/kudos",
        cookies: { "sb-127-auth-token": "base64-garbage" },
      });
      request.cookies.delete = vi.fn();

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({
            data: { user: null },
            error: { name: "AuthApiError", status: 401, message: "invalid JWT" },
          })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      // Dropped from the forwarded request (downstream server components)…
      expect(request.cookies.delete).toHaveBeenCalledWith("sb-127-auth-token");
      // …and expired on the browser (empty value, immediate expiry).
      const cleared = response.cookies.get("sb-127-auth-token");
      expect(cleared?.value).toBe("");
      expect(cleared?.maxAge).toBe(0);
      // Public page still renders (no redirect) — visitor is simply signed out.
      expect(response.status).toBe(200);
    });

    it("keeps cookies when getUser fails for non-auth reasons (network)", async () => {
      const request = createFakeRequest({
        pathname: "/kudos",
        cookies: { "sb-127-auth-token": "base64-valid-but-unreachable" },
      });
      request.cookies.delete = vi.fn();

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({
            data: { user: null },
            // Retryable fetch error: no HTTP status → do NOT log the user out.
            error: { name: "AuthRetryableFetchError", status: 0, message: "fetch failed" },
          })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(request.cookies.delete).not.toHaveBeenCalled();
      expect(response.cookies.get?.("sb-127-auth-token")).toBeUndefined();
    });

    it("does NOT delete the PKCE code-verifier cookie on the /auth/callback request", async () => {
      // getUser() has no session yet during the OAuth callback, so it errors
      // 400 — but the code-verifier cookie MUST survive or exchangeCodeForSession
      // fails and every Google login breaks.
      const request = createFakeRequest({
        pathname: "/auth/callback",
        cookies: { "sb-127-auth-token-code-verifier": "pkce-verifier-value" },
      });
      request.cookies.delete = vi.fn();

      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({
            data: { user: null },
            error: { name: "AuthSessionMissingError", status: 400, message: "Auth session missing!" },
          })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(request.cookies.delete).not.toHaveBeenCalledWith("sb-127-auth-token-code-verifier");
      expect(response.cookies.get?.("sb-127-auth-token-code-verifier")).toBeUndefined();
    });

    it("clears chunked session cookies (sb-<ref>-auth-token.0/.1)", async () => {
      const request = createFakeRequest({
        pathname: "/kudos",
        cookies: { "sb-127-auth-token.0": "chunk0", "sb-127-auth-token.1": "chunk1" },
      });
      request.cookies.delete = vi.fn();
      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: { status: 401, message: "invalid JWT" } })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);
      expect(request.cookies.delete).toHaveBeenCalledWith("sb-127-auth-token.0");
      expect(request.cookies.delete).toHaveBeenCalledWith("sb-127-auth-token.1");
      expect(response.cookies.get("sb-127-auth-token.0")?.maxAge).toBe(0);
    });

    it("preserves the cookie-clearing headers when the request also redirects (protected route)", async () => {
      // A stale-cookie visitor to a protected route must be BOTH redirected to
      // /login AND have the dead cookie expired — the redirect response must
      // carry the Set-Cookie deletion, not drop it.
      const request = createFakeRequest({
        pathname: "/profile",
        cookies: { "sb-127-auth-token": "base64-garbage" },
      });
      request.cookies.delete = vi.fn();
      const mockSupabase = {
        auth: {
          getUser: vi.fn(async () => ({ data: { user: null }, error: { status: 401, message: "invalid JWT" } })),
        },
      };
      (createServerClient as any).mockReturnValue(mockSupabase);
      (isSiteOpen as any).mockReturnValue(true);

      const response = await proxy(request);

      expect(response.status).toBe(307); // redirect
      expect(response.headers.get("location")).toContain("/login");
      const cleared = response.cookies.get("sb-127-auth-token");
      expect(cleared?.value).toBe("");
      expect(cleared?.maxAge).toBe(0);
    });
  });
});
