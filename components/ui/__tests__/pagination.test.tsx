import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Pagination from "../pagination";

const mockHrefFor = (page: number) => `/page/${page}`;

describe("Pagination", () => {
  it("renders nothing when totalPages <= 1", () => {
    const { container } = render(
      <Pagination page={1} totalPages={1} hrefFor={mockHrefFor} />
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders navigation when totalPages > 1", () => {
    const { container } = render(
      <Pagination page={1} totalPages={5} hrefFor={mockHrefFor} />
    );
    const nav = container.querySelector("nav");
    expect(nav).toBeInTheDocument();
  });

  it("renders previous page link when not on first page", () => {
    render(
      <Pagination page={2} totalPages={5} hrefFor={mockHrefFor} />
    );
    const prevLink = screen.getByRole("link", { name: /Previous page/ });
    expect(prevLink).toBeInTheDocument();
    expect(prevLink).toHaveAttribute("href", "/page/1");
  });

  it("disables previous button on first page", () => {
    const { container } = render(
      <Pagination page={1} totalPages={5} hrefFor={mockHrefFor} />
    );
    const prevButton = container.querySelector("span[aria-disabled]");
    expect(prevButton).toBeInTheDocument();
    expect(prevButton?.textContent?.trim()).toBe("‹");
  });

  it("renders next page link when not on last page", () => {
    render(
      <Pagination page={1} totalPages={5} hrefFor={mockHrefFor} />
    );
    const nextLink = screen.getByRole("link", { name: /Next page/ });
    expect(nextLink).toBeInTheDocument();
    expect(nextLink).toHaveAttribute("href", "/page/2");
  });

  it("disables next button on last page", () => {
    const { container } = render(
      <Pagination page={5} totalPages={5} hrefFor={mockHrefFor} />
    );
    const allSpans = container.querySelectorAll("span[aria-disabled]");
    const nextButton = Array.from(allSpans).find(s => s.textContent?.includes("›"));
    expect(nextButton).toBeInTheDocument();
  });

  it("renders numbered page links", () => {
    render(
      <Pagination page={2} totalPages={5} hrefFor={mockHrefFor} />
    );
    const links = screen.getAllByRole("link");
    // Should have: prev, page 1, page 2 (current), page 3, ellipsis, page 5, next
    expect(links.length).toBeGreaterThan(2);
  });

  it("marks current page with aria-current=page", () => {
    render(
      <Pagination page={3} totalPages={5} hrefFor={mockHrefFor} />
    );
    const links = screen.getAllByRole("link");
    const currentLink = links.find(link => link.getAttribute("aria-current") === "page");
    expect(currentLink).toHaveAttribute("href", "/page/3");
  });

  it("renders ellipsis for gap in page numbers", () => {
    const { container } = render(
      <Pagination page={1} totalPages={10} hrefFor={mockHrefFor} />
    );
    const spans = container.querySelectorAll("span");
    const ellipsis = Array.from(spans).find(s => s.textContent?.trim() === "…");
    expect(ellipsis).toBeInTheDocument();
  });

  it("always shows page 1", () => {
    render(
      <Pagination page={8} totalPages={10} hrefFor={mockHrefFor} />
    );
    const links = screen.getAllByRole("link");
    const page1 = links.find(link => link.textContent === "1");
    expect(page1).toBeInTheDocument();
    expect(page1).toHaveAttribute("href", "/page/1");
  });

  it("always shows last page", () => {
    render(
      <Pagination page={1} totalPages={10} hrefFor={mockHrefFor} />
    );
    const links = screen.getAllByRole("link");
    const lastPage = links.find(link => link.textContent === "10");
    expect(lastPage).toBeInTheDocument();
    expect(lastPage).toHaveAttribute("href", "/page/10");
  });

  it("shows current page and adjacent pages", () => {
    render(
      <Pagination page={5} totalPages={10} hrefFor={mockHrefFor} />
    );
    const links = screen.getAllByRole("link");
    const pages = links
      .filter(link => !link.getAttribute("aria-label"))
      .map(link => link.textContent)
      .filter(text => text && !text.includes("‹") && !text.includes("›"));

    expect(pages).toContain("4");
    expect(pages).toContain("5");
    expect(pages).toContain("6");
  });

  it("uses custom hrefFor function", () => {
    const customHref = (page: number) => `?p=${page}`;
    render(
      <Pagination page={1} totalPages={3} hrefFor={customHref} />
    );
    const links = screen.getAllByRole("link");
    expect(links[1]).toHaveAttribute("href", "?p=2");
  });

  it("renders with navigation styling", () => {
    const { container } = render(
      <Pagination page={1} totalPages={5} hrefFor={mockHrefFor} />
    );
    const nav = container.querySelector("nav");
    expect(nav?.className).toMatch(/flex/);
    expect(nav?.className).toMatch(/justify-center/);
    expect(nav?.className).toMatch(/gap-2/);
  });

  it("uses Montserrat font family", () => {
    const { container } = render(
      <Pagination page={1} totalPages={5} hrefFor={mockHrefFor} />
    );
    const nav = container.querySelector("nav");
    expect(nav?.style.fontFamily).toBe("var(--font-montserrat)");
  });

  it("current page has gold background", () => {
    render(
      <Pagination page={2} totalPages={5} hrefFor={mockHrefFor} />
    );
    const links = screen.getAllByRole("link");
    const currentLink = links.find(link => link.getAttribute("aria-current") === "page");
    expect(currentLink?.className).toMatch(/#FCE38A/);
    expect(currentLink?.className).toMatch(/#00101A/);
  });

  it("non-current page links have light text", () => {
    render(
      <Pagination page={3} totalPages={5} hrefFor={mockHrefFor} />
    );
    const links = screen.getAllByRole("link");
    const nonCurrentLink = links.find(
      link => link.getAttribute("aria-current") !== "page" && link.textContent === "1"
    );
    expect(nonCurrentLink?.className).toContain("text-white/70");
  });

  it("non-current links have hover effect", () => {
    render(
      <Pagination page={3} totalPages={5} hrefFor={mockHrefFor} />
    );
    const links = screen.getAllByRole("link");
    const nonCurrentLink = links.find(
      link => link.getAttribute("aria-current") !== "page" && link.textContent === "1"
    );
    expect(nonCurrentLink?.className).toMatch(/hover:bg-white\/10/);
  });

  it("disabled buttons have cursor-not-allowed", () => {
    const { container } = render(
      <Pagination page={1} totalPages={5} hrefFor={mockHrefFor} />
    );
    const spans = container.querySelectorAll("span[aria-disabled]");
    spans.forEach(span => {
      expect(span.className).toMatch(/cursor-not-allowed/);
    });
  });

  it("disabled buttons have faded text", () => {
    const { container } = render(
      <Pagination page={1} totalPages={5} hrefFor={mockHrefFor} />
    );
    const spans = container.querySelectorAll("span[aria-disabled]");
    spans.forEach(span => {
      expect(span.className).toContain("text-white/25");
    });
  });

  it("ellipsis has light gray color", () => {
    const { container } = render(
      <Pagination page={1} totalPages={10} hrefFor={mockHrefFor} />
    );
    const spans = container.querySelectorAll("span");
    const ellipsis = Array.from(spans).find(s => s.textContent?.trim() === "…");
    expect(ellipsis?.className).toContain("text-white/40");
  });

  it("handles two-page pagination", () => {
    render(
      <Pagination page={1} totalPages={2} hrefFor={mockHrefFor} />
    );
    const links = screen.getAllByRole("link");
    // Should have: prev (disabled), page 1, page 2, next
    expect(links.length).toBeGreaterThanOrEqual(2);
  });

  it("handles single digit pages", () => {
    render(
      <Pagination page={1} totalPages={5} hrefFor={mockHrefFor} />
    );
    const links = screen.getAllByRole("link");
    expect(links.find(link => link.textContent === "1")).toBeInTheDocument();
    expect(links.find(link => link.textContent === "5")).toBeInTheDocument();
  });

  it("handles large page numbers", () => {
    render(
      <Pagination page={50} totalPages={100} hrefFor={mockHrefFor} />
    );
    const links = screen.getAllByRole("link");
    const page50 = links.find(link => link.getAttribute("aria-current") === "page");
    expect(page50).toHaveAttribute("href", "/page/50");
  });

  it("previous/next links have correct labels", () => {
    render(
      <Pagination page={3} totalPages={5} hrefFor={mockHrefFor} />
    );
    const prevLink = screen.getByRole("link", { name: /Previous page/ });
    const nextLink = screen.getByRole("link", { name: /Next page/ });
    expect(prevLink).toBeInTheDocument();
    expect(nextLink).toBeInTheDocument();
  });

  it("all page links are accessible via href", () => {
    const { container } = render(
      <Pagination page={2} totalPages={5} hrefFor={mockHrefFor} />
    );
    const links = container.querySelectorAll("a[href]");
    links.forEach(link => {
      expect(link.getAttribute("href")).toBeTruthy();
    });
  });

  it("nav has aria-label for pagination", () => {
    const { container } = render(
      <Pagination page={1} totalPages={5} hrefFor={mockHrefFor} />
    );
    const nav = container.querySelector("nav");
    expect(nav).toHaveAttribute("aria-label");
  });
});
