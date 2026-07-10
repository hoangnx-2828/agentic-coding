# MoMorph Components — Batch 3 Progress

> **Bro hỏi "đang làm đến đâu?" → đọc file này.** Cập nhật sau mỗi component.
> 10 màn lần này đều là **component nhỏ** (dropdown/popover/FAB/secret box) gắn vào các screen đã build.
> Cách làm: DOM/CSS + i18n, diff Figma↔web, tích hợp vào screen liên quan. **Bỏ test. KHÔNG commit.**

Bắt đầu: 2026-07-03 09:25 · fileKey `9ypp4enmFmdK3YAFJLIu6C`

## Trạng thái tổng thể: ✅ XONG CẢ 10 (2026-07-03)

| # | Component | screenId | Gắn vào | Trạng thái |
|---|-----------|----------|---------|------------|
| 1 | Dropdown profile (user) | z4sCl3_Qtk | header avatar | ✅ |
| 2 | Dropdown profile Admin | 54rekaCHG1 | header avatar (prop isAdmin) | ✅ |
| 3 | FAB menu | _hphd32jN2 | quick-widget | ✅ |
| 4 | FAB menu 2 | Sv7DFwBw1h | quick-widget | ✅ |
| 5 | Open secret box (chưa mở) | J3-4YFIpMM | profile "Mở Secret Box" | ✅ |
| 6 | Dropdown list hashtag | p9zO-c4a4x | write-kudo hashtag | ✅ |
| 7 | Dropdown Hashtag filter | JWpsISMAaM | profile feed filter | ✅ |
| 8 | Dropdown Phòng ban | WXK5AYB_rG | profile feed filter | ✅ |
| 9 | Addlink Box | OyDLDuSGEa | write-kudo editor link | ✅ |
| 10 | Dropdown ngôn ngữ | hUyaaugye2 | login/header | ✅ (batch trước) |

Ký hiệu: ⬜ chưa · 🔵 đang làm · ✅ xong · ⚠️ xong-với-TODO

## Vị trí hiện tại
→ ✅ Xong cả 10 component. tsc/lint xanh. Verify bằng ảnh diff Chrome thật (account menu, FAB expand, secret box, hashtag dropdown khớp Figma).
→ Chưa commit. Dev server `:3000` mình start background.

## File chính
- `components/home/account-menu.tsx` (#1,#2), `components/home/quick-widget.tsx` (#3,#4)
- `components/profile/secret-box-button.tsx` (#5) + `public/kudos/secret-box.jpg`
- `components/kudos/hashtag-picker.tsx` (#6), `components/kudos/add-link-popover.tsx` (#9)
- `components/ui/select-dropdown.tsx` (#7,#8) — reusable
- `lib/i18n/dictionaries/menu-content.ts` (labels chung)
- Tích hợp: `site-header.tsx` (account menu), `app/page.tsx` (FAB labels), `profile-hero.tsx`+`app/profile/page.tsx` (secret box + filters), `write-kudo-form.tsx` (hashtag picker + addlink)

## TODO cho Bro
- **Auth thật:** `isAdmin` cho AccountMenu (hiện false → chưa hiện Dashboard); `/dashboard` chưa có; Logout gọi `signout()` (cần đăng nhập thật).
- **Backend:** hashtag preset + phòng ban + filter feed (hiện mock/tĩnh, chưa lọc thật); Secret Box reveal logic; addlink lưu vào rich-text thật.
- **Reveal:** click hộp quà trong Secret Box modal chưa mở/animation (TODO).
