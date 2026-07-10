"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth/dal";
import { createClient } from "@/lib/supabase/server";

/** Create a note owned by the current user. */
export async function createNote(formData: FormData) {
  const user = await requireUser();
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  if (!title) return;

  const supabase = await createClient();
  await supabase
    .from("notes")
    .insert({ user_id: user.id, title, content: content || null });

  revalidatePath("/notes");
}

/** Update a note's title/content. RLS guarantees the row is the user's own. */
export async function updateNote(formData: FormData) {
  await requireUser();
  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  if (!id || !title) return;

  const supabase = await createClient();
  await supabase
    .from("notes")
    .update({ title, content: content || null })
    .eq("id", id);

  revalidatePath("/notes");
}

/** Delete a note. RLS guarantees the row is the user's own. */
export async function deleteNote(formData: FormData) {
  await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  await supabase.from("notes").delete().eq("id", id);

  revalidatePath("/notes");
}
