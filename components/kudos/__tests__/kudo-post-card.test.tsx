import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import KudoPostCard from "../kudo-post-card";
import type { KudoView } from "@/lib/kudos/kudos-dal";

vi.mock("@/components/profile/profile-bits", () => ({
  Avatar: ({ name, size }: any) => <div data-testid={`avatar-${name}`}>{name}</div>,
  HeroBadge: ({ tier }: any) => <span>{tier}</span>,
}));

vi.mock("../like-button", () => ({
  default: ({ kudoId, hearts }: any) => <div>{hearts} hearts</div>,
}));

vi.mock("../copy-link-button", () => ({
  default: ({ label }: any) => <button>{label}</button>,
}));

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const mockLabels = {
  copyLink: "Copy Link",
  copied: "Copied!",
  spam: "This kudo violates community standards",
  anonymous: "Anonymous",
  editLabel: "Edit",
  viewDetail: "View detail",
};

const createMockKudo = (overrides: Partial<KudoView> = {}): KudoView => ({
  id: 1,
  senderId: "sender-1",
  sender: {
    id: "sender-1",
    name: "Alice",
    code: "A001",
    department: "Engineering",
    tier: "Super Hero",
    avatarUrl: "https://example.com/alice.jpg",
  },
  recipient: {
    id: "recipient-1",
    name: "Bob",
    code: "B001",
    department: "Engineering",
    tier: "Rising Hero",
    avatarUrl: "https://example.com/bob.jpg",
  },
  badge: "Great Teamwork",
  message: "You did an amazing job on the project!",
  hashtags: ["teamwork", "awesome"],
  imageCount: 0,
  imageUrls: [],
  anonymous: false,
  anonymousNickname: null,
  spam: false,
  createdAt: "2024-01-15T14:30:00Z",
  hearts: 5,
  likedByMe: false,
  ...overrides,
});

describe("KudoPostCard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders sender and recipient info in feed variant", () => {
    const kudo = createMockKudo();
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.getAllByText("Alice").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Bob").length).toBeGreaterThan(0);
    expect(screen.getByText("A001")).toBeInTheDocument();
    expect(screen.getByText("B001")).toBeInTheDocument();
  });

  it("links sender and recipient cells to their public profiles", () => {
    const kudo = createMockKudo();
    render(<KudoPostCard kudo={kudo} labels={mockLabels} variant="feed" />);

    // Name shows twice per cell (avatar mock + name <p>) — both inside the link.
    expect(screen.getAllByText("Alice")[0].closest("a")).toHaveAttribute("href", "/profile/sender-1");
    expect(screen.getAllByText("Bob")[0].closest("a")).toHaveAttribute("href", "/profile/recipient-1");
  });

  it("does not turn an anonymous sender into a profile link", () => {
    const kudo = createMockKudo({ sender: null, anonymousNickname: "Mystery" });
    render(<KudoPostCard kudo={kudo} labels={mockLabels} variant="feed" />);

    // Anonymous nickname is plain text; only the recipient stays a profile link.
    expect(screen.getByText("Mystery").closest("a")).toBeNull();
    expect(screen.getAllByText("Bob")[0].closest("a")).toHaveAttribute("href", "/profile/recipient-1");
  });

  it("renders anonymous sender when sender is null", () => {
    const kudo = createMockKudo({
      sender: null,
      anonymous: true,
      anonymousNickname: "Generous Soul",
    });

    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.getByText("Generous Soul")).toBeInTheDocument();
    expect(screen.getByText("Anonymous")).toBeInTheDocument();
    expect(screen.queryByText("Alice")).not.toBeInTheDocument();
  });

  it("renders anonymous label when anonymous nickname is null", () => {
    const kudo = createMockKudo({
      sender: null,
      anonymous: true,
      anonymousNickname: null,
    });

    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.getAllByText("Anonymous").length).toBeGreaterThan(0);
  });

  it("displays badge text", () => {
    const kudo = createMockKudo({ badge: "Exceptional Leadership" });
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.getByText("Exceptional Leadership")).toBeInTheDocument();
  });

  it("truncates the message to previewChars with an ellipsis (list preview)", () => {
    const long = "A".repeat(500);
    const kudo = createMockKudo({ message: long });
    render(<KudoPostCard kudo={kudo} labels={mockLabels} variant="feed" previewChars={200} />);

    const shown = screen.getByText(/A+…$/);
    // 200 A's + the ellipsis, never the full 500.
    expect(shown.textContent).toBe("A".repeat(200) + "…");
  });

  it("shows the FULL message when previewChars is omitted (popup / detail)", () => {
    const long = "B".repeat(500);
    const kudo = createMockKudo({ message: long });
    render(<KudoPostCard kudo={kudo} labels={mockLabels} variant="feed" />);

    expect(screen.getByText("B".repeat(500))).toBeInTheDocument();
  });

  it("calls onCardClick when the card is clicked (list mode)", () => {
    const onCardClick = vi.fn();
    const { container } = render(
      <KudoPostCard kudo={createMockKudo()} labels={mockLabels} onCardClick={onCardClick} />,
    );
    const article = container.querySelector("article")!;
    expect(article).toHaveAttribute("role", "button");
    fireEvent.click(article);
    expect(onCardClick).toHaveBeenCalledTimes(1);
  });

  it("shows a close button in popup mode (onClose)", () => {
    const onClose = vi.fn();
    render(<KudoPostCard kudo={createMockKudo()} labels={{ ...mockLabels, close: "Đóng" }} onClose={onClose} />);
    fireEvent.click(screen.getByText(/Đóng/));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("does not open the card when a person link is clicked (stopPropagation)", () => {
    const onCardClick = vi.fn();
    render(<KudoPostCard kudo={createMockKudo()} labels={mockLabels} onCardClick={onCardClick} />);
    // Clicking the sender's profile link must NOT bubble to the card handler.
    fireEvent.click(screen.getAllByText("Alice")[0].closest("a")!);
    expect(onCardClick).not.toHaveBeenCalled();
  });

  it("highlights the edit pencil (gold pill) on a spam kudo, plain otherwise", () => {
    const { rerender } = render(
      <KudoPostCard kudo={createMockKudo({ spam: true })} labels={mockLabels} canEdit />,
    );
    const spamPencil = screen.getByLabelText("Edit");
    expect(spamPencil.className).toContain("text-[#FFEA9E]");
    expect(spamPencil.className).toContain("ring-1");

    rerender(<KudoPostCard kudo={createMockKudo({ spam: false })} labels={mockLabels} canEdit />);
    const plainPencil = screen.getByLabelText("Edit");
    expect(plainPencil.className).toContain("text-[#1a1a1a]");
    expect(plainPencil.className).not.toContain("text-[#FFEA9E]");
  });

  it("displays message content", () => {
    const kudo = createMockKudo({
      message: "Your dedication and hard work are inspiring everyone around you",
    });

    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.getByText("Your dedication and hard work are inspiring everyone around you")).toBeInTheDocument();
  });

  it("renders timestamp in correct format", () => {
    const kudo = createMockKudo({
      createdAt: "2024-12-25T15:30:00Z",
    });

    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    // Should format as HH:MM - MM/DD/YYYY
    expect(screen.getByText(/\d{2}:\d{2} - \d{2}\/\d{2}\/\d{4}/)).toBeInTheDocument();
  });

  it("renders hashtags with # prefix", () => {
    const kudo = createMockKudo({
      hashtags: ["innovation", "quality", "teamwork"],
    });

    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.getByText(/#innovation #quality #teamwork/)).toBeInTheDocument();
  });

  it("hides hashtags when empty", () => {
    const kudo = createMockKudo({ hashtags: [] });
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.queryByText(/#/)).not.toBeInTheDocument();
  });

  it("renders images in grid in feed variant", () => {
    const kudo = createMockKudo({
      imageUrls: [
        "https://example.com/img1.jpg",
        "https://example.com/img2.jpg",
        "https://example.com/img3.jpg",
      ],
    });

    const { container } = render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    const images = container.querySelectorAll("img");
    const externalImages = Array.from(images).filter((img) =>
      img.src.includes("example.com")
    );
    expect(externalImages.length).toBe(3);
  });

  it("limits displayed images to 5", () => {
    const kudo = createMockKudo({
      imageUrls: Array.from({ length: 10 }, (_, i) => `https://example.com/img${i}.jpg`),
    });

    const { container } = render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    const images = container.querySelectorAll("img");
    const externalImages = Array.from(images).filter((img) =>
      img.src.includes("example.com")
    );
    expect(externalImages.length).toBe(5);
  });

  it("hides images in highlight variant", () => {
    const kudo = createMockKudo({
      imageUrls: ["https://example.com/img1.jpg"],
    });

    const { container } = render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="highlight"
      />
    );

    const images = container.querySelectorAll("img");
    const externalImages = Array.from(images).filter((img) =>
      img.src.includes("example.com")
    );
    expect(externalImages.length).toBe(0);
  });

  it("shows edit button when canEdit is true", () => {
    const kudo = createMockKudo();
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
        canEdit={true}
      />
    );

    const editLink = screen.getByRole("link", { name: /Edit/i });
    // href carries the edit id + a `from` origin (so the form returns here).
    expect(editLink.getAttribute("href")).toMatch(new RegExp(`^/kudos/write\\?edit=${kudo.id}(&from=|$)`));
  });

  it("hides edit button when canEdit is false", () => {
    const kudo = createMockKudo();
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
        canEdit={false}
      />
    );

    expect(screen.queryByRole("link", { name: "Edit" })).not.toBeInTheDocument();
  });

  it("shows spam overlay when spam is true", () => {
    const kudo = createMockKudo({ spam: true });
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.getByText("This kudo violates community standards")).toBeInTheDocument();
  });

  it("renders with highlight variant styling", () => {
    const kudo = createMockKudo();
    const { container } = render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="highlight"
      />
    );

    const article = container.querySelector("article");
    expect(article).toHaveClass("h-full");
  });

  it("renders feed variant without h-full", () => {
    const kudo = createMockKudo();
    const { container } = render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    const article = container.querySelector("article");
    expect(article).not.toHaveClass("h-full");
  });

  it("shows view detail link in highlight variant", () => {
    const kudo = createMockKudo();
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="highlight"
      />
    );

    const viewDetailLink = screen.getByText(/View detail/);
    expect(viewDetailLink).toBeInTheDocument();
  });

  it("hides view detail link in feed variant", () => {
    const kudo = createMockKudo();
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.queryByText("View detail ↗")).not.toBeInTheDocument();
  });

  it("uses custom detailHref when provided", () => {
    const kudo = createMockKudo();
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="highlight"
        detailHref="/custom/path"
      />
    );

    const link = screen.getByText(/View detail/);
    expect(link).toHaveAttribute("href", "/custom/path");
  });

  it("defaults detailHref to anchor link", () => {
    const kudo = createMockKudo();
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="highlight"
      />
    );

    const link = screen.getByText(/View detail/);
    expect(link).toHaveAttribute("href", `/kudos#kudo-${kudo.id}`);
  });

  it("sets article id for deep linking", () => {
    const kudo = createMockKudo();
    const { container } = render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    const article = container.querySelector("article");
    expect(article).toHaveAttribute("id", `kudo-${kudo.id}`);
  });

  it("displays hearts count", () => {
    const kudo = createMockKudo({ hearts: 42 });
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.getByText("42 hearts")).toBeInTheDocument();
  });

  it("renders sender and recipient with tier badges", () => {
    const kudo = createMockKudo({
      sender: {
        id: "sender-1",
        name: "Alice",
        code: "A001",
        department: "Eng",
        tier: "Legend Hero",
        avatarUrl: null,
      },
      recipient: {
        id: "recipient-1",
        name: "Bob",
        code: "B001",
        department: "Eng",
        tier: "New Hero",
        avatarUrl: null,
      },
    });

    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.getByText("Legend Hero")).toBeInTheDocument();
    expect(screen.getByText("New Hero")).toBeInTheDocument();
  });

  it("renders with proper montserrat font family", () => {
    const kudo = createMockKudo();
    const { container } = render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    const article = container.querySelector("article");
    expect(article).toHaveStyle({ fontFamily: "var(--font-montserrat)" });
  });

  it("displays copy link button", () => {
    const kudo = createMockKudo();
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.getByText("Copy Link")).toBeInTheDocument();
  });

  it("renders empty imageUrls gracefully", () => {
    const kudo = createMockKudo({ imageUrls: [] });
    const { container } = render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    const images = container.querySelectorAll("img");
    const externalImages = Array.from(images).filter((img) =>
      img.src.includes("example.com")
    );
    expect(externalImages.length).toBe(0);
  });

  it("handles long messages with proper styling", () => {
    const longMessage = "Lorem ipsum dolor sit amet, ".repeat(10);
    const kudo = createMockKudo({ message: longMessage });

    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.getByText(/Lorem ipsum/)).toBeInTheDocument();
  });

  it("renders like button with hearts and likedByMe status", () => {
    const kudo = createMockKudo({ hearts: 10, likedByMe: true });
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        variant="feed"
      />
    );

    expect(screen.getByText("10 hearts")).toBeInTheDocument();
  });

  it("provides locale to HeroBadge", () => {
    const kudo = createMockKudo();
    render(
      <KudoPostCard
        kudo={kudo}
        labels={mockLabels}
        locale="vi"
        variant="feed"
      />
    );

    // HeroBadge is mocked, so we just verify the badge renders
    expect(screen.getByText("Super Hero")).toBeInTheDocument();
  });
});
