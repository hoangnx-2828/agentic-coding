import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import AwardCard from "../award-card";

vi.mock("@/lib/awards/awards-data", () => ({
  awardDescription: (award: any, locale: string) => `Description for ${award.title} in ${locale}`,
}));

describe("AwardCard", () => {
  const defaultProps = {
    award: {
      id: 1,
      slug: "innovation",
      title: "Innovation Award",
    },
    locale: "en" as const,
    detailLabel: "View Details",
  };

  it("renders the award card", () => {
    render(<AwardCard {...defaultProps} />);

    expect(screen.getByText("Innovation Award")).toBeInTheDocument();
  });

  it("renders the award title", () => {
    render(<AwardCard {...defaultProps} />);

    const title = screen.getByRole("heading", { level: 3 });
    expect(title).toHaveTextContent("Innovation Award");
  });

  it("renders the award orb image", () => {
    render(<AwardCard {...defaultProps} />);

    const image = screen.getByAltText("Innovation Award");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "/awards/orb-innovation.png");
  });

  it("renders the description", () => {
    render(<AwardCard {...defaultProps} />);

    expect(screen.getByText(/Description for Innovation Award in en/)).toBeInTheDocument();
  });

  it("renders the detail link", () => {
    render(<AwardCard {...defaultProps} />);

    const links = screen.getAllByText("View Details");
    expect(links.length).toBeGreaterThan(0);
  });

  it("links to the correct award details page", () => {
    render(<AwardCard {...defaultProps} />);

    const links = screen.getAllByText("View Details");
    const detailLink = links[0].closest("a");
    expect(detailLink).toHaveAttribute("href", "/awards#innovation");
  });

  it("renders with correct image dimensions", () => {
    render(<AwardCard {...defaultProps} />);

    const image = screen.getByAltText("Innovation Award");
    expect(image).toHaveAttribute("width", "360");
    expect(image).toHaveAttribute("height", "392");
  });

  it("renders with correct title styling", () => {
    render(<AwardCard {...defaultProps} />);

    const title = screen.getByRole("heading", { level: 3 });
    expect(title).toHaveClass("text-lg");
    expect(title).toHaveClass("font-bold");
    expect(title).toHaveClass("text-white");
  });

  it("renders with correct description styling", () => {
    render(<AwardCard {...defaultProps} />);

    const description = screen.getByText(/Description for Innovation Award/);
    expect(description).toHaveClass("text-white/60");
  });

  it("renders the image with full width", () => {
    render(<AwardCard {...defaultProps} />);

    const image = screen.getByAltText("Innovation Award");
    expect(image).toHaveClass("w-full");
  });

  it("clamps description to 2 lines", () => {
    render(<AwardCard {...defaultProps} />);

    const description = screen.getByText(/Description for Innovation Award/);
    expect(description).toHaveClass("line-clamp-2");
  });

  it("renders with group hover effects", () => {
    const { container } = render(<AwardCard {...defaultProps} />);

    const group = container.firstChild;
    expect(group).toHaveClass("group");
  });

  it("renders detail link with correct styling", () => {
    render(<AwardCard {...defaultProps} />);

    const links = screen.getAllByText("View Details");
    const detailLink = links[0];
    expect(detailLink).toHaveClass("text-white/80");
    expect(detailLink).toHaveClass("hover:text-white");
  });

  it("works with different locales", () => {
    const props = {
      ...defaultProps,
      locale: "vi" as const,
    };

    render(<AwardCard {...props} />);

    expect(screen.getByText(/Description for Innovation Award in vi/)).toBeInTheDocument();
  });

  it("renders image with full width class", () => {
    render(<AwardCard {...defaultProps} />);

    const image = screen.getByAltText("Innovation Award");
    expect(image).toHaveClass("w-full");
  });

  it("renders with correct award slug in link", () => {
    const props = {
      ...defaultProps,
      award: {
        ...defaultProps.award,
        slug: "leadership",
      },
    };

    render(<AwardCard {...props} />);

    const links = screen.getAllByText("View Details");
    const detailLink = links[0].closest("a");
    expect(detailLink).toHaveAttribute("href", "/awards#leadership");
  });

  it("has accessible link structure", () => {
    render(<AwardCard {...defaultProps} />);

    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThanOrEqual(2); // image link and detail link
  });
});
