# Pre-deploy Compliance Audit — Feature Table Items 8–15

Date: 2026-07-08 · Method: 5 parallel verifier agents, live app (localhost:3000) + code reading + DB REST cross-checks. Orchestrator re-verified the single FAIL finding by hand.

## Verdict: ✅ 8/8 hạng mục ĐẠT (14/14 audit items PASS)

| STT | Màn hình / Tính năng | Kết quả | Ghi chú bằng chứng |
|-----|----------------------|---------|--------------------|
| 8 | Login | ✅ PASS | Google-only (không email/pass); click → redirect Google OAuth thật; protected routes đá về /login; signed-in vào /login → 307 về / (proxy.ts AUTH_ROUTES — orchestrator verify live, agent finding "FAIL" là false positive vì chỉ soi layout, bỏ sót middleware) |
| 9 | Homepage SAA | ✅ PASS | Hero/keyvisual, awards, kudos, ROOT FURTHER; countdown event tick thật (đo 2 mẫu cách 3s); ngày 26/12 + địa điểm Âu Cơ Art Center |
| 10 | Hệ thống giải | ✅ PASS | /awards: sidebar 6 giải, mỗi giải có mô tả + số lượng + giá trị (VNĐ), đủ VI/EN |
| 11 | Countdown Prelaunch | ✅ PASS | /countdown LED digits tick; GATE verify bằng server phụ :3100 với SITE_OPEN_AT tương lai: /, /kudos, /awards, /rules đều redirect /countdown; /countdown, /login, /auth/* vẫn vào được; :3100 đã dọn sạch |
| 12 | Đa ngôn ngữ | ✅ PASS | VN mặc định, đổi EN đổi copy (login + home), persist qua reload (NEXT_LOCale cookie) |
| 13 | Sun* Kudos (6 tính năng) | ✅ PASS | (1) Highlight top-5 hearts đối chiếu DB, pager /5, infinite loop; (2) Spotlight word-cloud + counter 71 + event feed; (3) List mới→cũ, 20/trang; (4) Lọc hashtag+phòng ban áp cả 2 khu, chip hiện giá trị chọn; (5) Stats khớp count DB (kudos/hearts/participants/hashtags); (6) Top-10 nhận quà khớp bảng gift_awards (mới nhất trước) |
| 14 | Viết Kudos | ✅ PASS | Composer đủ field, recipient loại bản thân, gửi thật thành công (row trong DB), gate vi phạm chặn + không tạo row |
| 15 | Like Kudos | ✅ PASS | Tim toggle + count, row kudos_hearts xuất hiện/mất qua REST, persist qua reload, unlike trả nguyên trạng |

## Hardening done during audit window
- **Fixed:** stale/invalid auth cookie (JWT sai chữ ký) làm mọi trang data 500 ("No suitable key or wrong key type"). proxy.ts giờ xoá cookie chết (400/401/403) và cho duyệt tiếp như khách; lỗi mạng không bị logout oan. Unit 30/30, live: cookie rác → 200.

## Suites at audit time
Unit 1577/1577 · E2E kudos 21/21 (full E2E 200+ pass ở các lần chạy trước) · build + typecheck sạch.

## Deploy caveats (đã ghi ở docs/deployment.md, nhắc lại)
1. Vercel serverless cap body 4.5MB < bodySizeLimit 12MB — kudo nhiều ảnh có thể 413 ở prod (fix: upload thẳng Supabase Storage từ client).
2. Vercel Hobby là phi thương mại — app nội bộ Sun* cần Pro.
3. Cần Supabase Cloud + Google OAuth prod + env (xem docs/deployment.md checklist).

## Unresolved questions
- None blocking. Sẵn sàng deploy khi Bro cung cấp 3 thứ trong docs/deployment.md.
