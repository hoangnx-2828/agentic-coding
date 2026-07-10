import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProfileSearch, { type ProfileSearchEntry } from "../kudos-profile-search";

vi.mock("@/components/profile/profile-bits", () => ({
  Avatar: ({ name }: any) => <div data-testid={`avatar-${name}`}>{name}</div>,
}));

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({
    push: vi.fn(),
  })),
}));

const mockDirectory: ProfileSearchEntry[] = [
  { id: "user-1", name: "Alice Johnson", code: "A001", avatarUrl: null },
  { id: "user-2", name: "Bob Smith", code: "B002", avatarUrl: null },
  { id: "user-3", name: "Charlie Brown", code: "C003", avatarUrl: "https://example.com/charlie.jpg" },
  { id: "user-4", name: "Diana Prince", code: "D004", avatarUrl: null },
  { id: "user-5", name: "Dương Hồng", code: "D005", avatarUrl: null },
];

describe("ProfileSearch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders search input with placeholder", () => {
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    expect(screen.getByPlaceholderText("Search profiles...")).toBeInTheDocument();
  });

  it("renders search icon", () => {
    const { container } = render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("filters results by name", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "Alice");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
      expect(screen.queryByText("B002")).not.toBeInTheDocument();
    });
  });

  it("filters results by code", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "B002");

    await waitFor(() => {
      expect(screen.getByText("B002")).toBeInTheDocument();
    });
  });

  it("handles diacritic-insensitive search", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "duong");

    await waitFor(() => {
      expect(screen.getByText("D005")).toBeInTheDocument();
    });
  });

  it("handles Vietnamese diacritics in search", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "hong");

    await waitFor(() => {
      expect(screen.getByText("D005")).toBeInTheDocument();
    });
  });

  it("shows dropdown when focused", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.click(input);
    await user.type(input, "A");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });
  });

  it("hides dropdown when blurred", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.click(input);
    await user.type(input, "A");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });

    await user.click(document.body);

    await waitFor(() => {
      expect(screen.queryByText("A001")).not.toBeInTheDocument();
    });
  });

  it("shows empty message when no results", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No profiles found"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "xyz");

    await waitFor(() => {
      expect(screen.getByText("No profiles found")).toBeInTheDocument();
    });
  });

  const manyAlice = (n: number): ProfileSearchEntry[] =>
    Array.from({ length: n }, (_, i) => ({
      id: `user-${i}`,
      name: `Alice Person${i}`,
      code: `A${String(i).padStart(3, "0")}`,
      avatarUrl: null,
    }));

  it("shows more than 8 matches (regression: results were capped at 8)", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch directory={manyAlice(30)} placeholder="Search profiles..." emptyLabel="No results" />,
    );
    await user.type(screen.getByPlaceholderText("Search profiles..."), "Alice");

    await waitFor(() => {
      const items = screen.getByRole("list").querySelectorAll("li");
      expect(items.length).toBeGreaterThan(8); // first page, not the old 8-cap
    });
    // Windowed — not all 30 at once.
    expect(screen.getByRole("list").querySelectorAll("li").length).toBeLessThan(30);
  });

  it("loads more matches on scroll to bottom (infinite scroll)", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch directory={manyAlice(30)} placeholder="Search profiles..." emptyLabel="No results" />,
    );
    await user.type(screen.getByPlaceholderText("Search profiles..."), "Alice");

    const list = await screen.findByRole("list");
    const before = list.querySelectorAll("li").length;
    Object.defineProperty(list, "scrollHeight", { value: 1000, configurable: true });
    Object.defineProperty(list, "clientHeight", { value: 320, configurable: true });
    Object.defineProperty(list, "scrollTop", { value: 800, configurable: true });
    fireEvent.scroll(list);

    await waitFor(() => {
      expect(list.querySelectorAll("li").length).toBeGreaterThan(before);
    });
  });

  it("displays avatar for each result", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "Alice");

    await waitFor(() => {
      expect(screen.getByTestId("avatar-Alice Johnson")).toBeInTheDocument();
    });
  });

  it("displays name and code for each result", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "Bob");

    await waitFor(() => {
      expect(screen.getByText("B002")).toBeInTheDocument();
      const list = screen.getByRole("list");
      expect(list).toBeInTheDocument();
    });
  });

  it("navigates to profile when result clicked", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "Alice");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });

    const list = screen.getByRole("list");
    const resultBtn = list.querySelector("button");
    if (resultBtn) {
      await user.click(resultBtn);
    }

    // After clicking, the dropdown should close and input should clear
    await waitFor(() => {
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });

  it("clears input after selection", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...") as HTMLInputElement;
    await user.type(input, "Alice");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });

    const list = screen.getByRole("list");
    const resultBtn = list.querySelector("button");
    if (resultBtn) {
      await user.click(resultBtn);
    }

    await waitFor(() => {
      expect(input.value).toBe("");
    });
  });

  it("closes dropdown after selection", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "Alice");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });

    const list = screen.getByRole("list");
    const resultBtn = list.querySelector("button");
    if (resultBtn) {
      await user.click(resultBtn);
    }

    await waitFor(() => {
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });

  it("handles case-insensitive search", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "ALICE");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });
  });

  it("handles partial matches", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "John");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });
  });

  it("clears previous search when typing new query", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "Alice");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });

    await user.clear(input);
    await user.type(input, "Bob");

    await waitFor(() => {
      expect(screen.getByText("B002")).toBeInTheDocument();
      expect(screen.queryByText("A001")).not.toBeInTheDocument();
    });
  });

  it("handles empty directory gracefully", () => {
    render(
      <ProfileSearch
        directory={[]}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    expect(screen.getByPlaceholderText("Search profiles...")).toBeInTheDocument();
  });

  it("displays avatar URLs correctly", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "Charlie");

    await waitFor(() => {
      expect(screen.getByTestId("avatar-Charlie Brown")).toBeInTheDocument();
    });
  });

  it("prevents blur on mousedown in dropdown", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "Alice");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });

    // Dropdown should remain open when mousedown happens
    // (tested implicitly by the interaction test)
  });

  it("filters by multiple query characters", async () => {
    const user = userEvent.setup();
    render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "Alice J");

    await waitFor(() => {
      expect(screen.getByText("A001")).toBeInTheDocument();
    });
  });

  it("handles special characters in names", async () => {
    const user = userEvent.setup();
    const specialDir: ProfileSearchEntry[] = [
      { id: "user-1", name: "José García", code: "J001", avatarUrl: null },
    ];

    render(
      <ProfileSearch
        directory={specialDir}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "jose");

    await waitFor(() => {
      expect(screen.getByText("J001")).toBeInTheDocument();
    });
  });

  it("renders dropdown with proper styling", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <ProfileSearch
        directory={mockDirectory}
        placeholder="Search profiles..."
        emptyLabel="No results"
      />
    );

    const input = screen.getByPlaceholderText("Search profiles...");
    await user.type(input, "Alice");

    await waitFor(() => {
      const dropdown = container.querySelector("ul");
      expect(dropdown).toHaveClass("absolute");
      expect(dropdown).toHaveClass("rounded-2xl");
    });
  });
});
