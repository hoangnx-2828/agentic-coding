import type { Locale } from "@/lib/i18n/config";

/** Shared small-menu labels for batch-3 dropdown/FAB/secret-box components. */
export interface MenuStrings {
  login: string;
  profile: string;
  dashboard: string;
  logout: string;
  rules: string;
  writeKudos: string;
  secretBoxTitle: string;
  btcGiftTitle: string;
  secretBoxHint: string;
  secretBoxRemaining: string;
  addLinkTitle: string;
  addLinkText: string;
  addLinkUrl: string;
  cancel: string;
  save: string;
}

export const menuContent: Record<Locale, MenuStrings> = {
  vi: {
    login: "Đăng nhập",
    profile: "Profile",
    dashboard: "Dashboard",
    logout: "Logout",
    rules: "Thể lệ",
    writeKudos: "Viết KUDOS",
    secretBoxTitle: "KHÁM PHÁ SECRET BOX CỦA BẠN",
    btcGiftTitle: "Chúc mừng bạn đã nhận được phần quà từ BTC SAA 2025",
    secretBoxHint: "Click vào box để mở",
    secretBoxRemaining: "Secret box chưa mở",
    addLinkTitle: "Thêm đường dẫn",
    addLinkText: "Nội dung",
    addLinkUrl: "URL",
    cancel: "Hủy",
    save: "Lưu",
  },
  en: {
    login: "Login",
    profile: "Profile",
    dashboard: "Dashboard",
    logout: "Logout",
    rules: "Rules",
    writeKudos: "Write KUDOS",
    secretBoxTitle: "DISCOVER YOUR SECRET BOX",
    btcGiftTitle: "Congratulations — you've received a gift from the SAA 2025 organizers!",
    secretBoxHint: "Click the box to open",
    secretBoxRemaining: "Unopened secret boxes",
    addLinkTitle: "Add link",
    addLinkText: "Text",
    addLinkUrl: "URL",
    cancel: "Cancel",
    save: "Save",
  },
};

export const getMenuContent = (locale: Locale): MenuStrings =>
  menuContent[locale] ?? menuContent.vi;
