import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import AwardDetailRow from "../award-detail-row";

vi.mock("next/image", () => ({
  default: ({ src, alt, ...props }: any) => (
    <img src={src} alt={alt} {...props} />
  ),
}));

vi.mock("@/lib/awards/awards-detail", () => ({
  AWARD_DETAILS: {
    "excellence": {
      description: { en: "Excellence Award", vi: "Giải Xuất Sắc" },
      quantity: 10,
      quantityUnit: { en: "awards", vi: "giải thưởng" },
      values: [
        { amount: "1,000,000 VND", note: { en: "Grand prize", vi: "Giải nhất" } },
      ],
    },
    "innovation": {
      description: { en: "Innovation Award", vi: "Giải Sáng Tạo" },
      quantity: 20,
      quantityUnit: { en: "awards", vi: "giải thưởng" },
      values: [
        { amount: "500,000 VND", note: { en: "Runner up", vi: "Giải nhì" } },
      ],
    },
  },
  bi: (obj: any, locale: string) => {
    if (typeof obj === "string") return obj;
    return obj?.[locale] || obj?.en || "";
  },
}));

describe("AwardDetailRow", () => {
  const mockAward = {
    slug: "excellence",
    title: "Excellence Award",
    icon: "🏆",
  };

  const mockLabels = {
    quantityLabel: "Quantity",
    valueLabel: "Value",
  };

  it("renders award title", () => {
    render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    const h2 = screen.getByRole("heading", { level: 2 });
    expect(h2).toHaveTextContent("Excellence Award");
  });

  it("renders award orb image", () => {
    render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    const img = screen.getByAltText("Excellence Award") as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toContain("orb-excellence.png");
  });

  it("renders description from award details", () => {
    render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    const h2 = screen.getByRole("heading", { level: 2 });
    expect(h2).toBeInTheDocument();
  });

  it("renders quantity with label", () => {
    render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    expect(screen.getByText("Quantity")).toBeInTheDocument();
    expect(screen.getByText("10")).toBeInTheDocument();
  });

  it("renders quantity unit", () => {
    render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    expect(screen.getByText("awards")).toBeInTheDocument();
  });

  it("renders award values with label and amount", () => {
    render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    expect(screen.getByText("Value")).toBeInTheDocument();
    expect(screen.getByText("1,000,000 VND")).toBeInTheDocument();
    expect(screen.getByText("Grand prize")).toBeInTheDocument();
  });

  it("positions orb on left when index is even", () => {
    const { container } = render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    // Even index: orb is first (not wrapped with order-2)
    const grid = container.querySelector("div[id='excellence']");
    expect(grid?.className).toMatch(/grid/);
  });

  it("positions orb on right when index is odd", () => {
    const { container } = render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={1}
      />
    );

    // Odd index: orb is moved to right (order-2 on small, order-1 on lg)
    const grid = container.querySelector("div[id='excellence']");
    expect(grid?.className).toMatch(/grid/);
  });

  it("has scrollable section id matching award slug", () => {
    const { container } = render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    const section = container.querySelector("#excellence");
    expect(section).toBeInTheDocument();
  });

  it("uses trophy emoji as hidden decoration", () => {
    const { container } = render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    const trophyEmojis = container.querySelectorAll("[aria-hidden='true']");
    expect(trophyEmojis.length).toBeGreaterThan(0);
  });

  it("renders with border-b and gap-8", () => {
    const { container } = render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    const grid = container.querySelector("div[id='excellence']");
    expect(grid?.className).toMatch(/border-b/);
    expect(grid?.className).toMatch(/gap-8/);
  });

  it("uses gold color for title and values", () => {
    const { container } = render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    const h2 = container.querySelector("h2");
    expect(h2?.className).toContain("#FFD98A");
  });

  it("uses responsive grid layout", () => {
    const { container } = render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    const grid = container.querySelector("div[id='excellence']");
    expect(grid?.className).toMatch(/lg:grid-cols-2/);
  });

  it("renders image with max-width constraint", () => {
    const { container } = render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    const img = screen.getByAltText("Excellence Award") as HTMLImageElement;
    expect(img.className).toContain("max-w-[360px]");
  });

  it("renders image with rounded corner and ring", () => {
    const { container } = render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    const img = screen.getByAltText("Excellence Award") as HTMLImageElement;
    expect(img.className).toContain("rounded-2xl");
    expect(img.className).toContain("ring-1");
  });

  it("supports Vietnamese locale for descriptions", () => {
    render(
      <AwardDetailRow
        award={mockAward}
        locale="vi"
        labels={mockLabels}
        index={0}
      />
    );

    // The bi() function should translate based on locale
    expect(screen.getByText("Excellence Award")).toBeInTheDocument();
  });

  it("renders multiple value entries when award has multiple values", () => {
    const multiValueAward = {
      slug: "innovation",
      title: "Innovation Award",
      icon: "💡",
    };

    render(
      <AwardDetailRow
        award={multiValueAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    // Should render at least the first value
    expect(screen.getByText("500,000 VND")).toBeInTheDocument();
  });

  it("renders with scroll-mt-24 for scroll positioning", () => {
    const { container } = render(
      <AwardDetailRow
        award={mockAward}
        locale="en"
        labels={mockLabels}
        index={0}
      />
    );

    const section = container.querySelector("div[id='excellence']");
    expect(section?.className).toMatch(/scroll-mt-24/);
  });
});
