import type { Database } from "@/lib/database.types";
import { deleteNote, updateNote } from "./actions";

type Note = Database["public"]["Tables"]["notes"]["Row"];

/** A single note row with inline edit (update) and delete forms. */
export function NoteItem({ note }: { note: Note }) {
  return (
    <li className="rounded-lg border p-4">
      <form action={updateNote} className="flex flex-col gap-2">
        <input type="hidden" name="id" value={note.id} />
        <input
          name="title"
          defaultValue={note.title}
          required
          className="rounded-md border px-2 py-1 font-medium"
        />
        <textarea
          name="content"
          defaultValue={note.content ?? ""}
          rows={2}
          className="rounded-md border px-2 py-1 text-sm"
        />
        <div className="flex items-center gap-4 text-sm">
          <button type="submit" className="underline">
            Save
          </button>
          <span className="opacity-50">
            {new Date(note.created_at).toLocaleString()}
          </span>
        </div>
      </form>

      <form action={deleteNote} className="mt-2">
        <input type="hidden" name="id" value={note.id} />
        <button type="submit" className="text-sm text-red-600 underline">
          Delete
        </button>
      </form>
    </li>
  );
}
