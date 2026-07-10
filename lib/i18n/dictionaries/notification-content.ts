import type { Locale } from "@/lib/i18n/config";
import type { NotificationView } from "@/lib/notifications/notifications-dal";

/** Static labels for the bell dropdown + /notifications page. */
export interface NotificationStrings {
  title: string;
  viewAll: string;
  markAllRead: string;
  standardsLink: string;
  empty: string;
}

const strings: Record<Locale, NotificationStrings> = {
  vi: {
    title: "Thông báo",
    viewAll: "Xem tất cả",
    markAllRead: "Đánh dấu đọc tất cả",
    standardsLink: "Tiêu chuẩn cộng đồng",
    empty: "Chưa có thông báo nào.",
  },
  en: {
    title: "Notifications",
    viewAll: "View all",
    markAllRead: "Mark all as read",
    standardsLink: "Community standards",
    empty: "No notifications yet.",
  },
};

export const getNotificationStrings = (locale: Locale) => strings[locale];

type P = NotificationView["payload"];

/** Per-type message templates, mirroring the design copy. */
const MESSAGES: Record<Locale, Record<NotificationView["type"], (p: P) => string>> = {
  vi: {
    kudo_received: (p) =>
      p.actor
        ? `Sunner ${p.actor} vừa gửi đến bạn lời ghi nhận đầy yêu thương!`
        : "Một Sunner ẩn danh vừa gửi đến bạn lời ghi nhận đầy yêu thương!",
    heart_received: (p) =>
      `Wow! Lời nhắn gửi của bạn cho Sunner ${p.recipient ?? ""} vừa nhận thêm lượt tim!`,
    secret_box: () =>
      "Chúc mừng! Bạn vừa nhận được lượt mở Secret Box mới! Click vào đây để mở ngay nhé!",
    level_up: (p) =>
      `Bạn nhận được ${p.count ?? "?"} lời nhắn gửi từ đồng nghiệp và thăng hạng ${p.level ?? ""}!\nTiếp tục lan tỏa năng lượng tích cực đến đồng nghiệp nhé!`,
    kudo_hidden: () =>
      'Tiếc quá! Bạn có một lời nhắn bị tạm ẩn vì "vướng" một số tiêu chuẩn! Hãy xem các tiêu chuẩn và gửi lại cho đồng đội nhé!',
    collection_complete: () =>
      "Chúc mừng bạn đã thu thập đủ 6 huy hiệu của SAA. Bạn đã nhận được phần quà từ BTC. Click để mở quà ngay!",
    review_needed: (p) =>
      `"Có ${p.count ?? "?"} lời nhắn cần bạn xem xét!"\nMột lời nhắn vừa bị hệ thống gắn cờ nghi ngờ vi phạm tiêu chuẩn. Vui lòng kiểm tra và xác nhận trạng thái: Hợp lệ / Tạm ẩn / Reject.`,
    general: (p) => String(p.text ?? ""),
  },
  en: {
    kudo_received: (p) =>
      p.actor
        ? `Sunner ${p.actor} just sent you a heartfelt kudo!`
        : "An anonymous Sunner just sent you a heartfelt kudo!",
    heart_received: (p) =>
      `Wow! Your kudo for Sunner ${p.recipient ?? ""} just received a new heart!`,
    secret_box: () =>
      "Congrats! You just earned a new Secret Box. Click here to open it now!",
    level_up: (p) =>
      `You received ${p.count ?? "?"} kudos from colleagues and ranked up to ${p.level ?? ""}!\nKeep spreading positive energy!`,
    kudo_hidden: () =>
      "Oops! One of your kudos was temporarily hidden for not meeting some standards. Review the standards and resend it!",
    collection_complete: () =>
      "Congratulations on collecting all 6 SAA badges! You've earned a gift from the organizers. Click to open it!",
    review_needed: (p) =>
      `"${p.count ?? "?"} kudo(s) need your review!"\nA kudo was flagged as a possible standards violation. Please confirm its status: Valid / Hidden / Reject.`,
    general: (p) => String(p.text ?? ""),
  },
};

export const renderNotificationMessage = (n: NotificationView, locale: Locale) =>
  MESSAGES[locale][n.type](n.payload);
