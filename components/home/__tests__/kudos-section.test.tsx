import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import KudosSection from "../kudos-section";

describe("KudosSection", () => {
  const defaultProps = {
    t: {
      label: "Award Category",
      title: "Sun* Kudos",
      subtitle: "Recognition Program",
      description: "Recognize your colleagues for their contributions",
      detail: "Learn More",
    },
  };

  it("renders the section with correct id", () => {
    const { container } = render(<KudosSection {...defaultProps} />);

    const section = container.querySelector("section");
    expect(section).toHaveAttribute("id", "kudos");
  });

  it("renders the label text", () => {
    render(<KudosSection {...defaultProps} />);

    expect(screen.getByText("Award Category")).toBeInTheDocument();
  });

  it("renders the title", () => {
    render(<KudosSection {...defaultProps} />);

    const title = screen.getByRole("heading", { level: 2 });
    expect(title).toHaveTextContent("Sun* Kudos");
  });

  it("renders the subtitle", () => {
    render(<KudosSection {...defaultProps} />);

    expect(screen.getByText("Recognition Program")).toBeInTheDocument();
  });

  it("renders the description", () => {
    render(<KudosSection {...defaultProps} />);

    expect(screen.getByText("Recognize your colleagues for their contributions")).toBeInTheDocument();
  });

  it("renders the detail link", () => {
    render(<KudosSection {...defaultProps} />);

    const link = screen.getByText("Learn More");
    expect(link).toBeInTheDocument();
    expect(link.closest("a")).toHaveAttribute("href", "/kudos");
  });

  it("renders the Kudos logo image", () => {
    render(<KudosSection {...defaultProps} />);

    const logo = screen.getByAltText("Sun* Kudos");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/home/kudos-logo.svg");
  });

  it("renders with background image", () => {
    const { container } = render(<KudosSection {...defaultProps} />);

    const bgDiv = container.querySelector("div[class*='bg-cover']");
    expect(bgDiv).toBeInTheDocument();
    expect(bgDiv?.getAttribute("style")).toContain("kudos-bg.png");
  });

  it("renders with correct link styling", () => {
    render(<KudosSection {...defaultProps} />);

    const link = screen.getByText("Learn More").closest("a");
    expect(link).toHaveClass("bg-[#FFEA9E]");
    expect(link).toHaveClass("text-[#00101A]");
  });

  it("renders label with correct text styling", () => {
    render(<KudosSection {...defaultProps} />);

    const label = screen.getByText("Award Category");
    expect(label.classList.toString()).toContain("text-white/60");
  });

  it("renders title with correct color", () => {
    render(<KudosSection {...defaultProps} />);

    const title = screen.getByRole("heading", { level: 2 });
    expect(title).toHaveClass("text-white");
  });

  it("renders subtitle with gold color", () => {
    render(<KudosSection {...defaultProps} />);

    const subtitle = screen.getByText("Recognition Program");
    expect(subtitle).toHaveClass("text-[#FFEA9E]");
  });

  it("renders description with light text color", () => {
    render(<KudosSection {...defaultProps} />);

    const description = screen.getByText("Recognize your colleagues for their contributions");
    expect(description).toHaveClass("text-white/70");
  });

  it("renders logo with correct dimensions", () => {
    render(<KudosSection {...defaultProps} />);

    const logo = screen.getByAltText("Sun* Kudos");
    expect(logo).toHaveAttribute("width", "383");
    expect(logo).toHaveAttribute("height", "72");
  });

  it("renders section with correct background color", () => {
    const { container } = render(<KudosSection {...defaultProps} />);

    const section = container.querySelector("section");
    expect(section).toHaveClass("bg-[#00101A]");
  });

  it("handles long text content", () => {
    const longDescription = "A".repeat(200);
    const props = {
      t: {
        ...defaultProps.t,
        description: longDescription,
      },
    };

    render(<KudosSection {...props} />);

    expect(screen.getByText(longDescription)).toBeInTheDocument();
  });

  it("renders with scroll margin", () => {
    const { container } = render(<KudosSection {...defaultProps} />);

    const section = container.querySelector("section");
    expect(section).toHaveClass("scroll-mt-24");
  });
});
