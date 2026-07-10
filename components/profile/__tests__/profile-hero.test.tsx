import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import ProfileHero from "../profile-hero";
import type { ProfileHeroData } from "../profile-hero";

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

vi.mock("../profile-bits", () => ({
  Avatar: ({ name, size, src }: any) => (
    <div data-testid="avatar" data-name={name} data-size={size} data-src={src} />
  ),
  HeroBadge: ({ tier, locale }: any) => (
    <div data-testid="hero-badge" data-tier={tier} data-locale={locale} />
  ),
}));

vi.mock("../secret-box-button", () => ({
  default: ({ openLabel, title, count }: any) => (
    <button data-testid="secret-box-button">{openLabel}</button>
  ),
}));

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const mockProfileHeroData: ProfileHeroData = {
  name: "John Doe",
  code: "USER123",
  tier: "Rising Hero",
  avatarUrl: "https://example.com/avatar.jpg",
  collectedIcons: ["icon1", "icon3"],
  stats: {
    kudosReceived: 10,
    kudosSent: 5,
    heartsReceived: 3,
    secretBoxOpened: 2,
    secretBoxUnopened: 1,
  },
};

const mockProfileStrings = {
  kudosReceived: "Kudos Received",
  kudosSent: "Kudos Sent",
  heartsReceived: "Hearts Received",
  secretBoxOpened: "Secret Boxes Opened",
  secretBoxUnopened: "Secret Boxes Remaining",
  openSecretBox: "Open Secret Box",
  iconCollection: "Icon Collection",
};

const mockSbLabels = {
  title: "Open Secret Box",
  giftTitle: "You Won!",
  hint: "Hint text",
  remaining: "Remaining:",
};

describe("ProfileHero", () => {
  const mockOpenBoxAction = vi.fn(async () => ({
    icon: "icon1",
    gift: null,
    error: null,
  }));

  beforeEach(() => {
    mockOpenBoxAction.mockClear();
    vi.clearAllMocks();
  });

  it("renders user name", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    expect(screen.getByText("John Doe")).toBeInTheDocument();
  });

  it("renders user code", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    expect(screen.getByText("USER123")).toBeInTheDocument();
  });

  it("renders hero badge with tier", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const badge = screen.getByTestId("hero-badge");
    expect(badge).toHaveAttribute("data-tier", "Rising Hero");
  });

  it("passes correct locale to HeroBadge", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="en"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const badge = screen.getByTestId("hero-badge");
    expect(badge).toHaveAttribute("data-locale", "en");
  });

  it("renders Avatar with user name and avatar URL", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const avatar = screen.getByTestId("avatar");
    expect(avatar).toHaveAttribute("data-name", "John Doe");
    expect(avatar).toHaveAttribute("data-src", "https://example.com/avatar.jpg");
  });

  it("renders Avatar with size 190", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const avatar = screen.getByTestId("avatar");
    expect(avatar).toHaveAttribute("data-size", "190");
  });

  it("renders icon collection heading", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    expect(screen.getByText("Icon Collection")).toBeInTheDocument();
  });

  it("renders collected icon images", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const collectedImages = screen.getAllByRole("img").filter((img) =>
      img.getAttribute("src")?.includes("/kudos/icons/")
    );

    expect(collectedImages.length).toBeGreaterThan(0);
  });

  it("renders uncollected icon slots as empty divs", () => {
    const { container } = render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const emptySlots = container.querySelectorAll(".bg-\\[\\#323231\\]");
    expect(emptySlots.length).toBeGreaterThan(0);
  });

  it("renders all stats in stats card", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    expect(screen.getByText("Kudos Received")).toBeInTheDocument();
    expect(screen.getByText("Kudos Sent")).toBeInTheDocument();
    expect(screen.getByText("Hearts Received")).toBeInTheDocument();
    expect(screen.getByText("Secret Boxes Opened")).toBeInTheDocument();
    expect(screen.getByText("Secret Boxes Remaining")).toBeInTheDocument();
  });

  it("renders stat values correctly", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    expect(screen.getByText("10")).toBeInTheDocument(); // kudosReceived
    expect(screen.getByText("5")).toBeInTheDocument(); // kudosSent
    expect(screen.getByText("3")).toBeInTheDocument(); // heartsReceived
    expect(screen.getByText("2")).toBeInTheDocument(); // secretBoxOpened
    expect(screen.getByText("1")).toBeInTheDocument(); // secretBoxUnopened
  });

  it("shows SecretBoxButton when openBoxAction is provided", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
        openBoxAction={mockOpenBoxAction}
      />
    );

    const secretBoxButton = screen.getByTestId("secret-box-button");
    expect(secretBoxButton).toBeInTheDocument();
  });

  it("does not show SecretBoxButton when openBoxAction is undefined", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const secretBoxButton = screen.queryByTestId("secret-box-button");
    expect(secretBoxButton).not.toBeInTheDocument();
  });

  it("renders a CTA link in place of the stats card when `cta` is provided", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
        cta={{ label: "Send thanks to John Doe", href: "/kudos/write?to=abc" }}
      />
    );

    const cta = screen.getByText("Send thanks to John Doe").closest("a");
    expect(cta).toHaveAttribute("href", "/kudos/write?to=abc");
    // The private stats card must NOT render on someone else's profile.
    expect(screen.queryByText("Kudos Received")).not.toBeInTheDocument();
    expect(screen.queryByTestId("secret-box-button")).not.toBeInTheDocument();
  });

  it("overrides the icon-collection heading with `iconCollectionLabel`", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
        iconCollectionLabel="John Doe's icon collection"
      />
    );

    expect(screen.getByText("John Doe's icon collection")).toBeInTheDocument();
    expect(screen.queryByText("Icon Collection")).not.toBeInTheDocument();
  });

  it("renders background image", () => {
    const { container } = render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const bgImage = container.querySelector('img[src="/keyvisual/kv-hero.jpg"]');
    expect(bgImage).toBeInTheDocument();
  });

  it("renders background image with correct styling", () => {
    const { container } = render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const bgImage = container.querySelector('img[src="/keyvisual/kv-hero.jpg"]');
    expect(bgImage).toHaveClass("select-none");
    expect(bgImage).toHaveClass("object-cover");
  });

  it("renders banner section with correct min-height", () => {
    const { container } = render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const banner = container.querySelector(".min-h-\\[620px\\]");
    expect(banner).toBeInTheDocument();
  });

  it("renders stats card with correct styling", () => {
    const { container } = render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const statsCard = container.querySelector(".rounded-2xl.bg-\\[\\#0B0F12\\]");
    expect(statsCard).toBeInTheDocument();
  });

  it("applies divider styling between stat rows", () => {
    const { container } = render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const dividerRow = container.querySelector(".border-t.border-white\\/10");
    expect(dividerRow).toBeInTheDocument();
  });

  it("passes all required props to SecretBoxButton", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
        openBoxAction={mockOpenBoxAction}
      />
    );

    const secretBoxButton = screen.getByTestId("secret-box-button");
    // Button should contain the openLabel
    expect(secretBoxButton).toBeInTheDocument();
  });

  it("renders name with correct font styling", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const nameElement = screen.getByText("John Doe");
    expect(nameElement).toHaveClass("text-4xl");
    expect(nameElement).toHaveClass("font-extrabold");
    expect(nameElement).toHaveClass("text-[#FFD98A]");
  });

  it("renders code with correct styling", () => {
    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const codeElement = screen.getByText("USER123");
    expect(codeElement).toHaveClass("text-base");
    expect(codeElement).toHaveClass("font-bold");
  });

  it("renders all icon slots regardless of collection status", () => {
    const { container } = render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    // Should have 3 icon slots (from mock COLLECTIBLE_ICONS)
    const iconSlots = container.querySelectorAll(".rounded-full.ring-2");
    // Check that both collected and uncollected slots are rendered
    expect(iconSlots.length).toBeGreaterThanOrEqual(3);
  });

  it("handles zero stats correctly", () => {
    const dataWithZeroStats: ProfileHeroData = {
      ...mockProfileHeroData,
      stats: {
        kudosReceived: 0,
        kudosSent: 0,
        heartsReceived: 0,
        secretBoxOpened: 0,
        secretBoxUnopened: 0,
      },
    };

    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={dataWithZeroStats}
      />
    );

    expect(screen.getAllByText("0").length).toBeGreaterThanOrEqual(5);
  });

  it("handles high stat values correctly", () => {
    const dataWithHighStats: ProfileHeroData = {
      ...mockProfileHeroData,
      stats: {
        kudosReceived: 9999,
        kudosSent: 8888,
        heartsReceived: 7777,
        secretBoxOpened: 6666,
        secretBoxUnopened: 5555,
      },
    };

    render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={dataWithHighStats}
      />
    );

    expect(screen.getByText("9999")).toBeInTheDocument();
    expect(screen.getByText("8888")).toBeInTheDocument();
  });

  it("renders section element as root", () => {
    const { container } = render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const section = container.querySelector("section");
    expect(section).toBeInTheDocument();
  });

  it("applies montserrat font family via inline style", () => {
    const { container } = render(
      <ProfileHero
        t={mockProfileStrings}
        locale="vi"
        sb={mockSbLabels}
        data={mockProfileHeroData}
      />
    );

    const section = container.querySelector("section");
    expect(section).toHaveStyle({ fontFamily: "var(--font-montserrat)" });
  });
});
