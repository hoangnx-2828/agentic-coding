# Clarifications — Homepage Implementation

## Session 2026-04-21

- Q: Nav links (Awards Information, Sun* Kudos, Tiêu chuẩn chung) và Profile/Dashboard — các trang chưa tồn tại. Xử lý link thế nào? → A: Dùng route paths (/awards, /kudos, /standards, /profile, /admin). Khi click sẽ 404 cho đến khi implement trang đó.
- Q: Notification bell (A1.6) — chưa có backend notification. Implement thế nào? → A: UI placeholder — icon bell + badge dot, click mở empty panel 'Không có thông báo'. Implement logic sau.
- Q: Widget button (item 6) — specs chỉ nói 'Mở menu các option hành động nhanh' nhưng không liệt kê cụ thể options. Xử lý thế nào? → A: UI placeholder — hiển thị floating pill button (bút chì + SAA icon), click mở empty menu. Implement options sau.
- Q: Award cards (C2.1-C2.6) — specs chỉ có mô tả cho Top Talent, còn 5 cards còn lại description trống. Dữ liệu lấy từ đâu? → A: Hardcode từ Figma — 6 awards với title + placeholder description, dữ liệu nằm trong translation files (i18n).
