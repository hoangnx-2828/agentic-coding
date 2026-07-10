import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import NavLinks from "../nav-links";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}));

import { usePathname } from "next/navigation";

describe("NavLinks", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders navigation items", () => {
    (usePathname as any).mockReturnValue("/");
    const items = [
      { key: "home", href: "/", label: "Home" },
      { key: "about", href: "/about", label: "About" },
    ];

    render(<NavLinks items={items} />);

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("About")).toBeInTheDocument();
  });

  it("highlights active link when pathname matches href exactly", () => {
    (usePathname as any).mockReturnValue("/about");
    const items = [
      { key: "home", href: "/", label: "Home" },
      { key: "about", href: "/about", label: "About" },
    ];

    render(<NavLinks items={items} />);

    const aboutLink = screen.getByText("About");
    expect(aboutLink.closest("a")).toHaveClass("border-b-2");
    expect(aboutLink.closest("a")).toHaveClass("text-[#FFEA9E]");
  });

  it("highlights active link for sub-routes", () => {
    (usePathname as any).mockReturnValue("/awards/details");
    const items = [
      { key: "home", href: "/", label: "Home" },
      { key: "awards", href: "/awards", label: "Awards" },
    ];

    render(<NavLinks items={items} />);

    const awardsLink = screen.getByText("Awards");
    expect(awardsLink.closest("a")).toHaveClass("border-b-2");
  });

  it("does not highlight inactive links", () => {
    (usePathname as any).mockReturnValue("/");
    const items = [
      { key: "home", href: "/", label: "Home" },
      { key: "about", href: "/about", label: "About" },
    ];

    render(<NavLinks items={items} />);

    const aboutLink = screen.getByText("About");
    expect(aboutLink.closest("a")).not.toHaveClass("border-b-2");
  });

  it("sets aria-current for active links", () => {
    (usePathname as any).mockReturnValue("/about");
    const items = [
      { key: "home", href: "/", label: "Home" },
      { key: "about", href: "/about", label: "About" },
    ];

    render(<NavLinks items={items} />);

    const aboutLink = screen.getByText("About").closest("a");
    expect(aboutLink).toHaveAttribute("aria-current", "page");
  });

  it("does not set aria-current for inactive links", () => {
    (usePathname as any).mockReturnValue("/");
    const items = [
      { key: "home", href: "/", label: "Home" },
      { key: "about", href: "/about", label: "About" },
    ];

    render(<NavLinks items={items} />);

    const aboutLink = screen.getByText("About").closest("a");
    expect(aboutLink).not.toHaveAttribute("aria-current");
  });

  it("handles root path correctly (/ only active on /)", () => {
    (usePathname as any).mockReturnValue("/");
    const items = [
      { key: "home", href: "/", label: "Home" },
      { key: "other", href: "/other", label: "Other" },
    ];

    render(<NavLinks items={items} />);

    const homeLink = screen.getByText("Home").closest("a");
    expect(homeLink).toHaveAttribute("aria-current", "page");
  });

  it("does not match root path for sub-routes", () => {
    (usePathname as any).mockReturnValue("/about/team");
    const items = [
      { key: "home", href: "/", label: "Home" },
      { key: "about", href: "/about", label: "About" },
    ];

    render(<NavLinks items={items} />);

    const homeLink = screen.getByText("Home").closest("a");
    expect(homeLink).not.toHaveAttribute("aria-current");
  });

  it("renders with correct href attributes", () => {
    (usePathname as any).mockReturnValue("/");
    const items = [
      { key: "home", href: "/", label: "Home" },
      { key: "awards", href: "/awards", label: "Awards" },
    ];

    render(<NavLinks items={items} />);

    const homeLink = screen.getByText("Home").closest("a");
    const awardsLink = screen.getByText("Awards").closest("a");

    expect(homeLink).toHaveAttribute("href", "/");
    expect(awardsLink).toHaveAttribute("href", "/awards");
  });

  it("renders empty nav when no items provided", () => {
    (usePathname as any).mockReturnValue("/");
    render(<NavLinks items={[]} />);

    const nav = screen.getByRole("navigation");
    expect(nav).toBeInTheDocument();
  });
});
