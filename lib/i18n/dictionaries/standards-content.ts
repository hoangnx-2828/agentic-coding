import type { Locale } from "@/lib/i18n/config";

export interface StandardsStrings {
  section1Title: string;
  section1Intro: string;
  section1Warning: string;
  section1Items: string[];
  section2Title: string;
  section2Intro: string;
  section2Bullets: { label: string; body: string }[];
  section2Support: string;
}

/** Per-screen i18n for "General Standards" (Community + Security Standards). */
export const standardsContent: Record<Locale, StandardsStrings> = {
  vi: {
    section1Title: "Tiêu chuẩn cộng đồng",
    section1Intro:
      "Tiêu chuẩn Cộng đồng (Community Standards) được xây dựng nhằm đảm bảo một môi trường văn minh, an toàn và tích cực cho tất cả thành viên tham gia phong trào ghi nhận, cảm ơn Sun* Kudos.",
    section1Warning:
      "Các nội dung phát hiện có một trong những tiêu chí vi phạm bên dưới sẽ được gắn nhãn Spam và được hệ thống chủ động ẩn.",
    section1Items: [
      "Sử dụng từ ngữ thô tục, chửi bậy, hay có nội dung xúc phạm, bôi nhọ.",
      "Đề cập đến các vấn đề chính trị, tôn giáo, phân biệt giới tính.",
      "Chứa số liệu cụ thể (doanh thu, hợp đồng, KPI, khách hàng, mã dự án, số tài khoản...).",
      "Đề cập tên đối tác, khách hàng, tổ chức bên ngoài.",
      "Chứa thông tin cá nhân (email, số điện thoại, địa chỉ, thông tin gia đình).",
      "Gửi lặp lại 3+ tin nhắn có nội dung tương tự nhau trong thời gian ngắn.",
      "Nội dung Kudos quá ngắn (dưới 30 kí tự), không có ngữ cảnh (\"Cảm ơn nhiều\", \"Thanks nhé\", \"Good job!\").",
      "Gửi cho quá nhiều người/nhóm người trong thời gian ngắn (<3s/lời nhắn).",
      "Ngôn từ spam (chỉ chứa ký tự như \".\", \",\", \"...\" hay ký tự không có nội dung).",
      "Mức độ \"tim\" tăng đột biến bất thường (theo hành vi người dùng trung bình).",
    ],
    section2Title: "Tiêu chuẩn bảo mật",
    section2Intro:
      "Sunner cam kết bảo vệ thông tin. Mọi thành viên có trách nhiệm bảo mật nội dung chia sẻ trên hệ thống.",
    section2Bullets: [
      {
        label: "Bảo mật Thông tin:",
        body: "Toàn bộ thông tin Sunner chia sẻ sẽ được bảo mật trên hệ thống.",
      },
      {
        label: "Phạm vi Chia sẻ:",
        body: "Toàn bộ thông tin nhân sự và dự án trong hệ thống được bảo mật. Sunner vui lòng chỉ chia sẻ trong nội bộ Sun*.",
      },
    ],
    section2Support:
      "Liên hệ Hỗ trợ: Mọi thắc mắc, Sunner vui lòng liên hệ đại diện BTC SAA: Slack duong.thi.thuy.an để được hỗ trợ.",
  },
  en: {
    section1Title: "Community Standards",
    section1Intro:
      "Community Standards are built to ensure a civil, safe, and positive environment for everyone taking part in the Sun* Kudos recognition movement.",
    section1Warning:
      "Content found matching any of the violation criteria below will be labeled Spam and automatically hidden by the system.",
    section1Items: [
      "Using vulgar language, swearing, or content that is offensive or defamatory.",
      "Referring to political, religious, or gender-discrimination issues.",
      "Containing specific figures (revenue, contracts, KPIs, clients, project codes, account numbers...).",
      "Mentioning names of partners, clients, or external organizations.",
      "Containing personal information (email, phone number, address, family information).",
      "Sending 3+ repeated messages with similar content in a short period.",
      "Kudos content that is too short (under 30 characters) with no context (\"Thanks a lot\", \"Thanks\", \"Good job!\").",
      "Sending to too many people/groups in a short period (<3s/message).",
      "Spam wording (containing only characters like \".\", \",\", \"...\" or content-free characters).",
      "Abnormally sudden spikes in \"heart\" reactions (relative to average user behavior).",
    ],
    section2Title: "Security Standards",
    section2Intro:
      "Sunners are committed to protecting information. Every member is responsible for keeping shared content on the system secure.",
    section2Bullets: [
      {
        label: "Information Security:",
        body: "All information Sunners share will be kept secure on the system.",
      },
      {
        label: "Sharing Scope:",
        body: "All personnel and project information on the system is kept secure. Sunners should only share within Sun* internally.",
      },
    ],
    section2Support:
      "Contact Support: For any questions, Sunners can reach out to the SAA organizing committee representative: Slack duong.thi.thuy.an for support.",
  },
};

export const getStandardsContent = (locale: Locale): StandardsStrings =>
  standardsContent[locale] ?? standardsContent.vi;
