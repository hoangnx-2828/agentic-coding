import type { Locale } from "@/lib/i18n/config";

export interface ProfileStrings {
  iconCollection: string;
  /** Icon-collection heading on someone else's profile ({name} → their name). */
  iconCollectionOf: string;
  kudosReceived: string;
  kudosSent: string;
  heartsReceived: string;
  secretBoxOpened: string;
  secretBoxUnopened: string;
  openSecretBox: string;
  /** CTA on another Sunner's profile ({name} → their name). */
  sendKudoTo: string;
  /** "Received: {count} Kudos" heading above another Sunner's kudos feed. */
  receivedCount: string;
  caption: string;
  kudosTitle: string;
  filterSent: string;
  copyLink: string;
  spam: string;
}

/** Per-screen i18n for "My Profile" (Figma 3FoIx6ALVb). */
export const profileContent: Record<Locale, ProfileStrings> = {
  vi: {
    iconCollection: "Bộ sưu tập icon của tôi",
    iconCollectionOf: "Bộ sưu tập icon của {name}",
    kudosReceived: "Số Kudos bạn nhận được:",
    kudosSent: "Số Kudos bạn đã gửi:",
    heartsReceived: "Số tim bạn nhận được:",
    secretBoxOpened: "Số Secret Box bạn đã mở:",
    secretBoxUnopened: "Số Secret Box chưa mở:",
    openSecretBox: "Mở Secret Box",
    sendKudoTo: "Gửi lời cảm ơn và ghi nhận tới {name}",
    receivedCount: "Đã nhận: {count} Kudos",
    caption: "Sun* Annual Awards 2025",
    kudosTitle: "KUDOS",
    filterSent: "Đã gửi",
    copyLink: "Copy Link",
    spam: "Spam",
  },
  en: {
    iconCollection: "My icon collection",
    iconCollectionOf: "{name}'s icon collection",
    kudosReceived: "Kudos you received:",
    kudosSent: "Kudos you sent:",
    heartsReceived: "Hearts you received:",
    secretBoxOpened: "Secret Boxes opened:",
    secretBoxUnopened: "Secret Boxes unopened:",
    openSecretBox: "Open Secret Box",
    sendKudoTo: "Send thanks & recognition to {name}",
    receivedCount: "Received: {count} Kudos",
    caption: "Sun* Annual Awards 2025",
    kudosTitle: "KUDOS",
    filterSent: "Sent",
    copyLink: "Copy Link",
    spam: "Spam",
  },
};

export const getProfileContent = (locale: Locale): ProfileStrings =>
  profileContent[locale] ?? profileContent.vi;
