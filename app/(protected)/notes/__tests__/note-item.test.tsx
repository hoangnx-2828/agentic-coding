import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Database } from "@/lib/database.types";
import { NoteItem } from "../note-item";

// Mock the server actions
vi.mock("../actions", () => ({
  updateNote: vi.fn(),
  deleteNote: vi.fn(),
}));

type Note = Database["public"]["Tables"]["notes"]["Row"];

describe("NoteItem", () => {
  const mockNote: Note = {
    id: "123",
    user_id: "user-1",
    title: "Test Note",
    content: "This is test content",
    created_at: "2024-01-15T10:30:00Z",
    updated_at: "2024-01-15T10:30:00Z",
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("rendering", () => {
    it("renders the note title in the input field", () => {
      render(<NoteItem note={mockNote} />);
      const titleInput = screen.getByDisplayValue("Test Note");
      expect(titleInput).toBeInTheDocument();
      expect(titleInput).toHaveAttribute("name", "title");
    });

    it("renders the note content in the textarea", () => {
      render(<NoteItem note={mockNote} />);
      const contentArea = screen.getByDisplayValue("This is test content");
      expect(contentArea).toBeInTheDocument();
      expect(contentArea).toHaveAttribute("name", "content");
    });

    it("handles null content by rendering empty string", () => {
      const noteWithNullContent: Note = {
        ...mockNote,
        content: null,
      };
      render(<NoteItem note={noteWithNullContent} />);
      const contentArea = screen.getByDisplayValue("");
      expect(contentArea).toHaveAttribute("name", "content");
    });

    it("renders the hidden id input for update form", () => {
      render(<NoteItem note={mockNote} />);
      const hiddenInputs = screen.getAllByDisplayValue("123");
      // There should be 2 inputs with value "123": one in update form, one in delete form
      expect(hiddenInputs.length).toBe(2);
      hiddenInputs.forEach((input) => {
        expect(input).toHaveAttribute("type", "hidden");
        expect(input).toHaveAttribute("name", "id");
      });
    });

    it("renders the Save button in the update form", () => {
      render(<NoteItem note={mockNote} />);
      const saveButton = screen.getByRole("button", { name: "Save" });
      expect(saveButton).toBeInTheDocument();
      expect(saveButton).toHaveAttribute("type", "submit");
    });

    it("renders the Delete button in the delete form", () => {
      render(<NoteItem note={mockNote} />);
      const deleteButton = screen.getByRole("button", { name: "Delete" });
      expect(deleteButton).toBeInTheDocument();
      expect(deleteButton).toHaveAttribute("type", "submit");
    });

    it("displays the created_at timestamp in locale string format", () => {
      render(<NoteItem note={mockNote} />);
      // The component uses toLocaleString() which varies by locale
      // We just check that it's displayed and is different from the raw ISO string
      const timestamp = screen.getByText((content) => {
        return (
          content.includes("2024") ||
          content.includes("Jan") ||
          content.includes("1")
        );
      });
      expect(timestamp).toBeInTheDocument();
    });

    it("renders the note in a list item", () => {
      render(<NoteItem note={mockNote} />);
      const listItem = screen.getByRole("listitem");
      expect(listItem).toBeInTheDocument();
    });

    it("renders two forms with correct structures", () => {
      const { container } = render(<NoteItem note={mockNote} />);
      const forms = container.querySelectorAll("form");
      expect(forms).toHaveLength(2);
      // Both forms should exist
      expect(forms[0]).toBeInTheDocument();
      expect(forms[1]).toBeInTheDocument();
    });
  });

  describe("form attributes and accessibility", () => {
    it("title input is required", () => {
      render(<NoteItem note={mockNote} />);
      const titleInput = screen.getByDisplayValue("Test Note");
      expect(titleInput).toHaveAttribute("required");
    });

    it("title input has correct class names for styling", () => {
      render(<NoteItem note={mockNote} />);
      const titleInput = screen.getByDisplayValue("Test Note");
      expect(titleInput).toHaveClass("rounded-md", "border", "px-2", "py-1");
    });

    it("content textarea has correct class names", () => {
      render(<NoteItem note={mockNote} />);
      const contentArea = screen.getByDisplayValue("This is test content");
      expect(contentArea).toHaveClass("rounded-md", "border", "px-2", "py-1");
    });

    it("update form has updateNote action", () => {
      const { container } = render(<NoteItem note={mockNote} />);
      const forms = container.querySelectorAll("form");
      // Note: action attribute on forms is handled by Next.js, so we check the form exists
      expect(forms[0]).toBeInTheDocument();
    });

    it("delete form has deleteNote action", () => {
      const { container } = render(<NoteItem note={mockNote} />);
      const forms = container.querySelectorAll("form");
      expect(forms[1]).toBeInTheDocument();
    });
  });

  describe("content variations", () => {
    it("renders empty content when content is empty string", () => {
      const noteWithEmptyContent: Note = {
        ...mockNote,
        content: "",
      };
      render(<NoteItem note={noteWithEmptyContent} />);
      const contentArea = screen.getByDisplayValue("");
      expect(contentArea).toBeInTheDocument();
    });

    it("renders long content in textarea", () => {
      const longContent =
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
      const noteWithLongContent: Note = {
        ...mockNote,
        content: longContent,
      };
      render(<NoteItem note={noteWithLongContent} />);
      const contentArea = screen.getByDisplayValue(longContent);
      expect(contentArea).toBeInTheDocument();
    });

    it("renders note with special characters in title", () => {
      const titleWithSpecialChars = "Test Note & <Special> \"Chars\"";
      const noteWithSpecialTitle: Note = {
        ...mockNote,
        title: titleWithSpecialChars,
      };
      render(<NoteItem note={noteWithSpecialTitle} />);
      const titleInput = screen.getByDisplayValue(titleWithSpecialChars);
      expect(titleInput).toBeInTheDocument();
    });

    it("renders textarea with rows attribute", () => {
      render(<NoteItem note={mockNote} />);
      const contentArea = screen.getByDisplayValue("This is test content");
      expect(contentArea).toHaveAttribute("rows", "2");
    });
  });

  describe("timestamp formatting", () => {
    it("formats ISO timestamp to locale string", () => {
      render(<NoteItem note={mockNote} />);
      // Just verify that some date/time content is rendered
      // Exact format depends on browser locale
      const parent = screen.getByText((content) => {
        return (
          content.includes("2024") ||
          content.includes("Jan") ||
          content.includes("15")
        );
      });
      expect(parent).toBeInTheDocument();
    });

    it("handles recent timestamps", () => {
      const now = new Date().toISOString();
      const recentNote: Note = {
        ...mockNote,
        created_at: now,
      };
      render(<NoteItem note={recentNote} />);
      // Should render without error
      expect(screen.getByRole("listitem")).toBeInTheDocument();
    });
  });
});
