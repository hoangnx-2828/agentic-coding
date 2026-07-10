-- BTC gift award history ("10 SUNNER NHẬN QUÀ MỚI NHẤT" on the Kudos page).
-- One row per completed 6-icon collection; replaces the single profiles.btc_gift
-- column as the source of truth (the column stays for back-compat).
create table if not exists public.gift_awards (
  id bigint generated always as identity primary key,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  gift_key text not null check (gift_key in ('ao-phong-saa', 'lot-chuot-root-further', 'ly-su-root-further')),
  created_at timestamptz not null default now()
);
create index if not exists gift_awards_created_idx on public.gift_awards (created_at desc);

alter table public.gift_awards enable row level security;
create policy "gift awards are readable" on public.gift_awards for select using (true);
create policy "gift awards can be created" on public.gift_awards for insert with check (true);
grant select, insert on public.gift_awards to anon, authenticated;

-- Heart-multiplier campaigns ("Ngày x2 tim") — drives the 🔥x2 badge + tooltip.
create table if not exists public.campaigns (
  id bigint generated always as identity primary key,
  name text not null,
  multiplier int not null default 2,
  start_at timestamptz not null,
  end_at timestamptz not null
);
alter table public.campaigns enable row level security;
create policy "campaigns are readable" on public.campaigns for select using (true);
grant select on public.campaigns to anon, authenticated;

-- Backfill: existing btc_gift holders become the first award rows.
insert into public.gift_awards (profile_id, gift_key, created_at)
select id, btc_gift, now() - interval '2 hours'
from public.profiles
where btc_gift is not null;
