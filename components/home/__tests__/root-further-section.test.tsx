import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import RootFurtherSection from "../root-further-section";

describe("RootFurtherSection", () => {
  const defaultProps = {
    t: {
      paragraphs: [
        "First paragraph about the event.",
        "Second paragraph about values.",
        "Third paragraph about participation.",
        "Fourth paragraph about community.",
      ],
      quote: "Success is not the destination, it is the journey.",
      quoteAuthor: "Unknown",
    },
  };

  it("renders the section", () => {
    const { container } = render(<RootFurtherSection {...defaultProps} />);

    const section = container.querySelector("section");
    expect(section).toBeInTheDocument();
  });

  it("renders the wordmark image", () => {
    render(<RootFurtherSection {...defaultProps} />);

    const image = screen.getByAltText("ROOT FURTHER");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "/keyvisual/root-further-wordmark.png");
  });

  it("renders all paragraphs", () => {
    render(<RootFurtherSection {...defaultProps} />);

    expect(screen.getByText("First paragraph about the event.")).toBeInTheDocument();
    expect(screen.getByText("Second paragraph about values.")).toBeInTheDocument();
    expect(screen.getByText("Third paragraph about participation.")).toBeInTheDocument();
    expect(screen.getByText("Fourth paragraph about community.")).toBeInTheDocument();
  });

  it("renders the quote", () => {
    render(<RootFurtherSection {...defaultProps} />);

    expect(screen.getByText("Success is not the destination, it is the journey.")).toBeInTheDocument();
  });

  it("renders the quote author", () => {
    render(<RootFurtherSection {...defaultProps} />);

    expect(screen.getByText("Unknown")).toBeInTheDocument();
  });

  it("renders quote as blockquote element", () => {
    const { container } = render(<RootFurtherSection {...defaultProps} />);

    const blockquote = container.querySelector("blockquote");
    expect(blockquote).toBeInTheDocument();
  });

  it("renders quote with correct styling", () => {
    render(<RootFurtherSection {...defaultProps} />);

    const quote = screen.getByText("Success is not the destination, it is the journey.");
    expect(quote).toHaveClass("text-lg");
    expect(quote).toHaveClass("font-bold");
    expect(quote).toHaveClass("italic");
    expect(quote).toHaveClass("text-white");
  });

  it("renders quote author with correct styling", () => {
    render(<RootFurtherSection {...defaultProps} />);

    const author = screen.getByText("Unknown");
    expect(author).toHaveClass("text-white/60");
  });

  it("renders with correct image dimensions", () => {
    render(<RootFurtherSection {...defaultProps} />);

    const image = screen.getByAltText("ROOT FURTHER");
    expect(image).toHaveAttribute("width", "451");
    expect(image).toHaveAttribute("height", "200");
  });

  it("handles minimal paragraphs (just 3)", () => {
    const props = {
      t: {
        paragraphs: ["Para 1", "Para 2", "Para 3"],
        quote: "Quote",
        quoteAuthor: "Author",
      },
    };

    render(<RootFurtherSection {...props} />);

    expect(screen.getByText("Para 1")).toBeInTheDocument();
    expect(screen.getByText("Para 2")).toBeInTheDocument();
    expect(screen.getByText("Para 3")).toBeInTheDocument();
  });

  it("handles many paragraphs", () => {
    const manyParagraphs = Array.from({ length: 10 }, (_, i) => `Paragraph ${i + 1}`);
    const props = {
      t: {
        paragraphs: manyParagraphs,
        quote: "Quote",
        quoteAuthor: "Author",
      },
    };

    render(<RootFurtherSection {...props} />);

    manyParagraphs.forEach((para) => {
      expect(screen.getByText(para)).toBeInTheDocument();
    });
  });

  it("renders paragraphs with correct styling", () => {
    const { container } = render(<RootFurtherSection {...defaultProps} />);

    const firstPara = screen.getByText("First paragraph about the event.");
    const parentDiv = container.querySelector("[class*='space-y']");
    expect(parentDiv).toHaveClass("text-white/85");
  });

  it("renders with correct section spacing", () => {
    const { container } = render(<RootFurtherSection {...defaultProps} />);

    const section = container.querySelector("section");
    expect(section).toHaveClass("py-16");
  });

  it("renders wordmark image with responsive sizing", () => {
    render(<RootFurtherSection {...defaultProps} />);

    const image = screen.getByAltText("ROOT FURTHER");
    expect(image).toHaveClass("w-[260px]");
    expect(image).toHaveClass("sm:w-[380px]");
    expect(image).toHaveClass("lg:w-[451px]");
  });

  it("groups paragraphs with correct spacing", () => {
    const { container } = render(<RootFurtherSection {...defaultProps} />);

    const spaceContainer = container.querySelector("[class*='space-y']");
    expect(spaceContainer).toBeInTheDocument();
  });

  it("renders extra paragraphs after quote", () => {
    const props = {
      t: {
        paragraphs: ["P1", "P2", "P3", "P4", "P5"],
        quote: "Quote",
        quoteAuthor: "Author",
      },
    };

    render(<RootFurtherSection {...props} />);

    expect(screen.getByText("P4")).toBeInTheDocument();
    expect(screen.getByText("P5")).toBeInTheDocument();
  });

  it("renders with Montserrat font family", () => {
    const { container } = render(<RootFurtherSection {...defaultProps} />);

    const section = container.querySelector("section");
    expect(section?.style.fontFamily).toBe("var(--font-montserrat)");
  });
});
