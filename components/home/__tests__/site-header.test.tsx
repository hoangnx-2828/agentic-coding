import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";

// Mock dependencies
vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

vi.mock("@/lib/i18n/dictionaries/menu-content", () => ({
  getMenuContent: vi.fn(),
}));

vi.mock("@/lib/kudos/kudos-dal", () => ({
  getCurrentProfile: vi.fn(),
}));

vi.mock("@/lib/notifications/notifications-dal", () => ({
  getNotifications: vi.fn(),
  getUnreadCount: vi.fn(),
}));

vi.mock("@/lib/i18n/dictionaries/notification-content", () => ({
  getNotificationStrings: vi.fn(),
  renderNotificationMessage: vi.fn(),
}));

vi.mock("@/lib/notifications/time-ago", () => ({
  timeAgo: vi.fn(),
}));

vi.mock("@/app/notifications/actions", () => ({
  markNotificationRead: vi.fn(),
}));

vi.mock("@/app/(auth)/login/language-selector", () => ({
  default: ({ locale }: any) => <div data-testid="language-selector">{locale}</div>,
}));

vi.mock("@/app/actions/set-locale", () => ({
  setLocale: vi.fn(),
}));

vi.mock("../account-menu", () => ({
  default: ({ labels }: any) => <div data-testid="account-menu">{labels.account}</div>,
}));

vi.mock("../nav-links", () => ({
  default: ({ items }: any) => (
    <div data-testid="nav-links">
      {items.map((item: any) => (
        <span key={item.key}>{item.label}</span>
      ))}
    </div>
  ),
}));

vi.mock("@/components/notifications/notification-bell", () => ({
  default: ({ unreadCount, labels }: any) => (
    <div data-testid="notification-bell">{unreadCount} notifications</div>
  ),
}));

import SiteHeader from "../site-header";
import { createClient } from "@/lib/supabase/server";
import { getMenuContent } from "@/lib/i18n/dictionaries/menu-content";
import { getCurrentProfile } from "@/lib/kudos/kudos-dal";
import { getNotifications, getUnreadCount } from "@/lib/notifications/notifications-dal";
import { getNotificationStrings, renderNotificationMessage } from "@/lib/i18n/dictionaries/notification-content";
import { timeAgo } from "@/lib/notifications/time-ago";

describe("SiteHeader", () => {
  const defaultProps = {
    locale: "en" as const,
    t: {
      nav: {
        about: "About",
        awards: "Awards",
        kudos: "Kudos",
      },
      a11y: {
        notifications: "Notifications",
        account: "Account Menu",
      },
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the header when user is not signed in", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: null },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    const header = await SiteHeader(defaultProps);
    const { container } = render(header);

    const headerElement = container.querySelector("header");
    expect(headerElement).toBeInTheDocument();
  });

  it("renders logo link", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: null },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    const header = await SiteHeader(defaultProps);
    render(header);

    const logoLinks = screen.getAllByLabelText("Sun* Annual Awards 2025");
    expect(logoLinks.length).toBeGreaterThan(0);
  });

  it("renders navigation links", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: null },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    const header = await SiteHeader(defaultProps);
    render(header);

    expect(screen.getByTestId("nav-links")).toBeInTheDocument();
    expect(screen.getByText("About")).toBeInTheDocument();
    expect(screen.getByText("Awards")).toBeInTheDocument();
    expect(screen.getByText("Kudos")).toBeInTheDocument();
  });

  it("renders language selector", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: null },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    const header = await SiteHeader(defaultProps);
    render(header);

    expect(screen.getByTestId("language-selector")).toBeInTheDocument();
  });

  it("renders login button when user is not signed in", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: null },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    const header = await SiteHeader(defaultProps);
    render(header);

    const loginLink = screen.getByLabelText("Login");
    expect(loginLink).toBeInTheDocument();
    expect(loginLink.closest("a")).toHaveAttribute("href", "/login");
  });

  it("renders account menu when user is signed in", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: { id: "user123" } },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    (getCurrentProfile as any).mockResolvedValue({
      id: "profile123",
    });

    (getNotifications as any).mockResolvedValue([]);
    (getUnreadCount as any).mockResolvedValue(0);
    (getNotificationStrings as any).mockReturnValue({
      bell: "Notifications",
    });

    const header = await SiteHeader(defaultProps);
    render(header);

    expect(screen.getByTestId("account-menu")).toBeInTheDocument();
  });

  it("does not render notification bell when user is not signed in", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: null },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    const header = await SiteHeader(defaultProps);
    render(header);

    expect(screen.queryByTestId("notification-bell")).not.toBeInTheDocument();
  });

  it("renders notification bell when user is signed in", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: { id: "user123" } },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    (getCurrentProfile as any).mockResolvedValue({
      id: "profile123",
    });

    (getNotifications as any).mockResolvedValue([]);
    (getUnreadCount as any).mockResolvedValue(0);
    (getNotificationStrings as any).mockReturnValue({
      bell: "Notifications",
    });

    const header = await SiteHeader(defaultProps);
    render(header);

    expect(screen.getByTestId("notification-bell")).toBeInTheDocument();
  });

  it("fetches and displays unread notification count", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: { id: "user123" } },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    (getCurrentProfile as any).mockResolvedValue({
      id: "profile123",
    });

    (getNotifications as any).mockResolvedValue([]);
    (getUnreadCount as any).mockResolvedValue(5);
    (getNotificationStrings as any).mockReturnValue({
      bell: "Notifications",
    });

    const header = await SiteHeader(defaultProps);
    render(header);

    const bell = screen.getByTestId("notification-bell");
    expect(bell).toHaveTextContent("5 notifications");
  });

  it("fetches notifications with correct limit", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: { id: "user123" } },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    (getCurrentProfile as any).mockResolvedValue({
      id: "profile123",
    });

    (getNotifications as any).mockResolvedValue([]);
    (getUnreadCount as any).mockResolvedValue(0);
    (getNotificationStrings as any).mockReturnValue({
      bell: "Notifications",
    });

    const header = await SiteHeader(defaultProps);
    render(header);

    expect(getNotifications).toHaveBeenCalledWith("profile123", 10);
  });

  it("renders header with fixed positioning", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: null },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    const header = await SiteHeader(defaultProps);
    const { container } = render(header);

    const headerElement = container.querySelector("header");
    expect(headerElement).toHaveClass("fixed");
    expect(headerElement).toHaveClass("inset-x-0");
    expect(headerElement).toHaveClass("top-0");
  });

  it("renders header with correct z-index", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: null },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    const header = await SiteHeader(defaultProps);
    const { container } = render(header);

    const headerElement = container.querySelector("header");
    expect(headerElement).toHaveClass("z-50");
  });

  it("renders with different locales", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: null },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    const props = {
      ...defaultProps,
      locale: "vi" as const,
    };

    const header = await SiteHeader(props);
    render(header);

    const languageSelector = screen.getByTestId("language-selector");
    expect(languageSelector).toHaveTextContent("vi");
  });

  it("handles notifications with content", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: { id: "user123" } },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    (getCurrentProfile as any).mockResolvedValue({
      id: "profile123",
    });

    const mockNotifications = [
      {
        id: "notif1",
        createdAt: Date.now() - 60000,
        type: "kudos",
      },
    ];

    (getNotifications as any).mockResolvedValue(mockNotifications);
    (getUnreadCount as any).mockResolvedValue(1);
    (getNotificationStrings as any).mockReturnValue({
      bell: "Notifications",
    });
    (renderNotificationMessage as any).mockReturnValue("You received a kudos");
    (timeAgo as any).mockReturnValue("1 minute ago");

    const header = await SiteHeader(defaultProps);
    render(header);

    expect(getNotifications).toHaveBeenCalled();
  });

  it("creates supabase client asynchronously", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: null },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    const header = await SiteHeader(defaultProps);
    render(header);

    expect(createClient).toHaveBeenCalled();
  });

  it("navigates to correct links from nav items", async () => {
    (createClient as any).mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: null },
        }),
      },
    });

    (getMenuContent as any).mockReturnValue({
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      login: "Login",
    });

    const header = await SiteHeader(defaultProps);
    render(header);

    const navLinks = screen.getByTestId("nav-links");
    expect(navLinks).toBeInTheDocument();
    // The nav links text is displayed
    expect(navLinks.textContent).toContain("About");
    expect(navLinks.textContent).toContain("Awards");
    expect(navLinks.textContent).toContain("Kudos");
  });
});
