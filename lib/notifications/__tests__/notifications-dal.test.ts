import { describe, it, expect, vi, beforeEach } from "vitest";
import { createClient } from "@/lib/supabase/server";
import {
  getNotifications,
  getNotificationsPage,
  getUnreadCount,
  pushNotification,
} from "@/lib/notifications/notifications-dal";
import { createSupabaseMock } from "@/test/helpers/supabase-mock";

vi.mock("@/lib/supabase/server", () => ({ createClient: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

const use = (cfg: Parameters<typeof createSupabaseMock>[0]) => {
  const m = createSupabaseMock(cfg);
  (createClient as any).mockResolvedValue(m.client);
  return m;
};

describe("notifications-dal", () => {
  beforeEach(() => vi.clearAllMocks());

  describe("getNotifications", () => {
    it("returns empty array when no notifications found", async () => {
      use({ tables: { notifications: { data: [] } } });

      const result = await getNotifications("profile-1");

      expect(result).toEqual([]);
    });

    it("returns empty array when data is null", async () => {
      use({ tables: { notifications: { data: null } } });

      const result = await getNotifications("profile-1");

      expect(result).toEqual([]);
    });

    it("returns notifications ordered newest first with default limit", async () => {
      const rawNotifs = [
        {
          id: 3,
          type: "kudo_received",
          payload: { giver: "alice" },
          link: "/kudos/3",
          read: false,
          created_at: "2025-01-03T10:00:00Z",
        },
        {
          id: 2,
          type: "heart_received",
          payload: { giver: "bob" },
          link: null,
          read: true,
          created_at: "2025-01-02T10:00:00Z",
        },
        {
          id: 1,
          type: "level_up",
          payload: { level: 5 },
          link: "/profile",
          read: true,
          created_at: "2025-01-01T10:00:00Z",
        },
      ];
      const m = use({ tables: { notifications: { data: rawNotifs } } });

      const result = await getNotifications("profile-1");

      expect(result).toHaveLength(3);
      expect(result[0].id).toBe(3);
      expect(result[0].type).toBe("kudo_received");
      expect(result[0].payload).toEqual({ giver: "alice" });
      expect(result[0].link).toBe("/kudos/3");
      expect(result[0].read).toBe(false);
      expect(result[0].createdAt).toBe("2025-01-03T10:00:00Z");
      expect(result[1].id).toBe(2);
      expect(result[2].id).toBe(1);

      // Verify query was made correctly
      const op = m.ops[0];
      expect(op.table).toBe("notifications");
      expect(op.select).toBe("id, type, payload, link, read, created_at");
      expect(op.filters).toContainEqual(["eq", "profile_id", "profile-1"]);
      expect(op.filters).toContainEqual(["order", "created_at", { ascending: false }]);
      expect(op.filters).toContainEqual(["limit", 20]);
    });

    it("respects custom limit", async () => {
      const m = use({ tables: { notifications: { data: [] } } });

      await getNotifications("profile-1", 5);

      const op = m.ops[0];
      expect(op.filters).toContainEqual(["limit", 5]);
    });

    it("handles null payload gracefully", async () => {
      const raw = [
        {
          id: 1,
          type: "general",
          payload: null,
          link: null,
          read: false,
          created_at: "2025-01-01T00:00:00Z",
        },
      ];
      use({ tables: { notifications: { data: raw } } });

      const result = await getNotifications("profile-1");

      expect(result[0].payload).toEqual({});
    });

    it("handles various notification types", async () => {
      const types = [
        "kudo_received",
        "heart_received",
        "secret_box",
        "level_up",
        "kudo_hidden",
        "collection_complete",
        "review_needed",
        "general",
      ];
      const raw = types.map((type, i) => ({
        id: i + 1,
        type,
        payload: {},
        link: null,
        read: false,
        created_at: `2025-01-0${i + 1}T00:00:00Z`,
      }));
      use({ tables: { notifications: { data: raw } } });

      const result = await getNotifications("profile-1");

      expect(result).toHaveLength(types.length);
      result.forEach((notif) => {
        expect(types).toContain(notif.type);
      });
    });
  });

  describe("getNotificationsPage", () => {
    it("returns first page with correct pagination params", async () => {
      const items = Array.from({ length: 20 }, (_, i) => ({
        id: i + 1,
        type: "general",
        payload: {},
        link: null,
        read: false,
        created_at: `2025-01-${String(i + 1).padStart(2, "0")}T00:00:00Z`,
      }));
      const m = use({
        tables: {
          notifications: (ctx) => {
            if (ctx.op) return { data: null };
            return { data: items, count: 20 };
          },
        },
      });

      const result = await getNotificationsPage("profile-1", 1);

      expect(result.items).toHaveLength(20);
      expect(result.total).toBe(20);
      const op = m.ops[0];
      expect(op.filters).toContainEqual(["range", 0, 19]);
    });

    it("returns second page with correct offset", async () => {
      const items = Array.from({ length: 20 }, (_, i) => ({
        id: i + 21,
        type: "general",
        payload: {},
        link: null,
        read: false,
        created_at: `2025-02-${String(i + 1).padStart(2, "0")}T00:00:00Z`,
      }));
      const m = use({
        tables: {
          notifications: {
            data: items,
          },
        },
      });

      const result = await getNotificationsPage("profile-1", 2);

      expect(result.items).toHaveLength(20);
      const op = m.ops[0];
      expect(op.filters).toContainEqual(["range", 20, 39]);
    });

    it("handles custom page size", async () => {
      const items = Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        type: "general",
        payload: {},
        link: null,
        read: false,
        created_at: `2025-01-${String(i + 1).padStart(2, "0")}T00:00:00Z`,
      }));
      const m = use({
        tables: {
          notifications: {
            data: items,
          },
        },
      });

      const result = await getNotificationsPage("profile-1", 2, 10);

      expect(result.items).toHaveLength(10);
      const op = m.ops[0];
      expect(op.filters).toContainEqual(["range", 10, 19]);
    });

    it("returns correct total count", async () => {
      const m = use({
        tables: {
          notifications: (ctx) => {
            if (ctx.op) return { data: null };
            return {
              data: Array.from({ length: 10 }, (_, i) => ({
                id: i + 1,
                type: "general",
                payload: {},
                link: null,
                read: false,
                created_at: `2025-01-${String(i + 1).padStart(2, "0")}T00:00:00Z`,
              })),
              count: 150,
            };
          },
        },
      });

      const result = await getNotificationsPage("profile-1", 1);

      expect(result.total).toBe(150);
    });

    it("handles empty page", async () => {
      use({
        tables: {
          notifications: {
            data: [],
          },
        },
      });

      const result = await getNotificationsPage("profile-1", 5);

      expect(result.items).toEqual([]);
      expect(result.total).toBe(0);
    });

    it("handles null count gracefully", async () => {
      use({
        tables: {
          notifications: (ctx) => ({
            data: [
              {
                id: 1,
                type: "general",
                payload: {},
                link: null,
                read: false,
                created_at: "2025-01-01T00:00:00Z",
              },
            ],
            count: null,
          }),
        },
      });

      const result = await getNotificationsPage("profile-1", 1);

      expect(result.total).toBe(0);
    });

    it("handles null data gracefully", async () => {
      use({
        tables: {
          notifications: (ctx) => ({
            data: null,
            count: 5,
          }),
        },
      });

      const result = await getNotificationsPage("profile-1", 1);

      expect(result.items).toEqual([]);
      expect(result.total).toBe(5);
    });

    it("uses correct select clause", async () => {
      const m = use({
        tables: {
          notifications: {
            data: [],
          },
        },
      });

      await getNotificationsPage("profile-1", 1);

      const op = m.ops[0];
      expect(op.select).toBe("id, type, payload, link, read, created_at");
    });
  });

  describe("getUnreadCount", () => {
    it("returns unread notification count", async () => {
      use({
        tables: {
          notifications: (ctx) => ({
            data: [{ id: 1 }, { id: 2 }, { id: 3 }],
            count: 3,
          }),
        },
      });

      const result = await getUnreadCount("profile-1");

      expect(result).toBe(3);
    });

    it("returns zero when no unread notifications", async () => {
      use({
        tables: {
          notifications: {
            data: [],
            count: 0,
          },
        },
      });

      const result = await getUnreadCount("profile-1");

      expect(result).toBe(0);
    });

    it("handles null count gracefully", async () => {
      use({
        tables: {
          notifications: (ctx) => ({
            data: [],
            count: null,
          }),
        },
      });

      const result = await getUnreadCount("profile-1");

      expect(result).toBe(0);
    });

    it("filters by read=false correctly", async () => {
      const m = use({
        tables: {
          notifications: (ctx) => ({
            data: [],
            count: 5,
          }),
        },
      });

      await getUnreadCount("profile-1");

      const op = m.ops[0];
      expect(op.filters).toContainEqual(["eq", "profile_id", "profile-1"]);
      expect(op.filters).toContainEqual(["eq", "read", false]);
    });

    it("uses correct select and query mode", async () => {
      const m = use({
        tables: {
          notifications: (ctx) => ({
            data: [],
            count: 0,
          }),
        },
      });

      await getUnreadCount("profile-1");

      const op = m.ops[0];
      expect(op.select).toBe("id");
    });
  });

  describe("pushNotification", () => {
    it("inserts notification successfully", async () => {
      const m = use({
        tables: {
          notifications: (ctx) => {
            if (ctx.op === "insert") {
              return { data: { id: 1 }, error: null };
            }
            return { data: null, error: null };
          },
        },
      });

      await pushNotification(
        "profile-1",
        "kudo_received",
        { giver: "alice", count: 5 },
        "/kudos/1"
      );

      const writeOp = m.writeTo("notifications");
      expect(writeOp).toBeDefined();
      expect(writeOp?.op).toBe("insert");
      expect(writeOp?.payload).toEqual({
        profile_id: "profile-1",
        type: "kudo_received",
        payload: { giver: "alice", count: 5 },
        link: "/kudos/1",
      });
    });

    it("handles insert with null link", async () => {
      const m = use({
        tables: {
          notifications: (ctx) => {
            if (ctx.op === "insert") {
              return { data: { id: 1 }, error: null };
            }
            return { data: null, error: null };
          },
        },
      });

      await pushNotification("profile-1", "general", { message: "test" }, null);

      const writeOp = m.writeTo("notifications");
      expect(writeOp?.payload).toEqual({
        profile_id: "profile-1",
        type: "general",
        payload: { message: "test" },
        link: null,
      });
    });

    it("handles insert errors gracefully", async () => {
      const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      use({
        tables: {
          notifications: (ctx) => {
            if (ctx.op === "insert") {
              return {
                data: null,
                error: { message: "Database error" },
              };
            }
            return { data: null, error: null };
          },
        },
      });

      await pushNotification("profile-1", "general", {}, null);

      expect(consoleSpy).toHaveBeenCalledWith(
        "pushNotification failed:",
        "Database error"
      );
      consoleSpy.mockRestore();
    });

    it("handles various notification types on insert", async () => {
      const types: Array<
        "kudo_received" | "heart_received" | "secret_box" | "level_up" | "kudo_hidden" | "collection_complete" | "review_needed" | "general"
      > = [
        "kudo_received",
        "heart_received",
        "secret_box",
        "level_up",
        "kudo_hidden",
        "collection_complete",
        "review_needed",
        "general",
      ];

      for (const type of types) {
        const m = use({
          tables: {
            notifications: (ctx) => {
              if (ctx.op === "insert") {
                return { data: { id: 1 }, error: null };
              }
              return { data: null, error: null };
            },
          },
        });

        await pushNotification("profile-1", type, {}, null);

        const writeOp = m.writeTo("notifications");
        expect(writeOp?.payload).toEqual(
          expect.objectContaining({ type })
        );
      }
    });

    it("handles various payload structures", async () => {
      const payloads = [
        {},
        { key: "value" },
        { num: 42 },
        { nested: { deep: "value" } },
        { arr: [1, 2, 3] },
        { mixed: "text", count: 5, nullVal: null },
      ];

      for (const payload of payloads) {
        const m = use({
          tables: {
            notifications: (ctx) => {
              if (ctx.op === "insert") {
                return { data: { id: 1 }, error: null };
              }
              return { data: null, error: null };
            },
          },
        });

        await pushNotification("profile-1", "general", payload, null);

        const writeOp = m.writeTo("notifications");
        expect(writeOp?.payload).toEqual(
          expect.objectContaining({ payload })
        );
      }
    });

    it("is fire-and-forget (returns void)", async () => {
      use({
        tables: {
          notifications: (ctx) => {
            if (ctx.op === "insert") {
              return { data: { id: 1 }, error: null };
            }
            return { data: null, error: null };
          },
        },
      });

      const result = await pushNotification("profile-1", "general", {}, null);

      expect(result).toBeUndefined();
    });
  });
});
