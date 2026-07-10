import { describe, it, expect } from "vitest";
import { en } from "../en";
import { vi } from "../vi";
import { kudosPageContent, getKudosPageContent } from "../kudos-page-content";
import { writeKudoContent, getWriteKudoContent, MOCK_COLLEAGUES } from "../write-kudo-content";
import { rulesContent, getRulesContent, COLLECTIBLE_ICONS, HERO_TIER_STYLES } from "../rules-content";
import { standardsContent, getStandardsContent } from "../standards-content";
import { getNotificationStrings } from "../notification-content";

describe("i18n dictionaries", () => {
  describe("en.ts", () => {
    it("should export en Dictionary with required sections", () => {
      expect(en).toHaveProperty("login");
      expect(en).toHaveProperty("language");
      expect(en).toHaveProperty("countdown");
      expect(en).toHaveProperty("home");
    });

    it("should have non-empty login section", () => {
      expect(en.login.title).toBe("ROOT FURTHER");
      expect(en.login.subtitle).toContain("Start");
      expect(en.login.googleButton).toBe("LOGIN With Google");
    });

    it("should have home section with all required fields", () => {
      expect(en.home).toHaveProperty("nav");
      expect(en.home).toHaveProperty("hero");
      expect(en.home).toHaveProperty("rootFurther");
      expect(en.home).toHaveProperty("awards");
      expect(en.home).toHaveProperty("kudos");
      expect(en.home).toHaveProperty("footer");
      expect(en.home).toHaveProperty("a11y");
    });

    it("should have rootFurther paragraphs array", () => {
      expect(Array.isArray(en.home.rootFurther.paragraphs)).toBe(true);
      expect(en.home.rootFurther.paragraphs.length).toBeGreaterThan(0);
      en.home.rootFurther.paragraphs.forEach((p) => {
        expect(typeof p).toBe("string");
        expect(p.length).toBeGreaterThan(0);
      });
    });
  });

  describe("vi.ts", () => {
    it("should export vi Dictionary with matching structure to en", () => {
      expect(Object.keys(vi)).toEqual(Object.keys(en));
    });

    it("should have Vietnamese content", () => {
      expect(vi.login.title).toBe("ROOT FURTHER");
      expect(vi.login.subtitle).toContain("hành trình");
      expect(vi.language.vi).toBe("VN");
    });

    it("should have all sections", () => {
      expect(vi).toHaveProperty("login");
      expect(vi).toHaveProperty("language");
      expect(vi).toHaveProperty("countdown");
      expect(vi).toHaveProperty("home");
    });

    it("should have misspelling in hero (design spec)", () => {
      // The design has "Comming soon" (double m)
      expect(vi.home.hero.comingSoon).toBe("Comming soon");
    });
  });

  describe("kudos-page-content.ts", () => {
    it("should export kudosPageContent with both locales", () => {
      expect(kudosPageContent).toHaveProperty("vi");
      expect(kudosPageContent).toHaveProperty("en");
    });

    it("should have all required fields in VI content", () => {
      const viContent = kudosPageContent.vi;
      expect(viContent).toHaveProperty("caption");
      expect(viContent).toHaveProperty("title");
      expect(viContent).toHaveProperty("writeCta");
      expect(viContent).toHaveProperty("giftAwardsTitle");
      expect(viContent).toHaveProperty("campaignTooltip");
    });

    it("should have all required fields in EN content", () => {
      const enContent = kudosPageContent.en;
      expect(enContent).toHaveProperty("caption");
      expect(enContent).toHaveProperty("title");
      expect(enContent).toHaveProperty("writeCta");
      expect(enContent).toHaveProperty("giftAwardsTitle");
      expect(enContent).toHaveProperty("campaignTooltip");
    });

    it("should have placeholder for dynamic content in campaignTooltip", () => {
      expect(kudosPageContent.vi.campaignTooltip).toContain("{name}");
      expect(kudosPageContent.en.campaignTooltip).toContain("{name}");
    });

    it("should export getKudosPageContent function", () => {
      expect(typeof getKudosPageContent).toBe("function");
    });

    it("getKudosPageContent should return VI content for vi locale", () => {
      const content = getKudosPageContent("vi");
      expect(content).toEqual(kudosPageContent.vi);
    });

    it("getKudosPageContent should return EN content for en locale", () => {
      const content = getKudosPageContent("en");
      expect(content).toEqual(kudosPageContent.en);
    });

    it("getKudosPageContent should default to VI for unknown locale", () => {
      const content = getKudosPageContent("unknown" as any);
      expect(content).toEqual(kudosPageContent.vi);
    });

    it("getKudosPageContent should have campaignTooltip with placeholder", () => {
      const viContent = getKudosPageContent("vi");
      const enContent = getKudosPageContent("en");
      expect(viContent.campaignTooltip).toContain("{name}");
      expect(enContent.campaignTooltip).toContain("{name}");
    });
  });

  describe("write-kudo-content.ts", () => {
    it("should export writeKudoContent with both locales", () => {
      expect(writeKudoContent).toHaveProperty("vi");
      expect(writeKudoContent).toHaveProperty("en");
    });

    it("should have comprehensive form labels", () => {
      expect(writeKudoContent.vi).toHaveProperty("recipientLabel");
      expect(writeKudoContent.vi).toHaveProperty("badgeLabel");
      expect(writeKudoContent.vi).toHaveProperty("hashtagLabel");
      expect(writeKudoContent.en).toHaveProperty("recipientLabel");
      expect(writeKudoContent.en).toHaveProperty("badgeLabel");
      expect(writeKudoContent.en).toHaveProperty("hashtagLabel");
    });

    it("should have error messages", () => {
      expect(writeKudoContent.vi).toHaveProperty("errRecipient");
      expect(writeKudoContent.vi).toHaveProperty("errMissing");
      expect(writeKudoContent.en).toHaveProperty("errRecipient");
      expect(writeKudoContent.en).toHaveProperty("errMissing");
    });

    it("should export getWriteKudoContent function", () => {
      expect(typeof getWriteKudoContent).toBe("function");
    });

    it("getWriteKudoContent should return correct locale content", () => {
      expect(getWriteKudoContent("vi")).toEqual(writeKudoContent.vi);
      expect(getWriteKudoContent("en")).toEqual(writeKudoContent.en);
    });

    it("should export MOCK_COLLEAGUES array", () => {
      expect(Array.isArray(MOCK_COLLEAGUES)).toBe(true);
      expect(MOCK_COLLEAGUES.length).toBe(6);
      MOCK_COLLEAGUES.forEach((name) => {
        expect(typeof name).toBe("string");
        expect(name.length).toBeGreaterThan(0);
      });
    });

    it("should default to VI content for unknown locale", () => {
      const content = getWriteKudoContent("unknown" as any);
      expect(content).toEqual(getWriteKudoContent("vi"));
    });
  });

  describe("rules-content.ts", () => {
    it("should export rulesContent with both locales", () => {
      expect(rulesContent).toHaveProperty("vi");
      expect(rulesContent).toHaveProperty("en");
    });

    it("should have all required fields", () => {
      expect(rulesContent.vi).toHaveProperty("title");
      expect(rulesContent.vi).toHaveProperty("section1Title");
      expect(rulesContent.vi).toHaveProperty("heroTiers");
      expect(rulesContent.vi).toHaveProperty("section2Title");
      expect(rulesContent.vi).toHaveProperty("section3Title");
    });

    it("should have hero tiers array with 4 tiers", () => {
      expect(Array.isArray(rulesContent.vi.heroTiers)).toBe(true);
      expect(rulesContent.vi.heroTiers.length).toBe(4);
      rulesContent.vi.heroTiers.forEach((tier) => {
        expect(tier).toHaveProperty("name");
        expect(tier).toHaveProperty("range");
        expect(tier).toHaveProperty("desc");
      });
    });

    it("should export getRulesContent function", () => {
      expect(typeof getRulesContent).toBe("function");
    });

    it("getRulesContent should return correct locale content", () => {
      expect(getRulesContent("vi")).toEqual(rulesContent.vi);
      expect(getRulesContent("en")).toEqual(rulesContent.en);
    });

    it("should export COLLECTIBLE_ICONS array", () => {
      expect(Array.isArray(COLLECTIBLE_ICONS)).toBe(true);
      expect(COLLECTIBLE_ICONS.length).toBe(6);
      COLLECTIBLE_ICONS.forEach((icon) => {
        expect(icon).toHaveProperty("key");
        expect(icon).toHaveProperty("label");
        expect(icon).toHaveProperty("gradient");
      });
    });

    it("should export HERO_TIER_STYLES array", () => {
      expect(Array.isArray(HERO_TIER_STYLES)).toBe(true);
      expect(HERO_TIER_STYLES.length).toBe(4);
      HERO_TIER_STYLES.forEach((style) => {
        expect(typeof style).toBe("string");
      });
    });

    it("should default to VI content for unknown locale", () => {
      const content = getRulesContent("unknown" as any);
      expect(content).toEqual(getRulesContent("vi"));
    });
  });

  describe("standards-content.ts", () => {
    it("should export standardsContent with both locales", () => {
      expect(standardsContent).toHaveProperty("vi");
      expect(standardsContent).toHaveProperty("en");
    });

    it("should have community standards section", () => {
      expect(standardsContent.vi).toHaveProperty("section1Title");
      expect(standardsContent.vi).toHaveProperty("section1Items");
      expect(Array.isArray(standardsContent.vi.section1Items)).toBe(true);
      expect(standardsContent.vi.section1Items.length).toBe(10);
    });

    it("should have security standards section", () => {
      expect(standardsContent.vi).toHaveProperty("section2Title");
      expect(standardsContent.vi).toHaveProperty("section2Bullets");
      expect(Array.isArray(standardsContent.vi.section2Bullets)).toBe(true);
    });

    it("should export getStandardsContent function", () => {
      expect(typeof getStandardsContent).toBe("function");
    });

    it("getStandardsContent should return correct locale content", () => {
      expect(getStandardsContent("vi")).toEqual(standardsContent.vi);
      expect(getStandardsContent("en")).toEqual(standardsContent.en);
    });

    it("should default to VI content for unknown locale", () => {
      const content = getStandardsContent("unknown" as any);
      expect(content).toEqual(getStandardsContent("vi"));
    });
  });

  describe("notification-content.ts", () => {
    it("should export getNotificationStrings function", () => {
      expect(typeof getNotificationStrings).toBe("function");
    });

    it("should return VI strings for vi locale", () => {
      const strings = getNotificationStrings("vi");
      expect(strings).toHaveProperty("title");
      expect(strings.title).toBe("Thông báo");
    });

    it("should return EN strings for en locale", () => {
      const strings = getNotificationStrings("en");
      expect(strings).toHaveProperty("title");
      expect(strings.title).toBe("Notifications");
    });
  });


  describe("locale consistency", () => {
    it("should have matching keys for VI and EN versions", () => {
      const viKeys = Object.keys(kudosPageContent.vi).sort();
      const enKeys = Object.keys(kudosPageContent.en).sort();
      expect(viKeys).toEqual(enKeys);
    });

    it("should have content in both locales for all dictionaries", () => {
      const checkBothLocales = (content: any) => {
        expect(content).toHaveProperty("vi");
        expect(content).toHaveProperty("en");
        Object.keys(content.vi).forEach((key) => {
          expect(content.en).toHaveProperty(key);
        });
      };

      checkBothLocales(kudosPageContent);
      checkBothLocales(writeKudoContent);
      checkBothLocales(rulesContent);
      checkBothLocales(standardsContent);
    });
  });

  describe("non-empty content", () => {
    it("should have non-empty strings in all dictionaries", () => {
      const checkNonEmpty = (obj: any, path: string = "") => {
        Object.entries(obj).forEach(([key, value]) => {
          const fullPath = path ? `${path}.${key}` : key;
          if (typeof value === "string") {
            expect(value.length).toBeGreaterThan(0);
          } else if (typeof value === "object" && value !== null && !Array.isArray(value)) {
            checkNonEmpty(value, fullPath);
          }
        });
      };

      checkNonEmpty(en);
      checkNonEmpty(vi);
      checkNonEmpty(kudosPageContent);
      checkNonEmpty(writeKudoContent);
    });
  });
});
