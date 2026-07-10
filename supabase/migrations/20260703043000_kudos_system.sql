-- Sun* Kudos system: profiles, kudos, hearts.
-- Backs the Sun* Kudos page (highlight/recent/filter/stats/top10),
-- Viết Kudos (submit) and Like Kudos (heart toggle).

-- Sunner directory. `user_id` links to auth.users when the person has logged
-- in; seeded colleagues exist without an auth user.
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users (id) on delete set null,
  name text not null,
  code text not null,
  department text not null,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table public.kudos (
  id bigint generated always as identity primary key,
  sender_id uuid not null references public.profiles (id),
  recipient_id uuid not null references public.profiles (id),
  badge text not null,
  message text not null,
  hashtags text[] not null default '{}',
  image_count int not null default 0,
  anonymous boolean not null default false,
  spam boolean not null default false,
  created_at timestamptz not null default now()
);

create index kudos_recipient_idx on public.kudos (recipient_id, created_at desc);
create index kudos_sender_idx on public.kudos (sender_id, created_at desc);
create index kudos_hashtags_idx on public.kudos using gin (hashtags);

-- One heart per profile per kudo (toggle).
create table public.kudos_hearts (
  kudo_id bigint not null references public.kudos (id) on delete cascade,
  profile_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (kudo_id, profile_id)
);

-- Table privileges (RLS policies below gate the rows).
grant select on public.profiles, public.kudos, public.kudos_hearts to anon, authenticated;
grant insert on public.kudos, public.kudos_hearts to anon, authenticated;
grant delete on public.kudos_hearts to anon, authenticated;

alter table public.profiles enable row level security;
alter table public.kudos enable row level security;
alter table public.kudos_hearts enable row level security;

-- Internal event app: everything is readable by everyone at Sun*.
create policy "profiles are readable" on public.profiles for select using (true);
create policy "kudos are readable" on public.kudos for select using (true);
create policy "hearts are readable" on public.kudos_hearts for select using (true);

-- TODO(auth-tighten): dev allows anon writes so the demo works before Google
-- OAuth creds exist. Once auth is wired, restrict to `to authenticated` and
-- check sender_id/profile_id belongs to auth.uid().
create policy "kudos can be created" on public.kudos for insert with check (true);
create policy "hearts can be given" on public.kudos_hearts for insert with check (true);
create policy "hearts can be taken back" on public.kudos_hearts for delete using (true);
