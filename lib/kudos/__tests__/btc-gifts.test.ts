import { describe, it, expect } from "vitest";
import { BTC_GIFTS, giftByKey, giftLabel } from "../btc-gifts";

describe("btc-gifts", () => {
  describe("BTC_GIFTS constant", () => {
    it("should export an array of gift objects", () => {
      expect(Array.isArray(BTC_GIFTS)).toBe(true);
      expect(BTC_GIFTS.length).toBe(3);
    });

    it("should have correct structure for each gift", () => {
      BTC_GIFTS.forEach((gift) => {
        expect(gift).toHaveProperty("key");
        expect(gift).toHaveProperty("image");
        expect(gift).toHaveProperty("vi");
        expect(gift).toHaveProperty("en");
      });
    });

    it("should contain the expected gifts", () => {
      const keys = BTC_GIFTS.map((g) => g.key);
      expect(keys).toContain("ao-phong-saa");
      expect(keys).toContain("lot-chuot-root-further");
      expect(keys).toContain("ly-su-root-further");
    });

    it("should have valid image paths", () => {
      BTC_GIFTS.forEach((gift) => {
        expect(gift.image).toMatch(/^\/gifts\//);
        expect(gift.image).toMatch(/\.(jpg|png|webp)$/i);
      });
    });

    it("should have VI and EN labels for each gift", () => {
      BTC_GIFTS.forEach((gift) => {
        expect(typeof gift.vi).toBe("string");
        expect(typeof gift.en).toBe("string");
        expect(gift.vi.length).toBeGreaterThan(0);
        expect(gift.en.length).toBeGreaterThan(0);
      });
    });
  });

  describe("giftByKey", () => {
    it("should return the gift object for a valid key", () => {
      const gift = giftByKey("ao-phong-saa");
      expect(gift).not.toBeNull();
      expect(gift?.key).toBe("ao-phong-saa");
      expect(gift?.vi).toBe("1 Áo phông SAA");
    });

    it("should return null for an invalid key", () => {
      const gift = giftByKey("invalid-key");
      expect(gift).toBeNull();
    });

    it("should return null for null input", () => {
      const gift = giftByKey(null);
      expect(gift).toBeNull();
    });

    it("should return null for undefined input", () => {
      const gift = giftByKey(undefined);
      expect(gift).toBeNull();
    });

    it("should return null for empty string", () => {
      const gift = giftByKey("");
      expect(gift).toBeNull();
    });

    it("should find all three gifts by key", () => {
      const keys = ["ao-phong-saa", "lot-chuot-root-further", "ly-su-root-further"];
      keys.forEach((key) => {
        const gift = giftByKey(key);
        expect(gift).not.toBeNull();
        expect(gift?.key).toBe(key);
      });
    });

    it("should be case-sensitive for key matching", () => {
      const gift = giftByKey("AO-PHONG-SAA");
      expect(gift).toBeNull();
    });

    it("should handle whitespace around key", () => {
      const gift = giftByKey(" ao-phong-saa ");
      expect(gift).toBeNull();
    });
  });

  describe("giftLabel", () => {
    it("should return VI label for VI locale", () => {
      const label = giftLabel("ao-phong-saa", "vi");
      expect(label).toBe("1 Áo phông SAA");
    });

    it("should return EN label for EN locale", () => {
      const label = giftLabel("ao-phong-saa", "en");
      expect(label).toBe("1 SAA T-shirt");
    });

    it("should return the key itself if gift not found (VI locale)", () => {
      const label = giftLabel("invalid-key", "vi");
      expect(label).toBe("invalid-key");
    });

    it("should return the key itself if gift not found (EN locale)", () => {
      const label = giftLabel("invalid-key", "en");
      expect(label).toBe("invalid-key");
    });

    it("should work with all valid gifts", () => {
      const testCases = [
        { key: "ao-phong-saa", vi: "1 Áo phông SAA", en: "1 SAA T-shirt" },
        { key: "lot-chuot-root-further", vi: "Lót chuột Root Further", en: "Root Further mouse pad" },
        { key: "ly-su-root-further", vi: "Ly sứ Root Further", en: "Root Further ceramic mug" },
      ];

      testCases.forEach(({ key, vi, en }) => {
        expect(giftLabel(key, "vi")).toBe(vi);
        expect(giftLabel(key, "en")).toBe(en);
      });
    });

    it("should return key when gift not found", () => {
      // When key doesn't match any gift, returns the key as-is
      const label1 = giftLabel("unknown-key", "vi");
      const label2 = giftLabel("another-unknown", "en");
      expect(label1).toBe("unknown-key");
      expect(label2).toBe("another-unknown");
    });
  });

  describe("integration", () => {
    it("should allow finding gift and getting label in one flow", () => {
      const key = "ao-phong-saa";
      const gift = giftByKey(key);
      if (gift) {
        expect(giftLabel(key, "vi")).toBe(gift.vi);
        expect(giftLabel(key, "en")).toBe(gift.en);
      }
    });

    it("should handle fallback label when gift not found", () => {
      const unknownKey = "unknown-gift";
      const gift = giftByKey(unknownKey);
      const label = giftLabel(unknownKey, "vi");
      expect(gift).toBeNull();
      expect(label).toBe(unknownKey);
    });
  });
});
