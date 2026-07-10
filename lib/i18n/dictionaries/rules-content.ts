import type { Locale } from "@/lib/i18n/config";

interface HeroTier {
  name: string;
  range: string;
  desc: string;
}
export interface RulesStrings {
  title: string;
  close: string;
  writeKudos: string;
  section1Title: string;
  section1Intro: string;
  heroTiers: HeroTier[];
  section2Title: string;
  section2Intro: string;
  section2Outro: string;
  section3Title: string;
  section3Body: string;
}

/** Per-screen i18n for "Rules" (Figma b1Filzi9i6). */
export const rulesContent: Record<Locale, RulesStrings> = {
  vi: {
    title: "Thể lệ",
    close: "Đóng",
    writeKudos: "Viết KUDOS",
    section1Title: "NGƯỜI NHẬN KUDOS: HUY HIỆU HERO CHO NHỮNG ẢNH HƯỞNG TÍCH CỰC",
    section1Intro:
      "Dựa trên số lượng đồng đội gửi trao Kudos, bạn sẽ sở hữu Huy hiệu Hero tương ứng, được hiển thị trực tiếp cạnh tên profile",
    heroTiers: [
      { name: "New Hero", range: "Có 1-4 người gửi Kudos cho bạn", desc: "Hành trình lan tỏa điều tốt đẹp bắt đầu – những lời cảm ơn và ghi nhận đầu tiên đã tìm đến bạn." },
      { name: "Rising Hero", range: "Có 5-9 người gửi Kudos cho bạn", desc: "Hình ảnh bạn đang lớn dần trong trái tim đồng đội bằng sự tử tế và cống hiến của mình." },
      { name: "Super Hero", range: "Có 10–20 người gửi Kudos cho bạn", desc: "Bạn đã trở thành biểu tượng được tin tưởng và yêu quý, người luôn sẵn sàng hỗ trợ và được nhiều đồng đội nhớ đến." },
      { name: "Legend Hero", range: "Có hơn 20 người gửi Kudos cho bạn", desc: "Bạn đã trở thành huyền thoại – người để lại dấu ấn khó quên trong tập thể bằng trái tim và hành động của mình." },
    ],
    section2Title: "NGƯỜI GỬI KUDOS: SƯU TẬP TRỌN BỘ 6 ICON, NHẬN NGAY PHẦN QUÀ BÍ ẨN",
    section2Intro:
      "Mỗi lời Kudos bạn gửi sẽ được đăng tải trên hệ thống và nhận về những lượt ♥ từ cộng đồng Sunner. Cứ mỗi 5 lượt ♥, bạn sẽ được mở 1 Secret Box, với cơ hội nhận về một trong 6 icon độc quyền của SAA.",
    section2Outro:
      "Những Sunner thu thập trọn bộ 6 icon sẽ nhận về một phần quà bí ẩn từ SAA 2025.",
    section3Title: "KUDOS QUỐC DÂN",
    section3Body:
      "5 Kudos nhận về nhiều ♥ nhất toàn Sun* sẽ chính thức trở thành Kudos Quốc Dân và được trao phần quà đặc biệt từ SAA 2025: Root Further.",
  },
  en: {
    title: "Rules",
    close: "Close",
    writeKudos: "Write KUDOS",
    section1Title: "KUDOS RECEIVERS: HERO BADGES FOR POSITIVE IMPACT",
    section1Intro:
      "Based on how many teammates send you Kudos, you earn the matching Hero badge, shown right next to your profile name",
    heroTiers: [
      { name: "New Hero", range: "1-4 people sent you Kudos", desc: "The journey of spreading good has begun – the first thanks and recognition have found you." },
      { name: "Rising Hero", range: "5-9 people sent you Kudos", desc: "Your presence is growing in your teammates' hearts through your kindness and dedication." },
      { name: "Super Hero", range: "10–20 people sent you Kudos", desc: "You've become a trusted, beloved figure — always ready to help and remembered by many teammates." },
      { name: "Legend Hero", range: "More than 20 people sent you Kudos", desc: "You've become a legend – leaving an unforgettable mark on the team through your heart and actions." },
    ],
    section2Title: "KUDOS SENDERS: COLLECT ALL 6 ICONS, GET AN INSTANT MYSTERY GIFT",
    section2Intro:
      "Every Kudos you send is posted on the system and earns ♥ from the Sunner community. For every 5 ♥, you open 1 Secret Box for a chance to receive one of SAA's 6 exclusive icons.",
    section2Outro:
      "Sunners who collect the full set of 6 icons receive a mystery gift from SAA 2025.",
    section3Title: "PEOPLE'S KUDOS",
    section3Body:
      "The 5 Kudos with the most ♥ across all of Sun* officially become People's Kudos and receive a special gift from SAA 2025: Root Further.",
  },
};

export const getRulesContent = (locale: Locale): RulesStrings =>
  rulesContent[locale] ?? rulesContent.vi;

/** The 6 collectible icons (labels are brand names, same in both locales). CSS gradient placeholders. */
export const COLLECTIBLE_ICONS = [
  { key: "revival", label: "REVIVAL", gradient: "from-[#0f766e] to-[#052e2b]" },
  { key: "touch-of-light", label: "TOUCH OF LIGHT", gradient: "from-[#c084fc] to-[#7dd3fc]" },
  { key: "stay-gold", label: "STAY GOLD", gradient: "from-[#f59e0b] to-[#b45309]" },
  { key: "flow-to-horizon", label: "FLOW TO HORIZON", gradient: "from-[#a855f7] to-[#f472b6]" },
  { key: "beyond-the-boundary", label: "BEYOND THE BOUNDARY", gradient: "from-[#dc2626] to-[#450a0a]" },
  { key: "root-further", label: "ROOT FURTHER", gradient: "from-[#166534] to-[#052e16]" },
];

/** Hero tier badge accent colors (New→Legend). TODO(badge-art): swap for the real badge graphics. */
export const HERO_TIER_STYLES = [
  "bg-[#1e293b] text-[#93c5fd] ring-[#3b82f6]/50",
  "bg-[#14251c] text-[#86efac] ring-[#22c55e]/50",
  "bg-[#2a1414] text-[#fca5a5] ring-[#ef4444]/50",
  "bg-gradient-to-r from-[#3a2a0a] to-[#1a1206] text-[#FFD98A] ring-[#f59e0b]/60",
];
