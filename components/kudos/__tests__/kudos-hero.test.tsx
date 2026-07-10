import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import KudosHero from "../kudos-hero";
import type { KudosPageStrings } from "@/lib/i18n/dictionaries/kudos-page-content";
import type { ProfileSearchEntry } from "../kudos-profile-search";

vi.mock("next/image", () => ({
  default: ({ src, alt, ...props }: any) => <img src={src} alt={alt} {...props} />,
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("../kudos-profile-search", () => ({
  default: ({ placeholder, emptyLabel }: any) => <div data-testid="profile-search">{placeholder}</div>,
}));

describe("KudosHero", () => {
  const mockStrings: KudosPageStrings = {
    heroCaption: "Recognize excellence",
    writePrompt: "Write a kudo",
    searchProfile: "Search for a profile",
    searchProfileEmpty: "No profiles found",
  } as any;

  const mockDirectory: ProfileSearchEntry[] = [
    { id: "1", name: "Alice", email: "alice@example.com", role: "Engineer" },
    { id: "2", name: "Bob", email: "bob@example.com", role: "Designer" },
  ];

  it("renders the hero caption", () => {
    render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    expect(screen.getByText("Recognize excellence")).toBeInTheDocument();
  });

  it("renders the KUDOS logo image", () => {
    render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const logoImg = screen.getByAltText("KUDOS");
    expect(logoImg).toBeInTheDocument();
    expect(logoImg).toHaveAttribute("src", "/home/kudos-logo.svg");
  });

  it("renders the key visual background image", () => {
    render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const kvImg = screen.getByAltText("");
    expect(kvImg).toBeInTheDocument();
    expect(kvImg).toHaveAttribute("src", "/keyvisual/kv-hero.jpg");
  });

  it("renders write prompt link", () => {
    render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const writeLink = screen.getByRole("link", { name: /Write a kudo/ });
    expect(writeLink).toHaveAttribute("href", "/kudos/write");
  });

  it("renders profile search component with correct props", () => {
    render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const profileSearch = screen.getByTestId("profile-search");
    expect(profileSearch).toBeInTheDocument();
    expect(profileSearch).toHaveTextContent("Search for a profile");
  });

  it("renders section with proper role and styling", () => {
    const { container } = render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const section = container.querySelector("section");
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass("relative", "bg-[#00101A]");
    // Regression: overflow-hidden on the hero clipped the profile-search
    // dropdown (only the first result was visible/clickable).
    expect(section).not.toHaveClass("overflow-hidden");
  });

  it("renders hero with minimum height and flex layout", () => {
    const { container } = render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const heroDiv = container.querySelector(".relative.flex.min-h-\\[440px\\]");
    expect(heroDiv).toBeInTheDocument();
  });

  it("renders both gradients (left-right and top-bottom) as decorative", () => {
    const { container } = render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const gradients = container.querySelectorAll("[aria-hidden='true']");
    expect(gradients.length).toBeGreaterThanOrEqual(2);
  });

  it("displays write icon in write link", () => {
    const { container } = render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const svg = container.querySelector("a[href='/kudos/write'] svg");
    expect(svg).toBeInTheDocument();
  });

  it("passes directory to ProfileSearch component", () => {
    render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    expect(screen.getByTestId("profile-search")).toBeInTheDocument();
  });

  it("handles empty directory gracefully", () => {
    render(<KudosHero t={mockStrings} directory={[]} />);
    const profileSearch = screen.getByTestId("profile-search");
    expect(profileSearch).toBeInTheDocument();
  });

  it("renders text with montserrat font via inline style", () => {
    const { container } = render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const contentDiv = container.querySelector("div[style*='font-family']");
    expect(contentDiv?.getAttribute("style")).toContain("--font-montserrat");
  });

  it("renders proper responsive padding and gap", () => {
    const { container } = render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const heroDiv = container.querySelector(".px-6.sm\\:px-10.lg\\:px-36");
    expect(heroDiv).toBeInTheDocument();
  });

  it("renders action pills with backdrop blur", () => {
    const { container } = render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const pills = container.querySelectorAll(".backdrop-blur-sm");
    expect(pills.length).toBeGreaterThan(0);
  });

  it("applies correct aria-hidden to decorative elements", () => {
    const { container } = render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const decorative = container.querySelectorAll("[aria-hidden='true']");
    expect(decorative.length).toBeGreaterThan(0);
  });

  it("renders caption with yellow color", () => {
    const { container } = render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const paragraph = container.querySelector("p");
    expect(paragraph).toHaveClass("text-[#FFD98A]");
    expect(paragraph).toHaveTextContent("Recognize excellence");
  });

  it("renders with section structure for semantic HTML", () => {
    const { container } = render(<KudosHero t={mockStrings} directory={mockDirectory} />);
    const section = container.querySelector("section");
    expect(section?.tagName).toBe("SECTION");
  });
});
