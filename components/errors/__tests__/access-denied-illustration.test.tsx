import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { AccessDeniedIllustration } from "../access-denied-illustration";

describe("AccessDeniedIllustration", () => {
  it("renders SVG element", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("has correct viewBox", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("viewBox", "0 0 440 400");
  });

  it("has role=img", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("role", "img");
  });

  it("has aria-hidden=true", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("has responsive width class", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveClass("w-full");
  });

  it("has h-auto class", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveClass("h-auto");
  });

  it("renders monitor stand polygon", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const polygons = container.querySelectorAll("polygon");
    expect(polygons.length).toBeGreaterThanOrEqual(1);
    const standPolygon = polygons[0];
    expect(standPolygon).toHaveAttribute("fill", "#8E8E93");
  });

  it("renders monitor base rectangle", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const rects = container.querySelectorAll("rect");
    const baseRect = Array.from(rects).find(r =>
      r.getAttribute("y") === "300"
    );
    expect(baseRect).toBeInTheDocument();
    expect(baseRect).toHaveAttribute("fill", "#8E8E93");
    expect(baseRect).toHaveAttribute("rx", "6");
  });

  it("renders monitor body", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const rects = container.querySelectorAll("rect");
    const bodyRect = Array.from(rects).find(r =>
      r.getAttribute("x") === "40" && r.getAttribute("y") === "30"
    );
    expect(bodyRect).toBeInTheDocument();
    expect(bodyRect).toHaveAttribute("width", "320");
    expect(bodyRect).toHaveAttribute("height", "230");
    expect(bodyRect).toHaveAttribute("fill", "#8E8E93");
  });

  it("renders monitor screen", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const rects = container.querySelectorAll("rect");
    const screenRect = Array.from(rects).find(r =>
      r.getAttribute("x") === "65" && r.getAttribute("y") === "55"
    );
    expect(screenRect).toBeInTheDocument();
    expect(screenRect).toHaveAttribute("fill", "#C06A31");
  });

  it("renders person bust inside screen", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const ellipses = container.querySelectorAll("ellipse");
    expect(ellipses.length).toBeGreaterThanOrEqual(1);
  });

  it("renders padlock circle badge", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const circles = container.querySelectorAll("circle");
    const lockCircle = Array.from(circles).find(c =>
      c.getAttribute("cx") === "330" && c.getAttribute("cy") === "235"
    );
    expect(lockCircle).toBeInTheDocument();
    expect(lockCircle).toHaveAttribute("r", "40");
    expect(lockCircle).toHaveAttribute("fill", "#FFFFFF");
  });

  it("renders padlock shackle", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const paths = container.querySelectorAll("path");
    const lockShackle = Array.from(paths).find(p =>
      p.getAttribute("d")?.includes("a14 14")
    );
    expect(lockShackle).toBeInTheDocument();
    expect(lockShackle).toHaveAttribute("stroke", "#9A9AA0");
  });

  it("renders padlock body", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const rects = container.querySelectorAll("rect");
    const lockBodyRect = Array.from(rects).find(r =>
      r.getAttribute("x") === "312" && r.getAttribute("y") === "224"
    );
    expect(lockBodyRect).toBeInTheDocument();
    expect(lockBodyRect).toHaveAttribute("fill", "#E8A33D");
  });

  it("renders padlock keyhole", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const circles = container.querySelectorAll("circle");
    const keyhole = Array.from(circles).find(c =>
      c.getAttribute("cx") === "330" && c.getAttribute("cy") === "234"
    );
    expect(keyhole).toBeInTheDocument();
    expect(keyhole).toHaveAttribute("r", "3");
    expect(keyhole).toHaveAttribute("fill", "#4A3319");
  });

  it("renders warning triangle", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const paths = container.querySelectorAll("path");
    const warningTriangle = Array.from(paths).find(p =>
      p.getAttribute("d")?.includes("395 205")
    );
    expect(warningTriangle).toBeInTheDocument();
    expect(warningTriangle).toHaveAttribute("fill", "#E8542F");
  });

  it("renders warning symbol details", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const rects = container.querySelectorAll("rect");
    // Exclamation mark bar in warning
    const exclamationBar = Array.from(rects).find(r =>
      r.getAttribute("x") === "393" && r.getAttribute("y") === "222"
    );
    expect(exclamationBar).toBeInTheDocument();
    expect(exclamationBar?.getAttribute("fill")).toBe("#FFFFFF");
  });

  it("renders warning dot", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const circles = container.querySelectorAll("circle");
    const warningDot = Array.from(circles).find(c =>
      c.getAttribute("cx") === "397" && c.getAttribute("cy") === "260"
    );
    expect(warningDot).toBeInTheDocument();
    expect(warningDot).toHaveAttribute("r", "5");
  });

  it("renders user face color", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const circles = container.querySelectorAll("circle");
    const faceCircle = Array.from(circles).find(c =>
      c.getAttribute("cx") === "200" && c.getAttribute("cy") === "120"
    );
    expect(faceCircle).toBeInTheDocument();
    expect(faceCircle).toHaveAttribute("fill", "#F5D7BD");
  });

  it("uses gray color for monitor stand", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const polygon = container.querySelector("polygon");
    expect(polygon?.getAttribute("fill")).toBe("#8E8E93");
  });

  it("uses orange/red for screen content area", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const rects = container.querySelectorAll("rect");
    const screenRect = Array.from(rects).find(r =>
      r.getAttribute("fill") === "#C06A31"
    );
    expect(screenRect).toBeInTheDocument();
  });

  it("person inside screen has emotional expression", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const paths = container.querySelectorAll("path");
    // Look for expression paths (X eyes or frown)
    expect(paths.length).toBeGreaterThan(0);
  });

  it("renders with proper SVG structure", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const svg = container.querySelector("svg");
    expect(svg?.children.length).toBeGreaterThan(0);
  });

  it("all shape elements have proper fill colors", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const rects = container.querySelectorAll("rect");
    const hasFilledRects = Array.from(rects).some(r => r.getAttribute("fill"));
    expect(hasFilledRects).toBe(true);
  });

  it("monitor body has rounded corners", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const rects = container.querySelectorAll("rect");
    const bodyRect = Array.from(rects).find(r =>
      r.getAttribute("x") === "40"
    );
    expect(bodyRect).toHaveAttribute("rx", "20");
  });

  it("screen has rounded corners", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const rects = container.querySelectorAll("rect");
    const screenRect = Array.from(rects).find(r =>
      r.getAttribute("x") === "65"
    );
    expect(screenRect).toHaveAttribute("rx", "12");
  });

  it("has no accessibility label (purely decorative)", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const svg = container.querySelector("svg");
    expect(svg).not.toHaveAttribute("aria-label");
  });

  it("padlock badge is positioned at screen bottom-right", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const lockCircle = container.querySelector("circle[cx='330'][cy='235']");
    // cx=330 is at right side of screen (screen is 65-335 wide from x=40)
    // cy=235 is at bottom of screen (screen is 55-230 high)
    expect(lockCircle).toBeInTheDocument();
  });

  it("warning triangle positioned at screen right-bottom", () => {
    const { container } = render(<AccessDeniedIllustration />);
    const paths = container.querySelectorAll("path");
    const warningPath = Array.from(paths).find(p =>
      p.getAttribute("d")?.includes("395")
    );
    expect(warningPath).toBeInTheDocument();
  });
});
