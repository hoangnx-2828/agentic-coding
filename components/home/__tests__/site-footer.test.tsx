import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import SiteFooter from "../site-footer";

vi.mock("../footer-nav", () => ({
  default: ({ links }: any) => (
    <nav>
      {links.map((l: any) => (
        <a key={l.href} href={l.href}>
          {l.label}
        </a>
      ))}
    </nav>
  ),
}));

describe("SiteFooter", () => {
  const defaultProps = {
    t: {
      nav: {
        about: "About",
        awards: "Awards",
        kudos: "Kudos",
        standards: "Standards",
      },
      footer: {
        copyright: "© 2025 Sun*. All rights reserved.",
      },
    },
  };

  it("renders the footer", () => {
    render(<SiteFooter {...defaultProps} />);

    const footer = screen.getByRole("contentinfo");
    expect(footer).toBeInTheDocument();
  });

  it("renders the logo link", () => {
    render(<SiteFooter {...defaultProps} />);

    const logoLinks = screen.getAllByLabelText("Sun* Annual Awards 2025");
    expect(logoLinks.length).toBeGreaterThan(0);
  });

  it("renders the logo image", () => {
    render(<SiteFooter {...defaultProps} />);

    const logo = screen.getByAltText("Sun* Annual Awards 2025");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/login/logo.png");
  });

  it("renders navigation links", () => {
    render(<SiteFooter {...defaultProps} />);

    expect(screen.getByText("About")).toBeInTheDocument();
    expect(screen.getByText("Awards")).toBeInTheDocument();
    expect(screen.getByText("Kudos")).toBeInTheDocument();
  });

  it("renders About link with correct href", () => {
    render(<SiteFooter {...defaultProps} />);

    const aboutLink = screen.getByText("About").closest("a");
    expect(aboutLink).toHaveAttribute("href", "/");
  });

  it("renders Awards link with correct href", () => {
    render(<SiteFooter {...defaultProps} />);

    const awardsLink = screen.getByText("Awards").closest("a");
    expect(awardsLink).toHaveAttribute("href", "/awards");
  });

  it("renders Kudos link with correct href", () => {
    render(<SiteFooter {...defaultProps} />);

    const kudosLink = screen.getByText("Kudos").closest("a");
    expect(kudosLink).toHaveAttribute("href", "/kudos");
  });

  it("renders the standards title via the footer nav", () => {
    render(<SiteFooter {...defaultProps} />);

    expect(screen.getByText("Standards").closest("a")).toHaveAttribute("href", "/standards");
  });

  it("renders copyright text", () => {
    render(<SiteFooter {...defaultProps} />);

    expect(screen.getByText("© 2025 Sun*. All rights reserved.")).toBeInTheDocument();
  });

  it("renders footer with correct styling", () => {
    render(<SiteFooter {...defaultProps} />);

    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveClass("border-t");
    expect(footer).toHaveClass("border-white/10");
    expect(footer).toHaveClass("bg-gradient-to-b");
  });

  it("lays the titles out large, bold, white and spread across the full width", () => {
    const { container } = render(<SiteFooter {...defaultProps} />);
    const row = container.querySelector("footer > div");
    expect(row).toHaveClass("text-base"); // larger than the old text-sm
    expect(row).toHaveClass("font-bold");
    expect(row).toHaveClass("text-white");
    expect(row).toHaveClass("lg:justify-between"); // spread full width
    expect(row).not.toHaveClass("text-white/80");
  });

  it("styles the copyright like the nav titles (white, not subtle grey/small)", () => {
    render(<SiteFooter {...defaultProps} />);

    const copyright = screen.getByText("© 2025 Sun*. All rights reserved.");
    // Bold + base size are inherited from the row; the copyright must not
    // override them back to the old subtle treatment.
    expect(copyright).toHaveClass("text-white");
    expect(copyright).not.toHaveClass("text-white/60");
    expect(copyright).not.toHaveClass("text-sm");
    expect(copyright).not.toHaveClass("font-medium");
  });

  it("renders logo with correct dimensions", () => {
    render(<SiteFooter {...defaultProps} />);

    const logo = screen.getByAltText("Sun* Annual Awards 2025");
    expect(logo).toHaveAttribute("width", "52");
    expect(logo).toHaveAttribute("height", "48");
  });

  it("renders with Montserrat font family", () => {
    const { container } = render(<SiteFooter {...defaultProps} />);

    const footer = container.querySelector("footer");
    expect(footer?.style.fontFamily).toBe("var(--font-montserrat)");
  });

  it("renders footer with correct padding", () => {
    render(<SiteFooter {...defaultProps} />);

    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveClass("px-6");
    expect(footer).toHaveClass("py-6");
  });

  it("has proper link navigation structure", () => {
    render(<SiteFooter {...defaultProps} />);

    const nav = screen.getByRole("navigation");
    expect(nav).toBeInTheDocument();
  });

  it("renders with responsive spacing", () => {
    render(<SiteFooter {...defaultProps} />);

    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveClass("sm:px-10");
    expect(footer).toHaveClass("lg:px-16"); // narrower padding → titles spread wider
  });

  it("renders one wrapping flex row (wraps on mobile, spreads on desktop)", () => {
    render(<SiteFooter {...defaultProps} />);

    const footer = screen.getByRole("contentinfo");
    const container = footer.querySelector("div");
    expect(container).toHaveClass("flex");
    expect(container).toHaveClass("flex-wrap");
    expect(container).toHaveClass("lg:justify-between");
  });
});
