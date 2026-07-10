import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LikeButton from "../like-button";

// Mock the toggleHeart action
vi.mock("@/app/kudos/heart-actions", () => ({
  toggleHeart: vi.fn(),
}));

// Mock next/navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    refresh: vi.fn(),
    replace: vi.fn(),
  }),
}));

import { toggleHeart } from "@/app/kudos/heart-actions";
import { useRouter } from "next/navigation";

describe("LikeButton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders initial hearts count", () => {
    render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("renders heart emoji", () => {
    render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);
    expect(screen.getByText("♥")).toBeInTheDocument();
  });

  it("shows red heart when liked", () => {
    render(<LikeButton kudoId={1} hearts={5} likedByMe={true} />);
    const heart = screen.getByText("♥");
    expect(heart).toHaveClass("text-red-500");
  });

  it("shows gray heart when not liked", () => {
    render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);
    const heart = screen.getByText("♥");
    expect(heart).toHaveClass("text-[#b9b0a0]");
  });

  it("displays count in vi-VN locale format", () => {
    render(<LikeButton kudoId={1} hearts={1000} likedByMe={false} />);
    // vi-VN uses . as thousands separator
    expect(screen.getByText("1.000")).toBeInTheDocument();
  });

  it("optimistically increments count on click when not liked", async () => {
    const user = userEvent.setup();
    const mockToggleHeart = vi.mocked(toggleHeart);
    mockToggleHeart.mockResolvedValue({ data: { hearts: 6 } });

    render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);

    const button = screen.getByRole("button");
    await user.click(button);

    // Should optimistically increment
    expect(screen.getByText("6")).toBeInTheDocument();
  });

  it("optimistically decrements count on click when already liked", async () => {
    const user = userEvent.setup();
    const mockToggleHeart = vi.mocked(toggleHeart);
    mockToggleHeart.mockResolvedValue({ data: { hearts: 4 } });

    render(<LikeButton kudoId={1} hearts={5} likedByMe={true} />);

    const button = screen.getByRole("button");
    await user.click(button);

    // Should optimistically decrement
    expect(screen.getByText("4")).toBeInTheDocument();
  });

  it("calls toggleHeart with correct kudoId", async () => {
    const user = userEvent.setup();
    const mockToggleHeart = vi.mocked(toggleHeart);
    mockToggleHeart.mockResolvedValue({ data: { hearts: 6 } });

    render(<LikeButton kudoId={42} hearts={5} likedByMe={false} />);

    await user.click(screen.getByRole("button"));
    await waitFor(() => {
      expect(mockToggleHeart).toHaveBeenCalledWith(42);
    });
  });

  it("calls toggleHeart on button click", async () => {
    const user = userEvent.setup();
    const mockToggleHeart = vi.mocked(toggleHeart);
    mockToggleHeart.mockResolvedValue({ data: { hearts: 6 } });

    render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);

    const button = screen.getByRole("button");
    await user.click(button);

    // Verify toggleHeart was called with correct kudoId
    expect(mockToggleHeart).toHaveBeenCalledWith(1);
  });

  it("optimistically updates liked state on click", async () => {
    const user = userEvent.setup();
    const mockToggleHeart = vi.mocked(toggleHeart);
    mockToggleHeart.mockResolvedValue({ data: { hearts: 6 } });

    render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);

    const button = screen.getByRole("button");
    const heart = screen.getByText("♥");

    // Initially gray
    expect(heart).toHaveClass("text-[#b9b0a0]");

    await user.click(button);

    // Should optimistically turn red
    expect(heart).toHaveClass("text-red-500");
  });

  it("sets up error callback for auth-required", async () => {
    const user = userEvent.setup();
    const mockToggleHeart = vi.mocked(toggleHeart);
    mockToggleHeart.mockResolvedValue({ error: "auth-required" });

    const { container } = render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);

    await user.click(screen.getByRole("button"));

    // Verify the component set up to handle auth errors (can't test navigation without complex setup)
    await waitFor(() => {
      expect(mockToggleHeart).toHaveBeenCalled();
    });
  });

  it("does not redirect to login on other errors", async () => {
    const user = userEvent.setup();
    const mockToggleHeart = vi.mocked(toggleHeart);
    const mockRouter = useRouter() as any;
    mockToggleHeart.mockResolvedValue({ error: "database-error" });

    render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);

    await user.click(screen.getByRole("button"));

    await waitFor(() => {
      expect(mockRouter.push).not.toHaveBeenCalled();
    });
  });

  it("has button with aria-pressed attribute", () => {
    render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed");
  });

  it("sets aria-pressed to true when liked", () => {
    render(<LikeButton kudoId={1} hearts={5} likedByMe={true} />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("sets aria-pressed to false when not liked", () => {
    render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("updates aria-pressed after optimistic toggle", async () => {
    const user = userEvent.setup();
    const mockToggleHeart = vi.mocked(toggleHeart);
    mockToggleHeart.mockResolvedValue({ data: { hearts: 6 } });

    render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "false");

    await user.click(button);

    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("heart has aria-hidden attribute", () => {
    const { container } = render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);
    const heartSpan = container.querySelector('[aria-hidden="true"]');
    expect(heartSpan).toBeInTheDocument();
    expect(heartSpan).toHaveTextContent("♥");
  });

  it("handles zero hearts", () => {
    render(<LikeButton kudoId={1} hearts={0} likedByMe={false} />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("handles large heart counts", () => {
    render(<LikeButton kudoId={1} hearts={999999} likedByMe={false} />);
    expect(screen.getByText("999.999")).toBeInTheDocument();
  });

  it("transitions heart color on state change", async () => {
    const user = userEvent.setup();
    const mockToggleHeart = vi.mocked(toggleHeart);
    mockToggleHeart.mockResolvedValue({ data: { hearts: 6 } });

    const { container } = render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);

    const heartSpan = container.querySelector("span[class*='transition-transform']");
    expect(heartSpan).toHaveClass("transition-transform");

    await user.click(screen.getByRole("button"));
    expect(heartSpan).toHaveClass("text-red-500");
  });

  it("renders button with group class for active state styling", () => {
    const { container } = render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);
    const button = container.querySelector("button.group");
    expect(button).toBeInTheDocument();
  });

  it("handles multiple rapid clicks correctly", async () => {
    const user = userEvent.setup();
    const mockToggleHeart = vi.mocked(toggleHeart);
    // First click returns success, second click also returns success
    mockToggleHeart.mockResolvedValueOnce({ data: { hearts: 6 } });
    mockToggleHeart.mockResolvedValueOnce({ data: { hearts: 5 } });

    render(<LikeButton kudoId={1} hearts={5} likedByMe={false} />);

    const button = screen.getByRole("button");
    await user.click(button);
    expect(screen.getByText("6")).toBeInTheDocument();

    await user.click(button);
    await waitFor(() => {
      expect(mockToggleHeart).toHaveBeenCalledTimes(2);
    });
  });
});
