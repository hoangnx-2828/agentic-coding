import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import KudosPagination from "../kudos-pagination";

describe("KudosPagination", () => {
  it("returns null when totalPages <= 1", () => {
    const { container } = render(<KudosPagination page={1} totalPages={1} />);
    expect(container.firstChild).toBeNull();
  });

  it("returns null when totalPages is 0", () => {
    const { container } = render(<KudosPagination page={1} totalPages={0} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders nav with aria-label", () => {
    render(<KudosPagination page={1} totalPages={2} />);
    expect(screen.getByRole("navigation", { name: "Kudos pages" })).toBeInTheDocument();
  });

  it("shows disabled prev button on first page", () => {
    const { container } = render(<KudosPagination page={1} totalPages={5} />);
    const prevButton = container.querySelector("[aria-disabled][aria-label='Previous page']") ||
                       container.querySelector("nav span[aria-disabled]");
    expect(prevButton?.tagName).toBe("SPAN");
    expect(prevButton).toHaveAttribute("aria-disabled");
  });

  it("shows enabled prev button on non-first page", () => {
    render(<KudosPagination page={2} totalPages={5} />);
    const prevButton = screen.getByLabelText("Previous page");
    expect(prevButton.tagName).toBe("A");
    // When going to page 1, the page param is omitted (hrefFor only includes page if p > 1)
    expect(prevButton).toHaveAttribute("href", "/kudos#recent");
  });

  it("shows disabled next button on last page", () => {
    const { container } = render(<KudosPagination page={5} totalPages={5} />);
    const nextButton = container.querySelector("[aria-disabled][aria-label='Next page']") ||
                       Array.from(container.querySelectorAll("nav span[aria-disabled]")).pop();
    expect(nextButton?.tagName).toBe("SPAN");
    expect(nextButton).toHaveAttribute("aria-disabled");
  });

  it("shows enabled next button on non-last page", () => {
    render(<KudosPagination page={4} totalPages={5} />);
    const nextButton = screen.getByLabelText("Next page");
    expect(nextButton.tagName).toBe("A");
    expect(nextButton).toHaveAttribute("href", "/kudos?page=5#recent");
  });

  it("marks current page with aria-current", () => {
    render(<KudosPagination page={2} totalPages={5} />);
    const currentPageLink = screen.getByRole("link", { current: "page" });
    expect(currentPageLink).toHaveTextContent("2");
  });

  it("builds correct href with tag filter", () => {
    render(<KudosPagination page={1} totalPages={5} tag="achievement" />);
    const link = screen.getByRole("link", { name: "Next page" });
    expect(link).toHaveAttribute("href", "/kudos?tag=achievement&page=2#recent");
  });

  it("builds correct href with dep filter", () => {
    render(<KudosPagination page={1} totalPages={5} dep="Engineering" />);
    const link = screen.getByRole("link", { name: "Next page" });
    expect(link).toHaveAttribute("href", "/kudos?dep=Engineering&page=2#recent");
  });

  it("builds correct href with both tag and dep filters", () => {
    render(<KudosPagination page={1} totalPages={5} tag="achievement" dep="Engineering" />);
    const link = screen.getByRole("link", { name: "Next page" });
    expect(link).toHaveAttribute("href", "/kudos?tag=achievement&dep=Engineering&page=2#recent");
  });

  it("omits page param when page=1", () => {
    render(<KudosPagination page={1} totalPages={5} />);
    const link = screen.getByRole("link", { name: "Next page" });
    expect(link).toHaveAttribute("href", "/kudos?page=2#recent");
  });

  it("includes page param when page>1", () => {
    render(<KudosPagination page={3} totalPages={5} />);
    const prevLink = screen.getByRole("link", { name: "Previous page" });
    expect(prevLink).toHaveAttribute("href", "/kudos?page=2#recent");
  });

  it("renders all visible page numbers for 5 pages on page 3", () => {
    render(<KudosPagination page={3} totalPages={5} />);
    expect(screen.getByRole("link", { current: "page" })).toHaveTextContent("3");
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("renders ellipsis for large page gaps", () => {
    render(<KudosPagination page={1} totalPages={10} />);
    const ellipsis = screen.getByText("…");
    expect(ellipsis).toBeInTheDocument();
  });

  it("renders compact pagination: 1 … 8 9 (current) 10 … 20 for page 9 of 20", () => {
    render(<KudosPagination page={9} totalPages={20} />);
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("8")).toBeInTheDocument();
    expect(screen.getByRole("link", { current: "page" })).toHaveTextContent("9");
    expect(screen.getByText("10")).toBeInTheDocument();
    expect(screen.getByText("20")).toBeInTheDocument();
  });

  it("handles two-page navigation correctly", () => {
    render(<KudosPagination page={1} totalPages={2} />);
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Next page" })).toHaveAttribute("href", "/kudos?page=2#recent");
  });

  it("preserves filters when navigating between pages", () => {
    render(<KudosPagination page={2} totalPages={5} tag="leadership" dep="Sales" />);
    const nextLink = screen.getByRole("link", { name: "Next page" });
    expect(nextLink).toHaveAttribute("href", "/kudos?tag=leadership&dep=Sales&page=3#recent");

    const prevLink = screen.getByRole("link", { name: "Previous page" });
    expect(prevLink).toHaveAttribute("href", "/kudos?tag=leadership&dep=Sales#recent");
  });

  it("always includes #recent anchor in href", () => {
    render(<KudosPagination page={1} totalPages={5} />);
    const link = screen.getByRole("link", { name: "Next page" });
    expect(link.getAttribute("href")).toContain("#recent");
  });

  it("renders links without href attributes as spans for disabled buttons", () => {
    const { container } = render(<KudosPagination page={1} totalPages={2} />);
    const prevButton = container.querySelector("nav span[aria-disabled]");
    expect(prevButton?.tagName).toBe("SPAN");
    expect(prevButton).not.toHaveAttribute("href");
  });

  it("handles single page scenario gracefully", () => {
    const { container } = render(<KudosPagination page={1} totalPages={1} />);
    expect(container.firstChild).toBeNull();
  });
});
