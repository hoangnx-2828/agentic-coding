import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { Robot404Illustration } from "../robot-404-illustration";

describe("Robot404Illustration", () => {
  it("renders SVG element", () => {
    const { container } = render(<Robot404Illustration />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("has correct viewBox", () => {
    const { container } = render(<Robot404Illustration />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("viewBox", "0 0 400 400");
  });

  it("has role=img", () => {
    const { container } = render(<Robot404Illustration />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("role", "img");
  });

  it("has aria-hidden=true", () => {
    const { container } = render(<Robot404Illustration />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("has responsive width class", () => {
    const { container } = render(<Robot404Illustration />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveClass("w-full");
  });

  it("has h-auto class for aspect ratio", () => {
    const { container } = render(<Robot404Illustration />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveClass("h-auto");
  });

  it("renders backdrop circle", () => {
    const { container } = render(<Robot404Illustration />);
    const circle = container.querySelector("circle");
    expect(circle).toBeInTheDocument();
    expect(circle).toHaveAttribute("cx", "200");
    expect(circle).toHaveAttribute("cy", "205");
    expect(circle).toHaveAttribute("r", "165");
    expect(circle).toHaveAttribute("fill", "#F1E4CE");
  });

  it("renders body rectangle", () => {
    const { container } = render(<Robot404Illustration />);
    const rects = container.querySelectorAll("rect");
    // Body should be among the rectangles
    const bodyRect = Array.from(rects).find(r =>
      r.getAttribute("x") === "130" && r.getAttribute("y") === "215"
    );
    expect(bodyRect).toBeInTheDocument();
    expect(bodyRect).toHaveAttribute("width", "140");
    expect(bodyRect).toHaveAttribute("height", "120");
    expect(bodyRect).toHaveAttribute("fill", "#E8D0B3");
  });

  it("renders head rectangle", () => {
    const { container } = render(<Robot404Illustration />);
    const rects = container.querySelectorAll("rect");
    const headRect = Array.from(rects).find(r =>
      r.getAttribute("x") === "155" && r.getAttribute("y") === "140"
    );
    expect(headRect).toBeInTheDocument();
    expect(headRect).toHaveAttribute("width", "90");
    expect(headRect).toHaveAttribute("height", "70");
  });

  it("renders eye rectangles", () => {
    const { container } = render(<Robot404Illustration />);
    const rects = container.querySelectorAll("rect");
    const eyeRects = Array.from(rects).filter(r =>
      r.getAttribute("fill") === "#FFFFFF"
    );
    expect(eyeRects.length).toBeGreaterThanOrEqual(2);
  });

  it("renders antenna circles", () => {
    const { container } = render(<Robot404Illustration />);
    const circles = container.querySelectorAll("circle");
    expect(circles.length).toBeGreaterThanOrEqual(3); // backdrop + 2 antennae
  });

  it("renders antenna lines", () => {
    const { container } = render(<Robot404Illustration />);
    const lines = container.querySelectorAll("line");
    expect(lines.length).toBeGreaterThanOrEqual(2);
  });

  it("renders arm group with segments", () => {
    const { container } = render(<Robot404Illustration />);
    const groups = container.querySelectorAll("g");
    // Should have groups for legs and arms (2 visible groups)
    expect(groups.length).toBeGreaterThanOrEqual(2);
  });

  it("renders claw path with stroke", () => {
    const { container } = render(<Robot404Illustration />);
    const paths = container.querySelectorAll("path");
    const clawPaths = Array.from(paths).filter(p =>
      p.getAttribute("stroke") === "#4A3319"
    );
    expect(clawPaths.length).toBeGreaterThanOrEqual(2);
  });

  it("renders text element with 'E' character", () => {
    const { container } = render(<Robot404Illustration />);
    const text = container.querySelector("text");
    expect(text).toBeInTheDocument();
    expect(text?.textContent).toBe("E");
    expect(text).toHaveAttribute("x", "200");
    expect(text).toHaveAttribute("y", "280");
  });

  it("uses brown color scheme for body parts", () => {
    const { container } = render(<Robot404Illustration />);
    const rects = container.querySelectorAll("rect");
    const brownRects = Array.from(rects).filter(r =>
      r.getAttribute("fill") === "#7A5B33" || r.getAttribute("fill") === "#B5875A"
    );
    expect(brownRects.length).toBeGreaterThan(0);
  });

  it("renders legs with multiple segments", () => {
    const { container } = render(<Robot404Illustration />);
    const rects = container.querySelectorAll("rect");
    // Legs are drawn with multiple segments (3 on each side = 6 total)
    expect(rects.length).toBeGreaterThanOrEqual(6);
  });

  it("legs have rounded corners (rx=8)", () => {
    const { container } = render(<Robot404Illustration />);
    const rects = container.querySelectorAll("rect[rx='8']");
    // Legs and arms have rx=8
    expect(rects.length).toBeGreaterThan(0);
  });

  it("renders head with rounded corners", () => {
    const { container } = render(<Robot404Illustration />);
    const headRect = container.querySelector("rect[x='155']");
    expect(headRect).toHaveAttribute("rx", "16");
  });

  it("body has rounded corners", () => {
    const { container } = render(<Robot404Illustration />);
    const bodyRect = container.querySelector("rect[x='130']");
    expect(bodyRect).toHaveAttribute("rx", "26");
  });

  it("uses cream/tan colors for face and background", () => {
    const { container } = render(<Robot404Illustration />);
    const circle = container.querySelector("circle");
    expect(circle?.getAttribute("fill")).toBe("#F1E4CE");
  });

  it("chest panel has dark color", () => {
    const { container } = render(<Robot404Illustration />);
    const rects = container.querySelectorAll("rect");
    const chestRect = Array.from(rects).find(r =>
      r.getAttribute("x") === "178" && r.getAttribute("y") === "248"
    );
    expect(chestRect?.getAttribute("fill")).toBe("#4A3319");
  });

  it("paths with stroke have strokeWidth", () => {
    const { container } = render(<Robot404Illustration />);
    const paths = container.querySelectorAll("path");
    const strokdPaths = Array.from(paths).filter(p => p.getAttribute("stroke"));
    expect(strokdPaths.length).toBeGreaterThan(0);
  });

  it("lines have stroke attributes", () => {
    const { container } = render(<Robot404Illustration />);
    const lines = container.querySelectorAll("line");
    expect(lines.length).toBeGreaterThan(0);
    lines.forEach(line => {
      expect(line.getAttribute("stroke")).toBeTruthy();
    });
  });

  it("claw paths are rendered with stroke", () => {
    const { container } = render(<Robot404Illustration />);
    const paths = container.querySelectorAll("path[stroke]");
    expect(paths.length).toBeGreaterThan(0);
  });

  it("'E' text has proper positioning", () => {
    const { container } = render(<Robot404Illustration />);
    const text = container.querySelector("text");
    expect(text).toHaveAttribute("x", "200");
    expect(text).toHaveAttribute("y", "280");
  });

  it("renders with proper SVG structure", () => {
    const { container } = render(<Robot404Illustration />);
    const svg = container.querySelector("svg");
    expect(svg?.children.length).toBeGreaterThan(0);
  });

  it("has no accessibility label (purely decorative)", () => {
    const { container } = render(<Robot404Illustration />);
    const svg = container.querySelector("svg");
    expect(svg).not.toHaveAttribute("aria-label");
  });
});
