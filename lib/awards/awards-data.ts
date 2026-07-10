import type { Locale } from "@/lib/i18n/config";

/**
 * Award categories shown on the homepage grid (Figma "Homepage SAA", section C2).
 *
 * Seed/mock data — the six categories and titles come from the design; the
 * descriptions transcribe the VI copy shown in the mockup (some cards reuse
 * placeholder copy in the design itself).
 *
 * TODO(awards-source): move to Supabase (an `awards` table) once the awards
 * detail page exists; `slug` is the hash anchor the "Details" link should jump
 * to on the future /awards page.
 */
export interface Award {
  id: number;
  slug: string;
  title: string;
  description: { vi: string; en: string };
}

export const AWARDS: Award[] = [
  {
    id: 1,
    slug: "top-talent",
    title: "Top Talent",
    description: {
      vi: "Vinh danh top cá nhân xuất sắc trên mọi phương diện",
      en: "Honoring the top individuals excelling in every dimension",
    },
  },
  {
    id: 2,
    slug: "top-project",
    title: "Top Project",
    description: {
      vi: "Vinh danh dự án xuất sắc trên mọi phương diện, dự án có doanh thu nổi bật",
      en: "Honoring outstanding projects with remarkable revenue performance",
    },
  },
  {
    id: 3,
    slug: "top-project-leader",
    title: "Top Project Leader",
    description: {
      vi: "Vinh danh người quản lý truyền cảm hứng và dẫn dắt dự án bứt phá",
      en: "Honoring inspiring leaders who drive breakthrough projects",
    },
  },
  {
    id: 4,
    slug: "best-manager",
    title: "Best Manager",
    description: {
      vi: "Vinh danh người quản lý có năng lực quản lý tốt, dẫn dắt đội nhóm",
      en: "Honoring managers with strong leadership who guide their teams",
    },
  },
  {
    id: 5,
    slug: "signature-2025-creator",
    title: "Signature 2025 - Creator",
    description: {
      vi: "Vinh danh cá nhân kiến tạo dấu ấn sáng tạo tiêu biểu của năm",
      en: "Honoring individuals who create the year's signature innovations",
    },
  },
  {
    id: 6,
    slug: "mvp",
    title: "MVP (Most Valuable Person)",
    description: {
      vi: "Vinh danh cá nhân có đóng góp giá trị nhất trong năm",
      en: "Honoring the most valuable contributor of the year",
    },
  },
];

export const awardDescription = (award: Award, locale: Locale): string =>
  award.description[locale] ?? award.description.vi;
