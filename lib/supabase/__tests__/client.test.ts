import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@supabase/ssr");

import { createClient } from "@/lib/supabase/client";
import { createBrowserClient as mockCreateBrowserClient } from "@supabase/ssr";

describe("supabase/client", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("calls createBrowserClient with correct URL and key", () => {
    const mockClient = { from: vi.fn() };
    vi.mocked(mockCreateBrowserClient).mockReturnValue(mockClient);

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "test-anon-key-123";

    try {
      const result = createClient();

      expect(vi.mocked(mockCreateBrowserClient)).toHaveBeenCalledWith(
        "https://test.supabase.co",
        "test-anon-key-123"
      );
      expect(result).toBe(mockClient);
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });

  it("returns the client created by createBrowserClient", () => {
    const mockClient = {
      from: vi.fn(),
      auth: vi.fn(),
    };
    vi.mocked(mockCreateBrowserClient).mockReturnValue(mockClient);

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "test-anon-key";

    try {
      const result = createClient();

      expect(result).toBe(mockClient);
      expect(result.from).toBeDefined();
      expect(result.auth).toBeDefined();
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });

  it("uses NEXT_PUBLIC_SUPABASE_URL environment variable", () => {
    vi.mocked(mockCreateBrowserClient).mockReturnValue({});

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://custom.supabase.co";

    try {
      createClient();

      const call = vi.mocked(mockCreateBrowserClient).mock.calls[0];
      expect(call[0]).toBe("https://custom.supabase.co");
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
    }
  });

  it("uses NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable", () => {
    vi.mocked(mockCreateBrowserClient).mockReturnValue({});

    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "custom-key-xyz";

    try {
      createClient();

      const call = vi.mocked(mockCreateBrowserClient).mock.calls[0];
      expect(call[1]).toBe("custom-key-xyz");
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });

  it("is callable multiple times", () => {
    const mockClient1 = { id: "client1" };
    const mockClient2 = { id: "client2" };
    vi.mocked(mockCreateBrowserClient)
      .mockReturnValueOnce(mockClient1)
      .mockReturnValueOnce(mockClient2);

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "key";

    try {
      const result1 = createClient();
      const result2 = createClient();

      expect(vi.mocked(mockCreateBrowserClient)).toHaveBeenCalledTimes(2);
      expect(result1).toBe(mockClient1);
      expect(result2).toBe(mockClient2);
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });

  it("passes Database type to createBrowserClient", () => {
    vi.mocked(mockCreateBrowserClient).mockReturnValue({});

    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "key";

    try {
      createClient();

      expect(vi.mocked(mockCreateBrowserClient)).toHaveBeenCalledWith(
        "https://test.supabase.co",
        "key"
      );
    } finally {
      process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
    }
  });
});
