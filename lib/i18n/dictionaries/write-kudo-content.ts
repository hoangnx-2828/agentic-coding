import type { Locale } from "@/lib/i18n/config";

export interface WriteKudoStrings {
  title: string;
  recipientLabel: string;
  recipientPlaceholder: string;
  badgeLabel: string;
  badgePlaceholder: string;
  badgeHint1: string;
  badgeHint2: string;
  editorPlaceholder: string;
  communityStandards: string;
  mentionHint: string;
  hashtagLabel: string;
  hashtagAdd: string;
  hashtagMax: string;
  hashtagPrompt: string;
  imageLabel: string;
  imageAdd: string;
  imageMax: string;
  anonymous: string;
  cancel: string;
  submit: string;
  sending: string;
  success: string;
  /** Shown after sending a kudo that was auto-hidden for violating standards. */
  successHidden: string;
  /** Button on the hidden-kudo notice → the sender's profile. */
  viewProfile: string;
  errRecipient: string;
  errBadge: string;
  errHashtag: string;
  errMissing: string;
  errImageTooLarge: string;
  errImageType: string;
  errServer: string;
  errAuth: string;
  errSelf: string;
  violationTitle: string;
  violationEdit: string;
  nicknameLabel: string;
  nicknamePlaceholder: string;
  errNickname: string;
}

/** Per-screen i18n for the "Write Kudo" form (Figma ihQ26W78P2). Co-located to keep the global Dictionary lean. */
export const writeKudoContent: Record<Locale, WriteKudoStrings> = {
  vi: {
    title: "Gửi lời cám ơn và ghi nhận đến đồng đội",
    recipientLabel: "Người nhận",
    recipientPlaceholder: "Tìm kiếm",
    badgeLabel: "Danh hiệu",
    badgePlaceholder: "Dành tặng một danh hiệu cho đồng đội",
    badgeHint1: "Ví dụ: Người truyền động lực cho tôi.",
    badgeHint2: "Danh hiệu sẽ hiển thị làm tiêu đề Kudos của bạn.",
    editorPlaceholder: "Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!",
    communityStandards: "Tiêu chuẩn cộng đồng",
    mentionHint: 'Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác',
    hashtagLabel: "Hashtag",
    hashtagAdd: "Hashtag",
    hashtagMax: "Tối đa 5",
    hashtagPrompt: "Nhập hashtag",
    imageLabel: "Image",
    imageAdd: "Image",
    imageMax: "Tối đa 5",
    anonymous: "Gửi lời cám ơn và ghi nhận ẩn danh",
    cancel: "Hủy",
    submit: "Gửi",
    sending: "Đang gửi...",
    success: "Đã gửi Kudos! Cảm ơn bạn.",
    successHidden: "Kudo đã gửi nhưng đang bị ẩn do vi phạm tiêu chuẩn cộng đồng. Vào trang cá nhân để chỉnh sửa.",
    viewProfile: "Vào trang cá nhân",
    errRecipient: "Vui lòng chọn người nhận.",
    errMissing: "Bạn cần điền đủ Người nhận, Lời nhắn gửi và Hashtag để gửi Kudos!",
    errImageTooLarge: "Ảnh vượt quá 2MB — vui lòng chọn ảnh nhỏ hơn.",
    errImageType: "Chỉ hỗ trợ file ảnh (PNG, JPG, GIF, WebP...).",
    errServer: "Có lỗi xảy ra khi gửi Kudos. Vui lòng thử lại.",
    errAuth: "Bạn cần đăng nhập để gửi Kudos.",
    errSelf: "Bạn không thể gửi Kudos cho chính mình.",
    violationTitle: "Cảnh báo vi phạm\ntiêu chuẩn cộng đồng",
    violationEdit: "Sửa lại nội dung",
    nicknameLabel: "Nickname ẩn danh",
    nicknamePlaceholder: "Ví dụ: Doraemon",
    errNickname: "Vui lòng nhập nickname ẩn danh.",
    errBadge: "Vui lòng nhập danh hiệu.",
    errHashtag: "Vui lòng thêm ít nhất 1 hashtag.",
  },
  en: {
    title: "Send thanks and recognition to your teammates",
    recipientLabel: "Recipient",
    recipientPlaceholder: "Search",
    badgeLabel: "Badge",
    badgePlaceholder: "Give your teammate a badge",
    badgeHint1: "e.g. My motivator.",
    badgeHint2: "The badge shows as the title of your Kudos.",
    editorPlaceholder: "Share your thanks and recognition to your teammates here!",
    communityStandards: "Community standards",
    mentionHint: 'You can type "@ + name" to mention other colleagues',
    hashtagLabel: "Hashtag",
    hashtagAdd: "Hashtag",
    hashtagMax: "Max 5",
    hashtagPrompt: "Enter a hashtag",
    imageLabel: "Image",
    imageAdd: "Image",
    imageMax: "Max 5",
    anonymous: "Send thanks and recognition anonymously",
    cancel: "Cancel",
    submit: "Send",
    sending: "Sending...",
    success: "Kudos sent! Thank you.",
    successHidden: "Your kudo was sent but is hidden for violating community standards. Open your profile to edit it.",
    viewProfile: "Go to profile",
    errRecipient: "Please choose a recipient.",
    errMissing: "Recipient, message and hashtag are all required to send Kudos!",
    errImageTooLarge: "Image exceeds 2MB — please pick a smaller file.",
    errImageType: "Only image files are supported (PNG, JPG, GIF, WebP...).",
    errServer: "Something went wrong while sending your Kudos. Please try again.",
    errAuth: "You need to sign in to send Kudos.",
    errSelf: "You can't send Kudos to yourself.",
    violationTitle: "Community standards\nviolation warning",
    violationEdit: "Edit content",
    nicknameLabel: "Anonymous nickname",
    nicknamePlaceholder: "e.g. Doraemon",
    errNickname: "Please enter an anonymous nickname.",
    errBadge: "Please enter a badge.",
    errHashtag: "Please add at least 1 hashtag.",
  },
};

export const getWriteKudoContent = (locale: Locale): WriteKudoStrings =>
  writeKudoContent[locale] ?? writeKudoContent.vi;

/** Mock colleague directory for the recipient search. TODO(users): query Supabase profiles. */
export const MOCK_COLLEAGUES = [
  "Nguyễn Văn An",
  "Trần Thị Bình",
  "Lê Hoàng Cường",
  "Phạm Thu Dung",
  "Vũ Minh Đức",
  "Hoàng Thị En",
];
