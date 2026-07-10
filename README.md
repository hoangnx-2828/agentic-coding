# Sun\* Annual Awards 2025 — Kudo SAA

A full-stack recognition & event platform for **Sun\* Annual Awards 2025 (“Root Further”)** — countdown to the ceremony, and a **Kudos** movement where Sunners send each other thanks, collect Secret Box gifts, and climb hero tiers.

🔗 **Live:** https://kudo-saa.vercel.app

![Homepage](docs/screenshots/home.png)

---

## ✨ Features

### 🎉 Event landing & countdown
- **“Root Further” homepage** — key-visual hero, live **countdown** to the event, awards showcase, kudos highlights, and a redesigned footer.
- **Prelaunch / Countdown page** (`/countdown`) — full-screen flip countdown with a *Back to home* button. Clicking the homepage timer opens it. A Node-runtime middleware (`proxy.ts`) nav-locks the whole site to this page until the event opens.

### 💌 Kudos — send & receive recognition
- **Write Kudo** — recipient search (diacritic-insensitive, infinite scroll), badge title, a **rich-text editor** (bold / italic / strike / bullet list / quote / link toolbar), up to 5 hashtags, image upload straight to **Supabase Storage**, and an **anonymous** option.
- **Kudos feed** — a highlight carousel + paginated *All Kudos* list, with **hashtag & department filters**.
- **List → popup** — list cards truncate to ~200 chars; clicking a kudo opens a **View-Kudo modal** with the full, markdown-rendered content.
- **Likes (hearts)** with an anti-inflation rate limit; a single-kudo detail page for deep links.
- **Click any Sunner** (card avatar/name or hero search) to jump to their profile.

### 🛡️ Community Standards
- A dedicated **`/standards`** page plus a server-side validator enforcing the **10 community-standards rules** — content (profanity, sensitive topics, confidential figures, external parties, personal info, too-short, gibberish) and behavioural (duplicate burst, send velocity, heart velocity) — with a hard anti-flood cap.
- Violating kudos are **saved-but-hidden** (`spam`): removed from public feeds, shown only (blurred) on the **sender’s own profile**, where they can edit to clear the flag. The edit gate is strict — a still-violating edit is rejected.

### 👤 Profiles, tiers & Secret Box
- **Own & public profiles** — banner (avatar, name, hero tier, collected icons), stats, and a *sent / received* kudos feed.
- **Hero tiers** driven by distinct senders (New → Rising → Super → Legend) with **level-up notifications**.
- **Secret Box** — every 5 ♥ earned unlocks a box; opening reveals collectible icons, and completing the 6-icon set awards a **BTC gift**.

### 🔔 Notifications, awards & i18n
- **Notification bell + list** (kudo received / hidden, hearts, level-up, secret box, collection complete), paginated, click-through to the relevant page.
- **Awards** section with per-award detail.
- **Bilingual (VI / EN)** with a locale switcher, powered by typed dictionaries.
- **Google-only sign-in** (Supabase Auth / GoTrue) with an open-redirect-safe OAuth callback.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/kudos.png" alt="Kudos feed"/><br/><sub><b>Kudos feed</b> — highlights, filters, list</sub></td>
    <td width="50%"><img src="docs/screenshots/profile.png" alt="Profile"/><br/><sub><b>Profile</b> — tier, icon collection, feed</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/countdown.png" alt="Countdown"/><br/><sub><b>Countdown</b> — prelaunch page</sub></td>
    <td width="50%"><img src="docs/screenshots/awards.png" alt="Awards"/><br/><sub><b>Awards</b> — award information</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/standards.png" alt="Community standards"/><br/><sub><b>Community Standards</b> — the 10 rules a kudo is checked against</sub></td>
  </tr>
</table>

---

## 🧱 Tech stack

| Layer | Tech |
|-------|------|
| Framework | **Next.js 16** (App Router, React Server Components, Server Actions, `proxy.ts` middleware) |
| UI | **React 19** + **Tailwind CSS**, TypeScript |
| Backend | **Supabase** — Postgres + Row-Level Security, Auth (Google OAuth), Storage |
| Testing | **Vitest** + React Testing Library (unit) · **Playwright** (E2E) |
| Hosting | **Vercel** |

---

## ✅ Testing & coverage

- **Unit:** ~1,670 tests (Vitest + RTL) · **E2E:** Playwright across the public + authenticated flows.
- **Coverage:** **98.15% statements · 91.24% branches · 97.47% functions · 98.71% lines.**

![Coverage report](docs/screenshots/coverage.png)

```bash
npm run test           # unit tests (watch)
npm run test:coverage  # unit tests + coverage report (coverage/index.html)
npm run test:e2e       # Playwright E2E
npm run test:all       # unit + E2E
```

---

## 🚀 Getting started

```bash
npm install
cp .env.example .env.local   # fill in your Supabase project keys
npm run dev                  # http://localhost:3000
```

Required environment variables (see `.env.example`):

- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase project.
- Google OAuth is configured in the Supabase dashboard (Authentication → Providers) plus the site URL / redirect allow-list.

Local database (Docker):

```bash
supabase start              # local Postgres + Auth + Storage
supabase db reset           # apply migrations + seed (supabase/seed.sql)
```

## 📦 Build & deploy

```bash
npm run build               # production build
npm run start               # serve the build
```

Deployed to **Vercel** — see `docs/deployment.md`.
