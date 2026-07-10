import { describe, it, expect } from "vitest";
import {
  violatesSendVelocity,
  violatesDuplicateBurst,
  violatesHeartVelocity,
  violatesFloodLimit,
} from "../spam-guard";

/** Minimal thenable Supabase-query mock: every chained method returns the same
    builder, and awaiting it resolves to `result`. Each guard awaits one chain. */
function mockClient(result: unknown) {
  const builder: Record<string, unknown> = {};
  for (const m of ["select", "eq", "order", "limit", "gte"]) {
    builder[m] = () => builder;
  }
  builder.then = (resolve: (v: unknown) => void) => resolve(result);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { from: () => builder } as any;
}

const NOW = new Date("2026-07-09T03:00:00.000Z");
const ago = (ms: number) => new Date(NOW.getTime() - ms).toISOString();

describe("spam-guard", () => {
  describe("Rule 8 — send velocity (min 3s between sends)", () => {
    it("flags a send < 3s after the previous one", async () => {
      const supa = mockClient({ data: [{ created_at: ago(1000) }] });
      expect(await violatesSendVelocity(supa, "s1", NOW)).toBe(true);
    });

    it("allows a send ≥ 3s later", async () => {
      const supa = mockClient({ data: [{ created_at: ago(5000) }] });
      expect(await violatesSendVelocity(supa, "s1", NOW)).toBe(false);
    });

    it("allows the very first send (no history)", async () => {
      const supa = mockClient({ data: [] });
      expect(await violatesSendVelocity(supa, "s1", NOW)).toBe(false);
    });
  });

  describe("Rule 6 — duplicate burst (3rd+ near-identical message)", () => {
    it("flags when two priors already match (this is the 3rd)", async () => {
      const supa = mockClient({ data: [{ message: "Cảm ơn bạn nhé!" }, { message: "cam on ban nhe" }] });
      // Same fingerprint ignoring case / diacritics / punctuation.
      expect(await violatesDuplicateBurst(supa, "s1", "CẢM ƠN BẠN NHÉ.", NOW)).toBe(true);
    });

    it("allows when only one prior matches", async () => {
      const supa = mockClient({ data: [{ message: "Cảm ơn bạn nhé!" }, { message: "Great work on the API" }] });
      expect(await violatesDuplicateBurst(supa, "s1", "Cảm ơn bạn nhé!", NOW)).toBe(false);
    });

    it("allows distinct messages", async () => {
      const supa = mockClient({ data: [{ message: "abc" }, { message: "def" }] });
      expect(await violatesDuplicateBurst(supa, "s1", "xyz totally different", NOW)).toBe(false);
    });

    it("does not count the excluded kudo against itself (edit re-check)", async () => {
      // 2 rows match, but one is the kudo being edited (id 9) → only 1 real prior.
      const supa = mockClient({ data: [{ id: 9, message: "same text" }, { id: 1, message: "same text" }] });
      expect(await violatesDuplicateBurst(supa, "s1", "same text", NOW, 9)).toBe(false);
    });
  });

  describe("Anti-flood cap (DoS backstop)", () => {
    it("blocks once the per-minute cap is reached", async () => {
      expect(await violatesFloodLimit(mockClient({ count: 20 }), "s1", NOW)).toBe(true);
    });

    it("allows normal volume below the cap", async () => {
      expect(await violatesFloodLimit(mockClient({ count: 5 }), "s1", NOW)).toBe(false);
    });
  });

  describe("Rule 10 — heart velocity (anti-inflation rate limit)", () => {
    it("flags when the like count in the window hits the cap", async () => {
      const supa = mockClient({ count: 8 });
      expect(await violatesHeartVelocity(supa, "u1", NOW)).toBe(true);
    });

    it("allows normal liking below the cap", async () => {
      const supa = mockClient({ count: 3 });
      expect(await violatesHeartVelocity(supa, "u1", NOW)).toBe(false);
    });

    it("treats a null count as zero", async () => {
      const supa = mockClient({ count: null });
      expect(await violatesHeartVelocity(supa, "u1", NOW)).toBe(false);
    });
  });
});
