import { requireUser } from "@/lib/auth/dal";
import { createClient } from "@/lib/supabase/server";
import { createNote } from "./actions";
import { NoteItem } from "./note-item";

export default async function NotesPage() {
  await requireUser();

  const supabase = await createClient();
  const { data: notes, error } = await supabase
    .from("notes")
    .select("*")
    .order("created_at", { ascending: true });

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Your notes</h1>
        <p className="text-sm opacity-70">
          Protected by row-level security — you only see your own rows.
        </p>
      </div>

      <form
        action={createNote}
        className="flex flex-col gap-2 rounded-lg border p-4"
      >
        <input
          name="title"
          required
          placeholder="Title"
          className="rounded-md border px-3 py-2"
        />
        <textarea
          name="content"
          placeholder="Content (optional)"
          rows={2}
          className="rounded-md border px-3 py-2"
        />
        <button
          type="submit"
          className="self-start rounded-md bg-foreground px-3 py-2 text-sm font-medium text-background"
        >
          Add note
        </button>
      </form>

      {error ? (
        <p className="text-sm text-red-600">
          Failed to load notes: {error.message}
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {notes?.map((note) => (
            <NoteItem key={note.id} note={note} />
          ))}
        </ul>
      )}
    </div>
  );
}
