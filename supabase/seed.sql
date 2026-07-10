-- Kudos seed. Runs automatically on `supabase db reset`.
--
-- ⚠️ NO loginable account is seeded. The ONLY way into the site is Google
-- OAuth (a real Sunner's account is provisioned on first sign-in). Every
-- seeded profile below is DATA ONLY (user_id = null) so the pages aren't empty
-- — none of them can be logged into. This mirrors production.
-- ---------------------------------------------------------------------------
-- Sun* Kudos seed — data mirrors the Figma "Profile bản thân" mockup so the
-- rendered pages look like the design, driven by REAL logic:
--   · demo user "Huỳnh Dương Xuân Nhật" = Legend Hero (needs >20 distinct
--     senders per the rules → 21 ghost congratulation kudos received)
--   · top feed cards = the design card (spam ×2, "IDOL GIỚI TRẺ" ×2) sent to
--     "Huỳnh Dương Xuân", each with exactly 1,000 hearts from 1,000 seeded
--     ghost Sunners (hearts are real rows — the 1.000 ♥ on screen is a COUNT)
--   · demo has sent 25 kudos total → "Đã gửi (25)" like the design
-- Figma's own mock numbers contradict each other (received "5" vs a Legend
-- badge; hearts "25" vs 1.000♥ cards) — the visual layer wins; stats are
-- derived truthfully from the data.
-- ---------------------------------------------------------------------------

-- Employee CODE uses a neutral "B12####" prefix so it can never be mistaken
-- for a DEPARTMENT (departments keep the CEVC*/OPD/Infra names).
insert into public.profiles (id, user_id, name, code, department) values
  ('aaaaaaaa-0000-0000-0000-000000000001', null, 'Huỳnh Dương Xuân Nhật', 'B120001', 'CEVC3'),
  -- The recipient shown on the design's feed cards.
  ('aaaaaaaa-0000-0000-0000-000000000002', null, 'Huỳnh Dương Xuân', 'B120002', 'CEVC1'),
  ('aaaaaaaa-0000-0000-0000-000000000003', null, 'Trần Thị Bình',    'B120003', 'CEVC1'),
  ('aaaaaaaa-0000-0000-0000-000000000004', null, 'Lê Hoàng Cường',   'B120004', 'CEVC2'),
  ('aaaaaaaa-0000-0000-0000-000000000005', null, 'Phạm Thu Dung',    'B120005', 'CEVC2'),
  ('aaaaaaaa-0000-0000-0000-000000000006', null, 'Vũ Minh Đức',      'B120006', 'CEVC3'),
  ('aaaaaaaa-0000-0000-0000-000000000007', null, 'Hoàng Thị En',     'B120007', 'CEVC4'),
  ('aaaaaaaa-0000-0000-0000-000000000008', null, 'Đỗ Quang Phú',     'B120008', 'CEVC4'),
  ('aaaaaaaa-0000-0000-0000-000000000009', null, 'Bùi Thanh Giang',  'B120009', 'OPD'),
  ('aaaaaaaa-0000-0000-0000-000000000010', null, 'Đặng Hải Hà',      'B120010', 'OPD'),
  ('aaaaaaaa-0000-0000-0000-000000000011', null, 'Ngô Đức Huy',      'B120011', 'Infra'),
  ('aaaaaaaa-0000-0000-0000-000000000012', null, 'Lý Mai Khanh',     'B120012', 'Infra')
on conflict (id) do nothing;

-- 1,021 ghost Sunners: 1,000 power the "1.000 ♥" counts on the design cards;
-- 21 are the distinct senders that make the demo user a Legend Hero (>20).
insert into public.profiles (id, name, code, department)
select
  ('bbbbbbbb-0000-0000-0000-' || lpad(n::text, 12, '0'))::uuid,
  'Sunner ' || lpad(n::text, 4, '0'),
  'SUN' || lpad(n::text, 4, '0'),
  'Sun*'
from generate_series(1, 1021) as n
on conflict (id) do nothing;

-- ── Kudos ids are deterministic on a fresh reset (identity 1..N, insert order).

-- ids 1–4: THE DESIGN CARDS — demo → "Huỳnh Dương Xuân", exactly as mocked in
-- Figma "Profile bản thân": 2 spam-flagged + 2 titled "IDOL GIỚI TRẺ",
-- meta 10:00 - 10/30/2025, repeated #Dedicated #Inspring, 4-5 images, 1.000 ♥.
insert into public.kudos (sender_id, recipient_id, badge, message, hashtags, image_count, anonymous, spam, created_at) values
  ('aaaaaaaa-0000-0000-0000-000000000001', 'aaaaaaaa-0000-0000-0000-000000000002', 'Người truyền động lực', 'Cảm ơn người em bình thường nhưng phi thường :D Cảm ơn sự chăm chỉ, cần mẫn của em đã tạo động lực rất nhiều cho team, để luôn nhắc mình luôn phải nỗ lực hơn nữa trong công việc. <3 và cuộc sống...', '{Dedicated,Inspring,Dedicated,Inspring,Dedicated,Inspring}', 5, false, true,  '2025-10-30 10:02+07'),
  ('aaaaaaaa-0000-0000-0000-000000000001', 'aaaaaaaa-0000-0000-0000-000000000002', 'Người truyền động lực', 'Cảm ơn người em bình thường nhưng phi thường :D Cảm ơn sự chăm chỉ, cần mẫn của em đã tạo động lực rất nhiều cho team, để luôn nhắc mình luôn phải nỗ lực hơn nữa trong công việc. <3 và cuộc sống...', '{Dedicated,Inspring,Dedicated,Inspring,Dedicated,Inspring}', 5, false, true,  '2025-10-30 10:01+07'),
  ('aaaaaaaa-0000-0000-0000-000000000001', 'aaaaaaaa-0000-0000-0000-000000000002', 'IDOL GIỚI TRẺ',         'Cảm ơn người em bình thường nhưng phi thường :D Cảm ơn sự chăm chỉ, cần mẫn của em đã tạo động lực rất nhiều cho team, để luôn nhắc mình luôn phải nỗ lực hơn nữa trong công việc. <3 và cuộc sống...', '{Dedicated,Inspring,Dedicated,Inspring,Dedicated,Inspring}', 5, false, false, '2025-10-30 10:00+07'),
  ('aaaaaaaa-0000-0000-0000-000000000001', 'aaaaaaaa-0000-0000-0000-000000000002', 'IDOL GIỚI TRẺ',         'Cảm ơn người em bình thường nhưng phi thường :D Cảm ơn sự chăm chỉ, cần mẫn của em đã tạo động lực rất nhiều cho team, để luôn nhắc mình luôn phải nỗ lực hơn nữa trong công việc. <3 và cuộc sống...', '{Dedicated,Inspring,Dedicated,Inspring,Dedicated,Inspring}', 4, false, false, '2025-10-30 09:59+07');

-- ids 5–25: 21 more kudos the demo user SENT earlier → "Đã gửi (25)" total.
insert into public.kudos (sender_id, recipient_id, badge, message, hashtags, image_count, anonymous, spam, created_at)
select
  'aaaaaaaa-0000-0000-0000-000000000001',
  ('aaaaaaaa-0000-0000-0000-' || lpad(((n % 10) + 3)::text, 12, '0'))::uuid,
  'Đồng đội tuyệt vời',
  'Cảm ơn bạn đã đồng hành cùng SAA 2025 — chúc bạn luôn giữ ngọn lửa Wasshoi! 🌟',
  '{"BE A TEAM",WASSHOI}', 0, false, false,
  timestamptz '2025-09-01 09:00+07' + (n || ' hours')::interval
from generate_series(1, 21) as n;

-- ids 26–30: kudos the demo user RECEIVED from real colleagues (fresh dates).
insert into public.kudos (sender_id, recipient_id, badge, message, hashtags, image_count, anonymous, spam, created_at) values
  ('aaaaaaaa-0000-0000-0000-000000000003', 'aaaaaaaa-0000-0000-0000-000000000001', 'Đôi tay ma thuật',  'Code của em vừa sạch vừa nhanh, review chỉ muốn approve luôn. Keep it up!', '{"High-perorming","BE PROFESSIONAL"}', 2, false, false, now() - interval '5 days'),
  ('aaaaaaaa-0000-0000-0000-000000000004', 'aaaaaaaa-0000-0000-0000-000000000001', 'Đồng đội vàng',     'Cảm ơn em đã cân team frontend trong sprint nước rút. Không có em chắc anh em còn OT dài dài.', '{"BE A TEAM",Dedicated}', 5, false, false, now() - interval '4 days'),
  ('aaaaaaaa-0000-0000-0000-000000000005', 'aaaaaaaa-0000-0000-0000-000000000001', 'Idol OT có tâm',    'Cảm ơn em đã ở lại support chị fix prod incident tới khuya. Em là đồng đội tuyệt vời nhất!', '{Dedicated,WASSHOI}', 3, false, false, now() - interval '3 days'),
  ('aaaaaaaa-0000-0000-0000-000000000006', 'aaaaaaaa-0000-0000-0000-000000000001', 'Người truyền lửa',  'Năng lượng của em lan toả cả team — mỗi daily đều thấy tinh thần đi lên hẳn!', '{Inspring,"BE OPTIMISTIC"}', 0, false, false, now() - interval '2 days'),
  ('aaaaaaaa-0000-0000-0000-000000000007', 'aaaaaaaa-0000-0000-0000-000000000001', 'Chiến thần deadline','Task khó cỡ nào giao em cũng xong trước hạn. Quá nể!', '{"GO FAST","High-perorming"}', 1, false, false, now() - interval '1 day');

-- ids 31–40: kudos among other Sunners (variety for /kudos boards & filters).
insert into public.kudos (sender_id, recipient_id, badge, message, hashtags, image_count, anonymous, spam, created_at) values
  ('aaaaaaaa-0000-0000-0000-000000000003', 'aaaaaaaa-0000-0000-0000-000000000006', 'Chuyên gia gỡ bug',      'Bug tồn 3 tháng, anh Đức fix trong một buổi chiều. Xin bái phục!', '{"High-perorming","BE PROFESSIONAL"}', 1, false, false, now() - interval '20 days'),
  ('aaaaaaaa-0000-0000-0000-000000000004', 'aaaaaaaa-0000-0000-0000-000000000007', 'Nữ chiến binh Deadline', 'Chị En chưa bao giờ để deadline vượt qua mình. Tinh thần WASSHOI mạnh mẽ nhất văn phòng!', '{WASSHOI,"GO FAST"}', 1, false, false, now() - interval '18 days'),
  ('aaaaaaaa-0000-0000-0000-000000000005', 'aaaaaaaa-0000-0000-0000-000000000009', 'Người gỡ rối thầm lặng', 'Mỗi lần hệ thống trục trặc là anh Giang có mặt. Cảm ơn anh vì những đêm on-call thầm lặng.', '{Dedicated,"BE A TEAM"}', 0, false, false, now() - interval '16 days'),
  ('aaaaaaaa-0000-0000-0000-000000000006', 'aaaaaaaa-0000-0000-0000-000000000011', 'Bậc thầy hạ tầng',       'Migration giữa đêm không downtime — chỉ có thể là anh Huy!', '{"BE PROFESSIONAL",Dedicated}', 3, false, false, now() - interval '14 days'),
  ('aaaaaaaa-0000-0000-0000-000000000008', 'aaaaaaaa-0000-0000-0000-000000000010', 'Người kết nối',          'Chị Hà là cầu nối tuyệt vời giữa các team. Mọi vướng mắc qua tay chị đều được tháo gỡ nhẹ nhàng.', '{"BE A TEAM",Inspring}', 1, false, false, now() - interval '12 days'),
  ('aaaaaaaa-0000-0000-0000-000000000009', 'aaaaaaaa-0000-0000-0000-000000000004', 'Dám nghĩ dám làm',       'Anh Cường không ngại thử nghiệm hướng đi mới — tinh thần GET RISKY đúng nghĩa!', '{"GET RISKY","THINK OUTSIDE THE BOX"}', 0, false, false, now() - interval '10 days'),
  ('aaaaaaaa-0000-0000-0000-000000000010', 'aaaaaaaa-0000-0000-0000-000000000012', 'Nữ hoàng tối ưu',        'Chi phí cloud giảm 30% sau một tuần chị Khanh vào cuộc. Quá đỉnh!', '{"High-perorming","GO FAST"}', 2, false, false, now() - interval '8 days'),
  ('aaaaaaaa-0000-0000-0000-000000000012', 'aaaaaaaa-0000-0000-0000-000000000003', 'Người gieo cảm hứng',    'Những buổi sharing của chị Bình luôn đầy ắp kiến thức mới!', '{Inspring,"BE OPTIMISTIC"}', 0, false, false, now() - interval '6 days'),
  ('aaaaaaaa-0000-0000-0000-000000000011', 'aaaaaaaa-0000-0000-0000-000000000008', 'Người anh đáng tin',     'Anh Phú luôn sẵn sàng hỗ trợ mọi người dù việc riêng bận rộn. Cảm ơn anh!', '{Dedicated,"BE A TEAM"}', 0, true,  false, now() - interval '4 days'),
  ('aaaaaaaa-0000-0000-0000-000000000007', 'aaaaaaaa-0000-0000-0000-000000000005', 'Thánh tài liệu',         'Docs chị Dung viết đọc mượt như tiểu thuyết — onboarding member mới nhàn hẳn.', '{"BE PROFESSIONAL"}', 2, false, false, now() - interval '2 days');

-- ids 41–61: 21 congratulation kudos from DISTINCT ghost senders → the demo
-- user crosses the >20-senders bar and becomes a LEGEND HERO (per the rules).
insert into public.kudos (sender_id, recipient_id, badge, message, hashtags, image_count, anonymous, spam, created_at)
select
  ('bbbbbbbb-0000-0000-0000-' || lpad(n::text, 12, '0'))::uuid,
  'aaaaaaaa-0000-0000-0000-000000000001',
  'Legend của Sun*',
  'Chúc mừng bạn — cảm ơn vì những đóng góp không ngừng nghỉ cho SAA 2025!',
  '{WASSHOI}', 0, false, false,
  timestamptz '2025-08-01 09:00+07' + (n || ' hours')::interval
from generate_series(1, 21) as n;

-- Hearts. The 4 design cards get EXACTLY 1,000 hearts each (real rows from the
-- ghost Sunners) so the visible "1.000 ♥" is a genuine COUNT, like the mockup.
insert into public.kudos_hearts (kudo_id, profile_id)
select k, ('bbbbbbbb-0000-0000-0000-' || lpad(n::text, 12, '0'))::uuid
from generate_series(1, 4) as k, generate_series(1, 1000) as n;

-- Hearts on kudos the demo RECEIVED + the community feed (varied, small).
insert into public.kudos_hearts (kudo_id, profile_id)
select v.kudo_id, p.id
from (values (26,12),(27,9),(28,7),(29,5),(30,3),
             (31,8),(32,6),(33,5),(34,7),(35,4),(36,3),(37,6),(38,2),(39,4),(40,5)) as v(kudo_id, n)
join lateral (
  select id from public.profiles where department <> 'Sun*' order by code limit v.n
) p on true;

-- Secret Box: the profile mock shows an EMPTY icon collection (6 dark slots),
-- so the demo Sunner starts with zero opens — boxes are earned from hearts on
-- sent kudos and opened live via the "Mở Secret Box" flow (secret_box_opens).

-- Demo Sunner's avatar (cropped from the design render — stand-in until real
-- user photos arrive via Google OAuth).
update public.profiles set avatar_url = '/profile/demo-avatar.png'
where id = 'aaaaaaaa-0000-0000-0000-000000000001';

-- Notifications are NOT seeded — they are generated by real events only
-- (submitKudo → kudo_received/level_up, toggleHeart → heart_received/secret_box,
-- openSecretBox → collection_complete). A brand-new user's list starts empty.

-- Gift awards mirroring the Kudos-page mock ("10 SUNNER NHẬN QUÀ MỚI NHẤT").
insert into public.gift_awards (profile_id, gift_key, created_at)
select p.id, v.gift_key, v.at
from (values
  ('B120002', 'ao-phong-saa',           now() - interval '30 minutes'),
  ('B120003', 'ao-phong-saa',           now() - interval '2 hours'),
  ('B120004', 'ly-su-root-further',     now() - interval '5 hours'),
  ('B120009', 'lot-chuot-root-further', now() - interval '1 day'),
  ('B120010', 'ao-phong-saa',           now() - interval '2 days')
) as v(code, gift_key, at)
join public.profiles p on p.code = v.code;

-- One active x2-hearts campaign (drives the 🔥x2 badge + tooltip).
insert into public.campaigns (name, multiplier, start_at, end_at) values
  ('Ngày x2 tim – lan tỏa gấp đôi yêu thương!', 2, date_trunc('day', now()), date_trunc('day', now()) + interval '3 days');
