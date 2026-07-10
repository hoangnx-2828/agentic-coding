import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import KudoFeedCard from "../kudo-feed-card";

// Stub the card so the test focuses on KudoFeedCard's preview↔popup behaviour:
// the stub surfaces the props that matter (previewChars, onCardClick, onClose).
vi.mock("../kudo-post-card", () => ({
  default: ({ previewChars, onCardClick, onClose }: any) => (
    <div data-testid="card" data-preview={String(previewChars)}>
      {onCardClick ? <button onClick={onCardClick}>open</button> : null}
      {onClose ? <button onClick={onClose}>close</button> : null}
    </div>
  ),
}));

const labels = {
  copyLink: "Copy",
  copied: "Copied",
  spam: "Spam",
  anonymous: "Anon",
  editLabel: "Edit",
  viewDetail: "View",
  close: "Đóng",
};

const kudo = { id: 1, message: "x".repeat(500) } as any;

describe("KudoFeedCard", () => {
  beforeEach(() => vi.clearAllMocks());

  it("renders a truncated preview (previewChars=200) and no popup initially", () => {
    render(<KudoFeedCard kudo={kudo} labels={labels} />);
    const card = screen.getByTestId("card");
    expect(card).toHaveAttribute("data-preview", "200");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens the View-Kudo popup with the FULL card on click", () => {
    render(<KudoFeedCard kudo={kudo} labels={labels} />);
    fireEvent.click(screen.getByText("open"));

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    // The popup card renders WITHOUT previewChars → full untruncated content.
    const cards = screen.getAllByTestId("card");
    const popupCard = cards.find((c) => c.getAttribute("data-preview") === "undefined");
    expect(popupCard).toBeTruthy();
  });

  it("closes the popup via the close button", () => {
    render(<KudoFeedCard kudo={kudo} labels={labels} />);
    fireEvent.click(screen.getByText("open"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    fireEvent.click(screen.getByText("close"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes the popup on backdrop click", () => {
    render(<KudoFeedCard kudo={kudo} labels={labels} />);
    fireEvent.click(screen.getByText("open"));

    fireEvent.click(screen.getByRole("dialog"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes the popup on Escape", () => {
    render(<KudoFeedCard kudo={kudo} labels={labels} />);
    fireEvent.click(screen.getByText("open"));

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("honours a custom previewChars", () => {
    render(<KudoFeedCard kudo={kudo} labels={labels} previewChars={80} />);
    expect(screen.getByTestId("card")).toHaveAttribute("data-preview", "80");
  });
});
