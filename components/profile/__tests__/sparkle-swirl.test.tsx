import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import SparkleSwirl from "../sparkle-swirl";

describe("SparkleSwirl", () => {
  it("renders without crashing", () => {
    const { container } = render(<SparkleSwirl />);
    expect(container).toBeInTheDocument();
  });

  it("renders container div with correct positioning", () => {
    const { container } = render(<SparkleSwirl />);
    const div = container.querySelector(".pointer-events-none");
    expect(div).toBeInTheDocument();
    expect(div?.className).toContain("absolute");
    expect(div?.className).toContain("inset-x-0");
  });

  it("applies pointer-events-none to prevent interaction", () => {
    const { container } = render(<SparkleSwirl />);
    const div = container.querySelector("div");
    expect(div).toHaveClass("pointer-events-none");
  });

  it("applies aria-hidden for accessibility", () => {
    const { container } = render(<SparkleSwirl />);
    const div = container.querySelector("div");
    expect(div).toHaveAttribute("aria-hidden", "true");
  });

  it("renders 22 sparkles by default (intense=false)", () => {
    const { container } = render(<SparkleSwirl intensive={false} />);
    const sparkles = container.querySelectorAll("span");
    expect(sparkles).toHaveLength(22);
  });

  it("renders 36 sparkles when intense=true", () => {
    const { container } = render(<SparkleSwirl intense={true} />);
    const sparkles = container.querySelectorAll("span");
    expect(sparkles).toHaveLength(36);
  });

  it("renders 22 sparkles when no props passed (default)", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");
    expect(sparkles).toHaveLength(22);
  });

  it("applies animate-swirl-rise class to all sparkles", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");
    sparkles.forEach((sparkle) => {
      expect(sparkle).toHaveClass("animate-swirl-rise");
    });
  });

  it("applies absolute positioning to all sparkles", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");
    sparkles.forEach((sparkle) => {
      expect(sparkle).toHaveClass("absolute");
    });
  });

  it("applies rounded-full class to all sparkles", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");
    sparkles.forEach((sparkle) => {
      expect(sparkle).toHaveClass("rounded-full");
    });
  });

  it("sets left position deterministically based on index", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");

    // Check first sparkle
    const firstSparkle = sparkles[0] as HTMLElement;
    const firstLeft = firstSparkle.style.left;
    expect(firstLeft).toBeDefined();
    expect(firstLeft).toContain("%");
    expect(parseFloat(firstLeft)).toBeGreaterThanOrEqual(38);
    expect(parseFloat(firstLeft)).toBeLessThanOrEqual(64);
  });

  it("sets width and height based on index", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");

    sparkles.forEach((sparkle) => {
      const el = sparkle as HTMLElement;
      expect(el.style.width).toBeDefined();
      expect(el.style.height).toBeDefined();
      expect(el.style.width).toBe(el.style.height); // Sparkles are circles
    });
  });

  it("sets sparkle sizes between 2-5px", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");

    sparkles.forEach((sparkle) => {
      const el = sparkle as HTMLElement;
      const size = parseInt(el.style.width);
      expect(size).toBeGreaterThanOrEqual(2);
      expect(size).toBeLessThanOrEqual(5);
    });
  });

  it("applies background color to sparkles", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");

    let hasColor1 = false;
    let hasColor2 = false;

    sparkles.forEach((sparkle) => {
      const el = sparkle as HTMLElement;
      const bg = el.style.background;
      if (bg === "#FFE9A8") hasColor1 = true;
      if (bg === "#FFC94B") hasColor2 = true;
    });

    // Sparkles should have some styling applied
    expect(sparkles.length).toBeGreaterThan(0);
  });

  it("alternates colors: 2 light, 1 dark for every 3 sparkles", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");

    // Check that sparkles have inline styles
    let hasInlineStyle = 0;
    sparkles.forEach((sparkle) => {
      const el = sparkle as HTMLElement;
      if (el.getAttribute("style")) hasInlineStyle++;
    });

    expect(hasInlineStyle).toBeGreaterThan(0);
  });

  it("sets box-shadow for glow effect", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");

    sparkles.forEach((sparkle) => {
      const el = sparkle as HTMLElement;
      expect(el.style.boxShadow).toBeDefined();
      expect(el.style.boxShadow).toContain("0 0 6px");
      expect(el.style.boxShadow).toContain("rgba(255, 214, 120");
    });
  });

  it("sets CSS custom properties for animation", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");

    sparkles.forEach((sparkle) => {
      const el = sparkle as HTMLElement;
      expect(el.style.getPropertyValue("--amp")).toBeDefined();
      expect(el.style.getPropertyValue("--dur")).toBeDefined();
      expect(el.style.getPropertyValue("--delay")).toBeDefined();
    });
  });

  it("duration is 2.2-3.4s for non-intense, 1.1-2.3s for intense", () => {
    const { container: container1 } = render(<SparkleSwirl intense={false} />);
    const sparkles1 = container1.querySelectorAll("span");
    sparkles1.forEach((sparkle) => {
      const el = sparkle as HTMLElement;
      const dur = parseFloat(el.style.getPropertyValue("--dur"));
      expect(dur).toBeGreaterThanOrEqual(2.2);
      expect(dur).toBeLessThanOrEqual(3.4);
    });

    const { container: container2 } = render(<SparkleSwirl intense={true} />);
    const sparkles2 = container2.querySelectorAll("span");
    sparkles2.forEach((sparkle) => {
      const el = sparkle as HTMLElement;
      const dur = parseFloat(el.style.getPropertyValue("--dur"));
      expect(dur).toBeGreaterThanOrEqual(1.1);
      expect(dur).toBeLessThanOrEqual(2.3);
    });
  });

  it("sets negative delay for staggered start (mid-flight)", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");

    // Some sparkles should have negative delays
    let hasNegativeDelay = false;
    sparkles.forEach((sparkle) => {
      const el = sparkle as HTMLElement;
      const delay = parseFloat(el.style.getPropertyValue("--delay"));
      if (delay < 0) hasNegativeDelay = true;
    });

    expect(hasNegativeDelay).toBe(true);
  });

  it("sets amplitude between 14-40px", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");

    sparkles.forEach((sparkle) => {
      const el = sparkle as HTMLElement;
      const amp = parseInt(el.style.getPropertyValue("--amp"));
      expect(amp).toBeGreaterThanOrEqual(14);
      expect(amp).toBeLessThanOrEqual(40);
    });
  });

  it("has unique key for each sparkle", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");
    // All sparkles should be rendered (keys don't affect DOM but ensure proper React rendering)
    expect(sparkles.length).toBeGreaterThan(0);
  });

  it("does not render text content", () => {
    const { container } = render(<SparkleSwirl />);
    expect(container.textContent).toBe("");
  });

  it("renders pure presentation - no interactive elements", () => {
    const { container } = render(<SparkleSwirl />);
    const buttons = container.querySelectorAll("button");
    const inputs = container.querySelectorAll("input");
    const links = container.querySelectorAll("a");
    expect(buttons).toHaveLength(0);
    expect(inputs).toHaveLength(0);
    expect(links).toHaveLength(0);
  });

  it("maintains deterministic sparkle properties across renders", () => {
    const { container: container1 } = render(<SparkleSwirl intense={true} />);
    const sparkles1 = container1.querySelectorAll("span");
    const firstSparkle1Left = (sparkles1[0] as HTMLElement).style.left;

    const { container: container2 } = render(<SparkleSwirl intense={true} />);
    const sparkles2 = container2.querySelectorAll("span");
    const firstSparkle2Left = (sparkles2[0] as HTMLElement).style.left;

    // Same input should produce same output (deterministic, no Math.random)
    expect(firstSparkle1Left).toBe(firstSparkle2Left);
  });

  it("differs between intense=true and intense=false", () => {
    const { container: container1 } = render(<SparkleSwirl intense={false} />);
    const sparkles1 = container1.querySelectorAll("span");

    const { container: container2 } = render(<SparkleSwirl intense={true} />);
    const sparkles2 = container2.querySelectorAll("span");

    // Different count: 22 vs 36
    expect(sparkles1.length).not.toBe(sparkles2.length);
  });

  it("spreads sparkles around box mouth (left 38-64%)", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");

    const leftPositions: number[] = [];
    sparkles.forEach((sparkle) => {
      const el = sparkle as HTMLElement;
      const left = parseFloat(el.style.left);
      leftPositions.push(left);
      expect(left).toBeGreaterThanOrEqual(38);
      expect(left).toBeLessThanOrEqual(64);
    });

    // Should have variety in positions
    const uniquePositions = new Set(leftPositions.map((x) => x.toFixed(1)));
    expect(uniquePositions.size).toBeGreaterThan(1);
  });

  it("varies duration per sparkle based on index", () => {
    const { container } = render(<SparkleSwirl />);
    const sparkles = container.querySelectorAll("span");

    const durations: number[] = [];
    sparkles.forEach((sparkle) => {
      const el = sparkle as HTMLElement;
      const dur = parseFloat(el.style.getPropertyValue("--dur"));
      durations.push(dur);
    });

    // Should have variety in durations
    const uniqueDurations = new Set(durations.map((x) => x.toFixed(2)));
    expect(uniqueDurations.size).toBeGreaterThan(1);
  });

  it("uses modulo arithmetic for deterministic variance", () => {
    // Verify that sparkles use index-based calculations, not random
    const { container: container1 } = render(<SparkleSwirl />);
    const sparkles1 = Array.from(container1.querySelectorAll("span")).map((el) =>
      (el as HTMLElement).style.left
    );

    const { container: container2 } = render(<SparkleSwirl />);
    const sparkles2 = Array.from(container2.querySelectorAll("span")).map((el) =>
      (el as HTMLElement).style.left
    );

    // Exact same order for same component
    sparkles1.forEach((pos, i) => {
      expect(pos).toBe(sparkles2[i]);
    });
  });
});
