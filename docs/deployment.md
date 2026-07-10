# Deployment

## 🟢 LIVE (2026-07-08)
- **Production URL:** https://kudo-saa.vercel.app
- **Supabase Cloud project:** `rnstllfhosowqjmfyyeq` (region ap-southeast; 10 migrations applied + seed loaded).
- **Vercel project:** `kudo-saa` (scope `nguyenxuanhoang-9917s-projects`), deployed via CLI token.
- **Vercel env (Production):** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL=https://kudo-saa.vercel.app`.
- **Vercel Deployment Protection (SSO):** disabled (user-approved) so the site is publicly reachable; the app gates its own private routes via Google login.
- **Verified live:** all public pages 200; DB-backed content (highlight/spotlight/all-kudos) renders from Supabase Cloud; protected routes (/profile, /notifications, /kudos/write, /notes) 307 → /login; countdown + login render, 0 page errors.
- **⚠️ PENDING for full login:** Google OAuth is not yet configured on the **Supabase Dashboard** (Auth → Providers → Google) and its URL config (Site URL + redirect `https://kudo-saa.vercel.app/auth/callback`, Google Cloud Console redirect `https://rnstllfhosowqjmfyyeq.supabase.co/auth/v1/callback`). Until then the "LOGIN With Google" button surfaces a provider error; public browsing works. Authed flows (write kudo, like, secret box) need login → depend on this step.

## Platform: Vercel (Next.js 16 App Router + Supabase)

The app is a full-stack Next.js 16 app (Server Components, Server Actions, `proxy.ts`
request interceptor). Vercel gives Next.js first-class support and is the recommended host.

Backend = **Supabase Cloud** (Postgres + Auth + Storage). The app talks to Supabase over
the anon (publishable) key with Row-Level Security; no service-role key is needed at runtime.

---

## Prerequisites the OWNER must provide (one-time)

Deploy cannot complete until these exist. See the checklist at the bottom.

### 1. Supabase Cloud project
- Create a project at https://supabase.com/dashboard (region: **Singapore** recommended — near VN users and the `sin1` function region).
- Link + push the schema from this repo:
  ```bash
  supabase link --project-ref <project-ref>       # asks for the DB password
  supabase db push                                # applies supabase/migrations/*
  # seed.sql runs on `db reset`, not `db push`; seed manually if needed:
  # psql "<connection-string>" -f supabase/seed.sql
  ```
- This creates all tables, RLS policies, and the public **`kudo-images`** storage bucket.
- Grab from Dashboard → Project Settings → API: **Project URL** + **anon/publishable key**.

### 2. Google OAuth (production)
Google is the only sign-in method. With **hosted** Supabase, Google redirects to Supabase's
callback (not directly to the app):
- Supabase Dashboard → **Authentication → Providers → Google**: enable, paste Client ID + Secret.
- Supabase Dashboard → **Authentication → URL Configuration**:
  - Site URL = the Vercel production URL (e.g. `https://kudo-saa.vercel.app`)
  - Additional Redirect URLs = `https://<app>.vercel.app/auth/callback`
- Google Cloud Console → OAuth client → **Authorized redirect URIs**: add
  `https://<project-ref>.supabase.co/auth/v1/callback`.

### 3. Vercel access
Either:
- **(a) Vercel token** (`VERCEL_TOKEN`) so the CLI can deploy this local dir directly — no Git push needed, OR
- **(b)** connect the GitHub repo in the Vercel dashboard yourself (requires pushing this branch first).

---

## Environment Variables (set in Vercel → Production)

| Var | Required | Value |
|-----|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Supabase Cloud Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Supabase anon/publishable key |
| `NEXT_PUBLIC_SITE_URL` | ✅ | Deployed URL, no trailing slash (e.g. `https://kudo-saa.vercel.app`) |
| `NEXT_PUBLIC_EVENT_START_AT` | optional | Countdown target ISO-8601 (default 2026-09-26T18:30:00+07:00) |
| `NEXT_PUBLIC_SITE_OPEN_AT` | optional | Prelaunch gate; default = past (site open) |
| `SUPABASE_SECRET_KEY` | ✗ | Admin scripts only — NOT used at runtime, leave off Vercel |

`SUPABASE_AUTH_EXTERNAL_GOOGLE_*` are **local-only** (feed `supabase/config.toml`). In production
Google OAuth is configured in the Supabase Dashboard — do NOT set them on Vercel.

---

## Deploy Command
```bash
npm i -g vercel
vercel login            # or: export VERCEL_TOKEN=...
vercel                  # preview
vercel --prod           # production
```
Vercel auto-detects Next.js (`vercel.json` pins framework `nextjs` + region `sin1`).
`git.deploymentEnabled: false` keeps auto-deploys off until the repo is intentionally connected.

## Build
- Build command: `npm run build` (Vercel default for Next.js).
- Node: `>=22` (`.nvmrc` = 22).
- `next.config.ts` has `output: "standalone"` — harmless on Vercel (its builder handles it);
  kept for self-host portability.

---

## Known limitations / caveats

- ~~Server Action body size~~ **RESOLVED (2026-07-08):** kudo images now upload straight from
  the browser to Supabase Storage (`lib/kudos/upload-kudo-images.ts`); the Server Action only
  receives their public URLs and pins them to the sender's own folder. `bodySizeLimit` override
  removed (default 1 MB is plenty). Bucket enforces 2 MB/file + `image/*` + authenticated
  own-folder uploads (migration `20260708110000_kudo_images_bucket_limits.sql`).
- **Function timeout 10s** on Hobby (60s on Pro) — current actions are well under this.
- **Vercel Hobby is non-commercial.** A Sun* internal app is commercial use → Vercel **Pro ($20/mo)**.
- Minor: a kudo rejected server-side AFTER images uploaded (e.g. standards violation on a
  crafted request) leaves orphaned files in Storage — harmless, periodic cleanup possible later.

## Rollback
```bash
vercel rollback [deployment-url]
```

## Status
⏳ **Not yet deployed.** Config is in place (`vercel.json`, `.env.example`, this doc).
Blocked on owner-provided items above (Supabase Cloud, Google OAuth, Vercel access).
