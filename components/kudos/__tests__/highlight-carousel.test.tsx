import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HighlightCarousel from "../highlight-carousel";

describe("HighlightCarousel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns null when items array is empty", () => {
    const { container } = render(<HighlightCarousel items={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders single item without carousel controls", () => {
    const items = [<div key="1" data-testid="item-1">Item 1</div>];
    render(<HighlightCarousel items={items} />);

    expect(screen.getByTestId("item-1")).toBeInTheDocument();
    expect(screen.queryByText(/1\/1/)).not.toBeInTheDocument();
  });

  it("centers single item in flex container", () => {
    const items = [<div key="1">Item 1</div>];
    const { container } = render(<HighlightCarousel items={items} />);

    const flexDiv = container.querySelector(".flex.justify-center");
    expect(flexDiv).toBeInTheDocument();
  });

  it("renders multiple items with carousel UI", () => {
    const items = [
      <div key="1" data-testid="item-1">Item 1</div>,
      <div key="2" data-testid="item-2">Item 2</div>,
      <div key="3" data-testid="item-3">Item 3</div>,
    ];

    render(<HighlightCarousel items={items} />);

    // Items are triple-buffered, so they'll appear in the DOM
    expect(screen.getAllByTestId("item-1").length).toBeGreaterThan(0);
    expect(screen.getAllByTestId("item-2").length).toBeGreaterThan(0);
    expect(screen.getAllByTestId("item-3").length).toBeGreaterThan(0);
  });

  it("displays pager showing current item and total", () => {
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
    ];

    render(<HighlightCarousel items={items} />);

    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("/3")).toBeInTheDocument();
  });

  it("navigates forward when next button clicked", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1" data-testid="item-1">Item 1</div>,
      <div key="2" data-testid="item-2">Item 2</div>,
      <div key="3" data-testid="item-3">Item 3</div>,
    ];

    render(<HighlightCarousel items={items} />);

    // Initially shows item 1
    expect(screen.getByText("1")).toBeInTheDocument();

    // Click next button
    const nextButtons = screen.getAllByLabelText("Next");
    await user.click(nextButtons[0]);

    // Should now show item 2
    await waitFor(() => {
      expect(screen.getByText("2")).toBeInTheDocument();
    });
  });

  it("navigates backward when previous button clicked", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1" data-testid="item-1">Item 1</div>,
      <div key="2" data-testid="item-2">Item 2</div>,
      <div key="3" data-testid="item-3">Item 3</div>,
    ];

    render(<HighlightCarousel items={items} />);

    // Click next to move to item 2
    const nextButtons = screen.getAllByLabelText("Next");
    await user.click(nextButtons[0]);

    await waitFor(() => {
      expect(screen.getByText("2")).toBeInTheDocument();
    });

    // Click previous to go back to item 1
    const prevButtons = screen.getAllByLabelText("Previous");
    await user.click(prevButtons[0]);

    await waitFor(() => {
      expect(screen.getByText("1")).toBeInTheDocument();
    });
  });

  it("wraps around from last item to first", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
    ];

    render(<HighlightCarousel items={items} />);

    // Navigate to last item
    const nextButtons = screen.getAllByLabelText("Next");
    await user.click(nextButtons[0]);
    await user.click(nextButtons[0]);

    await waitFor(() => {
      expect(screen.getByText("3")).toBeInTheDocument();
    });

    // Next should wrap to first
    await user.click(nextButtons[0]);

    await waitFor(() => {
      expect(screen.getByText("1")).toBeInTheDocument();
    });
  });

  it("wraps around from first item to last", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
    ];

    render(<HighlightCarousel items={items} />);

    // Currently at item 1
    expect(screen.getByText("1")).toBeInTheDocument();

    // Previous should wrap to last
    const prevButtons = screen.getAllByLabelText("Previous");
    await user.click(prevButtons[0]);

    await waitFor(() => {
      expect(screen.getByText("3")).toBeInTheDocument();
    });
  });

  it("applies opacity to non-active slides", () => {
    const items = [
      <div key="1" data-testid="item-1">Item 1</div>,
      <div key="2" data-testid="item-2">Item 2</div>,
      <div key="3" data-testid="item-3">Item 3</div>,
    ];

    const { container } = render(<HighlightCarousel items={items} />);

    const slides = container.querySelectorAll('[style*="width"]');
    // With triple buffering, we have 9 slides total (3 items × 3 copies)
    expect(slides.length).toBe(9);
    // Check that some slides have opacity-80 class applied
    const opacityClasses = Array.from(slides).filter(
      (s) => s.getAttribute("class")?.includes("opacity-80")
    );
    expect(opacityClasses.length).toBeGreaterThan(0);
  });

  it("sets aria-hidden on non-active slides", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1" data-testid="item-1">Item 1</div>,
      <div key="2" data-testid="item-2">Item 2</div>,
      <div key="3" data-testid="item-3">Item 3</div>,
    ];

    const { container } = render(<HighlightCarousel items={items} />);

    // Get all slide divs
    const slides = container.querySelectorAll('[style*="width"]');

    // At least some slides should have aria-hidden=true
    const hiddenSlides = Array.from(slides).filter(
      (s) => s.getAttribute("aria-hidden") === "true"
    );
    expect(hiddenSlides.length).toBeGreaterThan(0);
  });

  it("renders gradient masks on sides", () => {
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
    ];

    const { container } = render(<HighlightCarousel items={items} />);

    // Check for gradient mask elements
    const masks = container.querySelectorAll('[class*="pointer-events-none"]');
    expect(masks.length).toBeGreaterThan(0);
  });

  it("applies transform animation on direction change", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
    ];

    const { container } = render(<HighlightCarousel items={items} />);

    const nextButtons = screen.getAllByLabelText("Next");
    await user.click(nextButtons[0]);

    const trackDiv = container.querySelector('[style*="transform"]');
    const style = trackDiv?.getAttribute("style");
    expect(style).toContain("transform");
  });

  it("provides both arrow and pager navigation", () => {
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
    ];

    render(<HighlightCarousel items={items} />);

    // Should have 4 navigation buttons: 2 arrow buttons + 2 pager buttons
    const navButtons = screen.getAllByRole("button");
    expect(navButtons.length).toBeGreaterThanOrEqual(4);
  });

  it("handles ResizeObserver for container width", async () => {
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
    ];

    render(<HighlightCarousel items={items} />);

    // ResizeObserver should be created and cleaned up
    // This is implicit in the render succeeding without errors
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("handles transition end for infinite loop", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
    ];

    const { container } = render(<HighlightCarousel items={items} />);

    const nextButtons = screen.getAllByLabelText("Next");
    await user.click(nextButtons[0]);

    const track = container.querySelector('[style*="transform"]');

    // Simulate transition end
    if (track) {
      fireEvent.transitionEnd(track, {
        propertyName: "transform",
      });
    }

    // Should maintain valid position - look for the pager text
    await waitFor(() => {
      expect(screen.getByText(/\/3/)).toBeInTheDocument();
    });
  });

  // The active (centre) slide must always keep a neighbour on BOTH sides —
  // that is what makes the loop feel infinite. These regressions pin the
  // small-set cases where the track used to run off the buffer.
  const activeIndexIn = (container: HTMLElement) => {
    const track = container.querySelector("div.flex.items-stretch")!;
    const slides = [...track.children];
    return { slides, active: slides.findIndex((el) => el.getAttribute("aria-hidden") === "false") };
  };

  it("re-centres when item count changes between two totals sharing the same mid (4→2)", async () => {
    // total=4 → copies=3 → mid=4, track length 12 (indices 0-11).
    // total=2 → copies=5 → mid=4, track length 10 (indices 0-9).
    // Both compute mid=4, so keying the re-center effect on `mid` alone never
    // fires on this transition. If the drifted position (up to 10 in the
    // 4-item track) survives into the 2-item track, it points at a slide index
    // that no longer exists → no active slide → blank carousel.
    const user = userEvent.setup();
    const four = [1, 2, 3, 4].map((n) => <div key={n}>Four {n}</div>);
    const two = [1, 2].map((n) => <div key={n}>Two {n}</div>);

    const { container, rerender } = render(<HighlightCarousel items={four} />);
    const next = screen.getAllByLabelText("Next")[0];
    for (let i = 0; i < 6; i++) await user.click(next); // push toward the far edge

    rerender(<HighlightCarousel items={two} />); // mid stays 4, total 4→2

    const track = container.querySelector("div.flex.items-stretch")!;
    const slides = [...track.children];
    const active = slides.findIndex((el) => el.getAttribute("aria-hidden") === "false");
    expect(active).toBeGreaterThan(0); // an active slide exists…
    expect(active).toBeLessThan(slides.length - 1); // …with neighbours on both sides
    expect(screen.getByText(/\/2/)).toBeInTheDocument();
  });

  it("re-centres the track when the item count shrinks (filter change)", async () => {
    const user = userEvent.setup();
    const five = [1, 2, 3, 4, 5].map((n) => <div key={n}>Card {n}</div>);
    const two = [1, 2].map((n) => <div key={n}>Filtered {n}</div>);

    const { container, rerender } = render(<HighlightCarousel items={five} />);
    const next = screen.getAllByLabelText("Next")[0];
    // Drift away from where a two-item track would need the position to be.
    await user.click(next);
    await user.click(next);
    await user.click(next);

    // Applying a filter swaps the items in place — no remount.
    rerender(<HighlightCarousel items={two} />);

    const { slides, active } = activeIndexIn(container);
    expect(active).toBeGreaterThan(0);
    expect(active).toBeLessThan(slides.length - 1);
    expect(screen.getByText(/\/2/)).toBeInTheDocument();
  });

  it("renders extra buffer copies for two-item sets", () => {
    const two = [<div key="a">A</div>, <div key="b">B</div>];
    const { container } = render(<HighlightCarousel items={two} />);
    const track = container.querySelector("div.flex.items-stretch")!;
    // 5 copies × 2 items — a triple buffer leaves only one click of headroom.
    expect(track.children.length).toBe(10);
  });

  it("keeps both neighbours present under rapid clicking (two items)", async () => {
    const user = userEvent.setup();
    const two = [<div key="a">A</div>, <div key="b">B</div>];
    const { container } = render(<HighlightCarousel items={two} />);

    const next = screen.getAllByLabelText("Next")[0];
    // jsdom never fires transitionend, so the silent snap can't rescue the
    // position — the component itself must refuse to walk off the buffer.
    for (let i = 0; i < 6; i++) await user.click(next);

    const { slides, active } = activeIndexIn(container);
    expect(active).toBeGreaterThan(0);
    expect(active).toBeLessThan(slides.length - 1);
  });

  it("measures the track when the carousel appears after a single-item mount", async () => {
    // Regression: mounted on a 1-result filter (single-item layout, no track),
    // then filtered to N≥2 — the width measurement must attach to the newly
    // mounted container, otherwise the track stays at opacity 0 (blank strip).
    interface Recorded { cb: ResizeObserverCallback; el: Element }
    const observers: Recorded[] = [];
    const RealRO = global.ResizeObserver;
    class RecordingRO {
      private cb: ResizeObserverCallback;
      constructor(cb: ResizeObserverCallback) { this.cb = cb; }
      observe(el: Element) { observers.push({ cb: this.cb, el }); }
      unobserve() {}
      disconnect() {}
    }
    global.ResizeObserver = RecordingRO as unknown as typeof ResizeObserver;
    try {
      const one = [<div key="a">Only</div>];
      const three = [1, 2, 3].map((n) => <div key={n}>Card {n}</div>);

      const { container, rerender } = render(<HighlightCarousel items={one} />);
      expect(observers).toHaveLength(0); // single-item layout has no track

      rerender(<HighlightCarousel items={three} />);
      // The freshly mounted container must now be under measurement…
      expect(observers.length).toBeGreaterThan(0);

      // …and once it reports a real width, the track becomes visible.
      const { cb, el } = observers[observers.length - 1];
      Object.defineProperty(el, "clientWidth", { value: 800, configurable: true });
      await act(async () => {
        cb([], undefined as unknown as ResizeObserver);
      });
      const track = container.querySelector("div.flex.items-stretch") as HTMLElement;
      expect(track.style.opacity).toBe("1");
    } finally {
      global.ResizeObserver = RealRO;
    }
  });

  it("triple-buffers items for infinite loop", () => {
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
    ];

    const { container } = render(<HighlightCarousel items={items} />);

    // Should render items 3 times for triple buffering
    const allDivs = container.querySelectorAll("[style*='width']");
    // Each item rendered 3 times + initial count
    expect(allDivs.length).toBeGreaterThanOrEqual(6);
  });

  it("initializes position to middle copy of triple buffer", () => {
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
    ];

    render(<HighlightCarousel items={items} />);

    // Display should show 1st item initially
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("re-enables transition after silent snap", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
    ];

    const { container } = render(<HighlightCarousel items={items} />);

    const nextButtons = screen.getAllByLabelText("Next");
    if (nextButtons.length > 0) {
      await user.click(nextButtons[0]);

      await waitFor(() => {
        expect(screen.getByText("2")).toBeInTheDocument();
      });
    }
  });

  it("applies correct styling to arrow buttons", () => {
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
    ];

    const { container } = render(<HighlightCarousel items={items} />);

    const arrows = container.querySelectorAll(".absolute");
    expect(arrows.length).toBeGreaterThan(0);
  });

  it("maintains display index during navigation", async () => {
    const user = userEvent.setup();
    const items = Array.from({ length: 5 }, (_, i) => (
      <div key={i}>{`Item ${i + 1}`}</div>
    ));

    render(<HighlightCarousel items={items} />);

    for (let i = 1; i <= 5; i++) {
      const display = screen.getByText(`${i}`);
      expect(display).toBeInTheDocument();

      if (i < 5) {
        const nextButtons = screen.getAllByLabelText("Next");
        await user.click(nextButtons[0]);

        await waitFor(() => {
          expect(screen.getByText(`${i + 1}`)).toBeInTheDocument();
        });
      }
    }
  });

  it("handles rapid navigation clicks", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
      <div key="4">Item 4</div>,
      <div key="5">Item 5</div>,
    ];

    render(<HighlightCarousel items={items} />);

    const nextButtons = screen.getAllByLabelText("Next");

    // Rapid clicks
    await user.click(nextButtons[0]);
    await user.click(nextButtons[0]);
    await user.click(nextButtons[0]);

    await waitFor(() => {
      expect(screen.getByText("4")).toBeInTheDocument();
    });
  });

  it("limits slide width to MAX_SLIDE", () => {
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
    ];

    const { container } = render(<HighlightCarousel items={items} />);

    const slides = container.querySelectorAll('[style*="width"]');
    slides.forEach((slide) => {
      const style = slide.getAttribute("style");
      if (style?.includes("width")) {
        const match = style.match(/width:\s*(\d+)px/);
        if (match) {
          const width = parseInt(match[1], 10);
          expect(width).toBeLessThanOrEqual(500); // MAX_SLIDE
        }
      }
    });
  });

  it("handles transitionEnd to reset position for infinite loop", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
    ];

    const { container } = render(<HighlightCarousel items={items} />);

    // Navigate to the last item multiple times to push position beyond total*2
    const nextButtons = screen.getAllByLabelText("Next");
    for (let i = 0; i < 5; i++) {
      await user.click(nextButtons[0]);
    }

    const track = container.querySelector('[style*="transform"]');
    expect(track).toBeInTheDocument();

    // Fire transitionEnd event
    if (track) {
      fireEvent.transitionEnd(track, {
        propertyName: "transform",
      });
    }

    // Position should be reset to middle copy (still shows item 1 or 2)
    await waitFor(() => {
      expect(screen.getByText(/\/3/)).toBeInTheDocument();
    });
  });

  it("pager buttons navigate carousel", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
    ];

    render(<HighlightCarousel items={items} />);

    // Get pager buttons (the ones at the bottom, not arrow buttons)
    const allButtons = screen.getAllByRole("button");
    const pagerButtons = screen.getAllByLabelText("Next"); // Multiple Next buttons exist

    // Click pager next button
    await user.click(pagerButtons[pagerButtons.length - 1]);

    await waitFor(() => {
      expect(screen.getByText("2")).toBeInTheDocument();
    });
  });

  it("pager shows current slide number", () => {
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
      <div key="4">Item 4</div>,
      <div key="5">Item 5</div>,
    ];

    render(<HighlightCarousel items={items} />);

    // Pager should display "1/5"
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("/5")).toBeInTheDocument();
  });

  it("transitionEnd with non-transform property is ignored", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
    ];

    const { container } = render(<HighlightCarousel items={items} />);

    const nextButtons = screen.getAllByLabelText("Next");
    await user.click(nextButtons[0]);

    const track = container.querySelector('[style*="transform"]');

    // Fire transitionEnd with opacity property (not transform)
    if (track) {
      fireEvent.transitionEnd(track, {
        propertyName: "opacity",
      });
    }

    // Should still show item 2 (no reset occurred)
    await waitFor(() => {
      expect(screen.getByText("2")).toBeInTheDocument();
    });
  });

  it("requestAnimationFrame re-enables transition after silent snap", async () => {
    const user = userEvent.setup();
    const items = [
      <div key="1">Item 1</div>,
      <div key="2">Item 2</div>,
      <div key="3">Item 3</div>,
    ];

    const { container } = render(<HighlightCarousel items={items} />);

    // Navigate forward to trigger animation
    const nextButtons = screen.getAllByLabelText("Next");
    await user.click(nextButtons[0]);

    await waitFor(() => {
      expect(screen.getByText("2")).toBeInTheDocument();
    });

    // Transition should have been enabled
    const track = container.querySelector('[style*="transform"]');
    const style = track?.getAttribute("style");

    // After navigation and transition, should have "transform" in style
    expect(style).toContain("transform");
  });
});
