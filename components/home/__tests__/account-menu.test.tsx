import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AccountMenu from "../account-menu";

vi.mock("@/app/(auth)/actions", () => ({
  signout: vi.fn(),
}));

describe("AccountMenu", () => {
  const defaultProps = {
    labels: {
      profile: "Profile",
      dashboard: "Dashboard",
      logout: "Logout",
      account: "Account Menu",
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the account menu button", () => {
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    expect(button).toBeInTheDocument();
  });

  it("menu is closed initially", () => {
    render(<AccountMenu {...defaultProps} />);

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("opens menu when button is clicked", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    const menu = screen.getByRole("menu");
    expect(menu).toBeInTheDocument();
  });

  it("renders menu items when open", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    expect(screen.getByText("Profile")).toBeInTheDocument();
    expect(screen.getByText("Logout")).toBeInTheDocument();
  });

  it("does not render dashboard when isAdmin is false", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} isAdmin={false} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    expect(screen.queryByText("Dashboard")).not.toBeInTheDocument();
  });

  it("renders dashboard when isAdmin is true", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} isAdmin={true} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
  });

  it("profile link navigates to /profile", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    const profileLink = screen.getByText("Profile").closest("a");
    expect(profileLink).toHaveAttribute("href", "/profile");
  });

  it("dashboard link navigates to /dashboard when admin", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} isAdmin={true} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    const dashboardLink = screen.getByText("Dashboard").closest("a");
    expect(dashboardLink).toHaveAttribute("href", "/dashboard");
  });

  it("closes menu when profile link is clicked", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    const profileLink = screen.getByText("Profile");
    await user.click(profileLink);

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("closes menu when clicking outside", async () => {
    const user = userEvent.setup();
    const { container } = render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    expect(screen.getByRole("menu")).toBeInTheDocument();

    // Click outside the menu
    await user.click(container);

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("closes menu when Escape key is pressed", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    expect(screen.getByRole("menu")).toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("renders logout as a form button", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    const logoutButton = screen.getByText("Logout");
    expect(logoutButton.closest("button")).toHaveAttribute("type", "submit");
  });

  it("has proper aria attributes", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    expect(button).toHaveAttribute("aria-haspopup", "menu");

    await user.click(button);

    expect(button).toHaveAttribute("aria-expanded", "true");
  });

  it("aria-expanded is false when menu is closed", () => {
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("renders menu items with correct roles", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    const profileItem = screen.getByText("Profile").closest("[role='menuitem']");
    const logoutItem = screen.getByText("Logout").closest("[role='menuitem']");

    expect(profileItem).toHaveAttribute("role", "menuitem");
    expect(logoutItem).toHaveAttribute("role", "menuitem");
  });

  it("profile menu item has correct styling", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    const profileLink = screen.getByText("Profile").closest("a");
    expect(profileLink).toHaveClass("bg-[#2B3138]");
  });

  it("handles multiple clicks to toggle menu", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");

    // First click - open
    await user.click(button);
    expect(screen.getByRole("menu")).toBeInTheDocument();

    // Second click - close
    await user.click(button);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    // Third click - open again
    await user.click(button);
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("logout button is inside a form", async () => {
    const user = userEvent.setup();
    render(<AccountMenu {...defaultProps} />);

    const button = screen.getByLabelText("Account Menu");
    await user.click(button);

    const logoutButton = screen.getByText("Logout");
    const form = logoutButton.closest("form");
    expect(form).toBeInTheDocument();
    expect(form).toHaveAttribute("action", expect.any(String));
  });
});
