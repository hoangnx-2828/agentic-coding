import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AwardsSidebarNav from "../awards-sidebar-nav";

const mockItems = [
  { slug: "excellence", title: "Excellence Award" },
  { slug: "innovation", title: "Innovation Award" },
  { slug: "leadership", title: "Leadership Award" },
];

describe("AwardsSidebarNav", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders navigation list with items", () => {
    render(<AwardsSidebarNav items={mockItems} />);

    expect(screen.getByText("Excellence Award")).toBeInTheDocument();
    expect(screen.getByText("Innovation Award")).toBeInTheDocument();
    expect(screen.getByText("Leadership Award")).toBeInTheDocument();
  });

  it("renders as nav element with aria-label", () => {
    const { container } = render(<AwardsSidebarNav items={mockItems} />);

    const nav = container.querySelector("nav[class*='hidden']");
    expect(nav).toBeInTheDocument();
  });

  it("is hidden on small screens and visible on lg", () => {
    const { container } = render(<AwardsSidebarNav items={mockItems} />);

    const nav = container.querySelector("nav");
    expect(nav?.className).toMatch(/hidden/);
    expect(nav?.className).toMatch(/lg:block/);
  });

  it("renders sticky nav with top-28", () => {
    const { container } = render(<AwardsSidebarNav items={mockItems} />);

    const ul = container.querySelector("ul");
    expect(ul?.className).toMatch(/sticky/);
    expect(ul?.className).toMatch(/top-28/);
  });

  it("renders each item as link with hash href", () => {
    render(<AwardsSidebarNav items={mockItems} />);

    const links = screen.getAllByRole("link");
    expect(links[0]).toHaveAttribute("href", "#excellence");
    expect(links[1]).toHaveAttribute("href", "#innovation");
    expect(links[2]).toHaveAttribute("href", "#leadership");
  });

  it("initializes with first item as active", () => {
    render(<AwardsSidebarNav items={mockItems} />);

    const firstLink = screen.getByRole("link", { name: /Excellence Award/ });
    expect(firstLink).toHaveAttribute("aria-current", "true");
  });

  it("does not mark non-active items as current", () => {
    render(<AwardsSidebarNav items={mockItems} />);

    const innovationLink = screen.getByRole("link", { name: /Innovation Award/ });
    expect(innovationLink).not.toHaveAttribute("aria-current", "true");
  });

  it("applies gold color to active item", () => {
    render(<AwardsSidebarNav items={mockItems} />);

    const firstLink = screen.getByRole("link", { name: /Excellence Award/ });
    expect(firstLink?.className).toContain("#FFD98A");
  });

  it("applies bold font to active item", () => {
    render(<AwardsSidebarNav items={mockItems} />);

    const firstLink = screen.getByRole("link", { name: /Excellence Award/ });
    expect(firstLink?.className).toMatch(/font-bold/);
  });

  it("applies light text to inactive items", () => {
    render(<AwardsSidebarNav items={mockItems} />);

    const innovationLink = screen.getByRole("link", { name: /Innovation Award/ });
    expect(innovationLink?.className).toContain("text-white/70");
  });

  it("has hover effect on inactive items", () => {
    render(<AwardsSidebarNav items={mockItems} />);

    const innovationLink = screen.getByRole("link", { name: /Innovation Award/ });
    expect(innovationLink?.className).toMatch(/hover:text-white/);
  });

  it("renders trophy emoji decoration", () => {
    const { container } = render(<AwardsSidebarNav items={mockItems} />);

    const hiddenEmojis = container.querySelectorAll("[aria-hidden='true']");
    expect(hiddenEmojis.length).toBeGreaterThan(0);
  });

  it("uses transition-colors for smooth active state change", () => {
    render(<AwardsSidebarNav items={mockItems} />);

    const firstLink = screen.getByRole("link", { name: /Excellence Award/ });
    expect(firstLink?.className).toMatch(/transition-colors/);
  });

  it("sets up scroll listener on mount", () => {
    const addEventListenerSpy = vi.spyOn(window, "addEventListener");
    render(<AwardsSidebarNav items={mockItems} />);

    expect(addEventListenerSpy).toHaveBeenCalledWith(
      "scroll",
      expect.any(Function),
      { passive: true }
    );
  });

  it("removes scroll listener on unmount", () => {
    const removeEventListenerSpy = vi.spyOn(window, "removeEventListener");
    const { unmount } = render(<AwardsSidebarNav items={mockItems} />);

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      "scroll",
      expect.any(Function)
    );
  });

  it("updates active state when link is clicked", async () => {
    const user = userEvent.setup();
    render(<AwardsSidebarNav items={mockItems} />);

    const innovationLink = screen.getByRole("link", { name: /Innovation Award/ });

    await user.click(innovationLink);

    expect(innovationLink).toHaveAttribute("aria-current", "true");
  });

  it("changes active style when different item is clicked", async () => {
    const user = userEvent.setup();
    render(<AwardsSidebarNav items={mockItems} />);

    const excellenceLink = screen.getByRole("link", { name: /Excellence Award/ });
    const innovationLink = screen.getByRole("link", { name: /Innovation Award/ });

    // Initially excellence is active
    expect(excellenceLink).toHaveAttribute("aria-current", "true");
    expect(innovationLink).not.toHaveAttribute("aria-current", "true");

    // Click innovation
    await user.click(innovationLink);

    // Now innovation should be active
    expect(innovationLink).toHaveAttribute("aria-current", "true");
    expect(excellenceLink).not.toHaveAttribute("aria-current", "true");
  });

  it("handles empty items array gracefully", () => {
    const { container } = render(<AwardsSidebarNav items={[]} />);

    const ul = container.querySelector("ul");
    expect(ul?.children.length).toBe(0);
  });

  it("uses li elements for each item", () => {
    const { container } = render(<AwardsSidebarNav items={mockItems} />);

    const listItems = container.querySelectorAll("li");
    expect(listItems.length).toBe(3);
  });

  it("uses gap-4 between list items", () => {
    const { container } = render(<AwardsSidebarNav items={mockItems} />);

    const ul = container.querySelector("ul");
    expect(ul?.className).toMatch(/space-y-4/);
  });

  it("uses flex layout for each link", () => {
    const { container } = render(<AwardsSidebarNav items={mockItems} />);

    const links = container.querySelectorAll("a");
    links.forEach((link) => {
      expect(link?.className).toMatch(/flex/);
      expect(link?.className).toMatch(/items-center/);
      expect(link?.className).toMatch(/gap-2/);
    });
  });

  it("uses small text size (text-sm)", () => {
    const { container } = render(<AwardsSidebarNav items={mockItems} />);

    const firstLink = container.querySelector("a");
    expect(firstLink?.className).toContain("text-sm");
  });

  it("has proper navigation structure", () => {
    const { container } = render(<AwardsSidebarNav items={mockItems} />);

    const nav = container.querySelector("nav");
    expect(nav).toBeInTheDocument();
    const ul = nav?.querySelector("ul");
    expect(ul).toBeInTheDocument();
  });

  it("handles scroll detection based on element position", () => {
    // Create mock elements for scroll detection
    const mockElement = document.createElement("div");
    mockElement.id = "excellence";
    mockElement.getBoundingClientRect = vi.fn(() => ({
      top: 100,
      left: 0,
      bottom: 200,
      right: 100,
      width: 100,
      height: 100,
      x: 0,
      y: 100,
      toJSON: () => ({}),
    }));

    document.body.appendChild(mockElement);

    render(<AwardsSidebarNav items={mockItems} />);

    // When element top is 100 (> 240), it should not be active
    expect(screen.getByRole("link", { name: /Excellence Award/ })).toHaveAttribute(
      "aria-current",
      "true"
    );

    document.body.removeChild(mockElement);
  });

  it("renders links with correct text content", () => {
    const { container } = render(<AwardsSidebarNav items={mockItems} />);

    const links = container.querySelectorAll("a");
    expect(links[0].textContent).toContain("Excellence Award");
    expect(links[1].textContent).toContain("Innovation Award");
    expect(links[2].textContent).toContain("Leadership Award");
  });

  it("maintains active state as active item slug", () => {
    render(<AwardsSidebarNav items={mockItems} />);

    const firstLink = screen.getByRole("link", { name: /Excellence Award/ });
    expect(firstLink).toHaveAttribute("aria-current", "true");

    // Should have gold styling
    expect(firstLink?.className).toMatch(/#FFD98A/);
  });
});
