-- Secret Box opens — one row per box a member opened; each open reveals one of
-- the 6 collectible icons (rules: every 5 ♥ earned on sent kudos = 1 box).
create table if not exists public.secret_box_opens (
  id bigint generated always as identity primary key,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  icon_key text not null check (icon_key in (
    'revival','touch-of-light','stay-gold','flow-to-horizon','beyond-the-boundary','root-further'
  )),
  created_at timestamptz not null default now()
);

create index if not exists secret_box_opens_profile_idx on public.secret_box_opens (profile_id);

alter table public.secret_box_opens enable row level security;

-- Demo mode mirrors the kudos tables: readable by all, writable by all.
-- TODO(auth): tighten to `to authenticated` + profile ownership once Google OAuth lands.
create policy "secret box opens are readable" on public.secret_box_opens for select using (true);
create policy "secret boxes can be opened" on public.secret_box_opens for insert with check (true);

grant select on public.secret_box_opens to anon, authenticated;
grant insert on public.secret_box_opens to anon, authenticated;
