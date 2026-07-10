"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/kudos/kudos-dal";
import { pushNotification } from "@/lib/notifications/notifications-dal";
import { checkCommunityStandards } from "@/lib/kudos/content-standards";
import { announceVisibleKudo } from "@/lib/kudos/kudo-notify";
import { invalidHashtags, isOwnKudoImageUrl } from "@/lib/kudos/kudo-validation";
import {
  violatesSendVelocity,
  violatesDuplicateBurst,
  violatesFloodLimit,
} from "@/lib/kudos/spam-guard";

export type SubmitKudoState = { error?: string; ok?: boolean; hidden?: boolean } | null;

/** Persist a Kudos (Write Kudos) — uploads images, checks community standards. */
export async function submitKudo(
  _prev: SubmitKudoState,
  formData: FormData,
): Promise<SubmitKudoState> {
  const recipientId = String(formData.get("recipientId") ?? "");
  const badge = String(formData.get("badge") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const anonymous = formData.get("anonymous") === "on";
  const anonymousNickname = anonymous
    ? String(formData.get("anonymousNickname") ?? "").trim() || null
    : null;
  let hashtags: string[] = [];
  try {
    hashtags = JSON.parse(String(formData.get("hashtags") ?? "[]"));
  } catch {
    /* keep [] */
  }

  if (!recipientId || !badge || !message || invalidHashtags(hashtags)) {
    return { error: "missing-fields" };
  }
  // Hard field caps — protects the DB from oversized payloads.
  if (message.length > 1000 || badge.length > 120 || (anonymousNickname?.length ?? 0) > 60) {
    return { error: "missing-fields" };
  }

  const me = await getCurrentProfile();
  // Writing data requires a real signed-in Sunner — never the demo fallback.
  if (!me.userLinked) return { error: "auth-required" };
  // You can't send a kudo to yourself.
  if (recipientId === me.id) return { error: "self-recipient" };

  const supabase = await createClient();

  // Images are uploaded straight from the browser to Storage (see
  // lib/kudos/upload-kudo-images.ts) — Vercel caps action bodies at ~4.5 MB,
  // so only the public URLs travel here. Never trust them: each URL must
  // resolve to a single file in OUR bucket under THIS sender's own folder.
  // (Security check — independent of community standards.)
  let rawUrls: unknown = [];
  try {
    rawUrls = JSON.parse(String(formData.get("imageUrls") ?? "[]"));
  } catch {
    /* keep [] */
  }
  if (!Array.isArray(rawUrls) || rawUrls.length > 5 || !rawUrls.every((u) => isOwnKudoImageUrl(u, me.id))) {
    return { error: "invalid-images" };
  }
  const imageUrls = rawUrls as string[];

  // Hard anti-flood cap (DoS backstop) — violating kudos are saved-as-spam, not
  // blocked, so this per-minute ceiling is the only bound on write volume.
  if (await violatesFloodLimit(supabase, me.id)) return { error: "rate-limited" };

  // Community standards: a violating kudo is STILL SAVED, but flagged `spam` —
  // hidden from the public feed, shown only (blurred + editable) on the sender's
  // own profile. Content rules 1-5,7,9 + behavioural rules 6, 8.
  const spam =
    !checkCommunityStandards(badge, message).ok ||
    (await violatesSendVelocity(supabase, me.id)) ||
    (await violatesDuplicateBurst(supabase, me.id, message));

  const { data: created, error } = await supabase
    .from("kudos")
    .insert({
      sender_id: me.id,
      recipient_id: recipientId,
      badge,
      message,
      hashtags,
      image_count: imageUrls.length,
      image_urls: imageUrls,
      anonymous,
      anonymous_nickname: anonymousNickname,
      spam,
    })
    .select("id")
    .single();
  if (error) return { error: error.message };

  if (spam) {
    // Auto-hidden — notify the sender so they can open it on their profile and edit.
    await pushNotification(me.id, "kudo_hidden", {}, "/profile");
  } else {
    // Visible → notify the recipient + fire a tier level-up if this is a
    // threshold-crossing new distinct sender (shared with updateKudo).
    await announceVisibleKudo(supabase, {
      kudoId: created.id,
      recipientId,
      senderId: me.id,
      senderName: me.name,
      anonymous,
    });
  }

  revalidatePath("/kudos");
  revalidatePath("/profile");
  // `hidden` tells the composer to show the "saved but hidden — edit it" notice.
  return spam ? { ok: true, hidden: true } : { ok: true };
}

/**
 * Edit one of MY kudos (pencil button on own cards). Community standards
 * still gate the new content; images are left untouched.
 */
export async function updateKudo(
  _prev: SubmitKudoState,
  formData: FormData,
): Promise<SubmitKudoState> {
  const kudoId = Number(formData.get("kudoId") ?? 0);
  const badge = String(formData.get("badge") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const anonymous = formData.get("anonymous") === "on";
  const anonymousNickname = anonymous
    ? String(formData.get("anonymousNickname") ?? "").trim() || null
    : null;
  let hashtags: string[] = [];
  try {
    hashtags = JSON.parse(String(formData.get("hashtags") ?? "[]"));
  } catch {
    /* keep [] */
  }

  if (!kudoId || !badge || !message || invalidHashtags(hashtags)) return { error: "missing-fields" };
  if (message.length > 1000 || badge.length > 120 || (anonymousNickname?.length ?? 0) > 60) {
    return { error: "missing-fields" };
  }

  const me = await getCurrentProfile();
  if (!me.userLinked) return { error: "auth-required" };
  // Editing is STRICT: unlike create, a still-violating edit is rejected (not
  // saved). A clean edit clears the spam flag → the kudo becomes public again.
  if (!checkCommunityStandards(badge, message).ok) return { error: "standards-violation" };

  const supabase = await createClient();

  // Read the current state first (owner-scoped) so we can detect a spam→visible
  // "rescue": a hidden kudo edited into a clean one is now public, so the
  // recipient must be notified (they never saw it while it was hidden).
  const { data: current } = await supabase
    .from("kudos")
    .select("spam, recipient_id")
    .eq("id", kudoId)
    .eq("sender_id", me.id) // owner-only
    .maybeSingle();
  if (!current) return { error: "not-owner" };

  // Content already passed the gate above. A message that is STILL a duplicate
  // burst stays hidden — a behaviourally-hidden kudo can't be un-hidden by a
  // no-op edit. (Send-velocity is a timing rule, irrelevant to an edit, so it is
  // NOT re-checked.) `excludeId` keeps this kudo from counting against itself.
  const stillSpam = await violatesDuplicateBurst(supabase, me.id, message, new Date(), kudoId);

  const { error } = await supabase
    .from("kudos")
    .update({ badge, message, hashtags, anonymous, anonymous_nickname: anonymousNickname, spam: stillSpam })
    .eq("id", kudoId)
    .eq("sender_id", me.id);
  if (error) return { error: error.message };

  // Was hidden, now visible → the recipient can finally see it. Notify + tier
  // re-check via the shared helper (same logic as a fresh send).
  if (current.spam && !stillSpam) {
    await announceVisibleKudo(supabase, {
      kudoId,
      recipientId: current.recipient_id as string,
      senderId: me.id,
      senderName: me.name,
      anonymous,
    });
  }

  revalidatePath("/kudos");
  revalidatePath("/profile");
  return stillSpam ? { ok: true, hidden: true } : { ok: true };
}
