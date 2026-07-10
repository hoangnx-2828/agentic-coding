import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import NotificationBell from "../notification-bell";
import type { NotificationView } from "@/lib/notifications/notifications-dal";

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ href, children, onClick }: any) => (
    <a href={href} onClick={onClick}>
      {children}
    </a>
  ),
}));

// Mock NotificationItem
vi.mock("../notification-item", () => ({
  default: ({ notification: n, message }: any) => <div data-testid={`item-${n.id}`}>{message}</div>,
}));

const mockNotification = (overrides?: Partial<NotificationView & { message: string; timeLabel: string }>): NotificationView & { message: string; timeLabel: string } => ({
  id: 1,
  userId: "u1",
  type: "kudo_received",
  read: false,
  link: "/kudos/1",
  createdAt: new Date(),
  message: "Test notification",
  timeLabel: "5 minutes ago",
  ...overrides,
});

const mockLabels = {
  bell: "Notifications",
  title: "Notifications",
  viewAll: "View All",
  empty: "No notifications",
  standardsLink: "Community Standards",
};

describe("NotificationBell", () => {
  const mockMarkRead = vi.fn();

  beforeEach(() => {
    mockMarkRead.mockClear();
    vi.clearAllMocks();
  });

  it("renders bell button with correct aria attributes", () => {
    render(
      <NotificationBell
        items={[]}
        unreadCount={0}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const button = screen.getByRole("button", { name: "Notifications" });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("shows unread count badge when unreadCount > 0", () => {
    const { container } = render(
      <NotificationBell
        items={[]}
        unreadCount={3}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const badge = container.querySelector(".bg-red-500");
    expect(badge).toBeInTheDocument();
  });

  it("does not show badge when unreadCount is 0", () => {
    const { container } = render(
      <NotificationBell
        items={[]}
        unreadCount={0}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const badges = container.querySelectorAll(".bg-red-500");
    expect(badges).toHaveLength(0);
  });

  it("toggles dropdown on button click", async () => {
    render(
      <NotificationBell
        items={[]}
        unreadCount={0}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const button = screen.getByRole("button", { name: "Notifications" });

    // Initially closed
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("View All")).not.toBeInTheDocument();

    // Open
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("View All")).toBeInTheDocument();

    // Close
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("shows empty state when items array is empty", () => {
    render(
      <NotificationBell
        items={[]}
        unreadCount={0}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const button = screen.getByRole("button", { name: "Notifications" });
    fireEvent.click(button);

    expect(screen.getByText("No notifications")).toBeInTheDocument();
  });

  it("renders notification items when provided", () => {
    const items = [
      mockNotification({ id: 1, message: "First notification" }),
      mockNotification({ id: 2, message: "Second notification" }),
    ];
    render(
      <NotificationBell
        items={items}
        unreadCount={2}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const button = screen.getByRole("button", { name: "Notifications" });
    fireEvent.click(button);

    expect(screen.getByTestId("item-1")).toHaveTextContent("First notification");
    expect(screen.getByTestId("item-2")).toHaveTextContent("Second notification");
  });

  it("closes dropdown when clicking outside", async () => {
    const { container } = render(
      <NotificationBell
        items={[]}
        unreadCount={0}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const button = screen.getByRole("button", { name: "Notifications" });

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");

    // Click outside the dropdown
    fireEvent.mouseDown(document.body);
    await waitFor(() => {
      expect(button).toHaveAttribute("aria-expanded", "false");
    });
  });

  it("closes dropdown when Escape key is pressed", async () => {
    render(
      <NotificationBell
        items={[]}
        unreadCount={0}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const button = screen.getByRole("button", { name: "Notifications" });

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");

    // Press Escape
    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => {
      expect(button).toHaveAttribute("aria-expanded", "false");
    });
  });

  it("does not close when clicking inside the dropdown", async () => {
    render(
      <NotificationBell
        items={[mockNotification()]}
        unreadCount={1}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const button = screen.getByRole("button", { name: "Notifications" });
    fireEvent.click(button);

    const item = screen.getByTestId("item-1");
    fireEvent.mouseDown(item);

    // Should still be open
    expect(button).toHaveAttribute("aria-expanded", "true");
  });

  it("closes when clicking View All link", async () => {
    render(
      <NotificationBell
        items={[mockNotification()]}
        unreadCount={1}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const button = screen.getByRole("button", { name: "Notifications" });
    fireEvent.click(button);

    const viewAllLinks = screen.getAllByText("View All");
    fireEvent.click(viewAllLinks[0]); // Click the header link

    await waitFor(() => {
      expect(button).toHaveAttribute("aria-expanded", "false");
    });
  });

  it("shows footer link only when items exist", () => {
    const { rerender } = render(
      <NotificationBell
        items={[]}
        unreadCount={0}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const button = screen.getByRole("button", { name: "Notifications" });
    fireEvent.click(button);

    let viewAllLinks = screen.getAllByText("View All");
    expect(viewAllLinks).toHaveLength(1); // Only header link

    rerender(
      <NotificationBell
        items={[mockNotification()]}
        unreadCount={1}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );

    viewAllLinks = screen.getAllByText("View All");
    expect(viewAllLinks).toHaveLength(2); // Header and footer links
  });

  it("displays notification title from labels", () => {
    render(
      <NotificationBell
        items={[]}
        unreadCount={0}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const button = screen.getByRole("button", { name: "Notifications" });
    fireEvent.click(button);

    expect(screen.getByText("Notifications")).toBeInTheDocument();
  });

  it("cleans up event listeners on unmount", () => {
    const removeEventListenerSpy = vi.spyOn(document, "removeEventListener");
    const { unmount } = render(
      <NotificationBell
        items={[]}
        unreadCount={0}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );
    const button = screen.getByRole("button", { name: "Notifications" });
    fireEvent.click(button); // Open dropdown to register listeners

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith("mousedown", expect.any(Function));
    expect(removeEventListenerSpy).toHaveBeenCalledWith("keydown", expect.any(Function));

    removeEventListenerSpy.mockRestore();
  });

  it("does not register listeners when dropdown is closed", () => {
    const addEventListenerSpy = vi.spyOn(document, "addEventListener");
    render(
      <NotificationBell
        items={[]}
        unreadCount={0}
        labels={mockLabels}
        markReadAction={mockMarkRead}
      />
    );

    // Dropdown is closed by default
    expect(addEventListenerSpy).not.toHaveBeenCalled();

    addEventListenerSpy.mockRestore();
  });
});
