import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// Mock dependencies before importing the module
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({ redirect: vi.fn((url) => { throw new Error(`Redirect to ${url}`); }) }));
vi.mock("next/headers", () => ({ headers: vi.fn() }));
vi.mock("@/lib/supabase/server", () => ({ createClient: vi.fn() }));

import { signout, signInWithGoogle } from "../actions";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import type { GoogleLoginActionState } from "../login/google-login-button";

describe("app/(auth)/actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    delete (process.env as any).NEXT_PUBLIC_SITE_URL;
  });

  afterEach(() => {
    delete (process.env as any).NEXT_PUBLIC_SITE_URL;
  });

  describe("signout", () => {
    it("signs out user, revalidates path, and redirects to /login", async () => {
      const mockSignOut = vi.fn(async () => ({}));
      const mockClient = { auth: { signOut: mockSignOut } };
      (createClient as any).mockResolvedValue(mockClient);

      try {
        await signout();
      } catch (e) {
        // redirect throws, so we catch it
      }

      expect(createClient).toHaveBeenCalledOnce();
      expect(mockSignOut).toHaveBeenCalledOnce();
      expect(revalidatePath).toHaveBeenCalledWith("/", "layout");
      expect(redirect).toHaveBeenCalledWith("/login");
    });
  });

  describe("signInWithGoogle", () => {
    it("returns error object when OAuth init fails", async () => {
      const errorMessage = "OAuth provider not configured";
      const mockOAuth = vi.fn(async () => ({
        data: null,
        error: { message: errorMessage },
      }));
      const mockClient = { auth: { signInWithOAuth: mockOAuth } };
      (createClient as any).mockResolvedValue(mockClient);
      (headers as any).mockResolvedValue({
        get: vi.fn(() => "http://localhost:3000"),
      });

      const result: GoogleLoginActionState = await signInWithGoogle(
        null as any,
        new FormData()
      );

      expect(result).toEqual({ error: errorMessage });
      expect(createClient).toHaveBeenCalledOnce();
      expect(mockOAuth).toHaveBeenCalledOnce();
    });

    it("redirects to data.url when OAuth succeeds", async () => {
      const redirectUrl = "https://accounts.google.com/o/oauth2/v2/auth?...";
      const mockOAuth = vi.fn(async () => ({
        data: { url: redirectUrl },
        error: null,
      }));
      const mockClient = { auth: { signInWithOAuth: mockOAuth } };
      (createClient as any).mockResolvedValue(mockClient);
      (headers as any).mockResolvedValue({
        get: vi.fn(() => "http://localhost:3000"),
      });

      try {
        await signInWithGoogle(null as any, new FormData());
      } catch (e) {
        // redirect throws
      }

      expect(redirect).toHaveBeenCalledWith(redirectUrl);
    });

    it("returns null when OAuth succeeds but no url is provided", async () => {
      const mockOAuth = vi.fn(async () => ({
        data: {},
        error: null,
      }));
      const mockClient = { auth: { signInWithOAuth: mockOAuth } };
      (createClient as any).mockResolvedValue(mockClient);
      (headers as any).mockResolvedValue({
        get: vi.fn(() => "http://localhost:3000"),
      });

      const result = await signInWithGoogle(null as any, new FormData());

      expect(result).toBe(null);
    });

    it("uses NEXT_PUBLIC_SITE_URL when set", async () => {
      process.env.NEXT_PUBLIC_SITE_URL = "https://example.com";
      const mockOAuth = vi.fn(async () => ({
        data: { url: "https://google.com" },
        error: null,
      }));
      const mockClient = { auth: { signInWithOAuth: mockOAuth } };
      (createClient as any).mockResolvedValue(mockClient);
      (headers as any).mockResolvedValue({
        get: vi.fn(() => "http://wrong-origin:3000"),
      });

      try {
        await signInWithGoogle(null as any, new FormData());
      } catch (e) {
        // redirect throws
      }

      expect(mockOAuth).toHaveBeenCalledWith({
        provider: "google",
        options: { redirectTo: "https://example.com/auth/callback" },
      });
    });

    it("falls back to origin header when NEXT_PUBLIC_SITE_URL is unset", async () => {
      const mockOAuth = vi.fn(async () => ({
        data: { url: "https://google.com" },
        error: null,
      }));
      const mockClient = { auth: { signInWithOAuth: mockOAuth } };
      (createClient as any).mockResolvedValue(mockClient);
      (headers as any).mockResolvedValue({
        get: vi.fn((key: string) =>
          key === "origin" ? "https://from-header.com" : null
        ),
      });

      try {
        await signInWithGoogle(null as any, new FormData());
      } catch (e) {
        // redirect throws
      }

      expect(mockOAuth).toHaveBeenCalledWith({
        provider: "google",
        options: { redirectTo: "https://from-header.com/auth/callback" },
      });
    });

    it("uses default localhost origin when both NEXT_PUBLIC_SITE_URL and header are unset", async () => {
      const mockOAuth = vi.fn(async () => ({
        data: { url: "https://google.com" },
        error: null,
      }));
      const mockClient = { auth: { signInWithOAuth: mockOAuth } };
      (createClient as any).mockResolvedValue(mockClient);
      (headers as any).mockResolvedValue({
        get: vi.fn(() => null),
      });

      try {
        await signInWithGoogle(null as any, new FormData());
      } catch (e) {
        // redirect throws
      }

      expect(mockOAuth).toHaveBeenCalledWith({
        provider: "google",
        options: { redirectTo: "http://localhost:3000/auth/callback" },
      });
    });
  });
});
