import type { Locale } from "@/lib/i18n/config";

export interface KudosPageStrings {
  caption: string;
  title: string;
  subtitle: string;
  writeCta: string;
  rulesCta: string;
  statKudos: string;
  statHearts: string;
  statParticipants: string;
  statHashtags: string;
  highlightTitle: string;
  highlightDesc: string;
  spotlightTitle: string;
  spotlightDesc: string;
  spotlightCount: string;
  recentTitle: string;
  filterHashtag: string;
  filterDepartment: string;
  filterAll: string;
  filterEmpty: string;
  topTitle: string;
  topDesc: string;
  topHearts: string;
  topKudos: string;
  copyLink: string;
  copied: string;
  spam: string;
  anonymous: string;
  // Redesigned Kudos page (new mocks)
  heroCaption: string;
  writePrompt: string;
  searchProfile: string;
  searchProfileEmpty: string;
  allTitle: string;
  editLabel: string;
  viewDetail: string;
  /** "Close" button on the View-Kudo popup. */
  close: string;
  spotlightSearch: string;
  spotlightUnit: string;
  spotlightEvent: string;
  sideReceived: string;
  sideSent: string;
  sideHearts: string;
  sideBoxOpened: string;
  sideBoxLeft: string;
  openSecretBox: string;
  /** Tooltip shown on the 🔥 x-hearts badge; {name} = active campaign name. */
  campaignTooltip: string;
  giftAwardsTitle: string;
  receivedGiftPrefix: string;
}

/** Per-screen i18n for the Sun* Kudos landing (feature table item 13). */
export const kudosPageContent: Record<Locale, KudosPageStrings> = {
  vi: {
    caption: "Sun* Annual Awards 2025",
    title: "Sun* Kudos",
    subtitle: "Phong trào ghi nhận — gửi lời cảm ơn và lan toả điều tốt đẹp đến đồng đội.",
    writeCta: "Viết KUDOS",
    rulesCta: "Thể lệ",
    statKudos: "Kudos đã gửi",
    statHearts: "Lượt tim",
    statParticipants: "Sunner tham gia",
    statHashtags: "Hashtag",
    highlightTitle: "Highlight Kudos",
    highlightDesc: "5 Kudos nhận được nhiều tim nhất",
    spotlightTitle: "Spotlight Board",
    spotlightDesc: "Những chủ đề đang được ghi nhận nhiều nhất",
    spotlightCount: "kudos",
    recentTitle: "Kudos gần đây",
    filterHashtag: "Hashtag",
    filterDepartment: "Phòng ban",
    filterAll: "Tất cả",
    filterEmpty: "Không có Kudos nào khớp bộ lọc.",
    topTitle: "Top 10 Sunners",
    topDesc: "Nhận được nhiều tim nhất",
    topHearts: "tim",
    topKudos: "kudos",
    copyLink: "Copy Link",
    copied: "✓ Đã copy!",
    spam: "Cảnh báo vi phạm\ntiêu chuẩn cộng đồng",
    anonymous: "Người gửi ẩn danh",
    heroCaption: "Hệ thống ghi nhận và cảm ơn",
    writePrompt: "Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai?",
    searchProfile: "Tìm kiếm profile Sunner",
    searchProfileEmpty: "Không tìm thấy Sunner nào.",
    allTitle: "All Kudos",
    editLabel: "Chỉnh sửa",
    viewDetail: "Xem chi tiết",
    close: "Đóng",
    spotlightSearch: "Tìm kiếm",
    spotlightUnit: "KUDOS",
    spotlightEvent: "đã nhận được một Kudos mới",
    sideReceived: "Số Kudos bạn nhận được:",
    sideSent: "Số Kudos bạn đã gửi:",
    sideHearts: "Số tim bạn nhận được:",
    sideBoxOpened: "Số Secret Box bạn đã mở:",
    sideBoxLeft: "Số Secret Box chưa mở:",
    openSecretBox: "Mở Secret Box",
    campaignTooltip: "Đang diễn ra: {name}",
    giftAwardsTitle: "10 SUNNER NHẬN QUÀ MỚI NHẤT",
    receivedGiftPrefix: "Nhận được",
  },
  en: {
    caption: "Sun* Annual Awards 2025",
    title: "Sun* Kudos",
    subtitle: "The recognition movement — send thanks and spread good things to your teammates.",
    writeCta: "Write KUDOS",
    rulesCta: "Rules",
    statKudos: "Kudos sent",
    statHearts: "Hearts",
    statParticipants: "Sunners joined",
    statHashtags: "Hashtags",
    highlightTitle: "Highlight Kudos",
    highlightDesc: "Top 5 most-hearted Kudos",
    spotlightTitle: "Spotlight Board",
    spotlightDesc: "The most recognized topics right now",
    spotlightCount: "kudos",
    recentTitle: "Recent Kudos",
    filterHashtag: "Hashtag",
    filterDepartment: "Department",
    filterAll: "All",
    filterEmpty: "No Kudos match the filters.",
    topTitle: "Top 10 Sunners",
    topDesc: "Most hearts received",
    topHearts: "hearts",
    topKudos: "kudos",
    copyLink: "Copy Link",
    copied: "✓ Copied!",
    spam: "Community standards\nviolation warning",
    anonymous: "Anonymous sender",
    heroCaption: "The recognition & thank-you system",
    writePrompt: "Who would you like to thank and recognize today?",
    searchProfile: "Search Sunner profile",
    searchProfileEmpty: "No Sunner found.",
    allTitle: "All Kudos",
    editLabel: "Edit",
    viewDetail: "View detail",
    close: "Close",
    spotlightSearch: "Search",
    spotlightUnit: "KUDOS",
    spotlightEvent: "received a new Kudos",
    sideReceived: "Kudos you received:",
    sideSent: "Kudos you sent:",
    sideHearts: "Hearts you received:",
    sideBoxOpened: "Secret Boxes you opened:",
    sideBoxLeft: "Secret Boxes unopened:",
    openSecretBox: "Open Secret Box",
    campaignTooltip: "Ongoing: {name}",
    giftAwardsTitle: "10 LATEST SUNNERS WHO GOT GIFTS",
    receivedGiftPrefix: "Received",
  },
};

export const getKudosPageContent = (locale: Locale): KudosPageStrings =>
  kudosPageContent[locale] ?? kudosPageContent.vi;
