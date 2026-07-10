-- Anonymous kudos carry a display nickname (design: "Anh Hùng Xạ Điêu").
alter table public.kudos add column if not exists anonymous_nickname text;
-- The physical BTC gift revealed when the 6-icon collection completes.
alter table public.profiles add column if not exists btc_gift text;
