import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/supabase/server", () => ({ createClient: vi.fn() }));
vi.mock("@/lib/auth/dal", () => ({ requireUser: vi.fn() }));

import { createNote, updateNote, deleteNote } from "../actions";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/dal";
import { createSupabaseMock } from "@/test/helpers/supabase-mock";
import { buildFormData } from "@/test/helpers/form-data";

describe("app/(protected)/notes/actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("createNote", () => {
    it("creates a note with title and content", async () => {
      const mockUser = { id: "user123" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: {
          notes: { data: { id: 1, user_id: "user123", title: "My Title", content: "My Content" }, error: null },
        },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({
        title: "My Title",
        content: "My Content",
      });

      await createNote(formData);

      expect(requireUser).toHaveBeenCalledOnce();
      expect(createClient).toHaveBeenCalledOnce();

      const insertOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "insert"
      );
      expect(insertOp).toBeDefined();
      expect(insertOp?.payload).toEqual({
        user_id: "user123",
        title: "My Title",
        content: "My Content",
      });

      expect(revalidatePath).toHaveBeenCalledWith("/notes");
    });

    it("creates a note with title but no content", async () => {
      const mockUser = { id: "user456" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: {
          notes: { data: { id: 2, user_id: "user456", title: "Title Only", content: null }, error: null },
        },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({
        title: "Title Only",
        content: "",
      });

      await createNote(formData);

      const insertOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "insert"
      );
      expect(insertOp?.payload).toEqual({
        user_id: "user456",
        title: "Title Only",
        content: null,
      });
    });

    it("trims whitespace from title and content", async () => {
      const mockUser = { id: "user789" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: { id: 3 }, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({
        title: "  Trimmed Title  ",
        content: "  Trimmed Content  ",
      });

      await createNote(formData);

      const insertOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "insert"
      );
      expect(insertOp?.payload).toEqual({
        user_id: "user789",
        title: "Trimmed Title",
        content: "Trimmed Content",
      });
    });

    it("returns early if title is empty", async () => {
      const mockUser = { id: "user_abc" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: null, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({
        title: "",
        content: "Some content",
      });

      await createNote(formData);

      // Should not create note if title is empty
      const insertOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "insert"
      );
      expect(insertOp).toBeUndefined();
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("returns early if title is only whitespace", async () => {
      const mockUser = { id: "user_def" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: null, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({
        title: "   ",
        content: "Content here",
      });

      await createNote(formData);

      const insertOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "insert"
      );
      expect(insertOp).toBeUndefined();
    });
  });

  describe("updateNote", () => {
    it("updates an existing note", async () => {
      const mockUser = { id: "user123" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: {
          notes: { data: { id: 1, title: "Updated", content: "Updated content" }, error: null },
        },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({
        id: "1",
        title: "Updated",
        content: "Updated content",
      });

      await updateNote(formData);

      expect(requireUser).toHaveBeenCalledOnce();

      const updateOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "update"
      );
      expect(updateOp).toBeDefined();
      expect(updateOp?.payload).toEqual({
        title: "Updated",
        content: "Updated content",
      });

      const eqFilters = updateOp?.filters.filter((f) => f[0] === "eq");
      expect(eqFilters).toContainEqual(["eq", "id", "1"]);

      expect(revalidatePath).toHaveBeenCalledWith("/notes");
    });

    it("updates note without content", async () => {
      const mockUser = { id: "user456" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: { id: 2, title: "Title", content: null }, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({
        id: "2",
        title: "Title",
        content: "",
      });

      await updateNote(formData);

      const updateOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "update"
      );
      expect(updateOp?.payload).toEqual({
        title: "Title",
        content: null,
      });
    });

    it("returns early if id is missing", async () => {
      const mockUser = { id: "user789" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: null, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({
        id: "",
        title: "Title",
        content: "Content",
      });

      await updateNote(formData);

      const updateOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "update"
      );
      expect(updateOp).toBeUndefined();
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("returns early if title is missing", async () => {
      const mockUser = { id: "user_abc" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: null, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({
        id: "1",
        title: "",
        content: "Content",
      });

      await updateNote(formData);

      const updateOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "update"
      );
      expect(updateOp).toBeUndefined();
    });

    it("returns early if title is only whitespace", async () => {
      const mockUser = { id: "user_def" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: null, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({
        id: "1",
        title: "   ",
        content: "Content",
      });

      await updateNote(formData);

      const updateOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "update"
      );
      expect(updateOp).toBeUndefined();
    });
  });

  describe("deleteNote", () => {
    it("deletes a note by id", async () => {
      const mockUser = { id: "user123" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: null, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({ id: "5" });

      await deleteNote(formData);

      expect(requireUser).toHaveBeenCalledOnce();

      const deleteOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "delete"
      );
      expect(deleteOp).toBeDefined();

      const eqFilters = deleteOp?.filters.filter((f) => f[0] === "eq");
      expect(eqFilters).toContainEqual(["eq", "id", "5"]);

      expect(revalidatePath).toHaveBeenCalledWith("/notes");
    });

    it("returns early if id is missing", async () => {
      const mockUser = { id: "user456" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: null, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({ id: "" });

      await deleteNote(formData);

      const deleteOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "delete"
      );
      expect(deleteOp).toBeUndefined();
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("calls requireUser before attempting delete", async () => {
      const mockUser = { id: "user789" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: null, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({ id: "10" });

      await deleteNote(formData);

      // Verify requireUser was called first
      expect(requireUser).toHaveBeenCalledOnce();
      expect(createClient).toHaveBeenCalledOnce();
    });
  });

  describe("error handling and edge cases", () => {
    it("handles missing content field in createNote formData", async () => {
      const mockUser = { id: "user123" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: { id: 1 }, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = new FormData();
      formData.append("title", "Title");
      // No content field

      await createNote(formData);

      // Should still work since content is optional
      const insertOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "insert"
      );
      expect(insertOp).toBeDefined();
      expect(insertOp?.payload.content).toBeNull();
    });

    it("handles updateNote when all optional fields are whitespace", async () => {
      const mockUser = { id: "user123" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: null, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({
        id: "1",
        title: "Valid Title",
        content: "   ",
      });

      await updateNote(formData);

      const updateOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "update"
      );
      expect(updateOp).toBeDefined();
      expect(updateOp?.payload.content).toBeNull();
    });

    it("creates note with requireUser authentication check", async () => {
      const mockUser = { id: "authenticated-user" };
      (requireUser as any).mockResolvedValue(mockUser);

      const supabaseMock = createSupabaseMock({
        tables: { notes: { data: { id: 1 }, error: null } },
      });
      (createClient as any).mockResolvedValue(supabaseMock.client);

      const formData = buildFormData({
        title: "Auth Test",
        content: "Content",
      });

      await createNote(formData);

      // Verify requireUser was called
      expect(requireUser).toHaveBeenCalledOnce();
      // Verify the user ID is correctly used
      const insertOp = supabaseMock.ops.find(
        (op) => op.table === "notes" && op.op === "insert"
      );
      expect(insertOp?.payload.user_id).toBe("authenticated-user");
    });
  });
});
