import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";

vi.mock("next/font/local", () => ({
  default: () => ({ className: "dseg-font" }),
}));

import { CountdownTimer } from "../countdown-timer";

describe("CountdownTimer", () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  it("renders with initial time values", () => {
    const targetMs = Date.now() + 86_400_000 + 3_600_000 + 60_000; // 1 day, 1 hour, 1 minute
    const initialNowMs = Date.now();
    const labels = { days: "Ngày", hours: "Giờ", minutes: "Phút" };

    const { container } = render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    expect(container.textContent).toContain("Ngày");
    expect(container.textContent).toContain("Giờ");
    expect(container.textContent).toContain("Phút");
  });

  it("renders days label", () => {
    const targetMs = Date.now() + 86_400_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    expect(screen.getByText("Days")).toBeInTheDocument();
  });

  it("renders hours label", () => {
    const targetMs = Date.now() + 3_600_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    expect(screen.getByText("Hours")).toBeInTheDocument();
  });

  it("renders minutes label", () => {
    const targetMs = Date.now() + 60_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    expect(screen.getByText("Minutes")).toBeInTheDocument();
  });

  it("uses lg size by default", () => {
    const targetMs = Date.now() + 1000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    const { container } = render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    // lg size uses h-[116px] and gap-[60px]
    const groupDiv = container.querySelector("div[class*='gap-[60px]']");
    expect(groupDiv).toBeInTheDocument();
  });

  it("renders sm size when specified", () => {
    const targetMs = Date.now() + 1000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    const { container } = render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
        size="sm"
      />
    );

    // sm size uses gap-11
    const groupDiv = container.querySelector("div[class*='gap-11']");
    expect(groupDiv).toBeInTheDocument();
  });

  it("renders with onDone callback", () => {
    const onDone = vi.fn();
    const targetMs = Date.now() + 1000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
        onDone={onDone}
      />
    );

    // Component should render with callback
    expect(screen.getByText("Days")).toBeInTheDocument();
  });

  it("sets up interval timer on mount", () => {
    const setIntervalSpy = vi.spyOn(global, "setInterval");
    const targetMs = Date.now() + 300_000; // 5 minutes
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    expect(setIntervalSpy).toHaveBeenCalledWith(expect.any(Function), 1000);
  });

  it("renders days, hours, and minutes as separate units", () => {
    const targetMs = Date.now() + 86_400_000 * 5 + 3_600_000 + 60_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    // Should render all three units
    expect(screen.getByText("Days")).toBeInTheDocument();
    expect(screen.getByText("Hours")).toBeInTheDocument();
    expect(screen.getByText("Minutes")).toBeInTheDocument();
  });

  it("does not call onDone if countdown not done", () => {
    const onDone = vi.fn();
    const targetMs = Date.now() + 1_000_000; // Far in future
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
        onDone={onDone}
      />
    );

    // onDone should not be called with true
    expect(onDone).not.toHaveBeenCalledWith(true);
  });

  it("handles past target time (countdown already done)", () => {
    const onDone = vi.fn();
    const targetMs = Date.now() - 1000; // Already passed
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
        onDone={onDone}
      />
    );

    // Should immediately call onDone with true
    expect(onDone).toHaveBeenCalledWith(true);
  });

  it("cleans up interval on unmount", () => {
    const clearIntervalSpy = vi.spyOn(global, "clearInterval");
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    const { unmount } = render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    unmount();

    expect(clearIntervalSpy).toHaveBeenCalled();
  });

  it("renders multiple digit boxes for display", () => {
    const targetMs = Date.now() + 86_400_000 + 3_600_000 + 60_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    const { container } = render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    // Should have multiple span elements for digits
    const spans = container.querySelectorAll("span");
    expect(spans.length).toBeGreaterThan(6);
  });

  it("labels have uppercase and tracking", () => {
    const targetMs = Date.now() + 1000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    const { container } = render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    const labelSpans = container.querySelectorAll("span[class*='uppercase']");
    expect(labelSpans.length).toBeGreaterThan(0);
  });

  it("renders with uppercase and tracking wide on labels", () => {
    const targetMs = Date.now() + 1000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    const { container } = render(
      <CountdownTimer
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    const labelSpan = container.querySelector("span[class*='uppercase']");
    expect(labelSpan?.className).toMatch(/tracking-wide/);
  });
});
