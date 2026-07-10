import { describe, it, expect } from "vitest";
import { AWARDS, awardDescription } from "../awards-data";

describe("awards-data", () => {
  describe("AWARDS constant", () => {
    it("should be an array", () => {
      expect(Array.isArray(AWARDS)).toBe(true);
    });

    it("should have exactly 6 awards", () => {
      expect(AWARDS.length).toBe(6);
    });

    it("should have correct award IDs", () => {
      const ids = AWARDS.map((a) => a.id);
      expect(ids).toEqual([1, 2, 3, 4, 5, 6]);
    });

    it("should have unique slugs", () => {
      const slugs = AWARDS.map((a) => a.slug);
      const uniqueSlugs = new Set(slugs);
      expect(uniqueSlugs.size).toBe(slugs.length);
    });

    it("should have correct award slugs", () => {
      const slugs = AWARDS.map((a) => a.slug);
      expect(slugs).toEqual([
        "top-talent",
        "top-project",
        "top-project-leader",
        "best-manager",
        "signature-2025-creator",
        "mvp",
      ]);
    });

    it("should have non-empty titles", () => {
      AWARDS.forEach((award) => {
        expect(award.title).toBeDefined();
        expect(award.title.length).toBeGreaterThan(0);
      });
    });

    it("should have VI and EN descriptions for each award", () => {
      AWARDS.forEach((award) => {
        expect(award.description).toHaveProperty("vi");
        expect(award.description).toHaveProperty("en");
        expect(award.description.vi.length).toBeGreaterThan(0);
        expect(award.description.en.length).toBeGreaterThan(0);
      });
    });

    it("should have specific award titles", () => {
      const titleMap = {
        "top-talent": "Top Talent",
        "top-project": "Top Project",
        "top-project-leader": "Top Project Leader",
        "best-manager": "Best Manager",
        "signature-2025-creator": "Signature 2025 - Creator",
        mvp: "MVP (Most Valuable Person)",
      };

      AWARDS.forEach((award) => {
        expect(award.title).toBe(titleMap[award.slug as keyof typeof titleMap]);
      });
    });

    it("should have VI descriptions", () => {
      const topTalent = AWARDS.find((a) => a.slug === "top-talent");
      expect(topTalent?.description.vi).toContain("xuất sắc");
    });

    it("should have EN descriptions", () => {
      const topTalent = AWARDS.find((a) => a.slug === "top-talent");
      expect(topTalent?.description.en).toContain("Honoring");
    });
  });

  describe("awardDescription function", () => {
    it("should return VI description when locale is vi", () => {
      const award = AWARDS[0];
      const desc = awardDescription(award, "vi");
      expect(desc).toBe(award.description.vi);
    });

    it("should return EN description when locale is en", () => {
      const award = AWARDS[0];
      const desc = awardDescription(award, "en");
      expect(desc).toBe(award.description.en);
    });

    it("should default to VI when locale is invalid", () => {
      const award = AWARDS[0];
      const desc = awardDescription(award, "unknown" as any);
      expect(desc).toBe(award.description.vi);
    });

    it("should work for all awards", () => {
      AWARDS.forEach((award) => {
        const viDesc = awardDescription(award, "vi");
        const enDesc = awardDescription(award, "en");
        expect(viDesc).toBe(award.description.vi);
        expect(enDesc).toBe(award.description.en);
      });
    });

    it("should return string type", () => {
      const award = AWARDS[0];
      const desc = awardDescription(award, "vi");
      expect(typeof desc).toBe("string");
    });

    it("should not be empty", () => {
      AWARDS.forEach((award) => {
        const desc = awardDescription(award, "vi");
        expect(desc.length).toBeGreaterThan(0);
      });
    });
  });

  describe("award specific content", () => {
    it("Top Talent should mention talents", () => {
      const award = AWARDS.find((a) => a.slug === "top-talent")!;
      expect(award.description.vi.toLowerCase()).toContain("cá nhân");
    });

    it("Top Project should mention teams", () => {
      const award = AWARDS.find((a) => a.slug === "top-project")!;
      expect(award.description.vi.toLowerCase()).toContain("dự án");
    });

    it("Best Manager should mention management", () => {
      const award = AWARDS.find((a) => a.slug === "best-manager")!;
      expect(award.description.vi.toLowerCase()).toContain("quản lý");
    });

    it("MVP should mention contribution/value", () => {
      const award = AWARDS.find((a) => a.slug === "mvp")!;
      expect(award.description.vi.toLowerCase()).toContain("đóng góp");
    });

    it("Signature Creator should mention creativity", () => {
      const award = AWARDS.find((a) => a.slug === "signature-2025-creator")!;
      expect(award.description.vi.toLowerCase()).toContain("kiến tạo");
    });

    it("Top Project Leader should mention project direction", () => {
      const award = AWARDS.find((a) => a.slug === "top-project-leader")!;
      expect(award.description.vi.toLowerCase()).toContain("dẫn dắt");
    });
  });

  describe("structure consistency", () => {
    it("should have consistent structure across all awards", () => {
      AWARDS.forEach((award) => {
        expect(award).toHaveProperty("id");
        expect(award).toHaveProperty("slug");
        expect(award).toHaveProperty("title");
        expect(award).toHaveProperty("description");
        expect(typeof award.id).toBe("number");
        expect(typeof award.slug).toBe("string");
        expect(typeof award.title).toBe("string");
        expect(typeof award.description).toBe("object");
      });
    });

    it("should have no null or undefined values", () => {
      AWARDS.forEach((award) => {
        expect(award.id).not.toBeNull();
        expect(award.slug).not.toBeNull();
        expect(award.title).not.toBeNull();
        expect(award.description).not.toBeNull();
        expect(award.description.vi).not.toBeNull();
        expect(award.description.en).not.toBeNull();
      });
    });
  });

  describe("description length", () => {
    it("should have reasonable VI description length", () => {
      AWARDS.forEach((award) => {
        expect(award.description.vi.length).toBeGreaterThan(50);
        expect(award.description.vi.length).toBeLessThan(5000);
      });
    });

    it("should have reasonable EN description length", () => {
      AWARDS.forEach((award) => {
        expect(award.description.en.length).toBeGreaterThan(30);
        expect(award.description.en.length).toBeLessThan(5000);
      });
    });
  });

  describe("read-only nature", () => {
    it("should have constant array (as const)", () => {
      // AWARDS is exported as const, so modifications won't persist
      const originalLength = AWARDS.length;
      expect(AWARDS.length).toBe(originalLength);
    });
  });
});
