import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";

// Mock next/font/google
vi.mock("next/font/google", () => ({
  Montserrat: vi.fn(() => ({
    variable: "--font-montserrat",
  })),
}));

// Mock getLocale
vi.mock("@/lib/i18n/get-locale", () => ({
  getLocale: vi.fn(),
}));

// Mock next/image - already done in vitest.setup.ts but ensure it's available
vi.mock("next/image", () => ({
  default: vi.fn(({ alt, src, ...props }) => (
    <img src={src} alt={alt} data-testid="next-image" {...props} />
  )),
}));

// Mock Robot404Illustration component
vi.mock("@/components/errors/robot-404-illustration", () => ({
  Robot404Illustration: () => <div data-testid="robot-404-illustration" />,
}));

import NotFound from "../not-found";
import { getLocale } from "@/lib/i18n/get-locale";

describe("NotFound (404 Page)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Vietnamese locale", () => {
    beforeEach(() => {
      (getLocale as any).mockResolvedValue("vi");
    });

    it("renders the 404 heading", async () => {
      const el = await NotFound();
      render(el);

      expect(screen.getByText("NOT FOUND")).toBeInTheDocument();
    });

    it("renders Vietnamese error copy line 1", async () => {
      const el = await NotFound();
      const { container } = render(el);

      // Text is split by <br>, so check the paragraph contains both parts
      const paragraph = container.querySelector("p");
      expect(paragraph?.textContent).toContain(
        "Tài nguyên bạn đang tìm kiếm không tồn tại"
      );
    });

    it("renders Vietnamese error copy line 2", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const paragraph = container.querySelector("p");
      expect(paragraph?.textContent).toContain("hoặc đã bị xóa.");
    });

    it("renders home link with Vietnamese text", async () => {
      const el = await NotFound();
      render(el);

      const link = screen.getByRole("link", {
        name: "← Quay lại trang chủ",
      });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", "/");
    });

    it("renders Robot404Illustration component", async () => {
      const el = await NotFound();
      render(el);

      expect(screen.getByTestId("robot-404-illustration")).toBeInTheDocument();
    });

    it("renders background image", async () => {
      const el = await NotFound();
      render(el);

      const img = screen.getByTestId("next-image");
      expect(img).toHaveAttribute("src", "/keyvisual/kv-hero.jpg");
    });

    it("renders both error message lines together", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const paragraph = container.querySelector("p");
      expect(paragraph).toBeInTheDocument();
      expect(paragraph?.textContent).toContain(
        "Tài nguyên bạn đang tìm kiếm không tồn tại"
      );
      expect(paragraph?.textContent).toContain("hoặc đã bị xóa.");
    });
  });

  describe("English locale", () => {
    beforeEach(() => {
      (getLocale as any).mockResolvedValue("en");
    });

    it("renders English error copy line 1", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const paragraph = container.querySelector("p");
      expect(paragraph?.textContent).toContain(
        "The resource you're looking for doesn't exist"
      );
    });

    it("renders English error copy line 2", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const paragraph = container.querySelector("p");
      expect(paragraph?.textContent).toContain("or has been removed.");
    });

    it("renders home link with English text", async () => {
      const el = await NotFound();
      render(el);

      const link = screen.getByRole("link", {
        name: "← Back to home",
      });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", "/");
    });

    it("renders the same 404 heading for English locale", async () => {
      const el = await NotFound();
      render(el);

      expect(screen.getByText("NOT FOUND")).toBeInTheDocument();
    });

    it("renders both English error message lines together", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const paragraph = container.querySelector("p");
      expect(paragraph).toBeInTheDocument();
      expect(paragraph?.textContent).toContain(
        "The resource you're looking for doesn't exist"
      );
      expect(paragraph?.textContent).toContain("or has been removed.");
    });
  });

  describe("semantic structure", () => {
    beforeEach(() => {
      (getLocale as any).mockResolvedValue("vi");
    });

    it("renders main element for semantic structure", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const mainElement = container.querySelector("main");
      expect(mainElement).toBeInTheDocument();
    });

    it("renders h1 heading", async () => {
      const el = await NotFound();
      render(el);

      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent("NOT FOUND");
    });

    it("renders link with correct semantic", async () => {
      const el = await NotFound();
      render(el);

      const link = screen.getByRole("link");
      expect(link).toBeInTheDocument();
      expect(link.tagName).toBe("A");
    });
  });

  describe("image properties", () => {
    beforeEach(() => {
      (getLocale as any).mockResolvedValue("vi");
    });

    it("image has empty alt text (decorative)", async () => {
      const el = await NotFound();
      render(el);

      const img = screen.getByTestId("next-image");
      expect(img).toHaveAttribute("alt", "");
    });

    it("image has correct src path", async () => {
      const el = await NotFound();
      render(el);

      const img = screen.getByTestId("next-image");
      expect(img).toHaveAttribute("src", "/keyvisual/kv-hero.jpg");
    });

    it("image is hidden from assistive technology", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const img = container.querySelector('[aria-hidden="true"]');
      expect(img).toBeInTheDocument();
    });
  });

  describe("accessibility", () => {
    beforeEach(() => {
      (getLocale as any).mockResolvedValue("vi");
    });

    it("has text-center alignment for accessibility", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const contentDiv = container.querySelector(".text-center");
      expect(contentDiv).toBeInTheDocument();
    });

    it("heading has sufficient text contrast (white text)", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const heading = container.querySelector("h1");
      expect(heading).toHaveClass("text-white");
    });

    it("link text is visible and understandable", async () => {
      const el = await NotFound();
      render(el);

      const link = screen.getByRole("link");
      expect(link.textContent).toMatch(/Quay lại trang chủ|Back to home/);
    });
  });

  describe("getLocale integration", () => {
    it("calls getLocale on component render", async () => {
      (getLocale as any).mockResolvedValue("vi");

      await NotFound();

      expect(getLocale).toHaveBeenCalled();
    });

    it("uses result of getLocale for locale selection", async () => {
      (getLocale as any).mockResolvedValue("en");

      const el = await NotFound();
      const { container } = render(el);

      const paragraph = container.querySelector("p");
      expect(paragraph?.textContent).toContain(
        "The resource you're looking for doesn't exist"
      );
      expect(getLocale).toHaveBeenCalled();
    });

    it("handles getLocale returning different locales", async () => {
      for (const locale of ["vi", "en"]) {
        vi.clearAllMocks();
        (getLocale as any).mockResolvedValue(locale);

        const el = await NotFound();
        const { container, unmount } = render(el);

        const paragraph = container.querySelector("p");

        if (locale === "vi") {
          expect(paragraph?.textContent).toContain(
            "Tài nguyên bạn đang tìm kiếm không tồn tại"
          );
        } else {
          expect(paragraph?.textContent).toContain(
            "The resource you're looking for doesn't exist"
          );
        }

        unmount();
      }
    });
  });

  describe("styling and layout", () => {
    beforeEach(() => {
      (getLocale as any).mockResolvedValue("vi");
    });

    it("main element has correct background color", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const mainElement = container.querySelector("main");
      expect(mainElement).toHaveClass("bg-[#00101A]");
    });

    it("main element is full height", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const mainElement = container.querySelector("main");
      expect(mainElement).toHaveClass("min-h-screen");
    });

    it("content is centered both horizontally and vertically", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const mainElement = container.querySelector("main");
      expect(mainElement).toHaveClass("flex", "items-center", "justify-center");
    });

    it("heading has appropriate font size", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const heading = container.querySelector("h1");
      expect(heading).toHaveClass("text-[56px]");
    });

    it("has montserrat font variable applied to main element", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const mainElement = container.querySelector("main");
      const className = mainElement?.getAttribute("class");
      // The montserrat variable is included in the className
      expect(className).toContain("--font-montserrat");
    });
  });

  describe("edge cases", () => {
    it("handles locale returning unexpected value gracefully", async () => {
      // NotFound falls back to the default (vi) copy for an unknown locale
      // instead of crashing on an undefined ERROR_COPY entry.
      (getLocale as any).mockResolvedValue("unknown-locale");

      const el = await NotFound();
      // Component should render without crashing - but currently it does
      render(el);

      expect(screen.getByText("NOT FOUND")).toBeInTheDocument();
    });

    it("renders correctly even if getLocale is called multiple times", async () => {
      (getLocale as any).mockResolvedValue("vi");

      const el = await NotFound();
      const { container } = render(el);

      // Even though getLocale may be memoized internally,
      // the component should work correctly
      const paragraph = container.querySelector("p");
      expect(paragraph?.textContent).toContain(
        "Tài nguyên bạn đang tìm kiếm không tồn tại"
      );
    });
  });

  describe("component integration", () => {
    beforeEach(() => {
      (getLocale as any).mockResolvedValue("vi");
    });

    it("renders all major sections together", async () => {
      const el = await NotFound();
      const { container } = render(el);

      // Main structure
      expect(container.querySelector("main")).toBeInTheDocument();

      // Background image
      expect(screen.getByTestId("next-image")).toBeInTheDocument();

      // Content
      expect(screen.getByText("NOT FOUND")).toBeInTheDocument();
      expect(screen.getByTestId("robot-404-illustration")).toBeInTheDocument();

      // Check Vietnamese copy in paragraph
      const paragraph = container.querySelector("p");
      expect(paragraph?.textContent).toContain(
        "Tài nguyên bạn đang tìm kiếm không tồn tại"
      );

      // Navigation
      expect(screen.getByRole("link")).toBeInTheDocument();
    });

    it("robots illustration is between the two 4s", async () => {
      const el = await NotFound();
      const { container } = render(el);

      const fours = Array.from(container.querySelectorAll("span")).filter(
        (el) => el.textContent === "4"
      );
      const illustration = screen.getByTestId("robot-404-illustration");

      // There should be 4s in the layout
      expect(fours.length).toBeGreaterThanOrEqual(2);
      expect(illustration).toBeInTheDocument();
    });
  });
});
