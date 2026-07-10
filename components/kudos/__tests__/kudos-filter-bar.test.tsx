import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import KudosFilterBar from "../kudos-filter-bar";

// Mock next/navigation
const mockRouter = { push: vi.fn() };
let mockSearchParamsString = "";

vi.mock("next/navigation", () => ({
  useRouter: () => mockRouter,
  useSearchParams: () => new URLSearchParams(mockSearchParamsString),
}));

// Mock SelectDropdown
vi.mock("@/components/ui/select-dropdown", () => ({
  default: ({ label, options, defaultValue, onChange }: any) => (
    <div data-testid={`dropdown-${label}`} className="select-dropdown">
      <label>{label}</label>
      <select
        data-testid={`select-${label}`}
        defaultValue={defaultValue}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt: string) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  ),
}));

describe("KudosFilterBar", () => {
  const defaultProps = {
    hashtags: ["achievement", "leadership", "teamwork"],
    departments: ["Engineering", "Design", "Sales"],
    labels: {
      hashtag: "Hashtag",
      department: "Department",
      all: "All",
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockSearchParamsString = "";
  });

  it("renders hashtag dropdown with hashtag label", () => {
    render(<KudosFilterBar {...defaultProps} />);
    expect(screen.getByTestId("dropdown-Hashtag")).toBeInTheDocument();
  });

  it("renders department dropdown with department label", () => {
    render(<KudosFilterBar {...defaultProps} />);
    expect(screen.getByTestId("dropdown-Department")).toBeInTheDocument();
  });

  it("renders hashtag options with # prefix", () => {
    render(<KudosFilterBar {...defaultProps} />);
    const hashtags = screen.getByTestId("select-Hashtag");
    const options = Array.from(hashtags.querySelectorAll("option")).map((o) => o.textContent);
    expect(options).toContain("#achievement");
    expect(options).toContain("#leadership");
    expect(options).toContain("#teamwork");
  });

  it("renders department options without prefix", () => {
    render(<KudosFilterBar {...defaultProps} />);
    const departments = screen.getByTestId("select-Department");
    const options = Array.from(departments.querySelectorAll("option")).map((o) => o.textContent);
    expect(options).toContain("Engineering");
    expect(options).toContain("Design");
    expect(options).toContain("Sales");
  });

  it("includes 'All' option in both dropdowns", () => {
    render(<KudosFilterBar {...defaultProps} />);
    const hashtags = screen.getByTestId("select-Hashtag");
    const departments = screen.getByTestId("select-Department");
    expect(Array.from(hashtags.querySelectorAll("option")).some((o) => o.textContent === "All")).toBe(true);
    expect(Array.from(departments.querySelectorAll("option")).some((o) => o.textContent === "All")).toBe(true);
  });

  it("sets hashtag default to 'All' when no tag filter", () => {
    render(<KudosFilterBar {...defaultProps} />);
    const hashtags = screen.getByTestId("select-Hashtag") as HTMLSelectElement;
    expect(hashtags.value).toBe("All");
  });

  it("sets hashtag default with # prefix when tag filter present", () => {
    mockSearchParamsString = "tag=achievement";
    render(<KudosFilterBar {...defaultProps} />);
    const hashtags = screen.getByTestId("select-Hashtag") as HTMLSelectElement;
    expect(hashtags.value).toBe("#achievement");
  });

  it("sets department default to 'All' when no dep filter", () => {
    render(<KudosFilterBar {...defaultProps} />);
    const departments = screen.getByTestId("select-Department") as HTMLSelectElement;
    expect(departments.value).toBe("All");
  });

  it("sets department default when dep filter present", () => {
    mockSearchParamsString = "dep=Engineering";
    render(<KudosFilterBar {...defaultProps} />);
    const departments = screen.getByTestId("select-Department") as HTMLSelectElement;
    expect(departments.value).toBe("Engineering");
  });

  it("applies hashtag filter on change", async () => {
    render(<KudosFilterBar {...defaultProps} />);
    const hashtags = screen.getByTestId("select-Hashtag");
    fireEvent.change(hashtags, { target: { value: "#leadership" } });

    // Verify router.push was called with correct params
    expect(mockRouter.push).toHaveBeenCalledWith("/kudos?tag=leadership#recent", { scroll: false });
  });

  it("applies department filter on change", async () => {
    render(<KudosFilterBar {...defaultProps} />);
    const departments = screen.getByTestId("select-Department");
    fireEvent.change(departments, { target: { value: "Design" } });

    expect(mockRouter.push).toHaveBeenCalledWith("/kudos?dep=Design#recent", { scroll: false });
  });

  it("removes hashtag filter when 'All' selected", async () => {
    const user = userEvent.setup();
    mockSearchParamsString = "tag=achievement";
    render(<KudosFilterBar {...defaultProps} />);
    const hashtags = screen.getByTestId("select-Hashtag");
    fireEvent.change(hashtags, { target: { value: "All" } });

    // Component leaves trailing ? when all params are deleted
    expect(mockRouter.push).toHaveBeenCalledWith("/kudos?#recent", { scroll: false });
  });

  it("removes department filter when 'All' selected", async () => {
    const user = userEvent.setup();
    mockSearchParamsString = "dep=Engineering";
    render(<KudosFilterBar {...defaultProps} />);
    const departments = screen.getByTestId("select-Department");
    fireEvent.change(departments, { target: { value: "All" } });

    // Component leaves trailing ? when all params are deleted
    expect(mockRouter.push).toHaveBeenCalledWith("/kudos?#recent", { scroll: false });
  });

  it("preserves both filters when changing hashtag", async () => {
    const user = userEvent.setup();
    mockSearchParamsString = "tag=achievement&dep=Engineering";
    render(<KudosFilterBar {...defaultProps} />);
    const hashtags = screen.getByTestId("select-Hashtag");
    fireEvent.change(hashtags, { target: { value: "#leadership" } });

    expect(mockRouter.push).toHaveBeenCalledWith("/kudos?tag=leadership&dep=Engineering#recent", { scroll: false });
  });

  it("preserves both filters when changing department", async () => {
    const user = userEvent.setup();
    mockSearchParamsString = "tag=achievement&dep=Engineering";
    render(<KudosFilterBar {...defaultProps} />);
    const departments = screen.getByTestId("select-Department");
    fireEvent.change(departments, { target: { value: "Design" } });

    expect(mockRouter.push).toHaveBeenCalledWith("/kudos?tag=achievement&dep=Design#recent", { scroll: false });
  });

  it("resets page to 1 when filter changes", async () => {
    const user = userEvent.setup();
    mockSearchParamsString = "page=3";
    render(<KudosFilterBar {...defaultProps} />);
    const hashtags = screen.getByTestId("select-Hashtag");
    fireEvent.change(hashtags, { target: { value: "#leadership" } });

    const callArgs = mockRouter.push.mock.calls[0][0];
    expect(callArgs).not.toContain("page=3");
    expect(callArgs).toBe("/kudos?tag=leadership#recent");
  });

  it("does not include page param in url after filter change", async () => {
    const user = userEvent.setup();
    mockSearchParamsString = "page=5&tag=achievement";
    render(<KudosFilterBar {...defaultProps} />);
    const departments = screen.getByTestId("select-Department");
    fireEvent.change(departments, { target: { value: "Design" } });

    const callArgs = mockRouter.push.mock.calls[0][0];
    expect(callArgs).not.toContain("page");
  });

  it("scrolls to recent anchor on filter change", async () => {
    const user = userEvent.setup();
    render(<KudosFilterBar {...defaultProps} />);
    const hashtags = screen.getByTestId("select-Hashtag");
    fireEvent.change(hashtags, { target: { value: "#leadership" } });

    const callArgs = mockRouter.push.mock.calls[0];
    expect(callArgs[0]).toContain("#recent");
    expect(callArgs[1]).toEqual({ scroll: false });
  });

  it("handles empty hashtags array", () => {
    render(<KudosFilterBar hashtags={[]} departments={["Engineering"]} labels={defaultProps.labels} />);
    const hashtags = screen.getByTestId("select-Hashtag");
    const options = Array.from(hashtags.querySelectorAll("option")).map((o) => o.textContent);
    expect(options).toEqual(["All"]);
  });

  it("handles empty departments array", () => {
    render(<KudosFilterBar hashtags={["achievement"]} departments={[]} labels={defaultProps.labels} />);
    const departments = screen.getByTestId("select-Department");
    const options = Array.from(departments.querySelectorAll("option")).map((o) => o.textContent);
    expect(options).toEqual(["All"]);
  });

  it("handles hashtag with special characters", async () => {
    const user = userEvent.setup();
    render(
      <KudosFilterBar
        hashtags={["high-performance"]}
        departments={defaultProps.departments}
        labels={defaultProps.labels}
      />
    );
    const hashtags = screen.getByTestId("select-Hashtag");
    fireEvent.change(hashtags, { target: { value: "#high-performance" } });

    expect(mockRouter.push).toHaveBeenCalledWith("/kudos?tag=high-performance#recent", { scroll: false });
  });

  it("renders flex container with gap-3", () => {
    const { container } = render(<KudosFilterBar {...defaultProps} />);
    const filterDiv = container.firstChild;
    expect(filterDiv).toHaveClass("flex", "flex-wrap", "gap-3");
  });

  it("uses correct key for dropdowns to handle state updates", () => {
    mockSearchParamsString = "tag=achievement";
    const { rerender } = render(<KudosFilterBar {...defaultProps} />);

    // Verify key changes when filter changes (tested by re-rendering with different params)
    mockSearchParamsString = "tag=leadership";
    rerender(<KudosFilterBar {...defaultProps} />);

    const hashtags = screen.getByTestId("select-Hashtag") as HTMLSelectElement;
    expect(hashtags.value).toBe("#leadership");
  });

  it("handles concurrent filter changes", async () => {
    const user = userEvent.setup();
    render(<KudosFilterBar {...defaultProps} />);
    const hashtags = screen.getByTestId("select-Hashtag");
    const departments = screen.getByTestId("select-Department");

    fireEvent.change(hashtags, { target: { value: "#leadership" } });
    expect(mockRouter.push).toHaveBeenCalledTimes(1);

    mockRouter.push.mockClear();

    fireEvent.change(departments, { target: { value: "Design" } });
    expect(mockRouter.push).toHaveBeenCalledTimes(1);
  });

  it("passes scroll: false option to router.push", async () => {
    const user = userEvent.setup();
    render(<KudosFilterBar {...defaultProps} />);
    const hashtags = screen.getByTestId("select-Hashtag");
    fireEvent.change(hashtags, { target: { value: "#leadership" } });

    expect(mockRouter.push).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ scroll: false })
    );
  });
});
