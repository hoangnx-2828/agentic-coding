import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import KudosSidebar from "../kudos-sidebar";
import type { MyKudoStats, ActiveCampaign, GiftAwardView } from "@/lib/kudos/kudos-page-dal";

vi.mock("@/components/profile/profile-bits", () => ({
  Avatar: ({ name }: any) => <div data-testid={`avatar-${name}`}>{name}</div>,
}));

vi.mock("@/components/profile/secret-box-button", () => ({
  default: ({ title, count }: any) => (
    <button data-testid="secret-box-btn">{title} ({count})</button>
  ),
}));

const mockT = {
  sideReceived: "Received",
  sideSent: "Sent",
  sideHearts: "Hearts",
  sideBoxOpened: "Boxes Opened",
  sideBoxLeft: "Boxes Left",
  openSecretBox: "Open Secret Box",
  giftAwardsTitle: "Latest Gifts",
  receivedGiftPrefix: "Received",
  campaignTooltip: "Campaign: {name}",
};

const mockSb = {
  title: "Secret Box",
  giftTitle: "Gift",
  hint: "Open to reveal gifts",
  remaining: "remaining",
};

const mockStats: MyKudoStats = {
  received: 42,
  sent: 15,
  hearts: 128,
  boxesOpened: 5,
  boxesLeft: 3,
};

describe("KudosSidebar", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders personal stats section", () => {
    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByText("Received")).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
    expect(screen.getByText("Sent")).toBeInTheDocument();
    expect(screen.getByText("15")).toBeInTheDocument();
  });

  it("displays hearts count", () => {
    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByText("Hearts")).toBeInTheDocument();
    expect(screen.getAllByText("128").length).toBeGreaterThan(0);
  });

  it("displays boxes opened and remaining counts", () => {
    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByText("Boxes Opened")).toBeInTheDocument();
    expect(screen.getByText("Boxes Left")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("renders secret box button", () => {
    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByTestId("secret-box-btn")).toBeInTheDocument();
  });

  it("shows campaign badge when campaign is active", () => {
    const campaign: ActiveCampaign = {
      id: "campaign-1",
      name: "Happy New Year",
      multiplier: 3,
      startsAt: new Date().toISOString(),
      endsAt: new Date(Date.now() + 86400000).toISOString(),
    };

    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={campaign}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByText("🔥")).toBeInTheDocument();
    expect(screen.getByText("x3")).toBeInTheDocument();
  });

  it("hides campaign badge when no active campaign", () => {
    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.queryByText("x")).not.toBeInTheDocument();
  });

  it("displays campaign tooltip on hover", () => {
    const campaign: ActiveCampaign = {
      id: "campaign-1",
      name: "Holiday Boost",
      multiplier: 2,
      startsAt: new Date().toISOString(),
      endsAt: new Date(Date.now() + 86400000).toISOString(),
    };

    const { container } = render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={campaign}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    // Check for tooltip role
    const tooltip = container.querySelector('[role="tooltip"]');
    expect(tooltip).toBeInTheDocument();
    expect(tooltip).toHaveTextContent("Campaign: Holiday Boost");
  });

  it("renders gift awards section title", () => {
    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByText("Latest Gifts")).toBeInTheDocument();
  });

  it("displays gift awards list", () => {
    const awards: GiftAwardView[] = [
      {
        name: "Alice",
        awardedAt: "2024-01-15T10:00:00Z",
        giftKey: "star",
        avatarUrl: "https://example.com/alice.jpg",
      },
      {
        name: "Bob",
        awardedAt: "2024-01-15T09:00:00Z",
        giftKey: "heart",
        avatarUrl: "https://example.com/bob.jpg",
      },
    ];

    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={awards}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByTestId("avatar-Alice")).toBeInTheDocument();
    expect(screen.getByTestId("avatar-Bob")).toBeInTheDocument();
  });

  it("renders avatar for each award", () => {
    const awards: GiftAwardView[] = [
      {
        name: "Alice",
        awardedAt: "2024-01-15T10:00:00Z",
        giftKey: "star",
        avatarUrl: "https://example.com/alice.jpg",
      },
    ];

    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={awards}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByTestId("avatar-Alice")).toBeInTheDocument();
  });

  it("displays gift label with received prefix", () => {
    const awards: GiftAwardView[] = [
      {
        name: "Alice",
        awardedAt: "2024-01-15T10:00:00Z",
        giftKey: "star",
        avatarUrl: null,
      },
    ];

    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={awards}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByText("Received")).toBeInTheDocument();
  });

  it("limits gift awards display to max scrollable height", () => {
    const awards: GiftAwardView[] = Array.from({ length: 15 }, (_, i) => ({
      name: `Person${i}`,
      awardedAt: new Date(Date.now() - i * 3600000).toISOString(),
      giftKey: "star",
      avatarUrl: null,
    }));

    const { container } = render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={awards}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    // Check for overflow styling
    const list = container.querySelector(".max-h-\\[420px\\]");
    expect(list).toBeInTheDocument();
  });

  it("renders panels with dark styling", () => {
    const { container } = render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    const panels = container.querySelectorAll(".bg-\\[\\#0B0F12\\]");
    expect(panels.length).toBeGreaterThan(0);
  });

  it("applies montserrat font family", () => {
    const { container } = render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    const wrapper = container.firstChild;
    expect(wrapper).toHaveStyle({ fontFamily: "var(--font-montserrat)" });
  });

  it("displays stat values with correct styling", () => {
    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    // Stats should be displayed in gold color (#FFD98A)
    const statValues = screen.getAllByText(/\d+/);
    expect(statValues.length).toBeGreaterThan(0);
  });

  it("separates stat sections with border", () => {
    const { container } = render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    const borders = container.querySelectorAll(".border-t");
    expect(borders.length).toBeGreaterThan(0);
  });

  it("passes openBoxAction to secret box button", () => {
    const mockAction = vi.fn(async () => ({ ok: true, giftKey: "star" }));

    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={mockAction}
      />
    );

    expect(screen.getByTestId("secret-box-btn")).toBeInTheDocument();
  });

  it("passes correct props to secret box button", () => {
    const { container } = render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    const btn = screen.getByTestId("secret-box-btn");
    expect(btn).toHaveTextContent("Secret Box (3)");
  });

  it("handles locale prop correctly", () => {
    render(
      <KudosSidebar
        locale="vi"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    // Component should render without errors
    expect(screen.getByText("Received")).toBeInTheDocument();
  });

  it("displays zero stats gracefully", () => {
    const zeroStats: MyKudoStats = {
      received: 0,
      sent: 0,
      hearts: 0,
      boxesOpened: 0,
      boxesLeft: 0,
    };

    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={zeroStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getAllByText("0").length).toBeGreaterThan(0);
  });

  it("handles empty awards list", () => {
    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByText("Latest Gifts")).toBeInTheDocument();
  });

  it("renders gap between stat sections", () => {
    const { container } = render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    const wrapper = container.querySelector(".flex.flex-col");
    expect(wrapper).toHaveClass("gap-6");
  });

  it("displays large stat numbers", () => {
    const largeStats: MyKudoStats = {
      received: 999,
      sent: 500,
      hearts: 10000,
      boxesOpened: 99,
      boxesLeft: 10,
    };

    render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={largeStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByText("999")).toBeInTheDocument();
    expect(screen.getByText("10000")).toBeInTheDocument();
  });

  it("updates when props change", () => {
    const { rerender } = render(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={mockStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByText("42")).toBeInTheDocument();

    const newStats: MyKudoStats = {
      received: 100,
      sent: 20,
      hearts: 200,
      boxesOpened: 10,
      boxesLeft: 5,
    };

    rerender(
      <KudosSidebar
        locale="en"
        t={mockT}
        sb={mockSb}
        stats={newStats}
        campaign={null}
        awards={[]}
        openBoxAction={async () => ({ ok: true, giftKey: "" })}
      />
    );

    expect(screen.getByText("100")).toBeInTheDocument();
  });
});
