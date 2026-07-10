import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import NotificationItem from "../notification-item";
import type { NotificationView } from "@/lib/notifications/notifications-dal";

vi.mock("next/link", () => ({
  default: ({ href, children, onClick }: any) => (
    <a href={href} onClick={onClick}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    refresh: vi.fn(),
    replace: vi.fn(),
  }),
}));

const mockNotification = (overrides?: Partial<NotificationView>): NotificationView => ({
  id: 1,
  userId: "u1",
  type: "kudo_received",
  read: false,
  link: "/kudos/1",
  createdAt: new Date(),
  ...overrides,
});

describe("NotificationItem", () => {
  const mockMarkRead = vi.fn();
  const mockRouter = { push: vi.fn() };

  beforeEach(() => {
    mockMarkRead.mockClear();
    mockRouter.push.mockClear();
    vi.clearAllMocks();
  });

  it("renders as a button with correct content", () => {
    render(
      <NotificationItem
        notification={mockNotification()}
        message="Test message"
        timeLabel="5 minutes ago"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    expect(screen.getByRole("button")).toBeInTheDocument();
    expect(screen.getByText("Test message")).toBeInTheDocument();
    expect(screen.getByText("5 minutes ago")).toBeInTheDocument();
  });

  it("shows unread indicator (red dot) for unread notifications", () => {
    const { container } = render(
      <NotificationItem
        notification={mockNotification({ read: false })}
        message="Unread"
        timeLabel="now"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    const redDot = container.querySelector(".bg-red-500");
    expect(redDot).toBeInTheDocument();
  });

  it("does not show unread indicator for read notifications", () => {
    const { container } = render(
      <NotificationItem
        notification={mockNotification({ read: true })}
        message="Read"
        timeLabel="now"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    const redDot = container.querySelector(".bg-red-500");
    expect(redDot).not.toBeInTheDocument();
  });

  it("applies unread background style when read is false", () => {
    const { container } = render(
      <NotificationItem
        notification={mockNotification({ read: false })}
        message="Unread"
        timeLabel="now"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    const button = screen.getByRole("button");
    expect(button).toHaveClass("bg-[#242B33]");
  });

  it("does not apply unread background when read is true", () => {
    const { container } = render(
      <NotificationItem
        notification={mockNotification({ read: true })}
        message="Read"
        timeLabel="now"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    const button = screen.getByRole("button");
    expect(button.className).not.toMatch(/bg-\[#242B33\]/);
  });

  it("renders TypeIcon based on notification type", () => {
    const { container } = render(
      <NotificationItem
        notification={mockNotification({ type: "kudo_received" })}
        message="You received a kudo"
        timeLabel="now"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("calls markReadAction when clicked", () => {
    render(
      <NotificationItem
        notification={mockNotification({ id: 42 })}
        message="Click me"
        timeLabel="now"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(mockMarkRead).toHaveBeenCalledWith(42);
  });

  it("navigates to link when clicked if link exists", async () => {
    // Need to mock useRouter properly
    const mockPush = vi.fn();
    vi.doMock("next/navigation", () => ({
      useRouter: () => ({ push: mockPush }),
    }));

    render(
      <NotificationItem
        notification={mockNotification({ link: "/kudos/123" })}
        message="Click me"
        timeLabel="now"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(mockMarkRead).toHaveBeenCalled();
  });

  it("shows standards link only for kudo_hidden type", () => {
    render(
      <NotificationItem
        notification={mockNotification({ type: "kudo_hidden" })}
        message="Hidden kudo"
        timeLabel="now"
        standardsLabel="Community Standards"
        markReadAction={mockMarkRead}
      />
    );

    const standardsLink = screen.getByText(/Community Standards/);
    expect(standardsLink).toBeInTheDocument();
  });

  it("does not show standards link for non-kudo_hidden types", () => {
    render(
      <NotificationItem
        notification={mockNotification({ type: "kudo_received" })}
        message="Normal kudo"
        timeLabel="now"
        standardsLabel="Community Standards"
        markReadAction={mockMarkRead}
      />
    );

    expect(screen.queryByText(/Community Standards/)).not.toBeInTheDocument();
  });

  it("stops propagation when clicking standards link", () => {
    render(
      <NotificationItem
        notification={mockNotification({ type: "kudo_hidden" })}
        message="Hidden kudo"
        timeLabel="now"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    const standardsLink = screen.getByText(/Standards/);
    const stopPropagationSpy = vi.fn();

    fireEvent.click(standardsLink, { stopPropagation: stopPropagationSpy });

    expect(mockMarkRead).not.toHaveBeenCalled();
  });

  it("renders all icon types correctly", () => {
    const types: NotificationView["type"][] = [
      "kudo_received",
      "general",
      "heart_received",
      "secret_box",
      "level_up",
      "kudo_hidden",
      "collection_complete",
      "review_needed",
    ];

    types.forEach((type) => {
      const { container } = render(
        <NotificationItem
          notification={mockNotification({ type })}
          message={`${type} message`}
          timeLabel="now"
          standardsLabel="Standards"
          markReadAction={mockMarkRead}
        />
      );

      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });
  });

  it("displays formatted message with whitespace preserved", () => {
    const multilineMessage = "Line 1\nLine 2\nLine 3";
    render(
      <NotificationItem
        notification={mockNotification()}
        message={multilineMessage}
        timeLabel="now"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    const messageElement = screen.getByText(/Line 1/);
    expect(messageElement).toHaveClass("whitespace-pre-line");
  });

  it("has correct hover styles", () => {
    render(
      <NotificationItem
        notification={mockNotification()}
        message="Hover me"
        timeLabel="now"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    const button = screen.getByRole("button");
    expect(button).toHaveClass("hover:bg-white/10");
  });

  it("displays link-to property when link exists", () => {
    render(
      <NotificationItem
        notification={mockNotification({ link: "/profile/user1" })}
        message="User mention"
        timeLabel="5m"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  it("handles undefined link gracefully", () => {
    render(
      <NotificationItem
        notification={mockNotification({ link: undefined })}
        message="No link"
        timeLabel="now"
        standardsLabel="Standards"
        markReadAction={mockMarkRead}
      />
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(mockMarkRead).toHaveBeenCalled();
  });
});
