-- Kudo images now upload straight from the browser (Server Action bodies are
-- capped at ~4.5 MB on Vercel), so the bucket itself must be the
-- server-authoritative gate: size + mime limits, uploads only by signed-in
-- Sunners, and only into their OWN profile folder.

update storage.buckets
set
  file_size_limit = 2097152, -- 2 MB per file (mirrors the client ceiling)
  allowed_mime_types = array['image/*']
where id = 'kudo-images';

-- Replace the demo-era open policy: authenticated only + own-folder writes.
drop policy if exists "kudo images can be uploaded" on storage.objects;
create policy "kudo images can be uploaded"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'kudo-images'
    and (storage.foldername(name))[1] = (
      select id::text from public.profiles where user_id = auth.uid()
    )
  );
