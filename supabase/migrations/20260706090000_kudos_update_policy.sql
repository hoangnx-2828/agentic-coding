-- Allow a Sunner to edit their OWN kudos (pencil button on the Kudos page).
-- The server action already gates ownership (sender_id = me.id); this RLS
-- policy is the matching defense-in-depth at the database layer.
create policy "kudos updatable by owner" on public.kudos
  for update
  using (sender_id in (select id from public.profiles where user_id = auth.uid()))
  with check (sender_id in (select id from public.profiles where user_id = auth.uid()));

grant update on public.kudos to authenticated;
