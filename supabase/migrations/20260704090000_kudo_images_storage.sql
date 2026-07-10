-- Real kudo image attachments: a public storage bucket + the URL list on kudos.
insert into storage.buckets (id, name, public)
values ('kudo-images', 'kudo-images', true)
on conflict (id) do nothing;

-- Demo mode mirrors the kudos tables: readable by all, uploadable by all.
-- TODO(auth): tighten to `to authenticated` once Google OAuth lands.
create policy "kudo images are readable"
  on storage.objects for select
  using (bucket_id = 'kudo-images');

create policy "kudo images can be uploaded"
  on storage.objects for insert
  with check (bucket_id = 'kudo-images');

alter table public.kudos add column if not exists image_urls text[] not null default '{}';
