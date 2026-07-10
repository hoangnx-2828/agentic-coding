import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SelectDropdown from "../select-dropdown";

describe("SelectDropdown", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders button with default value", () => {
    const options = ["Option 1", "Option 2", "Option 3"];
    render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    expect(button.textContent).toContain("Option 1");
  });

  it("renders button with custom default value", () => {
    const options = ["Red", "Green", "Blue"];
    render(
      <SelectDropdown options={options} defaultValue="Green" />
    );

    const button = screen.getByRole("button");
    expect(button.textContent).toContain("Green");
  });

  it("renders button with label when label prop provided", () => {
    const options = ["Tag1", "Tag2", "Tag3"];
    render(
      <SelectDropdown options={options} label="Hashtag" />
    );

    const button = screen.getByRole("button");
    expect(button.textContent).toContain("Hashtag");
  });

  it("shows the picked value on the button instead of the label", async () => {
    // Filter-chip behavior: "Hashtag" titles the chip only while the neutral
    // first option ("All") is active; picking a real option displays it.
    const user = userEvent.setup();
    const options = ["All", "#Tag1", "#Tag2"];
    render(<SelectDropdown options={options} label="Hashtag" />);

    await user.click(screen.getByRole("button"));
    await user.click(screen.getByRole("option", { name: "#Tag2" }).querySelector("button")!);

    expect(screen.getByRole("button").textContent).toContain("#Tag2");
    expect(screen.getByRole("button").textContent).not.toContain("Hashtag");
  });

  it("reverts to the label when the neutral first option is picked again", async () => {
    const user = userEvent.setup();
    const options = ["All", "#Tag1", "#Tag2"];
    render(<SelectDropdown options={options} label="Hashtag" defaultValue="#Tag1" />);

    // Selected state shows the value…
    expect(screen.getByRole("button").textContent).toContain("#Tag1");

    // …and picking "All" restores the chip title.
    await user.click(screen.getByRole("button"));
    await user.click(screen.getByRole("option", { name: "All" }).querySelector("button")!);
    expect(screen.getByRole("button").textContent).toContain("Hashtag");
  });

  it("shows a non-neutral defaultValue on the button even with a label (URL-driven state)", () => {
    const options = ["All", "#Tag1", "#Tag2"];
    render(<SelectDropdown options={options} label="Hashtag" defaultValue="#Tag2" />);
    expect(screen.getByRole("button").textContent).toContain("#Tag2");
  });

  it("hides dropdown initially", () => {
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const listbox = container.querySelector("ul[role='listbox']");
    expect(listbox).not.toBeInTheDocument();
  });

  it("opens dropdown when button clicked", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      const listbox = container.querySelector("ul[role='listbox']");
      expect(listbox).toBeInTheDocument();
    });
  });

  it("closes dropdown when button clicked again", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      expect(container.querySelector("ul[role='listbox']")).toBeInTheDocument();
    });

    await user.click(button);

    await waitFor(() => {
      expect(container.querySelector("ul[role='listbox']")).not.toBeInTheDocument();
    });
  });

  it("renders all options when opened", async () => {
    const user = userEvent.setup();
    const options = ["First", "Second", "Third"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      const listbox = container.querySelector("ul[role='listbox']");
      expect(listbox).toBeInTheDocument();
      const optionItems = container.querySelectorAll("li[role='option']");
      expect(optionItems.length).toBe(3);
    });
  });

  it("selects option when clicked", async () => {
    const user = userEvent.setup();
    const options = ["Red", "Green", "Blue"];
    render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText("Green")).toBeInTheDocument();
    });

    const greenOption = screen.getByText("Green");
    await user.click(greenOption);

    // Button should now show selected value
    expect(button.textContent).toContain("Green");
  });

  it("closes dropdown after selection", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      expect(container.querySelector("ul[role='listbox']")).toBeInTheDocument();
    });

    const optionB = screen.getByText("B");
    await user.click(optionB);

    await waitFor(() => {
      expect(container.querySelector("ul[role='listbox']")).not.toBeInTheDocument();
    });
  });

  it("calls onChange when option selected", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const options = ["X", "Y", "Z"];
    render(
      <SelectDropdown options={options} onChange={onChange} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    const optionY = screen.getByText("Y");
    await user.click(optionY);

    expect(onChange).toHaveBeenCalledWith("Y");
  });

  it("closes dropdown on Escape key", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      expect(container.querySelector("ul[role='listbox']")).toBeInTheDocument();
    });

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(container.querySelector("ul[role='listbox']")).not.toBeInTheDocument();
    });
  });

  it("closes dropdown when clicking outside", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      expect(container.querySelector("ul[role='listbox']")).toBeInTheDocument();
    });

    await user.click(document.body);

    await waitFor(() => {
      expect(container.querySelector("ul[role='listbox']")).not.toBeInTheDocument();
    });
  });

  it("marks selected option as aria-selected", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} defaultValue="B" />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      const selectedOption = container.querySelector("li[aria-selected='true']");
      expect(selectedOption).toBeInTheDocument();
    });
  });

  it("renders button with aria-haspopup=listbox", () => {
    const options = ["A", "B", "C"];
    render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-haspopup", "listbox");
  });

  it("sets aria-expanded=true when open", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-expanded", "false");

    await user.click(button);

    await waitFor(() => {
      expect(button).toHaveAttribute("aria-expanded", "true");
    });
  });

  it("sets aria-expanded=false when closed", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      expect(button).toHaveAttribute("aria-expanded", "true");
    });

    await user.click(button);

    await waitFor(() => {
      expect(button).toHaveAttribute("aria-expanded", "false");
    });
  });

  it("rotates chevron when opened", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const chevron = container.querySelector("span[class*='transition-transform']");
    expect(chevron).not.toHaveClass("rotate-180");

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      expect(chevron).toHaveClass("rotate-180");
    });
  });

  it("applies custom className prop", () => {
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} className="custom-class" />
    );

    const wrapper = container.querySelector("div.relative");
    expect(wrapper?.className).toContain("custom-class");
  });

  it("renders dropdown with dark background", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      const listbox = container.querySelector("ul[role='listbox']");
      expect(listbox?.className).toContain("bg-[#0B0F12]");
    });
  });

  it("renders dropdown with proper styling", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      const listbox = container.querySelector("ul[role='listbox']");
      expect(listbox?.className).toMatch(/absolute/);
      expect(listbox?.className).toMatch(/rounded-xl/);
      expect(listbox?.className).toMatch(/shadow-xl/);
    });
  });

  it("options have role=option", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      const optionItems = container.querySelectorAll("li[role='option']");
      expect(optionItems.length).toBe(3);
    });
  });

  it("option buttons are full width", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      const optionButtons = container.querySelectorAll("li button");
      optionButtons.forEach(btn => {
        expect(btn.className).toMatch(/w-full/);
      });
    });
  });

  it("selected option has different background", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} defaultValue="B" />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      const selectedButton = Array.from(container.querySelectorAll("button")).find(
        b => b.textContent === "B" && b.parentElement?.getAttribute("role") === "option"
      );
      expect(selectedButton?.className).toMatch(/bg-\[#2B3138\]/);
    });
  });

  it("uses Montserrat font family", () => {
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const wrapper = container.querySelector("div.relative");
    expect(wrapper?.style.fontFamily).toBe("var(--font-montserrat)");
  });

  it("button has text-left alignment for options", async () => {
    const user = userEvent.setup();
    const options = ["Long Option Text", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      const optionButtons = container.querySelectorAll("li button");
      optionButtons.forEach(btn => {
        expect(btn.className).toMatch(/text-left/);
      });
    });
  });

  it("maintains selected value in button after selection", async () => {
    const user = userEvent.setup();
    const options = ["First", "Second", "Third"];
    render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    const secondOption = screen.getByText("Second");
    await user.click(secondOption);

    expect(button.textContent).toContain("Second");
  });

  it("does not call onChange if no callback provided", async () => {
    const user = userEvent.setup();
    const options = ["A", "B", "C"];
    const { container } = render(
      <SelectDropdown options={options} />
    );

    const button = screen.getByRole("button");
    await user.click(button);

    const optionB = screen.getByText("B");
    // Should not throw even without onChange
    await user.click(optionB);

    expect(button.textContent).toContain("B");
  });

  it("handles multiple selections in sequence", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const options = ["Option1", "Option2", "Option3"];
    const { container } = render(
      <SelectDropdown options={options} onChange={onChange} />
    );

    const button = screen.getByRole("button");

    // First selection
    await user.click(button);
    await waitFor(() => {
      const listbox = container.querySelector("ul[role='listbox']");
      expect(listbox).toBeInTheDocument();
    });
    const options1 = container.querySelectorAll("li[role='option'] button");
    await user.click(options1[0]); // Click first option
    expect(onChange).toHaveBeenCalledWith("Option1");

    // Second selection
    await user.click(button);
    await waitFor(() => {
      const listbox = container.querySelector("ul[role='listbox']");
      expect(listbox).toBeInTheDocument();
    });
    const options2 = container.querySelectorAll("li[role='option'] button");
    await user.click(options2[2]); // Click third option
    expect(onChange).toHaveBeenCalledWith("Option3");
    expect(onChange).toHaveBeenCalledTimes(2);
  });
});
