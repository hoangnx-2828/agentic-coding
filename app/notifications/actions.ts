"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/kudos/kudos-dal";

/** Mark one notification as read (fired when the user clicks it). */
export async function markNotificationRead(id: number): Promise<void> {
  const me = await getCurrentProfile();
  const supabase = await createClient();
  await supabase.from("notifications").update({ read: true }).eq("id", id).eq("profile_id", me.id);
  revalidatePath("/notifications");
  revalidatePath("/", "layout");
}

/** Mark everything as read ("Mark all as read"). */
export async function markAllNotificationsRead(): Promise<void> {
  const me = await getCurrentProfile();
  const supabase = await createClient();
  await supabase.from("notifications").update({ read: true }).eq("profile_id", me.id).eq("read", false);
  revalidatePath("/notifications");
  revalidatePath("/", "layout");
}
