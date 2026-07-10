import { createClient } from "@/lib/supabase/server";
import { getSecretBoxState, tierFor, type HeroTier } from "./kudos-dal";

/**
 * Data helpers for the redesigned Sun* Kudos page: personal stat card,
 * "10 SUNNER NHẬN QUÀ MỚI NHẤT", the x2-hearts campaign badge and the
 * Spotlight Board word-cloud/live-feed.
 */

export interface MyKudoStats {
  received: number;
  sent: number;
  /** Hearts earned on the kudos I sent (rules: 5 ♥ = 1 secret box). */
  hearts: number;
  boxesOpened: number;
  boxesLeft: number;
}

/** Personal counters shown on the Kudos sidebar and the profile page. */
export async function getMyKudoStats(profileId: string): Promise<MyKudoStats> {
  const supabase = await createClient();
  const [{ count: received }, { data: sentRows }, box] = await Promise.all([
    supabase
      .from("kudos")
      .select("id", { count: "exact", head: true })
      .eq("recipient_id", profileId)
      .eq("spam", false),
    supabase
      .from("kudos")
      .select("id, hearts:kudos_hearts(count)")
      .eq("sender_id", profileId)
      .eq("spam", false),
    getSecretBoxState(profileId),
  ]);
  const hearts = (sentRows ?? []).reduce((sum, k) => sum + (k.hearts[0]?.count ?? 0), 0);
  return {
    received: received ?? 0,
    sent: sentRows?.length ?? 0,
    hearts,
    boxesOpened: box.openedCount,
    boxesLeft: Math.max(0, Math.floor(hearts / 5) - box.openedCount),
  };
}

export interface EditableKudo {
  id: number;
  recipientName: string;
  recipientCode: string;
  badge: string;
  message: string;
  hashtags: string[];
  anonymous: boolean;
  anonymousNickname: string | null;
}

/** Load one of MY kudos for the edit form; null if not found or not owned. */
export async function getKudoForEdit(id: number, ownerId: string): Promise<EditableKudo | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("kudos")
    .select(
      "id, badge, message, hashtags, anonymous, anonymous_nickname, recipient:profiles!kudos_recipient_id_fkey (name, code)",
    )
    .eq("id", id)
    .eq("sender_id", ownerId)
    .maybeSingle();
  if (!data) return null;
  return {
    id: data.id,
    recipientName: data.recipient?.name ?? "",
    recipientCode: data.recipient?.code ?? "",
    badge: data.badge,
    message: data.message,
    hashtags: data.hashtags ?? [],
    anonymous: data.anonymous,
    anonymousNickname: data.anonymous_nickname,
  };
}

export interface PublicProfile {
  id: string;
  name: string;
  code: string;
  tier: HeroTier;
  avatarUrl: string | null;
  collectedIcons: string[];
  stats: MyKudoStats;
}

/** Another Sunner's public profile (opened from the Kudos hero search). */
export async function getPublicProfile(id: string): Promise<PublicProfile | null> {
  const supabase = await createClient();
  const { data: p } = await supabase
    .from("profiles")
    .select("id, name, code, avatar_url")
    .eq("id", id)
    .maybeSingle();
  if (!p) return null;
  // Tier = distinct senders who gave this person a (non-spam) kudo.
  const { data: senders } = await supabase
    .from("kudos")
    .select("sender_id")
    .eq("recipient_id", id)
    .eq("spam", false);
  const distinct = new Set((senders ?? []).map((r) => r.sender_id)).size;
  const [box, stats] = await Promise.all([getSecretBoxState(id), getMyKudoStats(id)]);
  return {
    id: p.id,
    name: p.name,
    code: p.code,
    tier: tierFor(distinct),
    avatarUrl: p.avatar_url ?? null,
    collectedIcons: box.icons,
    stats,
  };
}

export interface GiftAwardView {
  name: string;
  avatarUrl: string | null;
  giftKey: string;
  awardedAt: string;
}

/** Latest BTC gift receivers, newest first. */
export async function getLatestGiftAwards(limit = 10): Promise<GiftAwardView[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("gift_awards")
    .select("gift_key, created_at, profile:profiles (name, avatar_url)")
    .order("created_at", { ascending: false })
    .limit(limit);
  return (data ?? []).map((r) => ({
    name: r.profile?.name ?? "?",
    avatarUrl: r.profile?.avatar_url ?? null,
    giftKey: r.gift_key,
    awardedAt: r.created_at,
  }));
}

export interface ActiveCampaign {
  name: string;
  multiplier: number;
  startAt: string;
  endAt: string;
}

/** The currently-running heart-multiplier campaign, if any. */
export async function getActiveCampaign(): Promise<ActiveCampaign | null> {
  const supabase = await createClient();
  const now = new Date().toISOString();
  const { data } = await supabase
    .from("campaigns")
    .select("name, multiplier, start_at, end_at")
    .lte("start_at", now)
    .gte("end_at", now)
    .order("start_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  return data
    ? { name: data.name, multiplier: data.multiplier, startAt: data.start_at, endAt: data.end_at }
    : null;
}

export interface SpotlightData {
  total: number;
  names: { name: string; count: number }[];
  events: { time: string; name: string }[];
}

/** Word-cloud + live-feed data: recipients weighted by kudos received. */
export async function getSpotlightData(): Promise<SpotlightData> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("kudos")
    .select("created_at, recipient:profiles!kudos_recipient_id_fkey (name)")
    .eq("spam", false)
    .order("created_at", { ascending: false });
  const rows = data ?? [];

  const counts = new Map<string, number>();
  for (const r of rows) {
    const name = r.recipient?.name ?? "?";
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const names = [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 60);

  const events = rows.slice(0, 6).map((r) => {
    const d = new Date(r.created_at);
    const h24 = d.getHours();
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    const time = `${String(h12).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}${h24 < 12 ? "AM" : "PM"}`;
    return { time, name: r.recipient?.name ?? "?" };
  });

  return { total: rows.length, names, events };
}
