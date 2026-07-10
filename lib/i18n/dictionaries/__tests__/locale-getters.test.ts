import { describe, it, expect } from "vitest";
import { getMenuContent } from "../menu-content";
import { getProfileContent } from "../profile-content";
import { getAwardsPageContent } from "../awards-page-content";

/** Tests for locale getter functions that default to VI for unknown locales. */
describe("locale-getter functions", () => {
  describe("menu-content", () => {
    it("should return VI content for vi locale", () => {
      const content = getMenuContent("vi");
      expect(content).toHaveProperty("login");
      expect(content.login).toBe("Đăng nhập");
    });

    it("should return EN content for en locale", () => {
      const content = getMenuContent("en");
      expect(content).toHaveProperty("login");
      expect(content.login).toBe("Login");
    });

    it("should have all menu items", () => {
      const viContent = getMenuContent("vi");
      expect(viContent).toHaveProperty("logout");
      expect(viContent).toHaveProperty("profile");
      expect(viContent).toHaveProperty("rules");
      expect(viContent).toHaveProperty("writeKudos");
    });

    it("should default to VI content for unknown locale", () => {
      const content = getMenuContent("unknown" as any);
      expect(content).toEqual(getMenuContent("vi"));
    });
  });

  describe("profile-content", () => {
    it("should return VI content for vi locale", () => {
      const content = getProfileContent("vi");
      expect(content).toHaveProperty("kudosReceived");
      expect(content.kudosReceived).toContain("Kudos");
    });

    it("should return EN content for en locale", () => {
      const content = getProfileContent("en");
      expect(content).toHaveProperty("kudosReceived");
      expect(content.kudosReceived).toContain("Kudos");
    });

    it("should have stats fields", () => {
      const viContent = getProfileContent("vi");
      expect(viContent).toHaveProperty("kudosReceived");
      expect(viContent).toHaveProperty("kudosSent");
      expect(viContent).toHaveProperty("heartsReceived");
      expect(viContent).toHaveProperty("secretBoxOpened");
    });

    it("should default to VI content for unknown locale", () => {
      const content = getProfileContent("unknown" as any);
      expect(content).toEqual(getProfileContent("vi"));
    });
  });

  describe("awards-page-content", () => {
    it("should return VI content for vi locale", () => {
      const content = getAwardsPageContent("vi");
      expect(content).toHaveProperty("title");
      expect(content.title).toContain("SAA");
    });

    it("should return EN content for en locale", () => {
      const content = getAwardsPageContent("en");
      expect(content).toHaveProperty("title");
      expect(content.title).toContain("SAA");
    });

    it("should have essential fields", () => {
      const viContent = getAwardsPageContent("vi");
      expect(viContent).toHaveProperty("caption");
      expect(viContent).toHaveProperty("quantityLabel");
      expect(viContent).toHaveProperty("valueLabel");
    });

    it("should default to VI content for unknown locale", () => {
      const content = getAwardsPageContent("unknown" as any);
      expect(content).toEqual(getAwardsPageContent("vi"));
    });
  });
});
