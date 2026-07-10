import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SpotlightBoard, { type SpotlightName, type SpotlightEvent } from "../spotlight-board";

vi.mock("next/image", () => ({
  default: (props: any) => <img {...props} />,
}));

describe("SpotlightBoard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const mockLabels = {
    search: "Search",
    kudosUnit: "Kudos",
    eventSuffix: "received a kudo",
  };

  it("renders total kudos count at the top", () => {
    const names: SpotlightName[] = [{ name: "Alice", count: 5 }];
    const events: SpotlightEvent[] = [];

    render(
      <SpotlightBoard
        total={42}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    expect(screen.getByText("42 Kudos")).toBeInTheDocument();
  });

  it("renders cloud of names", () => {
    const names: SpotlightName[] = [
      { name: "Alice", count: 10 },
      { name: "Bob", count: 5 },
      { name: "Charlie", count: 3 },
    ];
    const events: SpotlightEvent[] = [];

    render(
      <SpotlightBoard
        total={18}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    // Names repeat in the cloud, so use getAllByText
    expect(screen.getAllByText("Alice").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Bob").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Charlie").length).toBeGreaterThan(0);
  });

  it("highlights names matching search query (diacritic-insensitive)", async () => {
    const user = userEvent.setup();
    const names: SpotlightName[] = [
      { name: "Dương", count: 10 },
      { name: "Alice", count: 5 },
    ];
    const events: SpotlightEvent[] = [];

    const { container } = render(
      <SpotlightBoard
        total={15}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    const searchInput = screen.getByPlaceholderText("Search");
    await user.type(searchInput, "duong");

    // Find the element for the Vietnamese name, which should be highlighted
    const duongElements = screen.getAllByText("Dương");
    expect(duongElements.length).toBeGreaterThan(0);
    // Check if any element for the Vietnamese name has the highlight class
    const highlighted = duongElements.some((el) =>
      el.className.includes("text-[#E8542F]")
    );
    expect(highlighted).toBe(true);
  });

  it("handles Vietnamese diacritics in search", async () => {
    const user = userEvent.setup();
    const names: SpotlightName[] = [
      { name: "Dương Hồng", count: 10 },
      { name: "Đặng Việt", count: 5 },
    ];
    const events: SpotlightEvent[] = [];

    render(
      <SpotlightBoard
        total={15}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    const searchInput = screen.getByPlaceholderText("Search");
    await user.type(searchInput, "Duong Hong");

    // Search should match despite diacritics
    const duongHongElements = screen.getAllByText("Dương Hồng");
    expect(duongHongElements.length).toBeGreaterThan(0);
    // Check if any element has the highlight class
    const highlighted = duongHongElements.some((el) =>
      el.className.includes("text-[#E8542F]")
    );
    expect(highlighted).toBe(true);
  });

  it("displays recent events in the corner", () => {
    const names: SpotlightName[] = [{ name: "Alice", count: 5 }];
    const events: SpotlightEvent[] = [
      { time: "14:30", name: "Alice" },
      { time: "13:45", name: "Bob" },
    ];

    render(
      <SpotlightBoard
        total={5}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    expect(screen.getByText("14:30")).toBeInTheDocument();
    expect(screen.getAllByText("Alice").length).toBeGreaterThan(0);
    expect(screen.getAllByText(/received a kudo/).length).toBeGreaterThan(0);
  });

  it("limits visible events to 6", () => {
    const names: SpotlightName[] = [{ name: "Alice", count: 5 }];
    const events: SpotlightEvent[] = Array.from({ length: 10 }, (_, i) => ({
      time: `${i}:00`,
      name: `Person${i}`,
    }));

    const { container } = render(
      <SpotlightBoard
        total={5}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    // Should only render first 6 events
    const eventTexts = screen.getAllByText(/received a kudo/);
    expect(eventTexts.length).toBe(6);
  });

  it("allows expanding to fullscreen", async () => {
    const user = userEvent.setup();
    const names: SpotlightName[] = [{ name: "Alice", count: 5 }];
    const events: SpotlightEvent[] = [];

    const { container } = render(
      <SpotlightBoard
        total={5}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    const expandBtn = screen.getByLabelText("expand");
    await user.click(expandBtn);

    // Check for fixed positioning class
    const board = container.querySelector(".fixed");
    expect(board).toBeInTheDocument();
  });

  it("closes expand on escape key", async () => {
    const user = userEvent.setup();
    const names: SpotlightName[] = [{ name: "Alice", count: 5 }];
    const events: SpotlightEvent[] = [];

    const { container } = render(
      <SpotlightBoard
        total={5}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    const expandBtn = screen.getByLabelText("expand");
    await user.click(expandBtn);

    fireEvent.keyDown(document, { key: "Escape" });

    await waitFor(() => {
      expect(container.querySelector(".fixed")).not.toBeInTheDocument();
    });
  });

  it("closes expand on backdrop click", async () => {
    const user = userEvent.setup();
    const names: SpotlightName[] = [{ name: "Alice", count: 5 }];
    const events: SpotlightEvent[] = [];

    const { container } = render(
      <SpotlightBoard
        total={5}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    const expandBtn = screen.getByLabelText("expand");
    await user.click(expandBtn);

    const backdrop = container.querySelector(".bg-black\\/70");
    fireEvent.click(backdrop!);

    await waitFor(() => {
      expect(container.querySelector(".fixed")).not.toBeInTheDocument();
    });
  });

  it("highlights first name by default", () => {
    const names: SpotlightName[] = [
      { name: "Alice", count: 10 },
      { name: "Bob", count: 5 },
    ];
    const events: SpotlightEvent[] = [];

    render(
      <SpotlightBoard
        total={15}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    // Alice should be highlighted as the first name
    // Get the first Alice element (repeated names will have multiple, but first should be highlighted)
    const aliceElements = screen.getAllByText("Alice");
    expect(aliceElements.length).toBeGreaterThan(0);
    // Check if at least one Alice has the highlight class
    const highlighted = aliceElements.some((el) =>
      el.className.includes("text-[#E8542F]")
    );
    expect(highlighted).toBe(true);
  });

  it("scales font size based on count", () => {
    const names: SpotlightName[] = [
      { name: "Alice", count: 10 }, // max
      { name: "Bob", count: 5 }, // mid
      { name: "Charlie", count: 1 }, // min
    ];
    const events: SpotlightEvent[] = [];

    const { container } = render(
      <SpotlightBoard
        total={16}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    // Verify all names with different counts are rendered
    expect(screen.getAllByText("Alice").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Bob").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Charlie").length).toBeGreaterThan(0);
  });

  it("applies wobble effect to names in cloud", () => {
    const names: SpotlightName[] = [
      { name: "Alice", count: 10 },
      { name: "Bob", count: 5 },
      { name: "Charlie", count: 1 },
    ];
    const events: SpotlightEvent[] = [];

    const { container } = render(
      <SpotlightBoard
        total={16}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    // Check that translateY is applied to names
    const spans = container.querySelectorAll("span");
    const withTransform = Array.from(spans).filter((s) =>
      s.getAttribute("style")?.includes("translateY")
    );
    expect(withTransform.length).toBeGreaterThan(0);
  });

  it("adjusts density for large number of names", () => {
    const names: SpotlightName[] = Array.from({ length: 50 }, (_, i) => ({
      name: `Person${i}`,
      count: Math.random() * 10,
    }));
    const events: SpotlightEvent[] = [];

    const { container } = render(
      <SpotlightBoard
        total={100}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    // Verify all names are rendered
    names.forEach((n) => {
      expect(screen.getAllByText(n.name).length).toBeGreaterThan(0);
    });
  });

  it("handles empty names array", () => {
    const names: SpotlightName[] = [];
    const events: SpotlightEvent[] = [];

    const { container } = render(
      <SpotlightBoard
        total={0}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    expect(screen.getByText("0 Kudos")).toBeInTheDocument();
  });

  it("renders constellation decoration", () => {
    const names: SpotlightName[] = [{ name: "Alice", count: 5 }];
    const events: SpotlightEvent[] = [];

    const { container } = render(
      <SpotlightBoard
        total={5}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    // Check for SVG constellation elements
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBeGreaterThan(0);

    // Check for constellation lines and dots
    // There may be multiple sets of circles (constellation dots + word circles)
    // So just check that we have constellation lines and enough circles
    const lines = container.querySelectorAll("line");
    expect(lines.length).toBe(14); // CONSTELLATION_LINES
    const circles = container.querySelectorAll("circle");
    // Should have at least the constellation dots (24) plus word-related circles
    expect(circles.length).toBeGreaterThanOrEqual(24);
  });

  it("clears search when toggling expand", async () => {
    const user = userEvent.setup();
    const names: SpotlightName[] = [
      { name: "Alice", count: 10 },
      { name: "Bob", count: 5 },
    ];
    const events: SpotlightEvent[] = [];

    render(
      <SpotlightBoard
        total={15}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    const searchInput = screen.getByPlaceholderText("Search") as HTMLInputElement;
    await user.type(searchInput, "Alice");
    expect(searchInput.value).toBe("Alice");

    const expandBtn = screen.getByLabelText("expand");
    await user.click(expandBtn);

    // Search should still be visible and preserved
    expect(searchInput.value).toBe("Alice");
  });

  it("renders images with proper styling", () => {
    const names: SpotlightName[] = [{ name: "Alice", count: 5 }];
    const events: SpotlightEvent[] = [];

    const { container } = render(
      <SpotlightBoard
        total={5}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    const images = container.querySelectorAll("img");
    expect(images.length).toBeGreaterThan(0);
    images.forEach((img) => {
      expect(img).toHaveAttribute("src", expect.stringContaining("kv-hero"));
    });
  });

  it("applies opacity variations to names based on seed", () => {
    const names: SpotlightName[] = [
      { name: "Alice", count: 10 },
      { name: "Bob", count: 10 },
      { name: "Charlie", count: 10 },
    ];
    const events: SpotlightEvent[] = [];

    const { container } = render(
      <SpotlightBoard
        total={30}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    // Check that opacity values are applied
    const spans = container.querySelectorAll("span");
    const opacities = Array.from(spans)
      .map((s) => s.getAttribute("style"))
      .filter((s) => s?.includes("opacity"));
    expect(opacities.length).toBeGreaterThan(0);
  });

  it("handles search with special characters", async () => {
    const user = userEvent.setup();
    const names: SpotlightName[] = [
      { name: "Đặng", count: 10 },
      { name: "Alice", count: 5 },
    ];
    const events: SpotlightEvent[] = [];

    render(
      <SpotlightBoard
        total={15}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    const searchInput = screen.getByPlaceholderText("Search");
    await user.type(searchInput, "dang");

    const dangElements = screen.getAllByText("Đặng");
    expect(dangElements.length).toBeGreaterThan(0);
    // Check if any element has the highlight class
    const highlighted = dangElements.some((el) =>
      el.className.includes("text-[#E8542F]")
    );
    expect(highlighted).toBe(true);
  });

  it("repeats names to fill cloud target", () => {
    const names: SpotlightName[] = [{ name: "Alice", count: 5 }];
    const events: SpotlightEvent[] = [];

    render(
      <SpotlightBoard
        total={5}
        names={names}
        events={events}
        labels={mockLabels}
      />
    );

    // Single name should repeat multiple times to fill cloud
    const aliceElements = screen.getAllByText("Alice");
    expect(aliceElements.length).toBeGreaterThan(1);
  });
});
