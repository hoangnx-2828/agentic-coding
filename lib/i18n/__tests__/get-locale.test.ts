import { describe, it, expect, beforeEach, vi } from "vitest";
import { getLocale } from "../get-locale";

// Mock next/headers
vi.mock("next/headers", () => ({
  cookies: vi.fn(),
}));

import { cookies } from "next/headers";

describe("get-locale", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getLocale", () => {
    it("should return 'vi' when NEXT_LOCALE cookie is set to 'vi'", async () => {
      const mockCookieStore = {
        get: vi.fn((name) => {
          if (name === "NEXT_LOCALE") {
            return { value: "vi" };
          }
          return undefined;
        }),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      const result = await getLocale();
      expect(result).toBe("vi");
    });

    it("should return 'en' when NEXT_LOCALE cookie is set to 'en'", async () => {
      const mockCookieStore = {
        get: vi.fn((name) => {
          if (name === "NEXT_LOCALE") {
            return { value: "en" };
          }
          return undefined;
        }),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      const result = await getLocale();
      expect(result).toBe("en");
    });

    it("should default to 'vi' when cookie is not set", async () => {
      const mockCookieStore = {
        get: vi.fn(() => undefined),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      const result = await getLocale();
      expect(result).toBe("vi");
    });

    it("should default to 'vi' when cookie value is empty string", async () => {
      const mockCookieStore = {
        get: vi.fn((name) => {
          if (name === "NEXT_LOCALE") {
            return { value: "" };
          }
          return undefined;
        }),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      const result = await getLocale();
      expect(result).toBe("vi");
    });

    it("should default to 'vi' when cookie value is invalid locale", async () => {
      const mockCookieStore = {
        get: vi.fn((name) => {
          if (name === "NEXT_LOCALE") {
            return { value: "fr" };
          }
          return undefined;
        }),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      const result = await getLocale();
      expect(result).toBe("vi");
    });

    it("should default to 'vi' when cookie value is null", async () => {
      const mockCookieStore = {
        get: vi.fn((name) => {
          if (name === "NEXT_LOCALE") {
            return { value: null };
          }
          return undefined;
        }),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      const result = await getLocale();
      expect(result).toBe("vi");
    });

    it("should handle uppercase locale values (invalid)", async () => {
      const mockCookieStore = {
        get: vi.fn((name) => {
          if (name === "NEXT_LOCALE") {
            return { value: "EN" };
          }
          return undefined;
        }),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      const result = await getLocale();
      expect(result).toBe("vi");
    });

    it("should be async and return a Promise", async () => {
      const mockCookieStore = {
        get: vi.fn(() => undefined),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      const result = getLocale();
      expect(result).toBeInstanceOf(Promise);
      await expect(result).resolves.toBe("vi");
    });

    it("should call cookies() function", async () => {
      const mockCookieStore = {
        get: vi.fn(() => undefined),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      await getLocale();
      expect(cookies).toHaveBeenCalled();
    });

    it("should call get with NEXT_LOCALE cookie name", async () => {
      const mockCookieStore = {
        get: vi.fn(() => undefined),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      await getLocale();
      expect(mockCookieStore.get).toHaveBeenCalledWith("NEXT_LOCALE");
    });

    it("should handle cookie store not providing get method gracefully", async () => {
      const mockCookieStore = {};
      (cookies as any).mockResolvedValue(mockCookieStore);

      // This will throw since mockCookieStore.get is undefined
      // getLocale tries to call get on it
      await expect(getLocale()).rejects.toThrow();
    });
  });

  describe("locale validation", () => {
    it("should only accept 'vi' and 'en' as valid locales", async () => {
      const testCases = [
        { value: "vi", expected: "vi" },
        { value: "en", expected: "en" },
        { value: "VN", expected: "vi" },
        { value: "US", expected: "vi" },
        { value: "fr", expected: "vi" },
        { value: "de", expected: "vi" },
        { value: "", expected: "vi" },
        { value: "vi-VN", expected: "vi" },
      ];

      for (const { value, expected } of testCases) {
        const mockCookieStore = {
          get: vi.fn((name) => {
            if (name === "NEXT_LOCALE") {
              return { value };
            }
            return undefined;
          }),
        };
        (cookies as any).mockResolvedValue(mockCookieStore);

        const result = await getLocale();
        expect(result).toBe(expected);
      }
    });
  });

  describe("integration behavior", () => {
    it("should resolve to a valid Locale type", async () => {
      const mockCookieStore = {
        get: vi.fn(() => undefined),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      const result = await getLocale();
      expect(result === "vi" || result === "en").toBe(true);
    });

    it("should be deterministic for same cookie value", async () => {
      const mockCookieStore = {
        get: vi.fn((name) => {
          if (name === "NEXT_LOCALE") {
            return { value: "en" };
          }
          return undefined;
        }),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      const result1 = await getLocale();
      const result2 = await getLocale();
      expect(result1).toBe(result2);
      expect(result1).toBe("en");
    });
  });

  describe("error handling", () => {
    it("should handle cookies() throwing an error", async () => {
      (cookies as any).mockRejectedValue(new Error("Cookie error"));

      await expect(getLocale()).rejects.toThrow("Cookie error");
    });

    it("should handle get() returning undefined object", async () => {
      const mockCookieStore = {
        get: vi.fn(() => undefined),
      };
      (cookies as any).mockResolvedValue(mockCookieStore);

      const result = await getLocale();
      expect(result).toBe("vi");
    });
  });
});
