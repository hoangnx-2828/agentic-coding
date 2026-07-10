import type { SupabaseClient } from "@supabase/supabase-js";
import { tierFor } from "./kudos-dal";
import { pushNotification } from "@/lib/notifications/notifications-dal";

interface VisibleKudoArgs {
  kudoId: number;
  recipientId: string;
  senderId: string;
  senderName: string | null;
  anonymous: boolean;
}

/**
 * A visible (non-spam) kudo just reached a recipient — freshly sent OR rescued
 * from hidden. Notify them, and if this sender is a NEW distinct sender (holds
 * no OTHER visible kudo to this recipient) whose inclusion crosses a tier
 * threshold, fire a level-up. Shared by submitKudo + updateKudo so the
 * "distinct senders → tier" crossing lives in exactly one place.
 */
export async function announceVisibleKudo(
  supabase: SupabaseClient,
  { kudoId, recipientId, senderId, senderName, anonymous }: VisibleKudoArgs,
): Promise<void> {
  await pushNotification(
    recipientId,
    "kudo_received",
    { actor: anonymous ? null : senderName },
    `/kudos/${kudoId}`,
  );

  // Already a distinct sender to this recipient via ANOTHER visible kudo?
  // Then this kudo didn't add a new distinct sender → no tier crossing.
  const { data: others } = await supabase
    .from("kudos")
    .select("id")
    .eq("sender_id", senderId)
    .eq("recipient_id", recipientId)
    .eq("spam", false)
    .neq("id", kudoId)
    .limit(1);
  if (others?.length) return;

  const { data: senders } = await supabase
    .from("kudos")
    .select("sender_id")
    .eq("recipient_id", recipientId)
    .eq("spam", false);
  const distinct = new Set((senders ?? []).map((s) => s.sender_id)).size;
  if (distinct > 0 && tierFor(distinct) !== tierFor(distinct - 1)) {
    await pushNotification(recipientId, "level_up", { count: distinct, level: tierFor(distinct) }, "/profile");
  }
}
