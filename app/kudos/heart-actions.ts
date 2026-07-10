"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/kudos/kudos-dal";
import { pushNotification } from "@/lib/notifications/notifications-dal";
import { violatesHeartVelocity } from "@/lib/kudos/spam-guard";

/** Like Kudos — toggle the current Sunner's heart on a kudo. Returns the new liked state. */
export async function toggleHeart(kudoId: number): Promise<{ liked: boolean } | { error: string }> {
  const me = await getCurrentProfile();
  if (!me.userLinked) return { error: "auth-required" };
  const supabase = await createClient();

  const { data: existing } = await supabase
    .from("kudos_hearts")
    .select("kudo_id")
    .eq("kudo_id", kudoId)
    .eq("profile_id", me.id)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("kudos_hearts")
      .delete()
      .eq("kudo_id", kudoId)
      .eq("profile_id", me.id);
    if (error) return { error: error.message };
    revalidatePath("/kudos");
    revalidatePath("/profile");
    return { liked: false };
  }

  // Rule 10 — throttle abnormal heart velocity (anti heart-inflation).
  if (await violatesHeartVelocity(supabase, me.id)) return { error: "rate-limited" };

  const { error } = await supabase
    .from("kudos_hearts")
    .insert({ kudo_id: kudoId, profile_id: me.id });
  if (error) return { error: error.message };

  // Notify the kudo's author (not when self-liking) + secret-box milestone:
  // every 5 hearts across the author's sent kudos earns one box.
  const { data: kudo } = await supabase
    .from("kudos")
    .select("sender_id, recipient:profiles!kudos_recipient_id_fkey (name)")
    .eq("id", kudoId)
    .single();
  if (kudo && kudo.sender_id !== me.id) {
    await pushNotification(
      kudo.sender_id,
      "heart_received",
      { recipient: kudo.recipient?.name ?? null },
      `/kudos/${kudoId}`,
    );
    const { data: sent } = await supabase
      .from("kudos")
      .select("id, hearts:kudos_hearts(count)")
      .eq("sender_id", kudo.sender_id);
    const heartsOnSent = (sent ?? []).reduce((sum, k) => sum + (k.hearts[0]?.count ?? 0), 0);
    if (heartsOnSent > 0 && heartsOnSent % 5 === 0) {
      await pushNotification(kudo.sender_id, "secret_box", {}, "/profile");
    }
  }

  revalidatePath("/kudos");
  revalidatePath("/profile");
  return { liked: true };
}
