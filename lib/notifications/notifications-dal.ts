import { createClient } from "@/lib/supabase/server";

/** One in-app notification; text is rendered from (type, payload) per locale. */
export interface NotificationView {
  id: number;
  type:
    | "kudo_received"
    | "heart_received"
    | "secret_box"
    | "level_up"
    | "kudo_hidden"
    | "collection_complete"
    | "review_needed"
    | "general";
  payload: Record<string, string | number | null>;
  link: string | null;
  read: boolean;
  createdAt: string;
}

interface RawNotification {
  id: number;
  type: string;
  payload: unknown;
  link: string | null;
  read: boolean;
  created_at: string;
}

const toView = (n: RawNotification): NotificationView => ({
  id: n.id,
  type: n.type as NotificationView["type"],
  payload: (n.payload ?? {}) as NotificationView["payload"],
  link: n.link,
  read: n.read,
  createdAt: n.created_at,
});

/** Latest notifications for a profile, newest first (bell dropdown). */
export async function getNotifications(profileId: string, limit = 20): Promise<NotificationView[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("notifications")
    .select("id, type, payload, link, read, created_at")
    .eq("profile_id", profileId)
    .order("created_at", { ascending: false })
    .limit(limit);
  return (data ?? []).map(toView);
}

export interface NotificationsPage {
  items: NotificationView[];
  total: number;
}

/** One page of notifications, newest first (the /notifications list). */
export async function getNotificationsPage(
  profileId: string,
  page: number,
  pageSize = 20,
): Promise<NotificationsPage> {
  const supabase = await createClient();
  const from = (page - 1) * pageSize;
  const { data, count } = await supabase
    .from("notifications")
    .select("id, type, payload, link, read, created_at", { count: "exact" })
    .eq("profile_id", profileId)
    .order("created_at", { ascending: false })
    .range(from, from + pageSize - 1);
  return { items: (data ?? []).map(toView), total: count ?? 0 };
}

/** Unread badge count for the bell. */
export async function getUnreadCount(profileId: string): Promise<number> {
  const supabase = await createClient();
  const { count } = await supabase
    .from("notifications")
    .select("id", { count: "exact", head: true })
    .eq("profile_id", profileId)
    .eq("read", false);
  return count ?? 0;
}

/** Fire-and-forget insert used by the kudos actions (never blocks the main write). */
export async function pushNotification(
  profileId: string,
  type: NotificationView["type"],
  payload: Record<string, string | number | null>,
  link: string | null,
): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("notifications")
    .insert({ profile_id: profileId, type, payload, link });
  if (error) console.error("pushNotification failed:", error.message);
}
