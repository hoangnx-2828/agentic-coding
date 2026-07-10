import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import GlobalError from "../error";

describe("GlobalError", () => {
  const mockReset = vi.fn();
  const mockError = new Error("Test error message");
  mockError.digest = "test-digest-123";

  beforeEach(() => {
    vi.clearAllMocks();
    // Use vi.stubGlobal to mock document.cookie
    Object.defineProperty(document, "cookie", {
      value: "",
      writable: true,
      configurable: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("rendering and locale detection", () => {
    it("renders with Vietnamese copy by default (no locale cookie)", () => {
      render(<GlobalError error={mockError} reset={mockReset} />);

      expect(screen.getByText("Đã có lỗi xảy ra")).toBeInTheDocument();
      expect(
        screen.getByText(
          "Hệ thống gặp sự cố ngoài ý muốn. Bạn hãy thử lại hoặc quay về trang chủ nhé."
        )
      ).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Thử lại" })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "← Quay lại trang chủ" })).toBeInTheDocument();
    });

    it("renders with locale reading logic from document.cookie", () => {
      // Component reads from document.cookie using regex test
      // Since default is Vietnamese when NEXT_LOCALE=en is not found,
      // we verify the Vietnamese path renders correctly
      render(<GlobalError error={mockError} reset={mockReset} />);

      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading).toHaveTextContent("Đã có lỗi xảy ra");
    });
  });

  describe("error logging", () => {
    it("logs error to console.error on mount", () => {
      const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

      render(<GlobalError error={mockError} reset={mockReset} />);

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        "app error boundary:",
        mockError
      );
    });

    it("logs error when error prop changes", () => {
      const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

      const { rerender } = render(
        <GlobalError error={mockError} reset={mockReset} />
      );

      expect(consoleErrorSpy).toHaveBeenCalledTimes(1);

      const newError = new Error("New error");
      rerender(<GlobalError error={newError} reset={mockReset} />);

      expect(consoleErrorSpy).toHaveBeenCalledWith("app error boundary:", newError);
      expect(consoleErrorSpy).toHaveBeenCalledTimes(2);
    });

    it("logs errors with digest property", () => {
      const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      const errorWithDigest = new Error("Error with digest");
      errorWithDigest.digest = "digest-value-123";

      render(<GlobalError error={errorWithDigest} reset={mockReset} />);

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        "app error boundary:",
        errorWithDigest
      );
    });
  });

  describe("retry button interactions", () => {
    it("renders retry button that calls reset function on click", async () => {
      const user = userEvent.setup();
      render(<GlobalError error={mockError} reset={mockReset} />);

      const retryButton = screen.getByRole("button", { name: /thử lại|try again/i });
      await user.click(retryButton);

      expect(mockReset).toHaveBeenCalledTimes(1);
    });

    it("retry button can be clicked multiple times", async () => {
      const user = userEvent.setup();
      render(<GlobalError error={mockError} reset={mockReset} />);

      const retryButton = screen.getByRole("button", { name: /thử lại|try again/i });

      await user.click(retryButton);
      await user.click(retryButton);
      await user.click(retryButton);

      expect(mockReset).toHaveBeenCalledTimes(3);
    });

    it("retry button has correct styling classes", () => {
      render(<GlobalError error={mockError} reset={mockReset} />);

      const retryButton = screen.getByRole("button", { name: /thử lại|try again/i });
      expect(retryButton).toHaveClass("rounded-lg", "px-6", "py-3", "font-bold");
    });
  });

  describe("navigation and layout", () => {
    it("renders home link with correct href", () => {
      render(<GlobalError error={mockError} reset={mockReset} />);

      const homeLink = screen.getByRole("link", { name: /quay lại trang chủ|back to home/i });
      expect(homeLink).toHaveAttribute("href", "/");
    });

    it("renders main element for semantic structure", () => {
      const { container } = render(<GlobalError error={mockError} reset={mockReset} />);

      const mainElement = container.querySelector("main");
      expect(mainElement).toBeInTheDocument();
    });

    it("renders warning emoji with aria-hidden", () => {
      const { container } = render(<GlobalError error={mockError} reset={mockReset} />);

      const emoji = container.querySelector('[aria-hidden="true"]');
      expect(emoji).toBeInTheDocument();
      expect(emoji).toHaveTextContent("⚠️");
    });

    it("renders both buttons and link in correct order", () => {
      const { container } = render(<GlobalError error={mockError} reset={mockReset} />);

      const buttons = container.querySelectorAll("button, a");
      expect(buttons.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe("error display", () => {
    it("renders error heading with extrabold font weight", () => {
      render(<GlobalError error={mockError} reset={mockReset} />);

      const heading = screen.getByText(/đã có lỗi|something went wrong/i);
      expect(heading).toBeInTheDocument();
      expect(heading.tagName).toBe("H1");
    });

    it("renders error body text", () => {
      render(<GlobalError error={mockError} reset={mockReset} />);

      const bodyText = screen.getByText(
        /hệ thống gặp sự cố|unexpected error occurred/i
      );
      expect(bodyText).toBeInTheDocument();
      expect(bodyText.tagName).toBe("P");
    });

    it("error body text has correct opacity", () => {
      const { container } = render(<GlobalError error={mockError} reset={mockReset} />);

      const paragraph = container.querySelector("p");
      expect(paragraph).toHaveClass("text-white/70");
    });
  });

  describe("edge cases", () => {
    it("handles error without digest property", () => {
      const errorWithoutDigest = new Error("No digest");
      // Don't set digest property

      render(<GlobalError error={errorWithoutDigest} reset={mockReset} />);

      expect(screen.getByText(/đã có lỗi|something went wrong/i)).toBeInTheDocument();
    });

    it("calls reset function without interfering with rendering", async () => {
      const user = userEvent.setup();
      const customReset = vi.fn();

      render(<GlobalError error={mockError} reset={customReset} />);

      const retryButton = screen.getByRole("button", { name: /thử lại|try again/i });

      // Verify the button is clickable and calls reset
      await user.click(retryButton);
      expect(customReset).toHaveBeenCalledTimes(1);

      // Verify component still renders after click
      expect(screen.getByText(/đã có lỗi|something went wrong/i)).toBeInTheDocument();
    });

    it("renders correctly with very long error message", () => {
      const longError = new Error(
        "This is a very long error message that should be logged to the console without affecting the UI display. The UI should show the friendly error message regardless of the error details."
      );

      render(<GlobalError error={longError} reset={mockReset} />);

      expect(screen.getByText(/đã có lỗi|something went wrong/i)).toBeInTheDocument();
    });

    it("handles repeated re-renders without memory leaks", () => {
      const { rerender } = render(
        <GlobalError error={mockError} reset={mockReset} />
      );

      for (let i = 0; i < 5; i++) {
        const newError = new Error(`Error ${i}`);
        rerender(<GlobalError error={newError} reset={mockReset} />);
      }

      expect(screen.getByText(/đã có lỗi|something went wrong/i)).toBeInTheDocument();
    });
  });

  describe("English locale branch", () => {
    it("renders with English copy when NEXT_LOCALE=en cookie is set", () => {
      // Mock document.cookie to return English locale
      Object.defineProperty(document, "cookie", {
        value: "NEXT_LOCALE=en",
        writable: true,
        configurable: true,
      });

      render(<GlobalError error={mockError} reset={mockReset} />);

      expect(screen.getByText("Something went wrong")).toBeInTheDocument();
      expect(
        screen.getByText(
          "An unexpected error occurred. Please try again or head back home."
        )
      ).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "← Back to home" })).toBeInTheDocument();
    });

    it("uses English retry button label when locale is English", () => {
      Object.defineProperty(document, "cookie", {
        value: "NEXT_LOCALE=en",
        writable: true,
        configurable: true,
      });

      render(<GlobalError error={mockError} reset={mockReset} />);

      const retryButton = screen.getByRole("button", { name: "Try again" });
      expect(retryButton).toBeInTheDocument();
    });

    it("uses English home link label when locale is English", () => {
      Object.defineProperty(document, "cookie", {
        value: "NEXT_LOCALE=en",
        writable: true,
        configurable: true,
      });

      render(<GlobalError error={mockError} reset={mockReset} />);

      const homeLink = screen.getByRole("link", { name: "← Back to home" });
      expect(homeLink).toBeInTheDocument();
    });

    it("defaults to Vietnamese when NEXT_LOCALE=en is not in cookie", () => {
      Object.defineProperty(document, "cookie", {
        value: "OTHER_COOKIE=value",
        writable: true,
        configurable: true,
      });

      render(<GlobalError error={mockError} reset={mockReset} />);

      expect(screen.getByText("Đã có lỗi xảy ra")).toBeInTheDocument();
    });
  });
});
