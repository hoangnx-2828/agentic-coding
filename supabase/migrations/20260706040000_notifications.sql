-- In-app notifications (bell dropdown + /notifications). One row per event;
-- text is rendered client-side from (type, payload) so it localizes.
create table if not exists public.notifications (
  id bigint generated always as identity primary key,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  type text not null check (type in (
    'kudo_received',       -- someone sent me a kudo            {actor|null}
    'heart_received',      -- my kudo got a new heart           {recipient}
    'secret_box',          -- I earned a new secret box open    {}
    'level_up',            -- my hero tier went up              {count, level}
    'kudo_hidden',         -- my kudo was auto-hidden (spam)    {}
    'collection_complete', -- all 6 icons collected             {gift|null}
    'review_needed',       -- admin: flagged kudos to review    {count}
    'general'              -- free-form seeded/system message   {text}
  )),
  payload jsonb not null default '{}'::jsonb,
  link text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists notifications_profile_idx
  on public.notifications (profile_id, created_at desc);

alter table public.notifications enable row level security;

-- Demo mode mirrors the other tables. TODO(auth): tighten to owner-only
-- (profile.user_id = auth.uid()) once demo mode is retired.
create policy "notifications are readable" on public.notifications for select using (true);
create policy "notifications can be created" on public.notifications for insert with check (true);
create policy "notifications can be marked read" on public.notifications for update using (true) with check (true);

grant select, insert, update on public.notifications to anon, authenticated;
