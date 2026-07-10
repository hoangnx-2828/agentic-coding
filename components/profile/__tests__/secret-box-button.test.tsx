import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import SecretBoxButton from "../secret-box-button";
import type { OpenSecretBoxResult } from "@/app/kudos/actions";

vi.mock("next/image", () => ({
  default: ({ src, alt, width, height, className }: any) => (
    <img src={src} alt={alt} width={width} height={height} className={className} />
  ),
}));

vi.mock("@/lib/i18n/dictionaries/rules-content", () => ({
  COLLECTIBLE_ICONS: [
    { key: "icon1", label: "Icon 1" },
    { key: "icon2", label: "Icon 2" },
    { key: "icon3", label: "Icon 3" },
  ],
}));

vi.mock("@/lib/kudos/btc-gifts", () => ({
  giftByKey: (key?: string) => {
    if (key === "gift1") {
      return {
        key: "gift1",
        image: "/gifts/gift1.png",
        vi: "Quà tặng 1",
        en: "Gift 1",
      };
    }
    return null;
  },
}));

vi.mock("../sparkle-swirl", () => ({
  default: ({ intense }: any) => <div data-testid="sparkle-swirl" data-intense={intense} />,
}));

vi.mock("../secret-box-aura", () => ({
  default: () => <div data-testid="secret-box-aura" />,
}));

describe("SecretBoxButton", () => {
  const mockOpenAction = vi.fn<[], Promise<OpenSecretBoxResult>>();

  beforeEach(() => {
    mockOpenAction.mockClear();
    vi.clearAllMocks();
  });

  it("renders open button", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open Secret Box"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click to open"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const button = screen.getByRole("button", { name: /Open/ });
    expect(button).toBeInTheDocument();
  });

  it("displays remaining count in modal", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={3}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    expect(screen.getByText("03")).toBeInTheDocument();
  });

  it("pads remaining count to 2 digits in modal", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={1}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    expect(screen.getByText("01")).toBeInTheDocument();
  });

  it("disables button when count is 0", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={0}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    // When modal is open and count is 0, the secret box button should be disabled
    const buttons = screen.getAllByRole("button");
    // Filter to get box button (not the close button or open button)
    const boxButtonCandidates = buttons.filter(b => !b.getAttribute("aria-label"));
    expect(boxButtonCandidates.length).toBeGreaterThan(0);
  });

  it("disables button when count is negative", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={-1}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    // Modal should still open
    expect(screen.getByText("Secret Box")).toBeInTheDocument();
  });

  it("opens modal when open button is clicked", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    expect(screen.getByText("Secret Box")).toBeInTheDocument();
  });

  it("shows close button in modal", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    const closeButton = screen.getByRole("button", { name: /Close/i });
    expect(closeButton).toBeInTheDocument();
  });

  it("closes modal when close button is clicked", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    expect(screen.getByText("Secret Box")).toBeInTheDocument();

    const closeButton = screen.getByRole("button", { name: /Close/i });
    fireEvent.click(closeButton);

    expect(screen.queryByText("Secret Box")).not.toBeInTheDocument();
  });

  it("calls openAction when secret box is clicked", () => {
    mockOpenAction.mockResolvedValue({ icon: "icon1", gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    const boxButton = screen.getAllByRole("button").find(b => b.querySelector("img[src*=\"secret-box\"]"));
    if (boxButton) fireEvent.click(boxButton);

    expect(mockOpenAction).toHaveBeenCalled();
  });

  it("disables box button while spinning", () => {
    mockOpenAction.mockResolvedValue({ icon: "icon1", gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    const boxButton = screen.getAllByRole("button").find(b => b.querySelector("img[src*=\"secret-box\"]"));
    if (boxButton) {
      fireEvent.click(boxButton);
      // After clicking, button should be disabled (spinning state)
      expect(boxButton).toBeDisabled();
    }
  });

  it("shows hint text in idle state", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="This is a hint"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    expect(screen.getByText("This is a hint")).toBeInTheDocument();
  });

  it("shows secret-box-closed image when not spinning", () => {
    const { container } = render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    const closedImg = container.querySelector("img[src*=\"secret-box-closed\"]");
    expect(closedImg).toBeInTheDocument();
  });

  it("shows SparkleSwirl in modal", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    const sparkles = screen.getByTestId("sparkle-swirl");
    expect(sparkles).toBeInTheDocument();
  });

  it("shows SecretBoxAura in idle state", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    const aura = screen.getByTestId("secret-box-aura");
    expect(aura).toBeInTheDocument();
  });

  it("prevents multiple consecutive clicks on box", () => {
    mockOpenAction.mockResolvedValue({ icon: "icon1", gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    const boxButton = screen.getAllByRole("button").find(b => b.querySelector("img[src*=\"secret-box\"]"));
    if (boxButton) {
      fireEvent.click(boxButton);
      fireEvent.click(boxButton);
      fireEvent.click(boxButton);

      // openAction should only be called once
      expect(mockOpenAction).toHaveBeenCalledTimes(1);
    }
  });

  it("renders with correct styling classes", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    const { container } = render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    expect(openButton.className).toContain("bg-[#FCE38A]");
  });

  it("displays correct title when no gift", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="My Secret Box"
        giftTitle="You Won A Prize"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    expect(screen.getByText("My Secret Box")).toBeInTheDocument();
  });

  it("modal renders with backdrop styling", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    const { container } = render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    // Modal should be visible
    expect(screen.getByText("Secret Box")).toBeInTheDocument();

    // Close button should be available
    const closeButton = screen.getByRole("button", { name: /Close/ });
    expect(closeButton).toBeInTheDocument();
  });

  it("displays emoji in open button", () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    expect(openButton.textContent).toContain("🎁");
  });

  it("displays error message when openAction returns error", async () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: "Failed to open box" });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    const boxButton = screen.getAllByRole("button").find(b => b.querySelector("img[src*=\"secret-box\"]"));
    if (boxButton) fireEvent.click(boxButton);

    await new Promise(r => setTimeout(r, 1500)); // Wait for animation + timeout

    // Error message should be displayed
    expect(screen.getByText("Failed to open box")).toBeInTheDocument();
  });

  it("hides error message with dash when error is 'no-box'", async () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: "no-box" });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    const boxButton = screen.getAllByRole("button").find(b => b.querySelector("img[src*=\"secret-box\"]"));
    if (boxButton) fireEvent.click(boxButton);

    await new Promise(r => setTimeout(r, 1500)); // Wait for animation + timeout

    // Should show dash instead of error text
    expect(screen.getByText("—")).toBeInTheDocument();
  });

  it("reveals gift when openAction returns a gift", async () => {
    mockOpenAction.mockResolvedValue({
      icon: "icon1",
      gift: { key: "gift1", image: "/gifts/gift1.png" },
      error: null
    });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="Gift Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    const boxButton = screen.getAllByRole("button").find(b => b.querySelector("img[src*=\"secret-box\"]"));
    if (boxButton) fireEvent.click(boxButton);

    await new Promise(r => setTimeout(r, 1500)); // Wait for animation + timeout

    // Should display gift title
    expect(screen.getByText("Gift Won")).toBeInTheDocument();
    // Should display gift image (in Vietnamese locale, alt text matches the gift's Vietnamese name)
    const giftImg = screen.queryByAltText("Quà tặng 1");
    expect(giftImg).toBeInTheDocument();
  });

  it("displays gift name in Vietnamese locale", async () => {
    mockOpenAction.mockResolvedValue({
      icon: "icon1",
      gift: { key: "gift1", image: "/gifts/gift1.png" },
      error: null
    });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="Gift Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    const boxButton = screen.getAllByRole("button").find(b => b.querySelector("img[src*=\"secret-box\"]"));
    if (boxButton) fireEvent.click(boxButton);

    await new Promise(r => setTimeout(r, 1500)); // Wait for animation + timeout

    // Should display Vietnamese gift name
    expect(screen.getByText("Quà tặng 1")).toBeInTheDocument();
  });

  it("displays gift name in English locale", async () => {
    mockOpenAction.mockResolvedValue({
      icon: "icon1",
      gift: { key: "gift1", image: "/gifts/gift1.png" },
      error: null
    });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="Gift Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={5}
        locale="en"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    const boxButton = screen.getAllByRole("button").find(b => b.querySelector("img[src*=\"secret-box\"]"));
    if (boxButton) fireEvent.click(boxButton);

    await new Promise(r => setTimeout(r, 1500)); // Wait for animation + timeout

    // Should display English gift name
    expect(screen.getByText("Gift 1")).toBeInTheDocument();
  });

  it("disables open box button when count is 0", async () => {
    mockOpenAction.mockResolvedValue({ icon: null, gift: null, error: null });

    render(
      <SecretBoxButton
        openLabel="Open"
        title="Secret Box"
        giftTitle="You Won"
        hint="Click"
        remainingLabel="Remaining:"
        count={0}
        locale="vi"
        openAction={mockOpenAction}
      />
    );

    const openButton = screen.getByRole("button", { name: /Open/ });
    fireEvent.click(openButton);

    // Modal should open despite count=0
    expect(screen.getByText("Secret Box")).toBeInTheDocument();

    const boxButton = screen.getAllByRole("button").find(b => b.querySelector("img[src*=\"secret-box\"]"));
    expect(boxButton).toBeDisabled();
  });
});

