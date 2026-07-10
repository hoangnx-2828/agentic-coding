import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";

vi.mock("next/font/local", () => ({
  default: () => ({ className: "dseg-font" }),
}));

import { CountdownStage } from "../countdown-stage";

describe("CountdownStage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders title before countdown is done", () => {
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownStage
        title="Event starts soon!"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    expect(screen.getByText("Event starts soon!")).toBeInTheDocument();
  });

  it("does not show title when event is already started", () => {
    const targetMs = Date.now() - 1000; // Already passed
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownStage
        title="Sự kiện sẽ bắt đầu sau"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    // Title should not be shown when countdown is already finished
    expect(screen.queryByText("Sự kiện sẽ bắt đầu sau")).not.toBeInTheDocument();
  });

  it("renders countdown timer with all labels", () => {
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Ngày", hours: "Giờ", minutes: "Phút" };

    render(
      <CountdownStage
        title="Event coming"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    expect(screen.getByText("Ngày")).toBeInTheDocument();
    expect(screen.getByText("Giờ")).toBeInTheDocument();
    expect(screen.getByText("Phút")).toBeInTheDocument();
  });

  it("passes size prop to CountdownTimer", () => {
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    const { container } = render(
      <CountdownStage
        title="Event"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
        size="sm"
      />
    );

    // sm size has gap-11
    const groupDiv = container.querySelector("div[class*='gap-11']");
    expect(groupDiv).toBeInTheDocument();
  });

  it("uses lg size by default", () => {
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    const { container } = render(
      <CountdownStage
        title="Event"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    // lg size has gap-[60px]
    const groupDiv = container.querySelector("div[class*='gap-[60px]']");
    expect(groupDiv).toBeInTheDocument();
  });

  it("renders title as h1 with correct styling", () => {
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownStage
        title="My Title"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveClass("text-2xl");
    expect(h1).toHaveClass("font-bold");
    expect(h1).toHaveClass("tracking-wide");
  });

  it("centers content in flex column", () => {
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    const { container } = render(
      <CountdownStage
        title="Event"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    const wrapper = container.querySelector("div[class*='flex-col']");
    expect(wrapper?.className).toMatch(/items-center/);
    expect(wrapper?.className).toMatch(/text-center/);
  });

  it("has gap-8 between title and timer", () => {
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    const { container } = render(
      <CountdownStage
        title="Event"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    const wrapper = container.querySelector("div[class*='gap-8']");
    expect(wrapper).toBeInTheDocument();
  });

  it("uses white text color", () => {
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownStage
        title="Event"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveClass("text-white");
  });

  it("uses Montserrat font family on title", () => {
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownStage
        title="Event"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveStyle({ fontFamily: "var(--font-montserrat)" });
  });

  it("does not show title when countdown already done at render", () => {
    const targetMs = Date.now() - 1000; // Already passed
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownStage
        title="Hidden Title"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    expect(screen.queryByText("Hidden Title")).not.toBeInTheDocument();
  });

  it("handles countdown near target time", () => {
    const targetMs = Date.now() + 5000; // 5 seconds away
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownStage
        title="Starting Soon"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    // Title should be visible when countdown is in progress
    expect(screen.getByText("Starting Soon")).toBeInTheDocument();
  });

  it("renders empty title if provided", () => {
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    const { container } = render(
      <CountdownStage
        title=""
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    // h1 should not be in document when title is empty string
    const h1 = container.querySelector("h1");
    // Empty title still renders h1 but with empty content
    expect(h1?.textContent).toBe("");
  });

  it("passes targetMs, initialNowMs, and labels to CountdownTimer", () => {
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    const { container } = render(
      <CountdownStage
        title="Event"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    // Verify labels are rendered
    expect(screen.getByText("Days")).toBeInTheDocument();
    expect(screen.getByText("Hours")).toBeInTheDocument();
    expect(screen.getByText("Minutes")).toBeInTheDocument();
  });

  it("supports responsive text sizing on title", () => {
    const targetMs = Date.now() + 1_000_000;
    const initialNowMs = Date.now();
    const labels = { days: "Days", hours: "Hours", minutes: "Minutes" };

    render(
      <CountdownStage
        title="Event"
        targetMs={targetMs}
        initialNowMs={initialNowMs}
        labels={labels}
      />
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1?.className).toMatch(/sm:text-\[32px\]/);
  });
});
