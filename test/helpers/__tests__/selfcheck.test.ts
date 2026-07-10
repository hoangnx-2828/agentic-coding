import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/lib/supabase/server", () => ({ createClient: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

import { createClient } from "@/lib/supabase/server";
import { createSupabaseMock } from "@/test/helpers/supabase-mock";
import { buildFormData } from "@/test/helpers/form-data";

const use = (cfg: Parameters<typeof createSupabaseMock>[0]) => {
  const m = createSupabaseMock(cfg);
  (createClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue(m.client);
  return m;
};

const DEMO = "aaaaaaaa-0000-0000-0000-000000000001";

describe("supabase-mock self-check", () => {
  beforeEach(() => vi.clearAllMocks());

  it("getCurrentProfile falls back to demo when signed out", async () => {
    use({
      user: null,
      tables: {
        profiles: { data: { id: DEMO, name: "Demo", code: "D", department: "Sunner", avatar_url: null } },
        kudos: { data: [] },
      },
    });
    const { getCurrentProfile } = await import("@/lib/kudos/kudos-dal");
    const me = await getCurrentProfile();
    expect(me.id).toBe(DEMO);
    expect(me.userLinked).toBe(false);
    expect(me.tier).toBe("New Hero");
  });

  it("getKudosBoard resolves concurrent kudos queries by select signature", async () => {
    const rawKudos = [
      {
        id: 1, badge: "b", message: "m", hashtags: ["#x"], image_count: 0, image_urls: [],
        anonymous: false, anonymous_nickname: null, spam: false, created_at: "2026-01-01",
        sender: { id: "s1", name: "S", code: "S", department: "Eng", avatar_url: null },
        recipient: { id: "r1", name: "R", code: "R", department: "Eng", avatar_url: null },
        hearts: [{ count: 3 }],
      },
    ];
    use({
      user: null,
      tables: {
        // Order-independent: branch on what the query selected.
        kudos: (q) =>
          q.select.includes("hearts:kudos_hearts (count)")
            ? { data: rawKudos }
            : { data: [{ sender_id: "s1", recipient_id: "r1" }] },
        profiles: { data: { id: DEMO, name: "Demo", code: "D", department: "Sunner", avatar_url: null } },
        kudos_hearts: { data: [] },
      },
    });
    const { getKudosBoard } = await import("@/lib/kudos/kudos-dal");
    const board = await getKudosBoard();
    expect(board.stats.totalKudos).toBe(1);
    expect(board.stats.totalHearts).toBe(3);
    expect(board.highlight).toHaveLength(1);
    expect(board.views[0].hearts).toBe(3);
  });

  it("submitKudo happy path inserts a kudo and returns ok", async () => {
    use({
      user: { id: "user-1" },
      tables: {
        profiles: { data: { id: "me-1", name: "Me", code: "ME", department: "Eng", avatar_url: null } },
        kudos: (q) => {
          if (q.op === "insert") return { data: { id: 99 } };
          if (q.select.includes("sender_id")) return { data: [{ sender_id: "me-1" }] };
          return { data: [] }; // prior-sender check
        },
        notifications: { data: null, error: null },
      },
    });
    const { submitKudo } = await import("@/app/kudos/actions");
    const res = await submitKudo(null, buildFormData({
      recipientId: "r-2", badge: "Teamwork", message: "Great job on the launch, truly appreciated!",
      hashtags: JSON.stringify(["#teamwork"]),
    }));
    expect(res).toEqual({ ok: true });
  });

  it("submitKudo blocks self-recipient", async () => {
    use({
      user: { id: "user-1" },
      tables: { profiles: { data: { id: "me-1", name: "Me", code: "ME", department: "Eng", avatar_url: null } }, kudos: { data: [] } },
    });
    const { submitKudo } = await import("@/app/kudos/actions");
    const res = await submitKudo(null, buildFormData({
      recipientId: "me-1", badge: "Teamwork", message: "trying to kudo myself here for sure",
      hashtags: JSON.stringify(["#x"]),
    }));
    expect(res).toEqual({ error: "self-recipient" });
  });
});
