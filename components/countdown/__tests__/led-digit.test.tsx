import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";

vi.mock("next/font/local", () => ({
  default: () => ({ className: "dseg-font" }),
}));

import { LedDigit } from "../led-digit";

describe("LedDigit", () => {
  it("renders a single digit value", () => {
    const { container } = render(<LedDigit value="5" />);
    expect(container.textContent).toContain("5");
  });

  it("renders digit with default size class", () => {
    const { container } = render(<LedDigit value="3" />);
    const span = container.querySelector("span[class*='text-']");
    expect(span).toHaveClass("text-[44px]");
  });

  it("renders digit with custom size class", () => {
    const { container } = render(<LedDigit value="7" sizeClass="text-[74px]" />);
    const span = container.querySelector("span[class*='text-']");
    expect(span).toHaveClass("text-[74px]");
  });

  it("renders with DSEG font applied", () => {
    const { container } = render(<LedDigit value="9" />);
    const span = container.querySelector("span.relative");
    expect(span?.className).toMatch(/dseg/i);
  });

  it("renders with aria-hidden attribute", () => {
    const { container } = render(<LedDigit value="0" />);
    const outerSpan = container.querySelector("span[aria-hidden]");
    expect(outerSpan).toHaveAttribute("aria-hidden");
  });

  it("displays faint unlit segments (ghost 8)", () => {
    const { container } = render(<LedDigit value="2" />);
    const ghostSpan = container.querySelector("span[class*='opacity']");
    expect(ghostSpan).toHaveClass("opacity-[0.14]");
    expect(ghostSpan?.textContent).toBe("8");
  });

  it("displays actual digit value overlayed", () => {
    const { container } = render(<LedDigit value="4" />);
    const absoluteSpan = container.querySelector("span.absolute");
    expect(absoluteSpan?.textContent).toBe("4");
  });

  it("uses white text color", () => {
    const { container } = render(<LedDigit value="6" />);
    const span = container.querySelector("span.relative");
    expect(span?.className).toMatch(/text-white/);
  });

  it("has no leading line-height", () => {
    const { container } = render(<LedDigit value="1" />);
    const span = container.querySelector("span.relative");
    expect(span).toHaveClass("leading-none");
  });

  it("renders all digit values 0-9", () => {
    for (let i = 0; i < 10; i++) {
      const { container } = render(<LedDigit value={String(i)} />);
      expect(container.textContent).toContain(String(i));
    }
  });
});
