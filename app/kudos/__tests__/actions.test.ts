import { describe, it, expect, beforeEach, vi, afterEach } from "vitest";
import { submitKudo, updateKudo } from "../actions";
import { toggleHeart } from "../heart-actions";
import { openSecretBox } from "../secret-box-actions";
import { createSupabaseMock } from "@/test/helpers/supabase-mock";
import { buildFormData, fakeImageFile } from "@/test/helpers/form-data";

// Mock all external dependencies
vi.mock("@/lib/supabase/server", () => ({ createClient: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/kudos/kudos-dal", () => ({
  getCurrentProfile: vi.fn(),
  tierFor: vi.fn(),
}));
vi.mock("@/lib/notifications/notifications-dal", () => ({
  pushNotification: vi.fn(),
}));
vi.mock("@/lib/kudos/content-standards", () => ({
  checkCommunityStandards: vi.fn(),
}));

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { getCurrentProfile, tierFor } from "@/lib/kudos/kudos-dal";
import { pushNotification } from "@/lib/notifications/notifications-dal";
import { checkCommunityStandards } from "@/lib/kudos/content-standards";

const DEFAULT_USER = { id: "user-1", name: "Test User" };
const DEFAULT_ME = { id: "profile-1", name: "Test User", userLinked: true, code: "T1", department: "Eng", tier: "New Hero" as const };

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(Math, "random").mockReturnValue(0);
  (getCurrentProfile as any).mockResolvedValue(DEFAULT_ME);
  (checkCommunityStandards as any).mockReturnValue({ ok: true });
  (tierFor as any).mockImplementation((n: number) => {
    if (n > 20) return "Legend Hero";
    if (n >= 10) return "Super Hero";
    if (n >= 5) return "Rising Hero";
    return "New Hero";
  });
  (pushNotification as any).mockResolvedValue(undefined);
  (revalidatePath as any).mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("submitKudo", () => {
  it("should return missing-fields when recipientId is empty", async () => {
    const result = await submitKudo(null, buildFormData({
      recipientId: "",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when badge is empty", async () => {
    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when message is empty", async () => {
    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when hashtags is empty array", async () => {
    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: "[]",
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when hashtags is unparseable", async () => {
    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: "not-json",
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when message exceeds 1000 chars", async () => {
    const longMessage = "a".repeat(1001);
    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: longMessage,
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when badge exceeds 120 chars", async () => {
    const longBadge = "a".repeat(121);
    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: longBadge,
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when anonymousNickname exceeds 60 chars", async () => {
    const longNickname = "a".repeat(61);
    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
      anonymous: "on",
      anonymousNickname: longNickname,
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return auth-required when user is not linked", async () => {
    (getCurrentProfile as any).mockResolvedValue({ ...DEFAULT_ME, userLinked: false });
    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "auth-required" });
  });

  it("should return self-recipient error when sending to self", async () => {
    const result = await submitKudo(null, buildFormData({
      recipientId: DEFAULT_ME.id,
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "self-recipient" });
  });

  it("SAVES a violating kudo flagged spam (hidden) instead of blocking", async () => {
    (checkCommunityStandards as any).mockReturnValue({ ok: false, violations: [1] });
    const mock = createSupabaseMock({
      tables: { kudos: (ctx) => (ctx.op === "insert" ? { data: { id: 100 } } : { data: [] }) },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));

    // Create is lenient: the kudo is saved (spam=true → hidden) and the caller
    // is told it was hidden so the composer can warn the sender.
    expect(result).toEqual({ ok: true, hidden: true });
    expect((mock.writeTo("kudos")?.payload as any).spam).toBe(true);
  });

  it("saves a clean kudo with spam=false (visible)", async () => {
    (checkCommunityStandards as any).mockReturnValue({ ok: true, violations: [] });
    const mock = createSupabaseMock({
      tables: { kudos: (ctx) => (ctx.op === "insert" ? { data: { id: 100 } } : { data: [] }) },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));

    expect(result).toEqual({ ok: true });
    expect((mock.writeTo("kudos")?.payload as any).spam).toBe(false);
  });

  it("blocks with rate-limited when the sender exceeds the per-minute flood cap", async () => {
    (checkCommunityStandards as any).mockReturnValue({ ok: true });
    // Every kudos query resolves to a high count → violatesFloodLimit trips first.
    const mock = createSupabaseMock({ tables: { kudos: { count: 25 } } });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "rate-limited" });
  });

  it("rejects oversized hashtags server-side (missing-fields, before any DB call)", async () => {
    (checkCommunityStandards as any).mockReturnValue({ ok: true });
    const many = JSON.stringify(Array.from({ length: 20 }, (_, i) => `t${i}`));
    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: many,
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  describe("image URLs (client-side upload contract)", () => {
    // Images upload straight from the browser to Storage; the action receives
    // only public URLs and must pin them to OUR bucket + THE SENDER's folder.
    const SB = "http://127.0.0.1:54321";
    const mine = (name: string) =>
      `${SB}/storage/v1/object/public/kudo-images/${DEFAULT_ME.id}/${name}`;

    beforeEach(() => {
      vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", SB);
    });
    afterEach(() => {
      vi.unstubAllEnvs();
    });

    const submitWith = (imageUrls: unknown) =>
      submitKudo(null, buildFormData({
        recipientId: "user-2",
        badge: "badge",
        message: "message text here with minimum length",
        hashtags: '["tag"]',
        imageUrls: JSON.stringify(imageUrls),
      }));

    it("rejects more than 5 image URLs", async () => {
      const mock = createSupabaseMock();
      (createClient as any).mockResolvedValue(mock.client);
      const result = await submitWith(Array.from({ length: 6 }, (_, i) => mine(`p${i}.png`)));
      expect(result).toEqual({ error: "invalid-images" });
      expect(mock.writeTo("kudos")).toBeUndefined();
    });

    it("rejects URLs outside our storage bucket (foreign origin)", async () => {
      const mock = createSupabaseMock();
      (createClient as any).mockResolvedValue(mock.client);
      const result = await submitWith(["https://evil.example.com/x.png"]);
      expect(result).toEqual({ error: "invalid-images" });
      expect(mock.writeTo("kudos")).toBeUndefined();
    });

    it("rejects URLs pointing into another sunner's folder", async () => {
      const mock = createSupabaseMock();
      (createClient as any).mockResolvedValue(mock.client);
      const result = await submitWith([
        `${SB}/storage/v1/object/public/kudo-images/someone-else/pic.png`,
      ]);
      expect(result).toEqual({ error: "invalid-images" });
      expect(mock.writeTo("kudos")).toBeUndefined();
    });

    it("rejects non-string entries", async () => {
      const mock = createSupabaseMock();
      (createClient as any).mockResolvedValue(mock.client);
      const result = await submitWith([42]);
      expect(result).toEqual({ error: "invalid-images" });
    });

    it("rejects path-traversal URLs that resolve out of the own folder", async () => {
      const mock = createSupabaseMock();
      (createClient as any).mockResolvedValue(mock.client);
      // Literally starts with the own-folder prefix, but `..` resolves to
      // someone-else/ once the URL is normalized/rendered.
      const result = await submitWith([
        `${SB}/storage/v1/object/public/kudo-images/${DEFAULT_ME.id}/../someone-else/real.png`,
      ]);
      expect(result).toEqual({ error: "invalid-images" });
      expect(mock.writeTo("kudos")).toBeUndefined();
    });

    it("rejects extra path segments (subfolder) even under the own prefix", async () => {
      const mock = createSupabaseMock();
      (createClient as any).mockResolvedValue(mock.client);
      const result = await submitWith([mine("sub/evil.png")]);
      expect(result).toEqual({ error: "invalid-images" });
    });

    it("does not trust the client imageCount when there are no image URLs", async () => {
      const mock = createSupabaseMock({
        tables: { kudos: (ctx) => (ctx.op === "insert" ? { data: { id: 100 } } : { data: [] }) },
      });
      (createClient as any).mockResolvedValue(mock.client);
      const result = await submitKudo(null, buildFormData({
        recipientId: "user-2",
        badge: "badge",
        message: "message text here with minimum length",
        hashtags: '["tag"]',
        imageUrls: "[]",
        imageCount: "999", // lie from the client
      }));
      expect(result).toEqual({ ok: true });
      expect((mock.writeTo("kudos")?.payload as any).image_count).toBe(0);
    });

    it("stores valid own-folder URLs on the created kudo", async () => {
      const mock = createSupabaseMock({
        tables: {
          kudos: (ctx) => (ctx.op === "insert" ? { data: { id: 100 } } : { data: [] }),
        },
      });
      (createClient as any).mockResolvedValue(mock.client);

      const urls = [mine("a.png"), mine("b.jpg")];
      const result = await submitWith(urls);
      expect(result).toEqual({ ok: true });
      const insert = mock.writeTo("kudos");
      expect((insert?.payload as any).image_urls).toEqual(urls);
      expect((insert?.payload as any).image_count).toBe(2);
    });
  });

  // NOTE: file-type/size validation and the physical upload moved client-side
  // (lib/kudos/upload-kudo-images.ts — covered by its own unit tests). The
  // action's image surface is now the URL contract tested above; raw files
  // appended to the form are simply ignored:
  it("ignores raw files appended to the form data (legacy transport)", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => (ctx.op === "insert" ? { data: { id: 100 } } : { data: [] }),
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
      images: [fakeImageFile()],
    }));
    expect(result).toEqual({ ok: true });
    expect((mock.writeTo("kudos")?.payload as any).image_urls).toEqual([]);
  });

  it("should return error when kudo insert fails", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: { error: { message: "insert failed" } },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "insert failed" });
  });

  it("should successfully submit kudo without images", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => {
          if (ctx.op === "insert") {
            return { data: { id: 100 } }; // single() returns object, not array
          }
          // For the prior/isNewSender check
          return { data: [] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "Great work!",
      message: "message text here with minimum length",
      hashtags: '["leadership"]',
    }));

    expect(result).toEqual({ ok: true });
    expect(pushNotification).toHaveBeenCalledWith(
      "user-2",
      "kudo_received",
      { actor: DEFAULT_ME.name },
      "/kudos/100",
    );
    expect(revalidatePath).toHaveBeenCalledWith("/kudos");
    expect(revalidatePath).toHaveBeenCalledWith("/profile");
  });

  it("should successfully submit kudo with pre-uploaded image URLs", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "http://127.0.0.1:54321");
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => {
          if (ctx.op === "insert") {
            return { data: { id: 101 } };
          }
          return { data: [] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const url = `http://127.0.0.1:54321/storage/v1/object/public/kudo-images/${DEFAULT_ME.id}/pic.jpg`;
    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "Great work!",
      message: "message text here with minimum length",
      hashtags: '["leadership"]',
      imageUrls: JSON.stringify([url]),
    }));
    vi.unstubAllEnvs();

    expect(result).toEqual({ ok: true });
    const insertOp = mock.writeTo("kudos");
    expect(insertOp?.op).toBe("insert");
    expect(insertOp?.payload).toMatchObject({
      sender_id: DEFAULT_ME.id,
      recipient_id: "user-2",
      badge: "Great work!",
      message: expect.stringContaining("message text"),
      image_urls: [url],
      image_count: 1,
    });
  });

  it("should notify level-up when new sender triggers tier change", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => {
          if (ctx.op === "insert") {
            return { data: { id: 103 } };
          }
          // First query checks if sender already sent (isNewSender)
          if (ctx.select === "id" && ctx.filters.some((f) => f[0] === "limit")) {
            return { data: [] }; // No prior
          }
          // Second query gets all senders to count distinct (for level-up)
          if (ctx.select === "sender_id") {
            // Simulate going from 4 to 5 senders (New -> Rising)
            return { data: [
              { sender_id: "sender-1" },
              { sender_id: "sender-2" },
              { sender_id: "sender-3" },
              { sender_id: "sender-4" },
              { sender_id: DEFAULT_ME.id }, // This is the new one
            ] };
          }
          return { data: [] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));

    expect(result).toEqual({ ok: true });
    // Should get two notifications: one for kudo_received, one for level_up
    expect(pushNotification).toHaveBeenCalledTimes(2);
    expect(pushNotification).toHaveBeenCalledWith(
      "user-2",
      "level_up",
      { count: 5, level: "Rising Hero" },
      "/profile",
    );
  });

  it("should not notify level-up when new sender doesn't change tier", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => {
          if (ctx.op === "insert") {
            return { data: { id: 104 } };
          }
          if (ctx.select === "id" && ctx.filters.some((f) => f[0] === "limit")) {
            return { data: [] };
          }
          if (ctx.select === "sender_id") {
            // Simulate going from 2 to 3 senders (both New Hero)
            return { data: [
              { sender_id: "sender-1" },
              { sender_id: "sender-2" },
              { sender_id: DEFAULT_ME.id },
            ] };
          }
          return { data: [] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));

    expect(result).toEqual({ ok: true });
    // Should get only kudo_received notification, not level_up
    expect(pushNotification).toHaveBeenCalledTimes(1);
    expect(pushNotification).toHaveBeenCalledWith(
      "user-2",
      "kudo_received",
      expect.any(Object),
      "/kudos/104",
    );
  });

  it("should not notify recipient when anonymous", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => {
          if (ctx.op === "insert") {
            return { data: { id: 105 } };
          }
          if (ctx.select === "id" && ctx.filters.some((f) => f[0] === "limit")) {
            return { data: [{ id: 1 }] }; // Not new sender
          }
          return { data: [] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
      anonymous: "on",
      anonymousNickname: "Secret Friend",
    }));

    expect(result).toEqual({ ok: true });
    expect(pushNotification).toHaveBeenCalledWith(
      "user-2",
      "kudo_received",
      { actor: null }, // null when anonymous
      "/kudos/105",
    );
  });

  it("should trim whitespace from badge and message", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => {
          if (ctx.op === "insert") {
            return { data: [{ id: 106 }] };
          }
          return { data: [] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    await submitKudo(null, buildFormData({
      recipientId: "user-2",
      badge: "  badge  ",
      message: "  message text here with minimum length  ",
      hashtags: '["tag"]',
    }));

    const insertOp = mock.writeTo("kudos");
    expect((insertOp?.payload as any).badge).toBe("badge");
    expect((insertOp?.payload as any).message).toBe("message text here with minimum length");
  });
});

describe("toggleHeart", () => {
  it("should return auth-required when user is not linked", async () => {
    (getCurrentProfile as any).mockResolvedValue({ ...DEFAULT_ME, userLinked: false });

    const result = await toggleHeart(1);
    expect(result).toEqual({ error: "auth-required" });
  });

  it("should delete heart and return liked:false when heart exists", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos_hearts: (ctx) => {
          if (ctx.op === "delete") {
            return { data: null };
          }
          // Select to check existing
          return { data: [{ kudo_id: 1 }] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await toggleHeart(1);
    expect(result).toEqual({ liked: false });
    expect(revalidatePath).toHaveBeenCalledWith("/kudos");
    expect(revalidatePath).toHaveBeenCalledWith("/profile");
  });

  it("should return error when delete fails", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos_hearts: (ctx) => {
          if (ctx.op === "delete") {
            return { error: { message: "delete failed" } };
          }
          return { data: [{ kudo_id: 1 }] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await toggleHeart(1);
    expect(result).toEqual({ error: "delete failed" });
  });

  it("should insert heart and return liked:true when heart doesn't exist", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos_hearts: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          // Select to check existing (no heart) — maybeSingle returns null when no match
          return { data: null };
        },
        kudos: (ctx) => {
          if (ctx.select === "id, hearts:kudos_hearts(count)") {
            // Query for hearts on sent kudos (returns array, no .single())
            return { data: [] };
          }
          // single() for fetching sender_id returns object
          return {
            data: {
              sender_id: "sender-1",
              recipient: { name: "Recipient" },
            },
          };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await toggleHeart(1);
    expect(result).toEqual({ liked: true });
    expect(revalidatePath).toHaveBeenCalledWith("/kudos");
    expect(revalidatePath).toHaveBeenCalledWith("/profile");
  });

  it("should return error when insert fails", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos_hearts: (ctx) => {
          if (ctx.op === "insert") {
            return { error: { message: "insert failed" } };
          }
          return { data: null };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await toggleHeart(1);
    expect(result).toEqual({ error: "insert failed" });
  });

  it("should not notify when liking own kudo", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos_hearts: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return { data: null };
        },
        kudos: (ctx) => {
          return {
            data: {
              sender_id: DEFAULT_ME.id, // Self-like
              recipient: { name: "Recipient" },
            },
          };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    await toggleHeart(1);
    expect(pushNotification).not.toHaveBeenCalled();
  });

  it("should notify author when liking another's kudo", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos_hearts: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return { data: null };
        },
        kudos: (ctx) => {
          if (ctx.select === "id, hearts:kudos_hearts(count)") {
            // Query for hearts on sent kudos (returns array)
            return { data: [] };
          }
          // single() for fetching sender_id returns object
          return {
            data: {
              sender_id: "author-1",
              recipient: { name: "Recipient Name" },
            },
          };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    await toggleHeart(1);
    expect(pushNotification).toHaveBeenCalledWith(
      "author-1",
      "heart_received",
      { recipient: "Recipient Name" },
      "/kudos/1",
    );
  });

  it("should trigger secret_box milestone at 5 hearts", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos_hearts: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return { data: null };
        },
        kudos: (ctx) => {
          if (ctx.select === "id, hearts:kudos_hearts(count)") {
            // Return hearts data showing 5 total hearts (milestone)
            return {
              data: [
                { id: 1, hearts: [{ count: 5 }] },
              ],
            };
          }
          return {
            data: {
              sender_id: "author-1",
              recipient: { name: "Recipient" },
            },
          };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    await toggleHeart(1);
    expect(pushNotification).toHaveBeenCalledWith(
      "author-1",
      "secret_box",
      {},
      "/profile",
    );
  });

  it("should trigger secret_box milestone at 10 hearts", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos_hearts: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return { data: null };
        },
        kudos: (ctx) => {
          if (ctx.select === "id, hearts:kudos_hearts(count)") {
            return {
              data: [
                { id: 1, hearts: [{ count: 7 }] },
                { id: 2, hearts: [{ count: 3 }] },
              ],
            };
          }
          return {
            data: {
              sender_id: "author-1",
              recipient: { name: "Recipient" },
            },
          };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    await toggleHeart(1);
    expect(pushNotification).toHaveBeenCalledWith(
      "author-1",
      "secret_box",
      {},
      "/profile",
    );
  });

  it("should not trigger secret_box if not multiple of 5", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos_hearts: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return { data: null };
        },
        kudos: (ctx) => {
          if (ctx.select === "id, hearts:kudos_hearts(count)") {
            return {
              data: [
                { id: 1, hearts: [{ count: 3 }] },
              ],
            };
          }
          return {
            data: {
              sender_id: "author-1",
              recipient: { name: "Recipient" },
            },
          };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    await toggleHeart(1);
    // Should only get heart_received, not secret_box
    expect(pushNotification).toHaveBeenCalledTimes(1);
    expect(pushNotification).toHaveBeenCalledWith(
      "author-1",
      "heart_received",
      expect.any(Object),
      "/kudos/1",
    );
  });

  it("should not trigger secret_box if 0 hearts", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos_hearts: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return { data: null };
        },
        kudos: (ctx) => {
          if (ctx.select === "id, hearts:kudos_hearts(count)") {
            return {
              data: [
                { id: 1, hearts: [{ count: 0 }] },
              ],
            };
          }
          return {
            data: {
              sender_id: "author-1",
              recipient: { name: "Recipient" },
            },
          };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    await toggleHeart(1);
    expect(pushNotification).toHaveBeenCalledTimes(1);
    expect(pushNotification).not.toHaveBeenCalledWith(
      "author-1",
      "secret_box",
      expect.any(Object),
      expect.any(String),
    );
  });
});

describe("openSecretBox", () => {
  it("should return auth-required when user is not linked", async () => {
    (getCurrentProfile as any).mockResolvedValue({ ...DEFAULT_ME, userLinked: false });

    const result = await openSecretBox();
    expect(result).toEqual({ error: "auth-required" });
  });

  it("should return no-box error when no boxes available", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: () => ({ data: [] }), // No kudos, so 0 hearts
        secret_box_opens: () => ({ data: [] }),
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await openSecretBox();
    expect(result).toEqual({ error: "no-box" });
  });

  it("should return no-box when boxes earned equals boxes opened", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: () => ({
          data: [
            { id: 1, hearts: [{ count: 5 }] }, // 1 box earned
          ],
        }),
        secret_box_opens: () => ({
          data: [
            { icon_key: "revival" }, // 1 box opened
          ],
        }),
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await openSecretBox();
    expect(result).toEqual({ error: "no-box" });
  });

  it("should reveal uncollected icon", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: () => ({
          data: [
            { id: 1, hearts: [{ count: 5 }] }, // 1 box earned
          ],
        }),
        secret_box_opens: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return { data: [] }; // No icons opened yet
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await openSecretBox();
    expect(result).toHaveProperty("icon");
    expect(result).not.toHaveProperty("gift");
    expect(revalidatePath).toHaveBeenCalledWith("/profile");
  });

  it("should reveal random icon from uncollected pool", async () => {
    vi.spyOn(Math, "random").mockReturnValue(0.5); // Mid-range random
    const mock = createSupabaseMock({
      tables: {
        kudos: () => ({
          data: [
            { id: 1, hearts: [{ count: 10 }] }, // 2 boxes
          ],
        }),
        secret_box_opens: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return {
            data: [
              { icon_key: "revival" },
            ],
          };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await openSecretBox();
    expect(result).toHaveProperty("icon");
    expect(result.icon).not.toBe("revival"); // Should be different from collected
  });

  it("should complete collection and award BTC gift", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: () => ({
          data: [
            { id: 1, hearts: [{ count: 30 }] }, // 6 boxes available
          ],
        }),
        secret_box_opens: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return {
            data: [
              { icon_key: "revival" },
              { icon_key: "touch-of-light" },
              { icon_key: "stay-gold" },
              { icon_key: "flow-to-horizon" },
              { icon_key: "beyond-the-boundary" },
              // Missing "root-further" — this insert completes it
            ],
          };
        },
        profiles: (ctx) => {
          if (ctx.op === "update") {
            return { data: null };
          }
          return { data: null };
        },
        gift_awards: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return { data: null };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await openSecretBox();
    expect(result).toHaveProperty("icon");
    expect(result).toHaveProperty("gift");
    expect(result.gift).toHaveProperty("key");
    expect(result.gift).toHaveProperty("image");
    expect(pushNotification).toHaveBeenCalledWith(
      DEFAULT_ME.id,
      "collection_complete",
      expect.objectContaining({ gift: expect.any(String) }),
      "/profile",
    );
    expect(revalidatePath).toHaveBeenCalledWith("/profile");
    expect(revalidatePath).toHaveBeenCalledWith("/kudos");
  });

  it("should not award gift if collection was already complete", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: () => ({
          data: [
            { id: 1, hearts: [{ count: 35 }] }, // 7 boxes earned
          ],
        }),
        secret_box_opens: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return {
            data: [
              { icon_key: "revival" },
              { icon_key: "touch-of-light" },
              { icon_key: "stay-gold" },
              { icon_key: "flow-to-horizon" },
              { icon_key: "beyond-the-boundary" },
              { icon_key: "root-further" },
              // Already had all 6
            ],
          };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await openSecretBox();
    expect(result).toHaveProperty("icon");
    expect(result).not.toHaveProperty("gift");
    expect(pushNotification).not.toHaveBeenCalled();
  });

  it("should select random gift from BTC_GIFTS", async () => {
    vi.spyOn(Math, "random").mockReturnValue(0); // First gift
    const mock = createSupabaseMock({
      tables: {
        kudos: () => ({
          data: [
            { id: 1, hearts: [{ count: 30 }] },
          ],
        }),
        secret_box_opens: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return {
            data: [
              { icon_key: "revival" },
              { icon_key: "touch-of-light" },
              { icon_key: "stay-gold" },
              { icon_key: "flow-to-horizon" },
              { icon_key: "beyond-the-boundary" },
            ],
          };
        },
        profiles: (ctx) => {
          if (ctx.op === "update") {
            return { data: null };
          }
          return { data: null };
        },
        gift_awards: (ctx) => {
          if (ctx.op === "insert") {
            return { data: null };
          }
          return { data: null };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await openSecretBox();
    expect(result.gift).toBeDefined();
    expect(result.gift?.key).toMatch(/ao-phong-saa|lot-chuot|ly-su/);
  });
});

describe("updateKudo", () => {
  it("should return missing-fields when kudoId is missing", async () => {
    const result = await updateKudo(null, buildFormData({
      kudoId: 0,
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when badge is empty", async () => {
    const result = await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when message is empty", async () => {
    const result = await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "badge",
      message: "",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when hashtags is empty array", async () => {
    const result = await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: "[]",
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when message exceeds 1000 chars", async () => {
    const longMessage = "a".repeat(1001);
    const result = await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "badge",
      message: longMessage,
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when badge exceeds 120 chars", async () => {
    const longBadge = "a".repeat(121);
    const result = await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: longBadge,
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return missing-fields when anonymousNickname exceeds 60 chars", async () => {
    const longNickname = "a".repeat(61);
    const result = await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
      anonymous: "on",
      anonymousNickname: longNickname,
    }));
    expect(result).toEqual({ error: "missing-fields" });
  });

  it("should return auth-required when user is not linked", async () => {
    (getCurrentProfile as any).mockResolvedValue({ ...DEFAULT_ME, userLinked: false });
    const result = await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "auth-required" });
  });

  it("should return standards-violation when content violates standards", async () => {
    (checkCommunityStandards as any).mockReturnValue({ ok: false, violations: [1] });
    const result = await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "standards-violation" });
  });

  it("clears the spam flag on a clean edit (spam=false in the update payload)", async () => {
    (checkCommunityStandards as any).mockReturnValue({ ok: true, violations: [] });
    const mock = createSupabaseMock({
      tables: { kudos: (ctx) => (ctx.op === "update" ? { data: { id: 1 } } : { data: [] }) },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));

    expect(result).toEqual({ ok: true });
    expect((mock.writeTo("kudos")?.payload as any).spam).toBe(false);
  });

  it("notifies the recipient when a hidden (spam) kudo is rescued into a visible one", async () => {
    (checkCommunityStandards as any).mockReturnValue({ ok: true, violations: [] });
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => {
          if (ctx.op === "update") return { data: [{ id: 9 }] };
          // Pre-update SELECT: this kudo WAS hidden (spam=true).
          if (ctx.terminal === "maybeSingle") return { data: { spam: true, recipient_id: "user-2" } };
          // Distinct-senders query for the tier re-check.
          return { data: [{ sender_id: "user-1" }] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await updateKudo(null, buildFormData({
      kudoId: 9,
      badge: "badge",
      message: "a clean message long enough to pass validation",
      hashtags: '["tag"]',
    }));

    expect(result).toEqual({ ok: true });
    // The recipient finally gets the "kudo received" notice now that it's visible.
    expect(pushNotification).toHaveBeenCalledWith("user-2", "kudo_received", expect.anything(), "/kudos/9");
  });

  it("does NOT re-notify the recipient when editing an already-visible kudo", async () => {
    (checkCommunityStandards as any).mockReturnValue({ ok: true, violations: [] });
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => {
          if (ctx.op === "update") return { data: [{ id: 9 }] };
          // Pre-update SELECT: kudo was already visible (spam=false); other
          // selects (dup re-check) return an array.
          if (ctx.terminal === "maybeSingle") return { data: { spam: false, recipient_id: "user-2" } };
          return { data: [] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    await updateKudo(null, buildFormData({
      kudoId: 9,
      badge: "badge",
      message: "a clean message long enough to pass validation",
      hashtags: '["tag"]',
    }));

    expect(pushNotification).not.toHaveBeenCalled();
  });

  it("should return not-owner when update returns no rows", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: { data: null }, // maybeSingle returns null when no match
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "not-owner" });
  });

  it("should return error when update fails", async () => {
    const mock = createSupabaseMock({
      tables: {
        // SELECT finds the kudo (owner); the UPDATE itself errors.
        kudos: (ctx) =>
          ctx.op === "update"
            ? { error: { message: "update failed" } }
            : ctx.terminal === "maybeSingle"
              ? { data: { spam: false, recipient_id: "user-2" } }
              : { data: [] },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
    }));
    expect(result).toEqual({ error: "update failed" });
  });

  it("should successfully update own kudo", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => {
          if (ctx.op === "update") return { data: [{ id: 1 }] };
          // maybeSingle = the owner/spam pre-read (object); every other select
          // (duplicate re-check, level-up) must return an array.
          if (ctx.terminal === "maybeSingle") return { data: { spam: false, recipient_id: "user-2" } };
          return { data: [] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    const result = await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "Updated Badge",
      message: "Updated message text here with minimum length",
      hashtags: '["tag"]',
    }));

    expect(result).toEqual({ ok: true });
    const updateOp = mock.writeTo("kudos");
    expect(updateOp?.op).toBe("update");
    expect(updateOp?.payload).toEqual({
      badge: "Updated Badge",
      message: "Updated message text here with minimum length",
      hashtags: ["tag"],
      anonymous: false,
      anonymous_nickname: null,
      spam: false, // a clean edit clears the spam flag
    });
    expect(revalidatePath).toHaveBeenCalledWith("/kudos");
    expect(revalidatePath).toHaveBeenCalledWith("/profile");
  });

  it("should update anonymous nickname when anonymous is on", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => {
          if (ctx.op === "update") return { data: [{ id: 1 }] };
          // maybeSingle = the owner/spam pre-read (object); every other select
          // (duplicate re-check, level-up) must return an array.
          if (ctx.terminal === "maybeSingle") return { data: { spam: false, recipient_id: "user-2" } };
          return { data: [] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
      anonymous: "on",
      anonymousNickname: "Secret Friend",
    }));

    const updateOp = mock.writeTo("kudos");
    expect((updateOp?.payload as any).anonymous).toBe(true);
    expect((updateOp?.payload as any).anonymous_nickname).toBe("Secret Friend");
  });

  it("should clear anonymous nickname when anonymous is off", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => {
          if (ctx.op === "update") return { data: [{ id: 1 }] };
          // maybeSingle = the owner/spam pre-read (object); every other select
          // (duplicate re-check, level-up) must return an array.
          if (ctx.terminal === "maybeSingle") return { data: { spam: false, recipient_id: "user-2" } };
          return { data: [] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "badge",
      message: "message text here with minimum length",
      hashtags: '["tag"]',
      anonymous: "",
    }));

    const updateOp = mock.writeTo("kudos");
    expect((updateOp?.payload as any).anonymous).toBe(false);
    expect((updateOp?.payload as any).anonymous_nickname).toBe(null);
  });

  it("should trim whitespace from badge and message on update", async () => {
    const mock = createSupabaseMock({
      tables: {
        kudos: (ctx) => {
          if (ctx.op === "update") return { data: [{ id: 1 }] };
          // maybeSingle = the owner/spam pre-read (object); every other select
          // (duplicate re-check, level-up) must return an array.
          if (ctx.terminal === "maybeSingle") return { data: { spam: false, recipient_id: "user-2" } };
          return { data: [] };
        },
      },
    });
    (createClient as any).mockResolvedValue(mock.client);

    await updateKudo(null, buildFormData({
      kudoId: 1,
      badge: "  new badge  ",
      message: "  new message text here with minimum length  ",
      hashtags: '["tag"]',
    }));

    const updateOp = mock.writeTo("kudos");
    expect((updateOp?.payload as any).badge).toBe("new badge");
    expect((updateOp?.payload as any).message).toBe("new message text here with minimum length");
  });
});
