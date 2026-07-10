import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import FooterNav from "../footer-nav";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));
import { usePathname } from "next/navigation";

const LINKS = [
  { label: "About", href: "/" },
  { label: "Awards", href: "/awards" },
  { label: "Kudos", href: "/kudos" },
  { label: "Standards", href: "/standards" },
];

describe("FooterNav", () => {
  it("renders every title as a link with its href", () => {
    (usePathname as any).mockReturnValue("/kudos");
    render(<FooterNav links={LINKS} />);
    for (const l of LINKS) {
      expect(screen.getByText(l.label).closest("a")).toHaveAttribute("href", l.href);
    }
  });

  it("frames the CURRENT page's title in a rounded rectangle (box, not underline)", () => {
    (usePathname as any).mockReturnValue("/awards");
    render(<FooterNav links={LINKS} />);
    const awards = screen.getByText("Awards").closest("a");
    expect(awards).toHaveClass("rounded-md");
    expect(awards).toHaveClass("bg-white/[0.06]");
    expect(awards).toHaveClass("ring-1"); // rectangular frame
    expect(awards).toHaveAttribute("aria-current", "page");
    expect(awards).not.toHaveClass("underline");
  });

  it("leaves non-active titles as plain white links", () => {
    (usePathname as any).mockReturnValue("/awards");
    render(<FooterNav links={LINKS} />);
    const kudos = screen.getByText("Kudos").closest("a");
    expect(kudos).toHaveClass("text-white");
    expect(kudos).not.toHaveClass("ring-1");
    expect(kudos).not.toHaveAttribute("aria-current");
  });

  it("only the home title is active on '/' (exact match, not prefix)", () => {
    (usePathname as any).mockReturnValue("/");
    render(<FooterNav links={LINKS} />);
    expect(screen.getByText("About").closest("a")).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("Awards").closest("a")).not.toHaveAttribute("aria-current");
  });

  it("activates on sub-routes (e.g. /awards/xyz frames Awards)", () => {
    (usePathname as any).mockReturnValue("/awards/top-talent");
    render(<FooterNav links={LINKS} />);
    expect(screen.getByText("Awards").closest("a")).toHaveAttribute("aria-current", "page");
  });
});
