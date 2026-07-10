import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import HeroSection from "../hero-section";

vi.mock("@/components/countdown/countdown-timer", () => ({
  CountdownTimer: ({ targetMs, initialNowMs, labels }: any) => (
    <div data-testid="countdown-timer">
      Countdown: {targetMs} - {initialNowMs} - {labels.days}
    </div>
  ),
}));

describe("HeroSection", () => {
  const defaultProps = {
    t: {
      hero: {
        comingSoon: "Coming Soon",
        timeLabel: "Time: ",
        timeValue: "7:00 PM",
        locationLabel: "Location: ",
        locationValue: "HQ",
        livestream: "Live Stream",
        aboutAwards: "Learn About Awards",
        aboutKudos: "Learn About Kudos",
      },
    },
    countdownLabels: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
    },
    targetMs: 1234567890,
    initialNowMs: 1000000000,
  };

  it("renders the hero section", () => {
    const { container } = render(<HeroSection {...defaultProps} />);

    const section = container.querySelector("section");
    expect(section).toBeInTheDocument();
  });

  it("renders the ROOT FURTHER wordmark image", () => {
    render(<HeroSection {...defaultProps} />);

    const image = screen.getByAltText("Coming Soon");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "/keyvisual/root-further-wordmark.png");
  });

  it("renders the Coming Soon label", () => {
    render(<HeroSection {...defaultProps} />);

    expect(screen.getByText("Coming Soon")).toBeInTheDocument();
  });

  it("wraps the countdown in a link to the /countdown page", () => {
    render(<HeroSection {...defaultProps} />);

    const link = screen.getByTestId("countdown-timer").closest("a");
    expect(link).toHaveAttribute("href", "/countdown");
  });

  it("renders the countdown timer component", () => {
    render(<HeroSection {...defaultProps} />);

    expect(screen.getByTestId("countdown-timer")).toBeInTheDocument();
  });

  it("passes correct props to countdown timer", () => {
    render(<HeroSection {...defaultProps} />);

    const countdown = screen.getByTestId("countdown-timer");
    expect(countdown).toHaveTextContent("1234567890");
    expect(countdown).toHaveTextContent("1000000000");
    expect(countdown).toHaveTextContent("Days");
  });

  it("renders event time information", () => {
    render(<HeroSection {...defaultProps} />);

    expect(screen.getByText(/Time:/)).toBeInTheDocument();
    expect(screen.getByText("7:00 PM")).toBeInTheDocument();
  });

  it("renders event location information", () => {
    render(<HeroSection {...defaultProps} />);

    expect(screen.getByText(/Location:/)).toBeInTheDocument();
    expect(screen.getByText("HQ")).toBeInTheDocument();
  });

  it("renders livestream information", () => {
    render(<HeroSection {...defaultProps} />);

    expect(screen.getByText("Live Stream")).toBeInTheDocument();
  });

  it("renders Learn About Awards button", () => {
    render(<HeroSection {...defaultProps} />);

    const awardsLink = screen.getByText("Learn About Awards");
    expect(awardsLink).toBeInTheDocument();
    expect(awardsLink.closest("a")).toHaveAttribute("href", "/#awards");
  });

  it("renders Learn About Kudos button", () => {
    render(<HeroSection {...defaultProps} />);

    const kudosLink = screen.getByText("Learn About Kudos");
    expect(kudosLink).toBeInTheDocument();
    expect(kudosLink.closest("a")).toHaveAttribute("href", "/kudos");
  });

  it("renders both CTA buttons with correct styling", () => {
    render(<HeroSection {...defaultProps} />);

    const awardsLink = screen.getByText("Learn About Awards").closest("a");
    const kudosLink = screen.getByText("Learn About Kudos").closest("a");

    expect(awardsLink).toHaveClass("bg-[#FFEA9E]");
    expect(awardsLink).toHaveClass("rounded-lg");
    expect(kudosLink).toHaveClass("ring-1");
    expect(kudosLink).toHaveClass("ring-white/40");
  });

  it("renders with correct image dimensions", () => {
    render(<HeroSection {...defaultProps} />);

    const image = screen.getByAltText("Coming Soon");
    expect(image).toHaveAttribute("width", "451");
    expect(image).toHaveAttribute("height", "200");
  });

  it("renders image with responsive sizing classes", () => {
    render(<HeroSection {...defaultProps} />);

    const image = screen.getByAltText("Coming Soon");
    expect(image).toHaveClass("h-auto");
    expect(image).toHaveClass("w-[280px]");
  });

  it("handles long time and location values", () => {
    const props = {
      ...defaultProps,
      t: {
        hero: {
          ...defaultProps.t.hero,
          timeValue: "Monday, December 5, 2025 at 7:00 PM",
          locationValue: "Saigon Convention & Exhibition Center",
        },
      },
    };

    render(<HeroSection {...props} />);

    expect(screen.getByText("Monday, December 5, 2025 at 7:00 PM")).toBeInTheDocument();
    expect(screen.getByText("Saigon Convention & Exhibition Center")).toBeInTheDocument();
  });

  it("renders with correct structure", () => {
    const { container } = render(<HeroSection {...defaultProps} />);

    // Check that section contains the key elements
    const section = container.querySelector("section");
    expect(section?.querySelector("img")).toBeInTheDocument();
    expect(section?.querySelector("[data-testid='countdown-timer']")).toBeInTheDocument();
  });
});
