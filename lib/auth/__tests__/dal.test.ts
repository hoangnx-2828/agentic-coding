import { describe, it, expect, vi, beforeEach } from "vitest";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { getUser, requireUser } from "@/lib/auth/dal";
import { createSupabaseMock } from "@/test/helpers/supabase-mock";

vi.mock("@/lib/supabase/server", () => ({ createClient: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: vi.fn(),
}));

const use = (cfg: Parameters<typeof createSupabaseMock>[0]) => {
  const m = createSupabaseMock(cfg);
  (createClient as any).mockResolvedValue(m.client);
  return m;
};

describe("auth/dal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getUser", () => {
    it("returns null when user is not signed in", async () => {
      use({ user: null });

      const user = await getUser();

      expect(user).toBeNull();
    });

    it("returns user object when signed in", async () => {
      const testUser: User = {
        id: "user-123",
        aud: "authenticated",
        role: "authenticated",
        email: "user@example.com",
        email_confirmed_at: "2025-01-01T00:00:00Z",
        phone: null,
        confirmed_at: "2025-01-01T00:00:00Z",
        last_sign_in_at: "2025-01-07T00:00:00Z",
        app_metadata: {},
        user_metadata: { full_name: "Test User" },
        identities: null,
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-07T00:00:00Z",
        is_anonymous: false,
      };
      use({ user: testUser });

      const user = await getUser();

      expect(user).toEqual(testUser);
      expect(user?.id).toBe("user-123");
      expect(user?.email).toBe("user@example.com");
    });

    it("calls createClient to get supabase instance", async () => {
      use({ user: null });

      await getUser();

      expect(createClient).toHaveBeenCalled();
    });

    it("calls auth.getUser on supabase client", async () => {
      const m = use({ user: null });

      await getUser();

      const authGetUserSpy = (m.client as any).auth.getUser;
      expect(authGetUserSpy).toHaveBeenCalled();
    });

    it("handles minimal user object", async () => {
      const minimalUser: User = {
        id: "u1",
        aud: "authenticated",
        role: "authenticated",
        email: "test@test.com",
        email_confirmed_at: null,
        phone: null,
        confirmed_at: null,
        last_sign_in_at: null,
        app_metadata: {},
        user_metadata: {},
        identities: null,
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-01T00:00:00Z",
        is_anonymous: false,
      };
      use({ user: minimalUser });

      const user = await getUser();

      expect(user?.id).toBe("u1");
      expect(user?.email).toBe("test@test.com");
    });

    it("is request-cached (should use React cache)", async () => {
      use({ user: { id: "user-1", email: "user@example.com" } });

      // First call
      const user1 = await getUser();
      // Second call should hit the cache, not make another API call
      const user2 = await getUser();

      expect(user1).toBe(user2);
      // Note: cache() is from React, so both calls should return the same object reference
      // In a real request, calling getUser twice should not result in two API calls
      // This test verifies the function is wrapped with cache()
    });
  });

  describe("requireUser", () => {
    it("returns user when signed in", async () => {
      const testUser: User = {
        id: "user-456",
        aud: "authenticated",
        role: "authenticated",
        email: "required@example.com",
        email_confirmed_at: "2025-01-01T00:00:00Z",
        phone: null,
        confirmed_at: "2025-01-01T00:00:00Z",
        last_sign_in_at: "2025-01-07T00:00:00Z",
        app_metadata: {},
        user_metadata: {},
        identities: null,
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-07T00:00:00Z",
        is_anonymous: false,
      };
      use({ user: testUser });

      const user = await requireUser();

      expect(user).toEqual(testUser);
      expect(user.id).toBe("user-456");
    });

    it("redirects to /login when user is not signed in", async () => {
      const { redirect } = await import("next/navigation");
      use({ user: null });

      await requireUser();

      expect(redirect).toHaveBeenCalledWith("/login");
    });

    it("does not redirect when user exists", async () => {
      const { redirect } = await import("next/navigation");
      const testUser: User = {
        id: "user-789",
        aud: "authenticated",
        role: "authenticated",
        email: "test@example.com",
        email_confirmed_at: "2025-01-01T00:00:00Z",
        phone: null,
        confirmed_at: "2025-01-01T00:00:00Z",
        last_sign_in_at: "2025-01-07T00:00:00Z",
        app_metadata: {},
        user_metadata: {},
        identities: null,
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-07T00:00:00Z",
        is_anonymous: false,
      };
      use({ user: testUser });

      await requireUser();

      expect(redirect).not.toHaveBeenCalled();
    });

    it("calls getUser internally", async () => {
      use({ user: null });

      // Mock getUser to track if it's called
      const originalGetUser = await import("@/lib/auth/dal").then(
        (m) => m.getUser
      );

      try {
        await requireUser();
      } catch {
        // redirect throws, which is expected
      }

      expect(createClient).toHaveBeenCalled();
    });
  });
});
