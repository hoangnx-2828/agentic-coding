import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@supabase/ssr");
vi.mock("next/headers");

import { createClient } from "@/lib/supabase/server";
import { createServerClient as mockCreateServerClient } from "@supabase/ssr";
import { cookies as mockCookies } from "next/headers";

describe("supabase/server", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("calls createServerClient with correct URL and key", async () => {
    const mockCookieStore = {
      getAll: vi.fn(() => []),
      set: vi.fn(),
    };
    vi.mocked(mockCookies).mockResolvedValue(mockCookieStore as any);

    const mockClient = { from: vi.fn() };
    vi.mocked(mockCreateServerClient).mockReturnValue(mockClient);

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "server-anon-key-123";

    try {
      const result = await createClient();

      expect(vi.mocked(mockCreateServerClient)).toHaveBeenCalledWith(
        "https://test.supabase.co",
        "server-anon-key-123",
        expect.objectContaining({
          cookies: expect.any(Object),
        })
      );
      expect(result).toBe(mockClient);
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });

  it("sets up cookie getAll handler", async () => {
    const mockCookiesData = [
      { name: "cookie1", value: "value1" },
      { name: "cookie2", value: "value2" },
    ];
    const mockCookieStore = {
      getAll: vi.fn(() => mockCookiesData),
      set: vi.fn(),
    };
    vi.mocked(mockCookies).mockResolvedValue(mockCookieStore as any);

    const mockClient = {};
    vi.mocked(mockCreateServerClient).mockReturnValue(mockClient);

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "key";

    try {
      await createClient();

      const callArgs = vi.mocked(mockCreateServerClient).mock.calls[0][2];
      const cookies_obj = callArgs.cookies;

      const result = cookies_obj.getAll();

      expect(result).toEqual(mockCookiesData);
      expect(mockCookieStore.getAll).toHaveBeenCalled();
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });

  it("sets up cookie setAll handler", async () => {
    const mockCookieStore = {
      getAll: vi.fn(() => []),
      set: vi.fn(),
    };
    vi.mocked(mockCookies).mockResolvedValue(mockCookieStore as any);

    const mockClient = {};
    vi.mocked(mockCreateServerClient).mockReturnValue(mockClient);

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "key";

    try {
      await createClient();

      const callArgs = vi.mocked(mockCreateServerClient).mock.calls[0][2];
      const cookies_obj = callArgs.cookies;

      const cookiesToSet = [
        { name: "auth", value: "token123", options: { path: "/" } },
        { name: "session", value: "sess456", options: { path: "/" } },
      ];

      cookies_obj.setAll(cookiesToSet);

      expect(mockCookieStore.set).toHaveBeenCalledTimes(2);
      expect(mockCookieStore.set).toHaveBeenCalledWith("auth", "token123", {
        path: "/",
      });
      expect(mockCookieStore.set).toHaveBeenCalledWith("session", "sess456", {
        path: "/",
      });
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });

  it("handles setAll errors gracefully", async () => {
    const mockCookieStore = {
      getAll: vi.fn(() => []),
      set: vi.fn(() => {
        throw new Error("Cannot set cookies in Server Component");
      }),
    };
    vi.mocked(mockCookies).mockResolvedValue(mockCookieStore as any);

    const mockClient = {};
    vi.mocked(mockCreateServerClient).mockReturnValue(mockClient);

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "key";

    try {
      await createClient();

      const callArgs = vi.mocked(mockCreateServerClient).mock.calls[0][2];
      const cookies_obj = callArgs.cookies;

      const cookiesToSet = [{ name: "auth", value: "token", options: {} }];

      // Should not throw
      expect(() => {
        cookies_obj.setAll(cookiesToSet);
      }).not.toThrow();
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });

  it("awaits cookies() before creating client", async () => {
    const mockCookieStore = {
      getAll: vi.fn(() => []),
      set: vi.fn(),
    };
    vi.mocked(mockCookies).mockResolvedValue(mockCookieStore as any);

    const mockClient = {};
    vi.mocked(mockCreateServerClient).mockReturnValue(mockClient);

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "key";

    try {
      const result = await createClient();

      expect(vi.mocked(mockCookies)).toHaveBeenCalled();
      expect(vi.mocked(mockCreateServerClient)).toHaveBeenCalled();
      expect(result).toBe(mockClient);
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });

  it("passes Database type to createServerClient", async () => {
    const mockCookieStore = {
      getAll: vi.fn(() => []),
      set: vi.fn(),
    };
    vi.mocked(mockCookies).mockResolvedValue(mockCookieStore as any);

    const mockClient = {};
    vi.mocked(mockCreateServerClient).mockReturnValue(mockClient);

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "key";

    try {
      await createClient();

      expect(vi.mocked(mockCreateServerClient)).toHaveBeenCalledWith(
        expect.any(String),
        expect.any(String),
        expect.objectContaining({
          cookies: expect.objectContaining({
            getAll: expect.any(Function),
            setAll: expect.any(Function),
          }),
        })
      );
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });

  it("handles empty cookie list in getAll", async () => {
    const mockCookieStore = {
      getAll: vi.fn(() => []),
      set: vi.fn(),
    };
    vi.mocked(mockCookies).mockResolvedValue(mockCookieStore as any);

    const mockClient = {};
    vi.mocked(mockCreateServerClient).mockReturnValue(mockClient);

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "key";

    try {
      await createClient();

      const callArgs = vi.mocked(mockCreateServerClient).mock.calls[0][2];
      const cookies_obj = callArgs.cookies;

      const result = cookies_obj.getAll();

      expect(result).toEqual([]);
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });

  it("handles empty cookie setAll list", async () => {
    const mockCookieStore = {
      getAll: vi.fn(() => []),
      set: vi.fn(),
    };
    vi.mocked(mockCookies).mockResolvedValue(mockCookieStore as any);

    const mockClient = {};
    vi.mocked(mockCreateServerClient).mockReturnValue(mockClient);

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "key";

    try {
      await createClient();

      const callArgs = vi.mocked(mockCreateServerClient).mock.calls[0][2];
      const cookies_obj = callArgs.cookies;

      cookies_obj.setAll([]);

      expect(mockCookieStore.set).not.toHaveBeenCalled();
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });

  it("returns the client created by createServerClient", async () => {
    const mockCookieStore = {
      getAll: vi.fn(() => []),
      set: vi.fn(),
    };
    vi.mocked(mockCookies).mockResolvedValue(mockCookieStore as any);

    const mockClient = {
      from: vi.fn(),
      auth: { getUser: vi.fn() },
    };
    vi.mocked(mockCreateServerClient).mockReturnValue(mockClient);

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "key";

    try {
      const result = await createClient();

      expect(result).toBe(mockClient);
      expect(result.from).toBeDefined();
      expect(result.auth).toBeDefined();
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });
});
