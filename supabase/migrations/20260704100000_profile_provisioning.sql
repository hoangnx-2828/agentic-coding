-- First-login provisioning: a Google-authenticated user without a profile row
-- gets one created (name/avatar from Google metadata, linked via user_id).
-- Demo-permissive like the other tables. TODO(auth): tighten to `to authenticated`
-- with a "user_id = auth.uid()" check once demo mode is retired.
create policy "profiles can be provisioned" on public.profiles for insert with check (true);
create policy "profiles can be relinked" on public.profiles for update using (true) with check (true);
grant insert, update on public.profiles to anon, authenticated;
