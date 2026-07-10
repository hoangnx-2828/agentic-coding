import { createClient } from "@/lib/supabase/server";

/**
 * Kudos data-access layer. Backs the Sun* Kudos page (highlight / recent /
 * filters / stats / top receivers), the profile feed and Like Kudos.
 *
 * Scale note: the whole event dataset is small (hundreds of rows), so we fetch
 * kudos with embedded relations once per request and derive views in memory.
 * TODO(scale): push sorting/aggregation into SQL (RPC/views) if volume grows.
 */

export type HeroTier = "New Hero" | "Rising Hero" | "Super Hero" | "Legend Hero";

export interface KudoProfile {
  id: string;
  name: string;
  code: string;
  department: string;
  tier: HeroTier;
  /** Profile photo (profiles.avatar_url); initials fallback when absent. */
  avatarUrl?: string | null;
}

export interface KudoView {
  id: number;
  /** Raw sender id — kept even for anonymous kudos so "my sent" filters work. */
  senderId: string;
  sender: KudoProfile | null; // null when anonymous
  recipient: KudoProfile;
  badge: string;
  message: string;
  hashtags: string[];
  imageCount: number;
  /** Public Storage URLs of attached images (bucket kudo-images). */
  imageUrls: string[];
  anonymous: boolean;
  /** Display nickname for anonymous kudos (e.g. an example anonymous nickname). */
  anonymousNickname: string | null;
  spam: boolean;
  createdAt: string;
  hearts: number;
  likedByMe: boolean;
}

export interface KudosStats {
  totalKudos: number;
  totalHearts: number;
  participants: number;
  hashtags: number;
}

/** Fixed seed profile acting as the signed-in Sunner until Google OAuth creds exist. */
const DEMO_PROFILE_ID = "aaaaaaaa-0000-0000-0000-000000000001";

interface RawProfile {
  id: string;
  name: string;
  code: string;
  department: string;
  avatar_url?: string | null;
}

interface RawKudo {
  id: number;
  badge: string;
  message: string;
  hashtags: string[];
  image_count: number;
  image_urls: string[];
  anonymous: boolean;
  anonymous_nickname: string | null;
  spam: boolean;
  created_at: string;
  sender: RawProfile;
  recipient: RawProfile;
  /** PostgREST aggregate — immune to the 1,000-row embed cap. */
  hearts: { count: number }[];
}

/**
 * Distinct, sorted department list for the Kudos filter — derived from the
 * FULL recipient directory (every real Sunner), not just kudo recipients, so a
 * department with no received kudos (e.g. "Sunner") is still selectable.
 */
export function distinctDepartments(profiles: { department?: string | null }[]): string[] {
  return [...new Set(profiles.map((p) => p.department).filter((d): d is string => !!d))].sort();
}

/** Spec tiers: 1-4 New, 5-9 Rising, 10-20 Super, >20 Legend (distinct senders). */
export function tierFor(distinctSenders: number): HeroTier {
  if (distinctSenders > 20) return "Legend Hero";
  if (distinctSenders >= 10) return "Super Hero";
  if (distinctSenders >= 5) return "Rising Hero";
  return "New Hero";
}

async function fetchRawKudos(): Promise<RawKudo[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("kudos")
    .select(
      `id, badge, message, hashtags, image_count, image_urls, anonymous, anonymous_nickname, spam, created_at,
       sender:profiles!kudos_sender_id_fkey (id, name, code, department, avatar_url),
       recipient:profiles!kudos_recipient_id_fkey (id, name, code, department, avatar_url),
       hearts:kudos_hearts (count)`,
    )
    .order("created_at", { ascending: false });
  if (error) throw new Error(`kudos query failed: ${error.message}`);
  return (data ?? []) as unknown as RawKudo[];
}

/** Ids of kudos the given profile has hearted (small, per-user set). */
async function fetchMyHeartedIds(profileId: string): Promise<Set<number>> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("kudos_hearts")
    .select("kudo_id")
    .eq("profile_id", profileId);
  return new Set((data ?? []).map((h) => h.kudo_id));
}

export interface SecretBoxState {
  /** Total boxes this profile has opened. */
  openedCount: number;
  /** Distinct collectible icon keys revealed so far, oldest first (max 6). */
  icons: string[];
}

/** Boxes `profileId` opened + the distinct icons they revealed. */
export async function getSecretBoxState(profileId: string): Promise<SecretBoxState> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("secret_box_opens")
    .select("icon_key, created_at")
    .eq("profile_id", profileId)
    .order("created_at", { ascending: true });
  const rows = data ?? [];
  const icons: string[] = [];
  // Distinct icons, oldest first — capped at the 6-collectible set size.
  for (const row of rows) {
    if (icons.length >= 6) break;
    if (!icons.includes(row.icon_key)) icons.push(row.icon_key);
  }
  return { openedCount: rows.length, icons };
}

/** The signed-in Sunner's profile; falls back to the seeded demo profile. */
export async function getCurrentProfile(): Promise<KudoProfile & { userLinked: boolean }> {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();

  let profile: RawProfile | null = null;
  if (auth.user) {
    const { data } = await supabase
      .from("profiles")
      .select("id, name, code, department, avatar_url")
      .eq("user_id", auth.user.id)
      .maybeSingle();
    profile = data;

    if (!profile) {
      // First Google sign-in: provision a profile from the OAuth metadata.
      // Upsert on user_id so a double-request can't create two rows.
      const meta = (auth.user.user_metadata ?? {}) as Record<string, string | undefined>;
      const emailLocal = (auth.user.email ?? "").split("@")[0] || "sunner";
      const { data: created, error: provisionError } = await supabase
        .from("profiles")
        .upsert(
          {
            user_id: auth.user.id,
            name: meta.full_name || meta.name || emailLocal,
            code: emailLocal.replace(/[^a-z0-9]/gi, "").slice(0, 10).toUpperCase(),
            department: "Sunner",
            avatar_url: meta.avatar_url || meta.picture || null,
          },
          { onConflict: "user_id" },
        )
        .select("id, name, code, department, avatar_url")
        .single();
      if (provisionError) {
        console.error("profile provisioning failed:", provisionError.message);
      }
      profile = created;
    }
  }
  if (!profile) {
    // Signed-out demo mode: browse as the seeded demo Sunner.
    const { data } = await supabase
      .from("profiles")
      .select("id, name, code, department, avatar_url")
      .eq("id", DEMO_PROFILE_ID)
      .single();
    profile = data!;
  }
  const tiers = await getHeroTiers();
  return {
    ...profile,
    avatarUrl: profile.avatar_url ?? null,
    tier: tiers.get(profile.id) ?? "New Hero",
    userLinked: Boolean(auth.user),
  };
}

/** Map profileId → hero tier, from distinct kudos senders per recipient. */
async function getHeroTiers(): Promise<Map<string, HeroTier>> {
  const supabase = await createClient();
  const { data } = await supabase.from("kudos").select("sender_id, recipient_id").eq("spam", false);
  const senders = new Map<string, Set<string>>();
  for (const k of data ?? []) {
    if (!senders.has(k.recipient_id)) senders.set(k.recipient_id, new Set());
    senders.get(k.recipient_id)!.add(k.sender_id);
  }
  const tiers = new Map<string, HeroTier>();
  for (const [rid, s] of senders) tiers.set(rid, tierFor(s.size));
  return tiers;
}

function toView(raw: RawKudo, tiers: Map<string, HeroTier>, myHearted: Set<number>): KudoView {
  const withTier = (p: RawProfile): KudoProfile => ({ ...p, avatarUrl: p.avatar_url ?? null, tier: tiers.get(p.id) ?? "New Hero" });
  return {
    id: raw.id,
    senderId: raw.sender.id,
    sender: raw.anonymous ? null : withTier(raw.sender),
    recipient: withTier(raw.recipient),
    badge: raw.badge,
    message: raw.message,
    hashtags: raw.hashtags,
    imageCount: raw.image_count,
    imageUrls: raw.image_urls ?? [],
    anonymous: raw.anonymous,
    anonymousNickname: raw.anonymous_nickname,
    spam: raw.spam,
    createdAt: raw.created_at,
    hearts: raw.hearts[0]?.count ?? 0,
    likedByMe: myHearted.has(raw.id),
  };
}

export interface KudosBoard {
  views: KudoView[];
  highlight: KudoView[];
  stats: KudosStats;
  topReceivers: { profile: KudoProfile; hearts: number; kudos: number }[];
  allHashtags: string[];
  departments: string[];
  me: KudoProfile & { userLinked: boolean };
}

/** Everything the Sun* Kudos page + profile feed need, in one pass. */
export async function getKudosBoard(): Promise<KudosBoard> {
  const [raw, tiers, me] = await Promise.all([fetchRawKudos(), getHeroTiers(), getCurrentProfile()]);
  // Guests browse with the demo identity but never inherit its likes.
  const myHearted = me.userLinked ? await fetchMyHeartedIds(me.id) : new Set<number>();
  const views = raw.map((r) => toView(r, tiers, myHearted));
  const visible = views.filter((v) => !v.spam);

  const highlight = [...visible].sort((a, b) => b.hearts - a.hearts).slice(0, 5);

  const participants = new Set<string>();
  const tagSet = new Set<string>();
  let totalHearts = 0;
  for (const v of visible) {
    if (v.sender) participants.add(v.sender.id);
    participants.add(v.recipient.id);
    v.hashtags.forEach((t) => tagSet.add(t));
    totalHearts += v.hearts;
  }

  // Top receivers by hearts received (spec: "Top 10 sunners receiving the latest gifts").
  // TODO(spec): confirm whether "gifts" means secret-box gifts; hearts-received is
  // the closest measurable proxy today.
  const byReceiver = new Map<string, { profile: KudoProfile; hearts: number; kudos: number }>();
  for (const v of visible) {
    const cur = byReceiver.get(v.recipient.id) ?? { profile: v.recipient, hearts: 0, kudos: 0 };
    cur.hearts += v.hearts;
    cur.kudos += 1;
    byReceiver.set(v.recipient.id, cur);
  }
  const topReceivers = [...byReceiver.values()].sort((a, b) => b.hearts - a.hearts).slice(0, 10);

  const departments = [...new Set(visible.map((v) => v.recipient.department))].sort();

  return {
    views,
    highlight,
    stats: {
      totalKudos: visible.length,
      totalHearts,
      participants: participants.size,
      hashtags: tagSet.size,
    },
    topReceivers,
    allHashtags: [...tagSet].sort(),
    departments,
    me,
  };
}

/**
 * Sunners for the Write-Kudos recipient search. Excludes the seeded ghost crowd
 * (department 'Sun*') — they exist only to back heart counts, and would also
 * push real people past PostgREST's 1,000-row response cap.
 */
export async function getProfilesDirectory(): Promise<RawProfile[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("id, name, code, department, avatar_url")
    .neq("department", "Sun*")
    .order("name");
  return data ?? [];
}
