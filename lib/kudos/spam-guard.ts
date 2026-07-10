import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Behavioural community-standards rules that need the database, not just the
 * text (they read the sender's recent history / timing):
 *   Rule 6  — 3+ near-identical messages in a short window (duplicate burst).
 *   Rule 8  — sending faster than one kudo per 3s (blasting many recipients).
 *   Rule 10 — abnormal heart velocity (anti heart-inflation rate limit).
 *
 * Each takes the Supabase client + ids so it can be unit-tested with a mock, and
 * an injectable `now` so time-based logic is deterministic under test.
 */

/** Rule 6: same message seen this many times already → the next is a violation. */
const DUP_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const DUP_THRESHOLD = 2; // 2 priors + this one = the 3rd "similar" message
/** Rule 8: minimum gap between two sends by the same Sunner. */
const MIN_SEND_GAP_MS = 3000;
/** Rule 10: at most this many hearts from one Sunner within the window. */
const HEART_WINDOW_MS = 10 * 1000; // 10 seconds
const HEART_MAX = 8;
/** Hard anti-flood cap: at most this many kudos from one Sunner per minute. */
const FLOOD_WINDOW_MS = 60 * 1000;
const FLOOD_MAX = 20;

type Client = SupabaseClient;

/** Normalized fingerprint for "similar message" comparison (Rule 6). */
function fingerprint(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/** Rule 8 — true when the sender's previous kudo was < 3s ago. */
export async function violatesSendVelocity(
  supabase: Client,
  senderId: string,
  now: Date = new Date(),
): Promise<boolean> {
  const { data } = await supabase
    .from("kudos")
    .select("created_at")
    .eq("sender_id", senderId)
    .order("created_at", { ascending: false })
    .limit(1);
  const last = data?.[0]?.created_at as string | undefined;
  if (!last) return false;
  return now.getTime() - new Date(last).getTime() < MIN_SEND_GAP_MS;
}

/**
 * Rule 6 — true when this would be the 3rd+ near-identical message in the window.
 * `excludeId` drops one row from the count (the kudo being edited) so re-checking
 * a rescue on updateKudo doesn't count the message against itself.
 */
export async function violatesDuplicateBurst(
  supabase: Client,
  senderId: string,
  message: string,
  now: Date = new Date(),
  excludeId?: number,
): Promise<boolean> {
  const since = new Date(now.getTime() - DUP_WINDOW_MS).toISOString();
  const { data } = await supabase
    .from("kudos")
    .select("id, message")
    .eq("sender_id", senderId)
    .gte("created_at", since);
  const fp = fingerprint(message);
  const priors = (data ?? []).filter(
    (r: { id?: number; message?: string }) =>
      (excludeId == null || r.id !== excludeId) &&
      typeof r.message === "string" &&
      fingerprint(r.message) === fp,
  ).length;
  return priors >= DUP_THRESHOLD;
}

/**
 * Hard anti-flood cap (DoS guard). Violating kudos are SAVED (flagged spam), not
 * blocked, so this per-minute ceiling is the only backstop against unbounded
 * writes from a scripted/compromised account. Deliberately high — normal use
 * never approaches it — and distinct from the spam-flagging behavioural rules.
 */
export async function violatesFloodLimit(
  supabase: Client,
  senderId: string,
  now: Date = new Date(),
): Promise<boolean> {
  const since = new Date(now.getTime() - FLOOD_WINDOW_MS).toISOString();
  const { count } = await supabase
    .from("kudos")
    .select("id", { count: "exact", head: true })
    .eq("sender_id", senderId)
    .gte("created_at", since);
  return (count ?? 0) >= FLOOD_MAX;
}

/** Rule 10 — true when the Sunner has liked too many kudos in the last window. */
export async function violatesHeartVelocity(
  supabase: Client,
  profileId: string,
  now: Date = new Date(),
): Promise<boolean> {
  const since = new Date(now.getTime() - HEART_WINDOW_MS).toISOString();
  const { count } = await supabase
    .from("kudos_hearts")
    .select("kudo_id", { count: "exact", head: true })
    .eq("profile_id", profileId)
    .gte("created_at", since);
  return (count ?? 0) >= HEART_MAX;
}
