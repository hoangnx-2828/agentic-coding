import { describe, it, expect } from "vitest";
import { timeAgo } from "../time-ago";

describe("time-ago", () => {
  const baseTime = new Date("2025-07-07T12:00:00Z").getTime();

  describe("seconds", () => {
    it("should format 1 second ago in VI", () => {
      const iso = new Date(baseTime - 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("1 giây trước");
    });

    it("should format 1 second ago in EN", () => {
      const iso = new Date(baseTime - 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("1 second ago");
    });

    it("should format 30 seconds ago", () => {
      const iso = new Date(baseTime - 30 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("30 giây trước");
    });

    it("should handle edge case near minute boundary", () => {
      const iso = new Date(baseTime - 59 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toMatch(/^\d+ giây trước$/);
    });
  });

  describe("minutes", () => {
    it("should format 1 minute ago in VI", () => {
      const iso = new Date(baseTime - 60 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("1 phút trước");
    });

    it("should format 1 minute ago in EN (singular)", () => {
      const iso = new Date(baseTime - 60 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("1 minute ago");
    });

    it("should format 5 minutes ago in VI", () => {
      const iso = new Date(baseTime - 5 * 60 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("5 phút trước");
    });

    it("should format 5 minutes ago in EN (plural)", () => {
      const iso = new Date(baseTime - 5 * 60 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("5 minutes ago");
    });

    it("should handle 59 minutes", () => {
      const iso = new Date(baseTime - 59 * 60 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toMatch(/^\d+ phút trước$/);
    });
  });

  describe("hours", () => {
    it("should format 1 hour ago in VI", () => {
      const iso = new Date(baseTime - 3600 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("1 giờ trước");
    });

    it("should format 1 hour ago in EN (singular)", () => {
      const iso = new Date(baseTime - 3600 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("1 hour ago");
    });

    it("should format 12 hours ago", () => {
      const iso = new Date(baseTime - 12 * 3600 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("12 giờ trước");
    });

    it("should format 12 hours ago in EN (plural)", () => {
      const iso = new Date(baseTime - 12 * 3600 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("12 hours ago");
    });

    it("should handle 23 hours", () => {
      const iso = new Date(baseTime - 23 * 3600 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toMatch(/^\d+ giờ trước$/);
    });
  });

  describe("days", () => {
    it("should format 1 day ago in VI", () => {
      const iso = new Date(baseTime - 86400 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("1 ngày trước");
    });

    it("should format 1 day ago in EN (singular)", () => {
      const iso = new Date(baseTime - 86400 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("1 day ago");
    });

    it("should format 5 days ago", () => {
      const iso = new Date(baseTime - 5 * 86400 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("5 ngày trước");
    });

    it("should format 5 days ago in EN (plural)", () => {
      const iso = new Date(baseTime - 5 * 86400 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("5 days ago");
    });

    it("should handle 6 days", () => {
      const iso = new Date(baseTime - 6 * 86400 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toMatch(/^\d+ ngày trước$/);
    });
  });

  describe("weeks", () => {
    it("should format 1 week ago in VI", () => {
      const iso = new Date(baseTime - 604800 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("1 tuần trước");
    });

    it("should format 1 week ago in EN (singular)", () => {
      const iso = new Date(baseTime - 604800 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("1 week ago");
    });

    it("should format 3 weeks ago", () => {
      const iso = new Date(baseTime - 3 * 604800 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("3 tuần trước");
    });

    it("should format 3 weeks ago in EN (plural)", () => {
      const iso = new Date(baseTime - 3 * 604800 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("3 weeks ago");
    });

    it("should handle 4 weeks", () => {
      const iso = new Date(baseTime - 4 * 604800 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toMatch(/^\d+ tuần trước$/);
    });
  });

  describe("months", () => {
    it("should format 1 month ago in VI", () => {
      const iso = new Date(baseTime - 2592000 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("1 tháng trước");
    });

    it("should format 1 month ago in EN (singular)", () => {
      const iso = new Date(baseTime - 2592000 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("1 month ago");
    });

    it("should format 6 months ago", () => {
      const iso = new Date(baseTime - 6 * 2592000 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("6 tháng trước");
    });

    it("should format 6 months ago in EN (plural)", () => {
      const iso = new Date(baseTime - 6 * 2592000 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("6 months ago");
    });
  });

  describe("years", () => {
    it("should format 1 year ago in VI", () => {
      const iso = new Date(baseTime - 31536000 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("1 năm trước");
    });

    it("should format 1 year ago in EN (singular)", () => {
      const iso = new Date(baseTime - 31536000 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("1 year ago");
    });

    it("should format 2 years ago", () => {
      const iso = new Date(baseTime - 2 * 31536000 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("2 năm trước");
    });

    it("should format 2 years ago in EN (plural)", () => {
      const iso = new Date(baseTime - 2 * 31536000 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toBe("2 years ago");
    });

    it("should handle very old dates", () => {
      const iso = new Date(baseTime - 100 * 31536000 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("100 năm trước");
    });
  });

  describe("locale handling", () => {
    it("should use VI locale by default when specified", () => {
      const iso = new Date(baseTime - 5 * 60 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toContain("phút");
    });

    it("should use EN locale when specified", () => {
      const iso = new Date(baseTime - 5 * 60 * 1000).toISOString();
      const result = timeAgo(iso, "en", baseTime);
      expect(result).toContain("minute");
    });

    it("should use correct singular/plural in EN", () => {
      const iso1 = new Date(baseTime - 1 * 60 * 1000).toISOString();
      const iso5 = new Date(baseTime - 5 * 60 * 1000).toISOString();
      const result1 = timeAgo(iso1, "en", baseTime);
      const result5 = timeAgo(iso5, "en", baseTime);
      expect(result1).toContain("minute ago");
      expect(result5).toContain("minutes ago");
    });
  });

  describe("nowMs parameter", () => {
    it("should use provided nowMs", () => {
      const pastTime = baseTime - 10 * 60 * 1000;
      const iso = new Date(pastTime).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toMatch(/phút trước/);
    });

    it("should default to Date.now() when nowMs is not provided", () => {
      const now = Date.now();
      const tenMinutesAgo = new Date(now - 10 * 60 * 1000).toISOString();
      const result = timeAgo(tenMinutesAgo, "vi");
      expect(result).toMatch(/phút trước/);
    });
  });

  describe("edge cases", () => {
    it("should handle very recent timestamps (0 seconds, rounds to 1)", () => {
      const iso = new Date(baseTime).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("1 giây trước");
    });

    it("should handle future timestamps (negative diff becomes 1 second)", () => {
      const iso = new Date(baseTime + 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result).toBe("1 giây trước");
    });

    it("should handle boundary between units correctly", () => {
      // 1 minute boundary
      const iso60s = new Date(baseTime - 60 * 1000).toISOString();
      const result60s = timeAgo(iso60s, "vi", baseTime);
      expect(result60s).toBe("1 phút trước");
    });

    it("should return string format for all inputs", () => {
      const iso = new Date(baseTime - 100 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(typeof result).toBe("string");
    });
  });

  describe("format consistency", () => {
    it("should have consistent format: number + unit", () => {
      const testCases = [
        new Date(baseTime - 1000),
        new Date(baseTime - 5 * 60 * 1000),
        new Date(baseTime - 2 * 3600 * 1000),
        new Date(baseTime - 3 * 86400 * 1000),
      ];

      testCases.forEach((date) => {
        const result = timeAgo(date.toISOString(), "vi", baseTime);
        expect(result).toMatch(/^\d+ .+$/);
      });
    });

    it("should always return a string with content", () => {
      const iso = new Date(baseTime - 100 * 86400 * 1000).toISOString();
      const result = timeAgo(iso, "vi", baseTime);
      expect(result.length).toBeGreaterThan(0);
    });
  });
});
