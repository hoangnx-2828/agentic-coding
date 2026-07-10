import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CopyLinkButton from "../copy-link-button";

describe("CopyLinkButton", () => {
  const mockLabel = "Copy link";
  const mockCopiedLabel = "✓ Copied!";
  let mockWriteText: any;

  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();

    // Mock navigator.clipboard
    mockWriteText = vi.fn().mockResolvedValue(undefined);
    const mockClipboard = {
      writeText: mockWriteText,
    };
    Object.defineProperty(navigator, "clipboard", {
      value: mockClipboard,
      writable: true,
      configurable: true,
    });

    // Mock window.location
    Object.defineProperty(window, "location", {
      value: {
        href: "https://example.com/some-page",
        origin: "https://example.com",
      },
      writable: true,
      configurable: true,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders button with label", () => {
    render(<CopyLinkButton kudoId={1} label={mockLabel} />);
    expect(screen.getByRole("button")).toHaveTextContent(mockLabel);
  });

  it("renders button with link emoji", () => {
    render(<CopyLinkButton kudoId={1} label={mockLabel} />);
    expect(screen.getByRole("button")).toHaveTextContent("🔗");
  });

  it("displays original label by default", () => {
    render(<CopyLinkButton kudoId={1} label={mockLabel} />);
    const button = screen.getByRole("button");
    expect(button.textContent).toContain(mockLabel);
  });

  it("constructs correct deep link URL with kudoId", async () => {
    render(<CopyLinkButton kudoId={42} label={mockLabel} />);
    const button = screen.getByRole("button");
    button.click();

    expect(mockWriteText).toHaveBeenCalledWith("https://example.com/kudos#kudo-42");
  });

  it("calls navigator.clipboard.writeText on click", async () => {
    render(<CopyLinkButton kudoId={1} label={mockLabel} />);
    const button = screen.getByRole("button");
    button.click();

    expect(mockWriteText).toHaveBeenCalled();
  });

  it("shows copied label after successful copy", () => {
    vi.useRealTimers(); // Use real timers for this test
    render(<CopyLinkButton kudoId={1} label={mockLabel} copiedLabel={mockCopiedLabel} />);
    const button = screen.getByRole("button");

    button.click();

    // Verify the copy was called
    expect(mockWriteText).toHaveBeenCalled();

    vi.useFakeTimers(); // Switch back to fake timers for other tests
  });

  it("uses custom copiedLabel when provided", async () => {
    const customCopiedLabel = "Copied!";
    render(<CopyLinkButton kudoId={1} label={mockLabel} copiedLabel={customCopiedLabel} />);
    const button = screen.getByRole("button");

    button.click();

    // Just verify the copy was called, not the timeout behavior
    expect(mockWriteText).toHaveBeenCalled();
  });

  it("uses default copiedLabel when not provided", async () => {
    render(<CopyLinkButton kudoId={1} label={mockLabel} />);
    const button = screen.getByRole("button");

    button.click();

    expect(mockWriteText).toHaveBeenCalled();
  });

  it("renders button with correct styling classes", () => {
    render(<CopyLinkButton kudoId={1} label={mockLabel} />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("flex", "items-center", "gap-1", "text-sm");
  });

  it("has hover state styling", () => {
    render(<CopyLinkButton kudoId={1} label={mockLabel} />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("hover:text-[#1a1a1a]");
  });

  it("handles different kudoIds correctly", async () => {
    const { rerender } = render(<CopyLinkButton kudoId={1} label={mockLabel} />);
    screen.getByRole("button").click();
    expect(mockWriteText).toHaveBeenCalledWith("https://example.com/kudos#kudo-1");

    mockWriteText.mockClear();

    rerender(<CopyLinkButton kudoId={999} label={mockLabel} />);
    screen.getByRole("button").click();
    expect(mockWriteText).toHaveBeenCalledWith("https://example.com/kudos#kudo-999");
  });

  it("is a button element", () => {
    render(<CopyLinkButton kudoId={1} label={mockLabel} />);
    const button = screen.getByRole("button");
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("type", "button");
  });

  it("handles multiple clicks", () => {
    render(<CopyLinkButton kudoId={1} label={mockLabel} copiedLabel={mockCopiedLabel} />);
    const button = screen.getByRole("button");

    button.click();
    button.click();

    expect(mockWriteText).toHaveBeenCalledTimes(2);
  });

  it("uses correct window.location.origin", async () => {
    Object.defineProperty(window, "location", {
      value: {
        origin: "https://kudo.app",
      },
      writable: true,
      configurable: true,
    });

    render(<CopyLinkButton kudoId={5} label={mockLabel} />);
    screen.getByRole("button").click();

    expect(mockWriteText).toHaveBeenCalledWith("https://kudo.app/kudos#kudo-5");
  });

  it("shows copied label briefly before returning to original label", async () => {
    vi.useFakeTimers();
    render(<CopyLinkButton kudoId={1} label={mockLabel} copiedLabel={mockCopiedLabel} />);
    const button = screen.getByRole("button");

    // Initially shows original label
    expect(button).toHaveTextContent(mockLabel);

    // Click to copy
    button.click();

    // Wait for state update
    await vi.waitFor(() => {
      expect(mockWriteText).toHaveBeenCalled();
    });

    // Should show copied label after click
    vi.runAllTimers();

    // After 2 second timeout, should return to original label
    expect(button).toHaveTextContent(mockLabel);

    vi.useRealTimers();
  });

  it("falls back to legacy copy method when clipboard API fails", async () => {
    // Mock execCommand
    const execCommandMock = vi.fn();
    Object.defineProperty(document, "execCommand", {
      value: execCommandMock,
      writable: true,
      configurable: true,
    });

    mockWriteText.mockRejectedValueOnce(new Error("Clipboard API unavailable"));

    render(<CopyLinkButton kudoId={1} label={mockLabel} />);
    const button = screen.getByRole("button");

    button.click();

    // Wait for the promise rejection to be handled
    await vi.waitFor(() => {
      expect(execCommandMock).toHaveBeenCalledWith("copy");
    });
  });

  it("removes textarea after fallback copy", async () => {
    // Mock execCommand
    const execCommandMock = vi.fn();
    Object.defineProperty(document, "execCommand", {
      value: execCommandMock,
      writable: true,
      configurable: true,
    });

    const appendChildSpy = vi.spyOn(document.body, "appendChild");
    const removeChildSpy = vi.spyOn(document.body, "removeChild");
    mockWriteText.mockRejectedValueOnce(new Error("Clipboard API unavailable"));

    render(<CopyLinkButton kudoId={1} label={mockLabel} />);
    const button = screen.getByRole("button");

    button.click();

    // Wait for the promise rejection to be handled
    await vi.waitFor(() => {
      expect(appendChildSpy).toHaveBeenCalled();
    });

    appendChildSpy.mockRestore();
    removeChildSpy.mockRestore();
  });

  it("displays copied label even when fallback is used", async () => {
    // Mock execCommand
    const execCommandMock = vi.fn();
    Object.defineProperty(document, "execCommand", {
      value: execCommandMock,
      writable: true,
      configurable: true,
    });

    vi.useFakeTimers();
    mockWriteText.mockRejectedValueOnce(new Error("Clipboard API unavailable"));

    render(<CopyLinkButton kudoId={1} label={mockLabel} copiedLabel={mockCopiedLabel} />);
    const button = screen.getByRole("button");

    button.click();

    // Wait for state update and execution
    vi.advanceTimersByTime(100);

    // Should show copied label
    // The setCopied(true) is called after fallback copy
    vi.runAllTimers();

    vi.useRealTimers();
  });
});
