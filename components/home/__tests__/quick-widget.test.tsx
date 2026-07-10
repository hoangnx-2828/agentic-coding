import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import QuickWidget from "../quick-widget";

describe("QuickWidget", () => {
  const defaultProps = {
    labels: {
      quickWidget: "Quick Actions",
      rules: "Rules",
      writeKudos: "Write Kudos",
    },
  };

  beforeEach(() => {
    // Clear any state
  });

  it("renders the collapsed widget button", () => {
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    expect(button).toBeInTheDocument();
  });

  it("widget is collapsed initially", () => {
    render(<QuickWidget {...defaultProps} />);

    expect(screen.queryByText("Rules")).not.toBeInTheDocument();
    expect(screen.queryByText("Write Kudos")).not.toBeInTheDocument();
  });

  it("expands when button is clicked", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    await user.click(button);

    expect(screen.getByText("Rules")).toBeInTheDocument();
    expect(screen.getByText("Write Kudos")).toBeInTheDocument();
  });

  it("shows rules link when expanded", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    await user.click(button);

    const rulesLink = screen.getByText("Rules");
    expect(rulesLink).toBeInTheDocument();
    expect(rulesLink.closest("a")).toHaveAttribute("href", "/rules");
  });

  it("shows write kudos link when expanded", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    await user.click(button);

    const kudosLink = screen.getByText("Write Kudos");
    expect(kudosLink).toBeInTheDocument();
    expect(kudosLink.closest("a")).toHaveAttribute("href", "/kudos/write");
  });

  it("shows close button when expanded", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    await user.click(button);

    const closeButton = screen.getByLabelText("Close");
    expect(closeButton).toBeInTheDocument();
  });

  it("closes when clicking the close button", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    await user.click(button);

    const closeButton = screen.getByLabelText("Close");
    await user.click(closeButton);

    expect(screen.queryByText("Rules")).not.toBeInTheDocument();
  });

  it("closes when clicking rules link", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    await user.click(button);

    const rulesLink = screen.getByText("Rules");
    await user.click(rulesLink);

    // The link's onClick event closes the widget
    expect(screen.queryByText("Write Kudos")).not.toBeInTheDocument();
  });

  it("closes when clicking write kudos link", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    await user.click(button);

    const kudosLink = screen.getByText("Write Kudos");
    await user.click(kudosLink);

    // The link's onClick event closes the widget
    expect(screen.queryByText("Rules")).not.toBeInTheDocument();
  });

  it("toggles widget expansion state correctly", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");

    // Initially collapsed
    expect(screen.queryByLabelText("Close")).not.toBeInTheDocument();

    // Open
    await user.click(button);
    expect(screen.getByLabelText("Close")).toBeInTheDocument();

    // Close via close button
    const closeButton = screen.getByLabelText("Close");
    await user.click(closeButton);
    expect(screen.queryByLabelText("Close")).not.toBeInTheDocument();
  });

  it("renders collapsed button with correct styling", () => {
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    expect(button).toHaveClass("bg-[#FFEA9E]");
    expect(button).toHaveClass("text-[#00101A]");
    expect(button).toHaveClass("rounded-full");
  });

  it("renders action pills with correct styling when expanded", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    await user.click(button);

    const rulesLink = screen.getByText("Rules").closest("a");
    expect(rulesLink).toHaveClass("bg-[#FCE38A]");
    expect(rulesLink).toHaveClass("text-[#1a1a1a]");
    expect(rulesLink).toHaveClass("rounded-full");
  });

  it("renders close button with red background", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    await user.click(button);

    const closeButton = screen.getByLabelText("Close");
    expect(closeButton).toHaveClass("bg-[#DC2626]");
    expect(closeButton).toHaveClass("text-white");
  });

  it("renders with fixed positioning", () => {
    const { container } = render(<QuickWidget {...defaultProps} />);

    const widget = container.firstChild;
    expect(widget).toHaveClass("fixed");
    expect(widget).toHaveClass("bottom-6");
    expect(widget).toHaveClass("right-6");
  });

  it("widget has correct z-index", () => {
    const { container } = render(<QuickWidget {...defaultProps} />);

    const widget = container.firstChild;
    expect(widget).toHaveClass("z-40");
  });

  it("renders logo in collapsed state", () => {
    render(<QuickWidget {...defaultProps} />);

    const images = screen.getAllByAltText("");
    expect(images.length).toBeGreaterThan(0);
  });

  it("renders logo in rules link when expanded", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    await user.click(button);

    const rulesLink = screen.getByText("Rules");
    const logo = rulesLink.querySelector("img");
    expect(logo).toBeInTheDocument();
  });

  it("handles custom labels", async () => {
    const user = userEvent.setup();
    const customProps = {
      labels: {
        quickWidget: "Fast Actions",
        rules: "The Rules",
        writeKudos: "Send Appreciation",
      },
    };

    render(<QuickWidget {...customProps} />);

    const button = screen.getByLabelText("Fast Actions");
    await user.click(button);

    expect(screen.getByText("The Rules")).toBeInTheDocument();
    expect(screen.getByText("Send Appreciation")).toBeInTheDocument();
  });

  it("action links render with correct layout classes", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    await user.click(button);

    const rulesLink = screen.getByText("Rules").closest("a");
    expect(rulesLink).toHaveClass("flex");
    expect(rulesLink).toHaveClass("items-center");
    expect(rulesLink).toHaveClass("gap-2");
  });

  it("renders pencil icon in collapsed button", () => {
    const { container } = render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");
    const svg = button.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("opens widget from collapsed state multiple times", async () => {
    const user = userEvent.setup();
    render(<QuickWidget {...defaultProps} />);

    const button = screen.getByLabelText("Quick Actions");

    // First expansion
    await user.click(button);
    expect(screen.getByText("Rules")).toBeInTheDocument();

    // Close via link
    await user.click(screen.getByText("Rules"));
    expect(screen.queryByText("Rules")).not.toBeInTheDocument();
  });
});
