import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RecipientSearchDropdown, { type RecipientEntry } from "../recipient-search-dropdown";

vi.mock("@/components/profile/profile-bits", () => ({
  Avatar: ({ name }: any) => <div data-testid={`avatar-${name}`}>{name}</div>,
}));

const mockDirectory: RecipientEntry[] = [
  { id: "user-1", name: "Alice", code: "A001", department: "Engineering", avatar_url: null },
  { id: "user-2", name: "Bob", code: "B002", department: "Marketing", avatar_url: null },
  { id: "user-3", name: "Charlie", code: "C003", department: "Design", avatar_url: "https://example.com/charlie.jpg" },
  { id: "user-4", name: "Diana", code: "D004", department: "Sales", avatar_url: null },
  { id: "user-5", name: "Dương", code: "D005", department: "Engineering", avatar_url: null },
];

describe("RecipientSearchDropdown", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders input with placeholder", () => {
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByPlaceholderText("Select a recipient...")).toBeInTheDocument();
  });

  it("pre-commits `initialSelected` as the input label (deep-linked ?to={id})", () => {
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
        initialSelected={mockDirectory[1]}
      />
    );

    expect(screen.getByDisplayValue("Bob (B002)")).toBeInTheDocument();
  });

  it("renders dropdown indicator", () => {
    const mockOnSelect = vi.fn();
    const { container } = render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    expect(container.textContent).toContain("▾");
  });

  it("shows dropdown when input focused", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.click(input);

    await waitFor(() => {
      // Default: shows first 8 items - check for both name and code
      expect(screen.getByText("A001")).toBeInTheDocument();
      expect(screen.getByText("B002")).toBeInTheDocument();
    });
  });

  it("filters by name", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "Alice");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
      expect(screen.queryByText("B002")).not.toBeInTheDocument();
    });
  });

  it("filters by code", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "B002");

    await waitFor(() => {
      expect(screen.getByText("B002")).toBeInTheDocument();
      // Also verify the list is visible by checking that the code is displayed
      const list = screen.getByRole("list");
      expect(list).toBeInTheDocument();
    });
  });

  it("handles diacritic-insensitive search", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "duong");

    await waitFor(() => {
      expect(screen.getByText("D005")).toBeInTheDocument();
    });
  });

  it("handles Vietnamese đ character folding", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    const dir: RecipientEntry[] = [
      { id: "u1", name: "Đông", code: "D001", department: "Eng", avatar_url: null },
    ];

    render(
      <RecipientSearchDropdown
        directory={dir}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "dong");

    await waitFor(() => {
      expect(screen.getByText("D001")).toBeInTheDocument();
    });
  });

  it("selects recipient when clicked", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "Alice");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });

    const list = screen.getByRole("list");
    const aliceBtn = list.querySelector("button");
    if (aliceBtn) {
      await user.click(aliceBtn);
    }

    expect(mockOnSelect).toHaveBeenCalledWith({
      id: "user-1",
      name: "Alice",
      code: "A001",
      department: "Engineering",
      avatar_url: null,
    });
  });

  it("updates input with selected name and code", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...") as HTMLInputElement;
    await user.type(input, "Bob");

    await waitFor(() => {
      expect(screen.getByText("B002")).toBeInTheDocument();
    });

    const list = screen.getByRole("list");
    const bobBtn = list.querySelector("button");
    if (bobBtn) {
      await user.click(bobBtn);
    }

    expect(input.value).toBe("Bob (B002)");
  });

  it("closes dropdown after selection", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "Alice");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });

    const list = screen.getByRole("list");
    const aliceBtn = list.querySelector("button");
    if (aliceBtn) {
      await user.click(aliceBtn);
    }

    // Dropdown should close
    await waitFor(() => {
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });

  it("invalidates previous selection when text edited", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "Alice");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });

    const list = screen.getByRole("list");
    const aliceBtn = list.querySelector("button");
    if (aliceBtn) {
      await user.click(aliceBtn);
    }

    // mockOnSelect called with Alice
    expect(mockOnSelect).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Alice" })
    );

    // Clear and type something else
    await user.clear(input);
    await user.type(input, "Bob");

    // Should call onSelect with null (invalidation)
    expect(mockOnSelect).toHaveBeenCalledWith(null);
  });

  it("reopens the full list when the input is clicked again after a pick", async () => {
    // Regression: after picking, the input holds "Name (code)", which matched
    // no one, so refocusing left the dropdown empty/hidden — the user couldn't
    // change their choice.
    const user = userEvent.setup();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={vi.fn()}
      />
    );
    const input = screen.getByPlaceholderText("Select a recipient...");

    await user.click(input);
    await user.click(screen.getAllByRole("button")[0]); // pick the first (Alice)
    await waitFor(() => expect(screen.queryByRole("list")).not.toBeInTheDocument());

    // Click the input again → dropdown must reopen with the FULL list so a
    // different recipient can be chosen.
    await user.click(input);
    const list = await screen.findByRole("list");
    expect(list.querySelectorAll("button").length).toBe(mockDirectory.length);
    expect(list.textContent).toContain("Bob"); // the other recipient is selectable again
  });

  it("shows dropdown when opened manually", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.click(input);

    await waitFor(() => {
      // Should show first 8 items
      expect(screen.getByText("A001")).toBeInTheDocument();
    });
  });

  const bigDir = (n: number): RecipientEntry[] =>
    Array.from({ length: n }, (_, i) => ({
      id: `user-${i}`,
      name: `Person${i}`,
      code: `P${String(i).padStart(3, "0")}`,
      department: "Eng",
      avatar_url: null,
    }));

  it("shows well past the old 8-item cap on open (regression: short list)", async () => {
    // Bug: default list was capped at 8, so recipients outside the first 8
    // (alphabetically) were invisible unless searched. Now the first page is
    // rendered (>8) and the rest arrive via infinite scroll.
    const user = userEvent.setup();
    render(
      <RecipientSearchDropdown directory={bigDir(50)} placeholder="Select a recipient..." onSelect={vi.fn()} />,
    );
    await user.click(screen.getByPlaceholderText("Select a recipient..."));

    await waitFor(() => {
      const items = screen.getByRole("list").querySelectorAll("button");
      expect(items.length).toBeGreaterThan(8);
    });
    // Windowed, not the whole 50 at once.
    expect(screen.getByRole("list").querySelectorAll("button").length).toBeLessThan(50);
  });

  it("loads more items when the list is scrolled to the bottom (infinite scroll)", async () => {
    const user = userEvent.setup();
    render(
      <RecipientSearchDropdown directory={bigDir(50)} placeholder="Select a recipient..." onSelect={vi.fn()} />,
    );
    await user.click(screen.getByPlaceholderText("Select a recipient..."));

    const list = await screen.findByRole("list");
    const before = list.querySelectorAll("button").length;
    expect(screen.queryByText("Person49")).not.toBeInTheDocument(); // beyond first page

    // Simulate reaching the bottom of the scroll container.
    Object.defineProperty(list, "scrollHeight", { value: 1000, configurable: true });
    Object.defineProperty(list, "clientHeight", { value: 300, configurable: true });
    Object.defineProperty(list, "scrollTop", { value: 800, configurable: true, writable: true });
    fireEvent.scroll(list);

    await waitFor(() => {
      expect(list.querySelectorAll("button").length).toBeGreaterThan(before);
    });
  });

  it("displays avatar for each item", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.click(input);

    await waitFor(() => {
      expect(screen.getByTestId("avatar-Alice")).toBeInTheDocument();
    });
  });

  it("displays name and code for each item", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "Bob");

    await waitFor(() => {
      expect(screen.getByText("B002")).toBeInTheDocument();
      // Also check that the dropdown is visible with the code
      const list = screen.getByRole("list");
      expect(list).toBeInTheDocument();
    });
  });

  it("closes dropdown when clicking outside", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.click(input);

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });

    // Click outside
    fireEvent.mouseDown(document.body);

    await waitFor(() => {
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });

  it("handles case-insensitive search", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "ALICE");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });
  });

  it("handles partial name matches", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "Alic");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });
  });

  it("handles partial code matches", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "A00");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });
  });

  it("handles whitespace in query", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "  Alice  ");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });
  });

  it("hides dropdown when no matches found with query", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "xyz");

    // Dropdown should not show because no matches
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("shows dropdown when empty query but focused", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.click(input);

    await waitFor(() => {
      // Shows first 8 results
      expect(screen.getByText("A001")).toBeInTheDocument();
    });
  });

  it("handles empty directory gracefully", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={[]}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.click(input);

    // No dropdown should show when directory is empty
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("applies hover styling to items", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    const { container } = render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.click(input);

    await waitFor(() => {
      const buttons = container.querySelectorAll("button");
      expect(buttons.length).toBeGreaterThan(0);
      buttons.forEach((btn) => {
        expect(btn).toHaveClass("hover:bg-white/10");
      });
    });
  });

  it("handles avatar URLs correctly", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.type(input, "Charlie");

    await waitFor(() => {
      expect(screen.getByTestId("avatar-Charlie")).toBeInTheDocument();
    });
  });

  it("renders dropdown with correct styling", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    const { container } = render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...");
    await user.click(input);

    await waitFor(() => {
      const dropdown = container.querySelector("ul");
      expect(dropdown).toHaveClass("absolute");
      expect(dropdown).toHaveClass("rounded-xl");
      expect(dropdown).toHaveClass("bg-[#0B0F12]");
    });
  });

  it("provides ref container for click-outside detection", () => {
    const mockOnSelect = vi.fn();
    const { container } = render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    // The wrapper div should exist for ref tracking
    const wrapper = container.querySelector(".relative");
    expect(wrapper).toBeInTheDocument();
  });

  it("clears selection state when editing picked item", async () => {
    const user = userEvent.setup();
    const mockOnSelect = vi.fn();
    render(
      <RecipientSearchDropdown
        directory={mockDirectory}
        placeholder="Select a recipient..."
        onSelect={mockOnSelect}
      />
    );

    const input = screen.getByPlaceholderText("Select a recipient...") as HTMLInputElement;

    // Pick Alice
    await user.type(input, "Alice");
    await waitFor(() => expect(screen.getByText("A001")).toBeInTheDocument());

    const list = screen.getByRole("list");
    const aliceBtn = list.querySelector("button");
    if (aliceBtn) {
      await user.click(aliceBtn);
    }

    expect(input.value).toBe("Alice (A001)");

    // Edit the field
    await user.clear(input);
    await user.type(input, "Bob");

    // Should invalidate the previous selection
    expect(mockOnSelect).toHaveBeenCalledWith(null);
  });
});
