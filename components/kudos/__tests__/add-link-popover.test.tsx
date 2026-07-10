import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddLinkPopover from "../add-link-popover";

describe("AddLinkPopover", () => {
  const mockLabels = {
    title: "Add Link",
    text: "Link Text",
    url: "Link URL",
    cancel: "Cancel",
    save: "Save",
  };

  const mockOnSave = vi.fn();
  const mockOnClose = vi.fn();

  const defaultProps = {
    labels: mockLabels,
    onSave: mockOnSave,
    onClose: mockOnClose,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders title", () => {
    render(<AddLinkPopover {...defaultProps} />);
    expect(screen.getByText("Add Link")).toBeInTheDocument();
  });

  it("renders text label", () => {
    render(<AddLinkPopover {...defaultProps} />);
    expect(screen.getByText("Link Text")).toBeInTheDocument();
  });

  it("renders URL label", () => {
    render(<AddLinkPopover {...defaultProps} />);
    expect(screen.getByText("Link URL")).toBeInTheDocument();
  });

  it("renders cancel button with cancel label and icon", () => {
    render(<AddLinkPopover {...defaultProps} />);
    expect(screen.getByRole("button", { name: /Cancel/ })).toBeInTheDocument();
  });

  it("renders save button with save label and icon", () => {
    render(<AddLinkPopover {...defaultProps} />);
    expect(screen.getByRole("button", { name: /Save/ })).toBeInTheDocument();
  });

  it("renders text input field", () => {
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");
    expect(inputs.length).toBeGreaterThanOrEqual(1);
  });

  it("renders URL input field with placeholder", () => {
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");
    const urlInput = inputs.find((input) => (input as HTMLInputElement).placeholder === "https://");
    expect(urlInput).toBeInTheDocument();
  });

  it("calls onClose when cancel button clicked", async () => {
    const user = userEvent.setup();
    render(<AddLinkPopover {...defaultProps} />);
    const cancelButton = screen.getByRole("button", { name: /Cancel/ });
    await user.click(cancelButton);
    expect(mockOnClose).toHaveBeenCalledOnce();
  });

  it("calls onSave with trimmed text and URL when both provided", async () => {
    const user = userEvent.setup();
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");
    const textInput = inputs[0];
    const urlInput = inputs[1];

    await user.type(textInput, "  Click here  ");
    await user.type(urlInput, "  https://example.com  ");

    const saveButton = screen.getByRole("button", { name: /Save/ });
    await user.click(saveButton);

    expect(mockOnSave).toHaveBeenCalledWith("Click here", "https://example.com");
  });

  it("calls onSave with URL as text when text is empty", async () => {
    const user = userEvent.setup();
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");
    const urlInput = inputs[1];

    await user.type(urlInput, "https://example.com");

    const saveButton = screen.getByRole("button", { name: /Save/ });
    await user.click(saveButton);

    expect(mockOnSave).toHaveBeenCalledWith("https://example.com", "https://example.com");
  });

  it("calls onSave with URL as text when text contains only whitespace", async () => {
    const user = userEvent.setup();
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");
    const textInput = inputs[0];
    const urlInput = inputs[1];

    await user.type(textInput, "   ");
    await user.type(urlInput, "https://example.com");

    const saveButton = screen.getByRole("button", { name: /Save/ });
    await user.click(saveButton);

    expect(mockOnSave).toHaveBeenCalledWith("https://example.com", "https://example.com");
  });

  it("does not call onSave when URL is empty", async () => {
    const user = userEvent.setup();
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");
    const textInput = inputs[0];

    await user.type(textInput, "Some text");

    const saveButton = screen.getByRole("button", { name: /Save/ });
    await user.click(saveButton);

    expect(mockOnSave).not.toHaveBeenCalled();
  });

  it("does not call onSave when URL contains only whitespace", async () => {
    const user = userEvent.setup();
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");
    const textInput = inputs[0];
    const urlInput = inputs[1];

    await user.type(textInput, "Some text");
    await user.type(urlInput, "   ");

    const saveButton = screen.getByRole("button", { name: /Save/ });
    await user.click(saveButton);

    expect(mockOnSave).not.toHaveBeenCalled();
  });

  it("updates text input value on user input", async () => {
    const user = userEvent.setup();
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");
    const textInput = inputs[0] as HTMLInputElement;

    await user.type(textInput, "Hello");

    expect(textInput.value).toBe("Hello");
  });

  it("updates URL input value on user input", async () => {
    const user = userEvent.setup();
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");
    const urlInput = inputs[1] as HTMLInputElement;

    await user.type(urlInput, "https://example.com");

    expect(urlInput.value).toBe("https://example.com");
  });

  it("starts with empty input fields", () => {
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");
    expect((inputs[0] as HTMLInputElement).value).toBe("");
    expect((inputs[1] as HTMLInputElement).value).toBe("");
  });

  it("renders as absolute positioned element", () => {
    const { container } = render(<AddLinkPopover {...defaultProps} />);
    const popover = container.firstChild;
    expect(popover).toHaveClass("absolute");
  });

  it("renders with proper styling classes", () => {
    const { container } = render(<AddLinkPopover {...defaultProps} />);
    const popover = container.firstChild;
    expect(popover).toHaveClass("rounded-2xl", "bg-[#FCF5E0]", "shadow-xl");
  });

  it("renders title with correct styling", () => {
    const { container } = render(<AddLinkPopover {...defaultProps} />);
    const title = container.querySelector("h3");
    expect(title).toHaveClass("text-lg", "font-bold", "text-[#1a1a1a]");
    expect(title).toHaveTextContent("Add Link");
  });

  it("renders both input fields with proper styling", () => {
    const { container } = render(<AddLinkPopover {...defaultProps} />);
    const inputs = container.querySelectorAll("input");
    inputs.forEach((input) => {
      expect(input).toHaveClass("rounded-lg", "border", "border-[#D9CBA6]", "bg-white");
    });
  });

  it("renders button grid with correct layout", () => {
    const { container } = render(<AddLinkPopover {...defaultProps} />);
    const grid = container.querySelector(".grid");
    expect(grid).toHaveClass("grid-cols-[1fr_2fr]");
  });

  it("renders cancel button with border", () => {
    const { container } = render(<AddLinkPopover {...defaultProps} />);
    const cancelButton = Array.from(container.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Cancel")
    );
    expect(cancelButton).toHaveClass("border", "border-[#1a1a1a]");
  });

  it("renders save button with yellow background", () => {
    const { container } = render(<AddLinkPopover {...defaultProps} />);
    const saveButton = Array.from(container.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Save")
    );
    expect(saveButton).toHaveClass("bg-[#FCE38A]");
  });

  it("uses montserrat font via inline style", () => {
    const { container } = render(<AddLinkPopover {...defaultProps} />);
    const popover = container.firstChild as HTMLElement;
    expect(popover.getAttribute("style")).toContain("--font-montserrat");
  });

  it("handles rapid input changes", async () => {
    const user = userEvent.setup();
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");
    const textInput = inputs[0] as HTMLInputElement;

    await user.type(textInput, "a");
    expect(textInput.value).toBe("a");
    await user.type(textInput, "b");
    expect(textInput.value).toBe("ab");
    await user.type(textInput, "c");
    expect(textInput.value).toBe("abc");
  });

  it("allows clearing input by directly changing value", async () => {
    const user = userEvent.setup();
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");
    const textInput = inputs[0] as HTMLInputElement;

    await user.type(textInput, "hello");
    expect(textInput.value).toBe("hello");

    // Manually clear the input (simulating user clearing with backspaces)
    await user.clear(textInput);
    expect(textInput.value).toBe("");
  });

  it("trims whitespace from both text and URL before calling onSave", async () => {
    const user = userEvent.setup();
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");

    await user.type(inputs[0], "\t  Link text  \n");
    await user.type(inputs[1], "  https://example.com  ");

    const saveButton = screen.getByRole("button", { name: /Save/ });
    await user.click(saveButton);

    expect(mockOnSave).toHaveBeenCalledWith("Link text", "https://example.com");
  });

  it("does not call onClose when save button clicked", async () => {
    const user = userEvent.setup();
    render(<AddLinkPopover {...defaultProps} />);
    const inputs = screen.getAllByRole("textbox");

    await user.type(inputs[0], "text");
    await user.type(inputs[1], "https://example.com");

    const saveButton = screen.getByRole("button", { name: /Save/ });
    await user.click(saveButton);

    expect(mockOnClose).not.toHaveBeenCalled();
  });

  it("displays URL icon next to save label", () => {
    const { container } = render(<AddLinkPopover {...defaultProps} />);
    const saveButton = Array.from(container.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Save")
    );
    expect(saveButton?.textContent).toContain("🔗");
  });

  it("displays X icon next to cancel label", () => {
    const { container } = render(<AddLinkPopover {...defaultProps} />);
    const cancelButton = Array.from(container.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Cancel")
    );
    expect(cancelButton?.textContent).toContain("✕");
  });
});
