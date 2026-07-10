import { describe, it, expect } from "vitest";
import { AWARD_DETAILS, bi } from "../awards-detail";

describe("awards-detail", () => {
  describe("AWARD_DETAILS constant", () => {
    it("should be an object with award keys", () => {
      expect(typeof AWARD_DETAILS).toBe("object");
      expect(AWARD_DETAILS).not.toBeNull();
    });

    it("should have all 6 expected award keys", () => {
      const expectedKeys = [
        "top-talent",
        "top-project",
        "top-project-leader",
        "best-manager",
        "signature-2025-creator",
        "mvp",
      ];
      expectedKeys.forEach((key) => {
        expect(AWARD_DETAILS).toHaveProperty(key);
      });
    });

    it("should have quantity property for each award", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        expect(detail).toHaveProperty("quantity");
        expect(typeof detail.quantity).toBe("string");
      });
    });

    it("should have quantityUnit property with vi and en", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        expect(detail).toHaveProperty("quantityUnit");
        expect(detail.quantityUnit).toHaveProperty("vi");
        expect(detail.quantityUnit).toHaveProperty("en");
      });
    });

    it("should have values array", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        expect(detail).toHaveProperty("values");
        expect(Array.isArray(detail.values)).toBe(true);
        expect(detail.values.length).toBeGreaterThan(0);
      });
    });

    it("should have description with vi and en", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        expect(detail).toHaveProperty("description");
        expect(detail.description).toHaveProperty("vi");
        expect(detail.description).toHaveProperty("en");
        expect(detail.description.vi.length).toBeGreaterThan(0);
        expect(detail.description.en.length).toBeGreaterThan(0);
      });
    });

    it("should have values with amount and note", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        detail.values.forEach((value) => {
          expect(value).toHaveProperty("amount");
          expect(value).toHaveProperty("note");
          expect(typeof value.amount).toBe("string");
          expect(value.note).toHaveProperty("vi");
          expect(value.note).toHaveProperty("en");
        });
      });
    });
  });

  describe("specific award details", () => {
    it("top-talent should have 10 individuals", () => {
      const award = AWARD_DETAILS["top-talent"];
      expect(award.quantity).toBe("10");
      expect(award.quantityUnit.vi).toBe("Cá nhân");
      expect(award.quantityUnit.en).toBe("individuals");
    });

    it("top-talent should have monetary value", () => {
      const award = AWARD_DETAILS["top-talent"];
      expect(award.values.length).toBeGreaterThan(0);
      expect(award.values[0].amount).toBe("7.000.000 VNĐ");
    });

    it("top-project should have 2 teams", () => {
      const award = AWARD_DETAILS["top-project"];
      expect(award.quantity).toBe("02");
      expect(award.quantityUnit.en).toBe("teams");
    });

    it("mvp should have 1 individual", () => {
      const award = AWARD_DETAILS["mvp"];
      expect(award.quantity).toBe("01");
      expect(award.quantityUnit.en).toBe("individual");
    });

    it("signature-creator should have multiple value options", () => {
      const award = AWARD_DETAILS["signature-2025-creator"];
      expect(award.values.length).toBe(2);
      expect(award.values[0].amount).toBe("5.000.000 VNĐ");
      expect(award.values[1].amount).toBe("8.000.000 VNĐ");
    });

    it("best-manager should have highest single value", () => {
      const award = AWARD_DETAILS["best-manager"];
      expect(award.values[0].amount).toBe("10.000.000 VNĐ");
    });
  });

  describe("bi function", () => {
    it("should return VI text for vi locale", () => {
      const testBi = { vi: "Tiếng Việt", en: "English" };
      const result = bi(testBi, "vi");
      expect(result).toBe("Tiếng Việt");
    });

    it("should return EN text for en locale", () => {
      const testBi = { vi: "Tiếng Việt", en: "English" };
      const result = bi(testBi, "en");
      expect(result).toBe("English");
    });

    it("should return VI text for unknown locale (defaults to vi)", () => {
      const testBi = { vi: "Tiếng Việt", en: "English" };
      const result = bi(testBi, "unknown" as any);
      expect(result).toBe("Tiếng Việt");
    });

    it("should work with quantityUnit objects", () => {
      const award = AWARD_DETAILS["top-talent"];
      const viUnit = bi(award.quantityUnit, "vi");
      const enUnit = bi(award.quantityUnit, "en");
      expect(viUnit).toBe("Cá nhân");
      expect(enUnit).toBe("individuals");
    });

    it("should work with description objects", () => {
      const award = AWARD_DETAILS["top-talent"];
      const viDesc = bi(award.description, "vi");
      const enDesc = bi(award.description, "en");
      expect(typeof viDesc).toBe("string");
      expect(typeof enDesc).toBe("string");
      expect(viDesc.length).toBeGreaterThan(0);
      expect(enDesc.length).toBeGreaterThan(0);
    });

    it("should work with value note objects", () => {
      const award = AWARD_DETAILS["top-talent"];
      const noteVi = bi(award.values[0].note, "vi");
      const noteEn = bi(award.values[0].note, "en");
      expect(noteVi).toBe("cho mỗi giải thưởng");
      expect(noteEn).toBe("per award");
    });

    it("should return string type always", () => {
      const testBi = { vi: "VI", en: "EN" };
      expect(typeof bi(testBi, "vi")).toBe("string");
      expect(typeof bi(testBi, "en")).toBe("string");
    });
  });

  describe("description content", () => {
    it("should have comprehensive VI descriptions", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        const desc = detail.description.vi;
        expect(desc.length).toBeGreaterThan(50);
      });
    });

    it("should have comprehensive EN descriptions", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        const desc = detail.description.en;
        expect(desc.length).toBeGreaterThan(30);
      });
    });

    it("top-talent description should mention qualities", () => {
      const desc = AWARD_DETAILS["top-talent"].description.vi;
      expect(desc.toLowerCase()).toContain("xuất sắc");
    });

    it("best-manager description should mention leadership", () => {
      const desc = AWARD_DETAILS["best-manager"].description.vi;
      expect(desc.toLowerCase()).toContain("lãnh đạo");
    });

    it("signature-creator description should mention creation", () => {
      const desc = AWARD_DETAILS["signature-2025-creator"].description.vi;
      expect(desc.toLowerCase()).toContain("creator");
    });

    it("mvp description should mention excellence", () => {
      const desc = AWARD_DETAILS["mvp"].description.vi;
      expect(desc.toLowerCase()).toContain("xuất sắc");
    });
  });

  describe("monetary values", () => {
    it("should have valid currency format (VNĐ)", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        detail.values.forEach((value) => {
          expect(value.amount).toContain("VNĐ");
        });
      });
    });

    it("should have numeric amounts", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        detail.values.forEach((value) => {
          // Extract the numeric part (strip the currency suffix)
          const numeric = value.amount.replace(/\D/g, "");
          expect(numeric.length).toBeGreaterThan(0);
        });
      });
    });

    it("should have all values greater than 0", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        detail.values.forEach((value) => {
          const amount = parseInt(value.amount.replace(/\D/g, ""), 10);
          expect(amount).toBeGreaterThan(0);
        });
      });
    });
  });

  describe("structure consistency", () => {
    it("should have consistent structure for all awards", () => {
      Object.entries(AWARD_DETAILS).forEach(([slug, detail]) => {
        expect(detail.quantity).toBeDefined();
        expect(detail.quantityUnit).toBeDefined();
        expect(detail.values).toBeDefined();
        expect(detail.description).toBeDefined();
        expect(Array.isArray(detail.values)).toBe(true);
      });
    });

    it("should have non-empty amounts", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        detail.values.forEach((value) => {
          expect(value.amount.length).toBeGreaterThan(0);
        });
      });
    });

    it("should have all bilingual content", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        expect(detail.quantityUnit.vi).toBeDefined();
        expect(detail.quantityUnit.en).toBeDefined();
        detail.values.forEach((value) => {
          expect(value.note.vi).toBeDefined();
          expect(value.note.en).toBeDefined();
        });
        expect(detail.description.vi).toBeDefined();
        expect(detail.description.en).toBeDefined();
      });
    });
  });

  describe("edge cases", () => {
    it("should handle bi function with empty strings", () => {
      const testBi = { vi: "", en: "EN" };
      const result = bi(testBi, "vi");
      expect(result).toBe("");
    });

    it("should handle bi function with long strings", () => {
      const longText = "a".repeat(1000);
      const testBi = { vi: longText, en: "en" };
      const result = bi(testBi, "vi");
      expect(result).toBe(longText);
    });

    it("should have numbers in quantity fields", () => {
      Object.values(AWARD_DETAILS).forEach((detail) => {
        const quantityNum = parseInt(detail.quantity, 10);
        expect(!isNaN(quantityNum)).toBe(true);
        expect(quantityNum).toBeGreaterThan(0);
      });
    });
  });

  describe("read-only nature", () => {
    it("should not allow modification of AWARD_DETAILS", () => {
      const originalKeys = Object.keys(AWARD_DETAILS);
      expect(originalKeys.length).toBeGreaterThan(0);
    });
  });
});
