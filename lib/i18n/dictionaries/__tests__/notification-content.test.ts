import { describe, it, expect } from "vitest";
import { getNotificationStrings, renderNotificationMessage } from "../notification-content";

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

  it("should export renderNotificationMessage function", () => {
    expect(typeof renderNotificationMessage).toBe("function");
  });

  describe("kudo_received messages", () => {
    it("should handle kudo_received with actor in VI", () => {
      const notification = {
        type: "kudo_received" as const,
        payload: { actor: "John", recipient: "", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toContain("John");
      expect(msg).toContain("yêu thương");
    });

    it("should handle anonymous kudo_received in VI", () => {
      const notification = {
        type: "kudo_received" as const,
        payload: { actor: null, recipient: "", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toContain("ẩn danh");
    });

    it("should handle kudo_received with actor in EN", () => {
      const notification = {
        type: "kudo_received" as const,
        payload: { actor: "Alice", recipient: "", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toContain("Alice");
      expect(msg).toContain("heartfelt");
    });

    it("should handle anonymous kudo_received in EN", () => {
      const notification = {
        type: "kudo_received" as const,
        payload: { actor: null, recipient: "", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toContain("anonymous");
    });
  });

  describe("heart_received messages", () => {
    it("should handle heart_received with recipient in VI", () => {
      const notification = {
        type: "heart_received" as const,
        payload: { actor: "", recipient: "Bob", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toContain("Bob");
      expect(msg).toContain("tim");
    });

    it("should handle heart_received with empty recipient in VI", () => {
      const notification = {
        type: "heart_received" as const,
        payload: { actor: "", recipient: "", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toContain("Sunner");
      expect(msg).toContain("tim");
    });

    it("should handle heart_received with recipient in EN", () => {
      const notification = {
        type: "heart_received" as const,
        payload: { actor: "", recipient: "Charlie", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toContain("Charlie");
      expect(msg).toContain("heart");
    });

    it("should handle heart_received with empty recipient in EN", () => {
      const notification = {
        type: "heart_received" as const,
        payload: { actor: "", recipient: "", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toContain("Sunner");
      expect(msg).toContain("heart");
    });
  });

  describe("secret_box messages", () => {
    it("should handle secret_box in VI", () => {
      const notification = {
        type: "secret_box" as const,
        payload: { actor: "", recipient: "", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toContain("Secret Box");
      expect(msg.length).toBeGreaterThan(0);
    });

    it("should handle secret_box in EN", () => {
      const notification = {
        type: "secret_box" as const,
        payload: { actor: "", recipient: "", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toContain("Secret Box");
      expect(msg.length).toBeGreaterThan(0);
    });
  });

  describe("level_up messages", () => {
    it("should handle level_up with values in VI", () => {
      const notification = {
        type: "level_up" as const,
        payload: { actor: "", recipient: "", text: "", count: 5, level: "Super Hero" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toContain("5");
      expect(msg).toContain("Super Hero");
    });

    it("should handle level_up with null count in VI", () => {
      const notification = {
        type: "level_up" as const,
        payload: { actor: "", recipient: "", text: "", count: null as any, level: "Rising Hero" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toContain("?");
      expect(msg).toContain("Rising Hero");
    });

    it("should handle level_up with values in EN", () => {
      const notification = {
        type: "level_up" as const,
        payload: { actor: "", recipient: "", text: "", count: 10, level: "Legend Hero" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toContain("10");
      expect(msg).toContain("Legend Hero");
    });

    it("should handle level_up with null count in EN", () => {
      const notification = {
        type: "level_up" as const,
        payload: { actor: "", recipient: "", text: "", count: null as any, level: "Super Hero" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toContain("?");
      expect(msg).toContain("Super Hero");
    });

    it("should handle level_up with missing level in EN", () => {
      const notification = {
        type: "level_up" as const,
        payload: { actor: "", recipient: "", text: "", count: 8, level: "" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toContain("8");
      expect(msg).toContain("ranked up to");
    });
  });

  describe("kudo_hidden messages", () => {
    it("should handle kudo_hidden in VI", () => {
      const notification = {
        type: "kudo_hidden" as const,
        payload: { actor: "", recipient: "", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toContain("tạm ẩn");
      expect(msg.length).toBeGreaterThan(0);
    });

    it("should handle kudo_hidden in EN", () => {
      const notification = {
        type: "kudo_hidden" as const,
        payload: { actor: "", recipient: "", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toContain("temporarily hidden");
      expect(msg.length).toBeGreaterThan(0);
    });
  });

  describe("collection_complete messages", () => {
    it("should handle collection_complete in VI", () => {
      const notification = {
        type: "collection_complete" as const,
        payload: { actor: "", recipient: "", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toContain("6 huy hiệu");
      expect(msg.length).toBeGreaterThan(0);
    });

    it("should handle collection_complete in EN", () => {
      const notification = {
        type: "collection_complete" as const,
        payload: { actor: "", recipient: "", text: "", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toContain("6");
      expect(msg).toContain("badges");
    });
  });

  describe("review_needed messages", () => {
    it("should handle review_needed with count in VI", () => {
      const notification = {
        type: "review_needed" as const,
        payload: { actor: "", recipient: "", text: "", count: 3, level: "" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toContain("3");
      expect(msg.length).toBeGreaterThan(0);
    });

    it("should handle review_needed with null count in VI", () => {
      const notification = {
        type: "review_needed" as const,
        payload: { actor: "", recipient: "", text: "", count: null as any, level: "" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toContain("?");
      expect(msg).toContain("lời nhắn");
    });

    it("should handle review_needed with count in EN", () => {
      const notification = {
        type: "review_needed" as const,
        payload: { actor: "", recipient: "", text: "", count: 7, level: "" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toContain("7");
      expect(msg.length).toBeGreaterThan(0);
    });

    it("should handle review_needed with null count in EN", () => {
      const notification = {
        type: "review_needed" as const,
        payload: { actor: "", recipient: "", text: "", count: null as any, level: "" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toContain("?");
      expect(msg).toContain("kudo");
    });
  });

  describe("general messages", () => {
    it("should handle general with text in VI", () => {
      const notification = {
        type: "general" as const,
        payload: { actor: "", recipient: "", text: "Custom message VI", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toBe("Custom message VI");
    });

    it("should handle general with null text in VI", () => {
      const notification = {
        type: "general" as const,
        payload: { actor: "", recipient: "", text: null as any, count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "vi");
      expect(msg).toBe("");
    });

    it("should handle general with text in EN", () => {
      const notification = {
        type: "general" as const,
        payload: { actor: "", recipient: "", text: "Custom message EN", count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toBe("Custom message EN");
    });

    it("should handle general with null text in EN", () => {
      const notification = {
        type: "general" as const,
        payload: { actor: "", recipient: "", text: null as any, count: 0, level: "" },
      };
      const msg = renderNotificationMessage(notification, "en");
      expect(msg).toBe("");
    });
  });
});
