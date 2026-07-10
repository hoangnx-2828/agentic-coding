import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/supabase/server", () => ({ createClient: vi.fn() }));
vi.mock("@/lib/kudos/kudos-dal", () => ({
  getCurrentProfile: vi.fn(),
}));

import { markNotificationRead, markAllNotificationsRead } from "../actions";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/kudos/kudos-dal";
import { createSupabaseMock } from "@/test/helpers/supabase-mock";

describe("app/notifications/actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("markNotificationRead", () => {
    it("marks a single notification as read", async () => {
      const mockProfile = { id: "user123", userLinked: true };
      (getCurrentProfile as any).mockResolvedValue(mockProfile);

      const supabaseMock = createSupabaseMock({
        tables: {
          notifications: { data: { id: 1, read: true }, error: null },
        },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      await markNotificationRead(1);

      expect(getCurrentProfile).toHaveBeenCalledOnce();
      expect(createClient).toHaveBeenCalledOnce();

      // Verify the update query was made with correct filters
      const updateOp = supabaseMock.ops.find(
        (op) => op.table === "notifications" && op.op === "update"
      );
      expect(updateOp).toBeDefined();
      expect(updateOp?.payload).toEqual({ read: true });

      // Verify filters: id=1 AND profile_id=user123
      const eqFilters = updateOp?.filters.filter((f) => f[0] === "eq");
      expect(eqFilters).toContainEqual(["eq", "id", 1]);
      expect(eqFilters).toContainEqual(["eq", "profile_id", "user123"]);

      expect(revalidatePath).toHaveBeenCalledWith("/notifications");
      expect(revalidatePath).toHaveBeenCalledWith("/", "layout");
    });

    it("revalidates paths after marking as read", async () => {
      const mockProfile = { id: "user456", userLinked: true };
      (getCurrentProfile as any).mockResolvedValue(mockProfile);

      const supabaseMock = createSupabaseMock({
        tables: { notifications: { data: null, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      await markNotificationRead(99);

      expect(revalidatePath).toHaveBeenCalledTimes(2);
      expect(revalidatePath).toHaveBeenNthCalledWith(1, "/notifications");
      expect(revalidatePath).toHaveBeenNthCalledWith(2, "/", "layout");
    });
  });

  describe("markAllNotificationsRead", () => {
    it("marks all unread notifications as read for the current user", async () => {
      const mockProfile = { id: "user789", userLinked: true };
      (getCurrentProfile as any).mockResolvedValue(mockProfile);

      const supabaseMock = createSupabaseMock({
        tables: {
          notifications: { data: [{ id: 1, read: true }, { id: 2, read: true }], error: null },
        },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      await markAllNotificationsRead();

      expect(getCurrentProfile).toHaveBeenCalledOnce();
      expect(createClient).toHaveBeenCalledOnce();

      // Verify update query
      const updateOp = supabaseMock.ops.find(
        (op) => op.table === "notifications" && op.op === "update"
      );
      expect(updateOp).toBeDefined();
      expect(updateOp?.payload).toEqual({ read: true });

      // Verify filters: profile_id=user789 AND read=false
      const eqFilters = updateOp?.filters.filter((f) => f[0] === "eq");
      expect(eqFilters).toContainEqual(["eq", "profile_id", "user789"]);
      expect(eqFilters).toContainEqual(["eq", "read", false]);
    });

    it("revalidates paths after marking all as read", async () => {
      const mockProfile = { id: "user_abc", userLinked: false };
      (getCurrentProfile as any).mockResolvedValue(mockProfile);

      const supabaseMock = createSupabaseMock({
        tables: { notifications: { data: [], error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      await markAllNotificationsRead();

      expect(revalidatePath).toHaveBeenCalledTimes(2);
      expect(revalidatePath).toHaveBeenNthCalledWith(1, "/notifications");
      expect(revalidatePath).toHaveBeenNthCalledWith(2, "/", "layout");
    });
  });
});
