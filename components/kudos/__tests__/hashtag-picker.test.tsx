import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HashtagPicker from "../hashtag-picker";

describe("HashtagPicker", () => {
  const defaultProps = {
    selected: [],
    onChange: vi.fn(),
    max: 5,
    addLabel: "Add hashtag",
    maxLabel: "Max 5",
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders selected hashtags as pills with close buttons", () => {
    const props = { ...defaultProps, selected: ["High-perorming", "GO FAST"] };
    render(<HashtagPicker {...props} />);
    expect(screen.getByText("#High-perorming")).toBeInTheDocument();
    expect(screen.getByText("#GO FAST")).toBeInTheDocument();
  });

  it("shows add button when selected.length < max", () => {
    const props = { ...defaultProps, selected: ["High-perorming"] };
    render(<HashtagPicker {...props} />);
    expect(screen.getByText("+ Add hashtag")).toBeInTheDocument();
  });

  it("hides add button when selected.length >= max", () => {
    const props = {
      ...defaultProps,
      selected: ["High-perorming", "BE PROFESSIONAL", "BE OPTIMISTIC", "BE A TEAM", "THINK OUTSIDE THE BOX"],
      max: 5,
    };
    render(<HashtagPicker {...props} />);
    expect(screen.queryByText("+ Add hashtag")).not.toBeInTheDocument();
  });

  it("toggles dropdown open/closed on add button click", async () => {
    const user = userEvent.setup();
    const props = { ...defaultProps };
    render(<HashtagPicker {...props} />);

    // Dropdown should not be visible initially
    expect(screen.queryByText("#High-perorming")).not.toBeInTheDocument();

    // Click add button to open
    const addButton = screen.getByText("+ Add hashtag");
    await user.click(addButton);

    // Dropdown should be visible
    expect(screen.getByText("#High-perorming")).toBeInTheDocument();
  });

  it("toggles hashtag selection on preset click", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const props = { ...defaultProps, onChange };
    const { container } = render(<HashtagPicker {...props} />);

    // Open dropdown
    const addButton = screen.getByText("+ Add hashtag");
    await user.click(addButton);

    // Wait for dropdown to appear and click the first hashtag
    await waitFor(() => {
      const ul = container.querySelector("ul");
      expect(ul).toBeInTheDocument();
      expect(ul?.getAttribute("class")?.includes("bg-[#0B0F12]")).toBe(true);
    });

    // Get the first button in the dropdown
    const ul = container.querySelector("ul");
    const dropdownButtons = ul?.querySelectorAll("button");
    if (dropdownButtons && dropdownButtons.length > 0) {
      await user.click(dropdownButtons[0] as HTMLElement);
      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    }
  });

  it("removes hashtag when close button clicked on selected pill", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const props = { ...defaultProps, selected: ["High-perorming", "GO FAST"], onChange };
    render(<HashtagPicker {...props} />);

    // Find the close button for the first pill
    const closeButtons = screen.getAllByText("✕");
    await user.click(closeButtons[0]);

    expect(onChange).toHaveBeenCalledWith(["GO FAST"]);
  });

  it("does not add hashtag if max is reached", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const props = {
      ...defaultProps,
      selected: ["High-perorming", "BE PROFESSIONAL", "BE OPTIMISTIC", "BE A TEAM", "THINK OUTSIDE THE BOX"],
      max: 5,
      onChange,
    };
    render(<HashtagPicker {...props} />);

    // Add button should not be present, so we can't open dropdown
    expect(screen.queryByText("+ Add hashtag")).not.toBeInTheDocument();
  });

  it("closes dropdown when clicking outside (mousedown on document)", async () => {
    const user = userEvent.setup();
    const props = { ...defaultProps };
    const { container } = render(
      <div>
        <div data-testid="outside">Click here</div>
        <HashtagPicker {...props} />
      </div>
    );

    // Open dropdown
    await user.click(screen.getByText("+ Add hashtag"));
    await waitFor(() => {
      expect(screen.getByText("#High-perorming")).toBeInTheDocument();
    });

    // Click outside the dropdown on the document
    const outside = screen.getByTestId("outside");
    await user.click(outside);

    // Dropdown should close
    await waitFor(() => {
      expect(screen.queryByText("#High-perorming")).not.toBeInTheDocument();
    });
  });

  it("respects custom max prop", () => {
    const props = {
      ...defaultProps,
      selected: ["High-perorming", "BE PROFESSIONAL"],
      max: 2,
    };
    render(<HashtagPicker {...props} />);
    expect(screen.queryByText("+ Add hashtag")).not.toBeInTheDocument();
  });

  it("renders all preset hashtags in dropdown", async () => {
    const user = userEvent.setup();
    const props = { ...defaultProps };
    render(<HashtagPicker {...props} />);

    await user.click(screen.getByText("+ Add hashtag"));

    const presets = [
      "High-perorming",
      "BE PROFESSIONAL",
      "BE OPTIMISTIC",
      "BE A TEAM",
      "THINK OUTSIDE THE BOX",
      "GET RISKY",
      "GO FAST",
      "WASSHOI",
    ];

    for (const preset of presets) {
      expect(screen.getByText(`#${preset}`)).toBeInTheDocument();
    }
  });

  it("shows check mark on selected preset in dropdown", async () => {
    const user = userEvent.setup();
    const props = { ...defaultProps, selected: ["High-perorming"] };
    const { container } = render(<HashtagPicker {...props} />);

    await user.click(screen.getByText("+ Add hashtag"));

    await waitFor(() => {
      // Check that the selected item in dropdown has the checkmark span
      const selectedButton = Array.from(container.querySelectorAll("button")).find(
        (btn) => btn.textContent?.includes("High-perorming") && btn.className.includes("bg-[#2B3138]")
      );
      // If it's selected, it should have background color and contain a check svg
      expect(selectedButton).toHaveClass("bg-[#2B3138]");
    });
  });

  it("toggles off a selected hashtag via dropdown", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const props = { ...defaultProps, selected: ["High-perorming"], onChange };
    render(<HashtagPicker {...props} />);

    await user.click(screen.getByText("+ Add hashtag"));

    // Click the selected hashtag in dropdown
    const selectedInDropdown = screen.getAllByText("#High-perorming")[1];
    await user.click(selectedInDropdown);

    expect(onChange).toHaveBeenCalledWith([]);
  });

  it("shows custom labels", () => {
    const props = {
      ...defaultProps,
      addLabel: "Custom add label",
      maxLabel: "Custom max label",
    };
    render(<HashtagPicker {...props} />);
    expect(screen.getByText("+ Custom add label")).toBeInTheDocument();
    expect(screen.getByText("Custom max label")).toBeInTheDocument();
  });

  it("handles rapid selections correctly", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const props = { ...defaultProps, onChange };
    const { container } = render(<HashtagPicker {...props} />);

    await user.click(screen.getByText("+ Add hashtag"));

    await waitFor(() => {
      const ul = container.querySelector("ul");
      expect(ul).toBeInTheDocument();
    });

    // Click first two hashtags in dropdown
    const ul = container.querySelector("ul");
    const dropdownButtons = ul?.querySelectorAll("button");
    if (dropdownButtons && dropdownButtons.length >= 2) {
      await user.click(dropdownButtons[0] as HTMLElement);
      await user.click(dropdownButtons[1] as HTMLElement);

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledTimes(2);
      });
    }
  });
});
