import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Avatar, HeroBadge } from "../profile-bits";

vi.mock("@/lib/i18n/dictionaries/rules-content", () => ({
  getRulesContent: (locale?: string) => ({
    heroTiers: [
      {
        range: "0-10 followers",
        desc: "New Hero description",
      },
      {
        range: "11-50 followers",
        desc: "Rising Hero description",
      },
      {
        range: "51-200 followers",
        desc: "Super Hero description",
      },
      {
        range: "200+ followers",
        desc: "Legend Hero description",
      },
    ],
  }),
}));

describe("Avatar", () => {
  it("renders user image when src is provided", () => {
    render(<Avatar name="John Doe" size={64} src="https://example.com/avatar.jpg" />);

    const img = screen.getByAltText("John Doe");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/avatar.jpg");
  });

  it("applies correct width and height styles to image", () => {
    render(<Avatar name="John Doe" size={128} src="https://example.com/avatar.jpg" />);

    const img = screen.getByAltText("John Doe") as HTMLImageElement;
    expect(img.style.width).toBe("128px");
    expect(img.style.height).toBe("128px");
  });

  it("renders initials when no src provided", () => {
    render(<Avatar name="John Doe" size={64} />);

    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("extracts last two words for initials", () => {
    render(<Avatar name="Maria Garcia Lopez" size={64} />);

    expect(screen.getByText("GL")).toBeInTheDocument();
  });

  it("uppercases initials", () => {
    render(<Avatar name="john doe" size={64} />);

    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("handles single name correctly", () => {
    render(<Avatar name="Madonna" size={64} />);

    expect(screen.getByText("M")).toBeInTheDocument();
  });

  it("applies gradient based on name length modulo", () => {
    const { container: container1 } = render(<Avatar name="A" size={64} />);
    const span1 = container1.querySelector("span");

    const { container: container2 } = render(<Avatar name="AB" size={64} />);
    const span2 = container2.querySelector("span");

    // Different gradients should be applied based on name.length % 4
    expect(span1?.className).not.toBe(span2?.className);
  });

  it("applies consistent gradient for same name length", () => {
    const { container: container1 } = render(<Avatar name="John" size={64} />);
    const span1 = container1.querySelector("span");

    const { container: container2 } = render(<Avatar name="Jane" size={64} />);
    const span2 = container2.querySelector("span");

    // Both have 4-letter names, should have same gradient
    expect(span1?.className).toBe(span2?.className);
  });

  it("applies correct size as inline style", () => {
    render(<Avatar name="John Doe" size={100} />);

    const span = screen.getByText("JD").closest("span");
    expect(span).toHaveStyle({ width: "100px", height: "100px" });
  });

  it("sets font size relative to avatar size", () => {
    render(<Avatar name="John Doe" size={100} />);

    const span = screen.getByText("JD").closest("span");
    // fontSize should be size * 0.36
    expect(span).toHaveStyle({ fontSize: "36px" });
  });

  it("uses default size of 40 when not provided", () => {
    render(<Avatar name="John Doe" />);

    const span = screen.getByText("JD").closest("span");
    expect(span).toHaveStyle({ width: "40px", height: "40px" });
  });

  it("renders img with required classes", () => {
    render(<Avatar name="John Doe" size={64} src="https://example.com/avatar.jpg" />);

    const img = screen.getByAltText("John Doe");
    expect(img).toHaveClass("shrink-0");
    expect(img).toHaveClass("rounded-full");
    expect(img).toHaveClass("object-cover");
    expect(img).toHaveClass("ring-2");
    expect(img).toHaveClass("ring-white/20");
  });

  it("renders span with required classes for gradient avatar", () => {
    render(<Avatar name="John Doe" size={64} />);

    const span = screen.getByText("JD");
    expect(span).toHaveClass("flex");
    expect(span).toHaveClass("shrink-0");
    expect(span).toHaveClass("items-center");
    expect(span).toHaveClass("justify-center");
    expect(span).toHaveClass("rounded-full");
    expect(span).toHaveClass("bg-gradient-to-br");
    expect(span).toHaveClass("font-bold");
    expect(span).toHaveClass("text-white");
    expect(span).toHaveClass("ring-2");
    expect(span).toHaveClass("ring-white/20");
  });

  it("prioritizes image src over initials", () => {
    const { rerender } = render(<Avatar name="John Doe" size={64} />);

    expect(screen.getByText("JD")).toBeInTheDocument();
    expect(screen.queryByAltText("John Doe")).not.toBeInTheDocument();

    rerender(<Avatar name="John Doe" size={64} src="https://example.com/avatar.jpg" />);

    expect(screen.queryByText("JD")).not.toBeInTheDocument();
    expect(screen.getByAltText("John Doe")).toBeInTheDocument();
  });

  it("handles names with spaces correctly", () => {
    render(<Avatar name="John Doe" size={64} />);

    // Should still extract initials from split words
    expect(screen.getByText("JD")).toBeInTheDocument();
  });
});

describe("HeroBadge", () => {
  it("renders tier name", () => {
    const { container } = render(<HeroBadge tier="New Hero" />);

    const tierText = container.querySelector("span span");
    expect(tierText?.textContent).toContain("New Hero");
  });

  it("renders with correct styling for New Hero tier", () => {
    const { container } = render(<HeroBadge tier="New Hero" />);

    const badge = container.querySelector("span span");
    const className = badge?.className || "";
    expect(className).toContain("bg-");
    expect(className).toContain("text-");
    expect(className).toContain("ring");
  });

  it("renders with correct styling for Rising Hero tier", () => {
    const { container } = render(<HeroBadge tier="Rising Hero" />);

    const badge = container.querySelector("span span");
    const className = badge?.className || "";
    expect(className).toContain("bg-");
    expect(className).toContain("text-");
  });

  it("renders with correct styling for Super Hero tier", () => {
    const { container } = render(<HeroBadge tier="Super Hero" />);

    const badge = container.querySelector("span span");
    const className = badge?.className || "";
    expect(className).toContain("bg-");
    expect(className).toContain("text-");
  });

  it("renders with correct styling for Legend Hero tier", () => {
    const { container } = render(<HeroBadge tier="Legend Hero" />);

    const badge = container.querySelector("span span");
    const className = badge?.className || "";
    expect(className).toContain("bg-gradient-to-r");
  });

  it("renders tooltip with tier info on hover", async () => {
    render(<HeroBadge tier="New Hero" />);

    const tooltip = screen.getByRole("tooltip");
    expect(tooltip).toBeInTheDocument();
    expect(tooltip).toHaveTextContent("0-10 followers");
    expect(tooltip).toHaveTextContent("New Hero description");
  });

  it("renders star icon in badge", () => {
    const { container } = render(<HeroBadge tier="New Hero" />);

    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("width", "11");
    expect(svg).toHaveAttribute("height", "11");
  });

  it("uses default locale 'vi' when not provided", () => {
    const { container } = render(<HeroBadge tier="New Hero" />);

    // Should render without error - the mock provides content for 'vi'
    const tooltip = screen.getByRole("tooltip");
    expect(tooltip).toBeInTheDocument();
  });

  it("accepts custom locale", () => {
    const { container } = render(<HeroBadge tier="New Hero" locale="en" />);

    const tooltip = screen.getByRole("tooltip");
    expect(tooltip).toBeInTheDocument();
  });

  it("renders tooltip with ring styling", () => {
    const { container } = render(<HeroBadge tier="New Hero" />);

    const tooltip = screen.getByRole("tooltip");
    expect(tooltip).toHaveClass("ring-1");
    expect(tooltip).toHaveClass("ring-white/10");
  });

  it("tooltip is initially invisible and becomes visible on hover", () => {
    const { container } = render(<HeroBadge tier="New Hero" />);

    const tooltip = screen.getByRole("tooltip");
    expect(tooltip).toHaveClass("invisible");
    expect(tooltip).toHaveClass("opacity-0");
    expect(tooltip).toHaveClass("group-hover:visible");
    expect(tooltip).toHaveClass("group-hover:opacity-100");
  });

  it("renders all badge styles consistently across tiers", () => {
    const tiers: Array<"New Hero" | "Rising Hero" | "Super Hero" | "Legend Hero"> = [
      "New Hero",
      "Rising Hero",
      "Super Hero",
      "Legend Hero",
    ];

    tiers.forEach((tier) => {
      const { container } = render(<HeroBadge tier={tier} />);

      const badge = container.querySelector("span span");
      expect(badge).toHaveClass("inline-flex");
      expect(badge).toHaveClass("items-center");
      expect(badge).toHaveClass("gap-1");
      expect(badge).toHaveClass("rounded-full");
      expect(badge).toHaveClass("px-3");
      expect(badge).toHaveClass("py-0.5");
      expect(badge).toHaveClass("text-[13px]");
      expect(badge).toHaveClass("font-bold");
      expect(badge).toHaveClass("ring-1");
    });
  });

  it("renders badge with correct font sizing", () => {
    const { container } = render(<HeroBadge tier="New Hero" />);

    const badge = container.querySelector("span span");
    expect(badge?.className).toContain("text-[13px]");
  });
});
