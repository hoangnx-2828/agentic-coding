"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/kudos/kudos-dal";
import { pushNotification } from "@/lib/notifications/notifications-dal";
import { BTC_GIFTS } from "@/lib/kudos/btc-gifts";

const COLLECTIBLE_KEYS = [
  "revival",
  "touch-of-light",
  "stay-gold",
  "flow-to-horizon",
  "beyond-the-boundary",
  "root-further",
];

export type OpenSecretBoxResult = {
  icon?: string;
  /** Set when this open completed the 6-icon collection — the BTC gift reveal. */
  gift?: { key: string; image: string };
  error?: "no-box" | string;
};

/**
 * Open one Secret Box (rules: every 5 ♥ earned on sent kudos = 1 box).
 * Reveals an un-collected icon first; once the set is complete, a random one.
 */
export async function openSecretBox(): Promise<OpenSecretBoxResult> {
  const me = await getCurrentProfile();
  if (!me.userLinked) return { error: "auth-required" };
  const supabase = await createClient();

  // Boxes earned = hearts on the kudos I SENT / 5; boxes left = earned - opened.
  const { data: myKudos } = await supabase
    .from("kudos")
    .select("id, hearts:kudos_hearts(count)")
    .eq("sender_id", me.id);
  const heartsOnSent = (myKudos ?? []).reduce(
    (sum, k) => sum + (k.hearts[0]?.count ?? 0),
    0,
  );

  const { data: opens } = await supabase
    .from("secret_box_opens")
    .select("icon_key")
    .eq("profile_id", me.id);
  const opened = opens ?? [];

  if (Math.floor(heartsOnSent / 5) - opened.length <= 0) return { error: "no-box" };

  const collected = new Set(opened.map((o) => o.icon_key));
  const pool = COLLECTIBLE_KEYS.filter((k) => !collected.has(k));
  const icon = (pool.length ? pool : COLLECTIBLE_KEYS)[
    Math.floor(Math.random() * (pool.length || COLLECTIBLE_KEYS.length))
  ];

  const { error } = await supabase
    .from("secret_box_opens")
    .insert({ profile_id: me.id, icon_key: icon });
  if (error) return { error: error.message };

  // Completing the 6-icon collection earns a physical BTC gift (design mock:
  // t-shirt / mouse pad / mug) — picked once, stored on the profile.
  const collectedAfter = new Set([...collected, icon]);
  if (collectedAfter.size === COLLECTIBLE_KEYS.length && collected.size < COLLECTIBLE_KEYS.length) {
    const gift = BTC_GIFTS[Math.floor(Math.random() * BTC_GIFTS.length)];
    await supabase.from("profiles").update({ btc_gift: gift.key }).eq("id", me.id).is("btc_gift", null);
    // Award history feeds "10 SUNNERS WHO RECEIVED THE LATEST GIFTS" on the Kudos page.
    await supabase.from("gift_awards").insert({ profile_id: me.id, gift_key: gift.key });
    await pushNotification(me.id, "collection_complete", { gift: gift.key }, "/profile");
    revalidatePath("/profile");
    revalidatePath("/kudos");
    return { icon, gift: { key: gift.key, image: gift.image } };
  }

  revalidatePath("/profile");
  return { icon };
}
