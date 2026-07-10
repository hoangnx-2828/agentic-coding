import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import AwardsSection from "../awards-section";

vi.mock("@/lib/awards/awards-data", () => ({
  AWARDS: [
    { id: 1, slug: "innovation", title: "Innovation" },
    { id: 2, slug: "leadership", title: "Leadership" },
    { id: 3, slug: "teamwork", title: "Teamwork" },
  ],
}));

vi.mock("../award-card", () => ({
  default: ({ award, locale, detailLabel }: any) => (
    <div data-testid={`award-card-${award.id}`}>
      {award.title} ({locale}) - {detailLabel}
    </div>
  ),
}));

describe("AwardsSection", () => {
  const defaultProps = {
    locale: "en" as const,
    t: {
      caption: "Sun* Awards",
      title: "Award Categories",
      detail: "Learn More",
    },
  };

  it("renders the awards section with correct id", () => {
    const { container } = render(<AwardsSection {...defaultProps} />);

    const section = container.querySelector("section");
    expect(section).toHaveAttribute("id", "awards");
  });

  it("renders the caption", () => {
    render(<AwardsSection {...defaultProps} />);

    expect(screen.getByText("Sun* Awards")).toBeInTheDocument();
  });

  it("renders the title", () => {
    render(<AwardsSection {...defaultProps} />);

    const title = screen.getByRole("heading", { level: 2 });
    expect(title).toHaveTextContent("Award Categories");
  });

  it("renders all award cards", () => {
    render(<AwardsSection {...defaultProps} />);

    expect(screen.getByTestId("award-card-1")).toBeInTheDocument();
    expect(screen.getByTestId("award-card-2")).toBeInTheDocument();
    expect(screen.getByTestId("award-card-3")).toBeInTheDocument();
  });

  it("passes correct locale to award cards", () => {
    render(<AwardsSection {...defaultProps} />);

    expect(screen.getByText(/Innovation \(en\)/)).toBeInTheDocument();
    expect(screen.getByText(/Leadership \(en\)/)).toBeInTheDocument();
  });

  it("passes correct detail label to award cards", () => {
    render(<AwardsSection {...defaultProps} />);

    const detailLabels = screen.getAllByText(/Learn More/);
    expect(detailLabels.length).toBeGreaterThan(0);
  });

  it("renders section with correct styling", () => {
    const { container } = render(<AwardsSection {...defaultProps} />);

    const section = container.querySelector("section");
    expect(section).toHaveClass("bg-[#00101A]");
    expect(section).toHaveClass("scroll-mt-24");
  });

  it("renders title with gold color", () => {
    render(<AwardsSection {...defaultProps} />);

    const title = screen.getByRole("heading", { level: 2 });
    expect(title).toHaveClass("text-[#FFEA9E]");
  });

  it("renders caption with subtle color", () => {
    render(<AwardsSection {...defaultProps} />);

    const caption = screen.getByText("Sun* Awards");
    expect(caption).toHaveClass("text-white/50");
  });

  it("renders title with border divider", () => {
    render(<AwardsSection {...defaultProps} />);

    const title = screen.getByRole("heading", { level: 2 });
    expect(title).toHaveClass("border-t");
    expect(title).toHaveClass("border-white/10");
  });

  it("renders awards grid with correct layout", () => {
    const { container } = render(<AwardsSection {...defaultProps} />);

    const grid = container.querySelector("[class*='grid-cols']");
    expect(grid).toHaveClass("grid-cols-1");
    expect(grid).toHaveClass("sm:grid-cols-2");
    expect(grid).toHaveClass("lg:grid-cols-3");
  });

  it("renders awards grid with correct gaps", () => {
    const { container } = render(<AwardsSection {...defaultProps} />);

    const grid = container.querySelector("[class*='gap-x']");
    expect(grid).toHaveClass("gap-x-8");
    expect(grid).toHaveClass("gap-y-12");
  });

  it("works with different locales", () => {
    const props = {
      ...defaultProps,
      locale: "vi" as const,
    };

    render(<AwardsSection {...props} />);

    expect(screen.getByText(/Innovation \(vi\)/)).toBeInTheDocument();
  });

  it("renders section with correct padding", () => {
    const { container } = render(<AwardsSection {...defaultProps} />);

    const section = container.querySelector("section");
    expect(section).toHaveClass("px-6");
    expect(section).toHaveClass("py-16");
  });

  it("renders with Montserrat font family", () => {
    const { container } = render(<AwardsSection {...defaultProps} />);

    const section = container.querySelector("section");
    expect(section?.style.fontFamily).toBe("var(--font-montserrat)");
  });

  it("renders title with responsive text sizes", () => {
    render(<AwardsSection {...defaultProps} />);

    const title = screen.getByRole("heading", { level: 2 });
    expect(title).toHaveClass("text-3xl");
    expect(title).toHaveClass("sm:text-4xl");
  });

  it("has correct scroll margin", () => {
    const { container } = render(<AwardsSection {...defaultProps} />);

    const section = container.querySelector("section");
    expect(section).toHaveClass("scroll-mt-24");
  });
});
