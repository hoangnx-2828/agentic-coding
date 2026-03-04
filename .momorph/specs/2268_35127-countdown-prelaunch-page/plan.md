# Implementation Plan: Countdown - Prelaunch Page

**Frame**: `2268_35127-countdown-prelaunch-page`
**Date**: 2026-03-04
**Spec**: `specs/2268_35127-countdown-prelaunch-page/spec.md`

---

## Summary

Build a full-screen countdown page shown before the SAA 2025 event starts. The page displays remaining days, hours, and minutes with LED-style glassmorphism digit boxes on a dark background with colorful abstract art. Server Component fetches event data; a client-side timer component handles the live countdown and auto-redirects to Homepage SAA when the event begins.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, TailwindCSS v4, Supabase SSR
**Database**: Supabase (PostgreSQL) — `events` table
**Testing**: Vitest + React Testing Library (to be added)
**State Management**: Local component state (React hooks)
**API Style**: Next.js Server Component data fetching (Supabase direct query)
**Runtime**: Cloudflare Workers (via @opennextjs/cloudflare)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

#### Principle I — Clean Code & Source Organization
- [x] **TypeScript strict mode** — All new files use strict TypeScript; no `any` types
- [x] **Folder structure** — `src/app/` for routes, `src/components/` for UI, `src/hooks/` for hooks, `src/types/` for types
- [x] **Naming conventions** — PascalCase components (`CountdownTimer.tsx`), camelCase hooks (`useCountdown.ts`), UPPER_SNAKE_CASE for constants
- [x] **Single responsibility** — Each component/hook has one job; all files well under 200 lines
- [x] **Path aliases** — Uses `@/*` imports

#### Principle II — Responsive-First Design
- [x] **Mobile-first** — Base styles target mobile; `md:` and `lg:` breakpoints add progressive enhancements
- [x] **Tailwind responsive prefixes** — `sm:`, `md:`, `lg:` used instead of custom media queries
- [x] **No horizontal scroll** — `overflow-hidden` on page container, responsive digit sizing
- [x] **Touch targets** — N/A (no interactive elements on this page)

#### Principle III — Security by Default (OWASP)
- [x] **No user input** — This page has no forms, inputs, or user-submitted data
- [x] **Server-side data access** — Supabase query runs in Server Component, not exposed to client
- [x] **RLS policy** — Events table uses public read RLS policy (appropriate for public prelaunch page)
- [x] **No secrets exposed** — Supabase service key used server-side only; no `NEXT_PUBLIC_` secrets

#### Principle IV — Test-First Development
- [x] **TDD cycle** — Each phase specifies "Write tests first" before implementation
- [x] **Co-located tests** — Tests in `__tests__/` directories matching source structure
- [x] **Behavioral test names** — Test scenarios describe expected behavior
- [x] **Coverage targets** — 80-95% per component type

#### Principle V — Simplicity & Performance
- [x] **YAGNI** — No global state store, no API route (direct Supabase query), no i18n library
- [x] **Server Components default** — Page is Server Component; only countdown timer uses `"use client"`
- [x] **Edge runtime** — All code compatible with Cloudflare Workers V8 isolates
- [x] **Next.js built-ins** — `next/font`, `next/image`, App Router used over third-party alternatives

**Violations**: None

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based under `src/components/countdown/`
  - `CountdownTimer` (client component — owns timer logic and state)
  - `CountdownUnit` (presentational — renders digit pair + label for one time unit)
  - `DigitBox` (atom — single glassmorphism digit card)
- **Styling Strategy**: Tailwind utility classes with custom CSS variables for design tokens defined in `globals.css`
- **Data Fetching**: Server Component fetches event data from Supabase using `@supabase/ssr` server client. The `start_at` timestamp is passed as a prop to the client `CountdownTimer` component. No API route needed — direct Supabase query in the Server Component is simpler and avoids an extra HTTP hop.

### Backend Approach

- **Data Access**: Direct Supabase query from Server Component via `createClient()` from `src/libs/supabase/server.ts`
- **Query**: `supabase.from('events').select('id, name, start_at, status').in('status', ['upcoming', 'active']).order('start_at', { ascending: true }).limit(1).single()`
  > **Important**: Do NOT filter by `.eq('status', 'upcoming')` alone — the query must also return `active` events so the page component can detect an event that just started and redirect. The page component checks the returned `status` field to decide whether to render the countdown or redirect.
- **No API route**: The countdown page is the only consumer of this data at this stage. A `/api/events/current` route can be extracted later when other screens (Homepage SAA) need the same data.

### Routing & Middleware

- **Route**: `src/app/countdown/page.tsx` — the countdown page
- **Middleware**: Create root `src/middleware.ts` that:
  1. Refreshes Supabase auth session (using existing `src/libs/supabase/middleware.ts` helper)
  2. Checks event status: if the current/upcoming event has started → redirect `/countdown` to `/`
  3. If event hasn't started → redirect `/` to `/countdown`
- **Why middleware**: This keeps routing logic centralized, runs at the edge (Cloudflare Workers), and avoids client-side flash.

### Font Strategy

- **Montserrat**: Load via `next/font/google` in `src/app/countdown/layout.tsx` (scoped to countdown route to avoid affecting other pages)
- **Digital Numbers**: Self-host via `next/font/local`. The font file needs to be sourced (open-source alternative: "DSEG7 Classic" from Google Fonts is similar but different style). For now, plan to use a `.woff2` file placed in `src/app/countdown/fonts/`.

### Integration Points

- **Existing Services**: `src/libs/supabase/server.ts` (server client), `src/libs/supabase/middleware.ts` (middleware helper)
- **Shared Components**: None currently — this is the first feature. `DigitBox` could be reused if other countdown-style displays are needed.
- **API Contracts**: `events` table must exist in Supabase with columns: `id`, `name`, `start_at` (timestamptz), `status` (text enum: upcoming/active/ended)

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/2268_35127-countdown-prelaunch-page/
├── spec.md              # Feature specification
├── design-style.md      # Design tokens & visual specs
├── plan.md              # This file
└── assets/              # Screenshots
```

### Source Code (affected areas)

```text
src/
├── app/
│   ├── globals.css              # MODIFY — extend @theme inline with countdown tokens
│   ├── layout.tsx               # MODIFY — update metadata for SAA
│   ├── page.tsx                 # KEEP — will become Homepage SAA later
│   └── countdown/
│       ├── layout.tsx           # NEW — countdown-scoped font loading (Montserrat, Digital Numbers)
│       ├── page.tsx             # NEW — Server Component: fetch event, render CountdownTimer
│       └── fonts/
│           └── DigitalNumbers-Regular.woff2  # NEW — self-hosted font file
│
├── components/
│   └── countdown/
│       ├── CountdownTimer.tsx   # NEW — client component: timer logic + render
│       ├── CountdownUnit.tsx    # NEW — presentational: digit pair + label
│       ├── DigitBox.tsx         # NEW — atom: single glassmorphism digit card
│       └── __tests__/
│           ├── CountdownTimer.test.tsx  # NEW — tests
│           ├── CountdownUnit.test.tsx   # NEW — tests
│           └── DigitBox.test.tsx        # NEW — tests
│
├── hooks/
│   ├── useCountdown.ts          # NEW — countdown calculation hook
│   └── __tests__/
│       └── useCountdown.test.ts # NEW — tests
│
├── types/
│   └── event.ts                 # NEW — Event type definition
│
├── middleware.ts                 # NEW — root middleware: event status routing
├── __tests__/
│   └── middleware.test.ts       # NEW — middleware redirect tests
│
└── libs/supabase/               # EXISTING — no changes needed
    ├── client.ts
    ├── server.ts
    └── middleware.ts
```

### Test Infrastructure

```text
(project root)
├── vitest.config.ts             # NEW — Vitest configuration for Next.js
├── vitest.setup.ts              # NEW — Test setup (jest-dom matchers)
└── package.json                 # MODIFY — add "test" scripts
```

### Assets

```text
public/
└── images/
    └── countdown-bg.png         # NEW — exported from Figma (node 2268:35129)
```

### Modified Files

| File | Changes |
|------|---------|
| `src/app/globals.css` | Extend existing `@theme inline` block with countdown design tokens (do NOT replace the block — add to it) |
| `src/app/layout.tsx` | Update `<html lang>` and metadata for SAA; keep existing Geist font CSS variables |
| `package.json` | Add `"test": "vitest"` and `"test:watch": "vitest --watch"` to scripts |

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `vitest` | latest | Unit/integration test runner (devDependency) |
| `@testing-library/react` | latest | Component testing utilities (devDependency) |
| `@testing-library/jest-dom` | latest | Custom DOM matchers (devDependency) |
| `jsdom` | latest | DOM environment for Vitest (devDependency) |

> **Note**: No new runtime dependencies. Montserrat via `next/font/google`, Digital Numbers via `next/font/local`. Timer uses native `setInterval`.

---

## Implementation Approach

### Phase 0: Asset Preparation

1. **Export background image** from Figma using `get_media_files` tool (node `2268:35129`) → save to `public/images/countdown-bg.png`
2. **Source Digital Numbers font** — download `.woff2` file → save to `src/app/countdown/fonts/DigitalNumbers-Regular.woff2`
3. **Verify assets** — ensure image is high quality (WebP format if possible), font renders correctly

### Phase 1: Foundation (Types + Hooks + Tokens + Test Setup)

**Goal**: Set up the shared infrastructure that all components depend on.

1. **Set up test infrastructure**
   - Install devDependencies: `yarn add -D vitest @testing-library/react @testing-library/jest-dom jsdom`
   - Create `vitest.config.ts` — configure with `environment: 'jsdom'`, `setupFiles: ['./vitest.setup.ts']`, path alias `@/*` → `./src/*`
   - Create `vitest.setup.ts` — import `@testing-library/jest-dom/vitest`
   - Add to `package.json` scripts: `"test": "vitest run"`, `"test:watch": "vitest"`
   - Verify with: `yarn test` (should pass with 0 test suites)

2. **Create `src/types/event.ts`**
   ```typescript
   export type EventStatus = 'upcoming' | 'active' | 'ended';

   export type Event = {
     id: string;
     name: string;
     start_at: string; // ISO 8601
     status: EventStatus;
   };
   ```

3. **Create `src/hooks/useCountdown.ts`** — TDD first
   - Input: `targetDate: string` (ISO 8601)
   - Output: `{ days, hours, minutes, isComplete }`
   - Logic: Calculate diff between `Date.now()` and target, update every 60 seconds (or every second when < 1 minute remaining for precise redirect)
   - Edge cases: target in past → `isComplete: true` immediately
   - Write tests first: `src/hooks/__tests__/useCountdown.test.ts`

4. **Update `src/app/globals.css`** — Extend existing `@theme inline` with countdown tokens
   ```css
   /* ADD these inside the existing @theme inline block — do NOT create a new block */
   @theme inline {
     /* ... keep existing: --color-background, --color-foreground, --font-sans, --font-mono ... */
     --color-countdown-bg: #00101A;
     --color-countdown-text: #FFFFFF;
     --color-countdown-digit-border: #FFEA9E;
     --spacing-countdown-digit-gap: 21px;
     --spacing-countdown-unit-gap: 60px;
     --radius-countdown-digit: 12px;
   }
   ```
   > **Note**: The file already has a `@theme inline` block with `--color-background`, `--color-foreground`, `--font-sans`, `--font-mono`. Extend this block — do NOT replace it or create a duplicate. Tailwind v4 makes these available as both CSS variables and utilities (e.g., `bg-countdown-bg`, `gap-countdown-unit-gap`).

### Phase 2: Core Feature — US1 (View Event Countdown)

**Goal**: Full working countdown page with real data.

1. **Create `src/components/countdown/DigitBox.tsx`** — atom component
   - Props: `digit: number` (0–9)
   - Renders: glassmorphism card with centered digit in Digital Numbers font
   - Styles from design-style.md: 77x123px, 12px radius, 0.75px gold border, gradient bg, backdrop-blur 25px, opacity 0.5
   - Write tests first

2. **Create `src/components/countdown/CountdownUnit.tsx`** — molecule
   - Props: `value: number, label: string` (e.g., 5, "HOURS")
   - Renders: two DigitBox components (tens, ones) + label text below
   - Split value: `tens = Math.floor(value / 10)`, `ones = value % 10`
   - Write tests first

3. **Create `src/components/countdown/CountdownTimer.tsx`** — client component ("use client")
   - Props: `targetDate: string`
   - Uses `useCountdown` hook
   - Renders: title text + 3 CountdownUnit components (days, hours, minutes)
   - Handles `isComplete` state → calls `router.replace('/')` to redirect
   - Write tests first

4. **Create `src/app/countdown/layout.tsx`** — font loading
   - Import Montserrat from `next/font/google`
   - Import Digital Numbers from `next/font/local`
   - Apply font CSS variables to `<div>` wrapper

5. **Create `src/app/countdown/page.tsx`** — Server Component
   - Fetch event from Supabase: `select('id, name, start_at, status').in('status', ['upcoming', 'active']).order('start_at').limit(1).single()`
   - If event `status` is `active` → `redirect('/')` (server-side, event already started)
   - If no event found → render "Coming Soon" fallback
   - If event `status` is `upcoming` → pass `event.start_at` to `<CountdownTimer targetDate={event.start_at} />`
   - Render background image with `<Image priority fill className="object-cover object-right" />`, gradient overlay `<div>`
   - Full layout: dark bg, absolute-positioned layers, centered content
   - **Note**: Background image uses `object-position: right center` (design-style.md) so the colorful art is visible on the right side

### Phase 3: Extended Feature — US2 (Automatic Redirect via Middleware)

**Goal**: Route-level prelaunch/live detection.

1. **Create `src/middleware.ts`** — root middleware
   - Use Supabase middleware helper for session refresh
   - Query event status: `supabase.from('events').select('status').in('status', ['upcoming', 'active']).order('start_at').limit(1).single()`
   - If event is `upcoming` and path is `/` → redirect to `/countdown`
   - If event is `active`/`ended` and path is `/countdown` → redirect to `/`
   - If no event found (all ended or none) and path is `/countdown` → redirect to `/`
   - Matcher: `['/', '/countdown']`
   - Write tests first: `src/__tests__/middleware.test.ts`
   - **Note**: Keep this lightweight — middleware runs on every matched request at the edge. The query must NOT filter `.eq('status', 'upcoming')` alone; it must also detect `active` events to redirect away from `/countdown`.

### Phase 4: Polish — US3 (Responsive) + US4 (i18n prep) + Error Handling

**Goal**: Production readiness.

1. **Responsive styles** (design-style.md responsive section)
   - Mobile (base): digit boxes 48x77px, font 46px, gap 8px, title 20px
   - Tablet (`md:`): digit boxes 60x96px, font 58px, gap 32px, title 28px
   - Desktop (`lg:`): digit boxes 77x123px, font 73.73px, gap 60px, title 36px

2. **Loading state** in CountdownTimer
   - Show dark background + gradient immediately (static)
   - Skeleton/placeholder for digits while hook initializes (first tick)

3. **Error handling** in countdown/page.tsx
   - Supabase query failure → try/catch, render "Coming Soon" fallback
   - No event in DB → render "Coming Soon" with no countdown
   > **Deviation from spec**: The spec mentions "Retry API call with exponential backoff (max 3 attempts)" for recoverable errors. Since data is fetched in a Server Component (not a client-side API call), retry logic is handled differently: Next.js will re-render the page on browser refresh. The Server Component does not need explicit retry — the user can refresh the page. If future requirements demand client-side retry, the architecture can be adjusted.

4. **Accessibility**
   - Add `aria-live="polite"` region wrapping the countdown values
   - Add `aria-label` to each CountdownUnit (e.g., "5 hours remaining")
   - Ensure `<h1>` for the title text
   - `role="timer"` on the countdown container

5. **`backdrop-filter` fallback**
   - `@supports not (backdrop-filter: blur(1px))` → use solid semi-transparent background instead

6. **Animations** (design-style.md references, all optional)
   - Page fade-in on load: `opacity 0→1` over 500ms ease-in (CSS animation on mount)
   - Digit transition on value change: 300ms ease-out (CSS transition on digit text)
   - Page fade-out on redirect: 300ms ease-out before `router.replace('/')` (optional, can defer)
   > **Note**: These are visual polish items. If they add complexity, they can be deferred to a follow-up PR.

7. **Update `src/app/layout.tsx`**
   - Change metadata: `title: "Sun* Annual Awards 2025"`, `description: "..."`
   - Keep `<html lang="vi">` or dynamic based on locale

8. **i18n preparation** (P3 — structure only, no full i18n library)
   - Extract text strings to constants object in CountdownTimer
   - Leave as Vietnamese/English mix per design for now

---

## Deliberate Spec Deviations

| Spec Requirement | Plan Decision | Rationale |
|---|---|---|
| API endpoint `GET /api/events/current` | Direct Supabase query in Server Component | Simpler, faster (no HTTP hop), YAGNI — API route can be extracted later when Homepage SAA needs the same data |
| Global `eventStartAt` store | Omitted | Server Component fetches data once and passes as prop; no client-side store needed |
| Client-side retry with exponential backoff | Server Component try/catch with "Coming Soon" fallback | Server-side fetch doesn't benefit from client retry; user can refresh the page |
| `prelaunchEnabled` field in API response | Not in Event type or DB schema | Countdown logic works with `status` field alone; `prelaunchEnabled` is unnecessary complexity |

---

## Testing Strategy

| Type | Focus | Framework | Coverage Target |
|------|-------|-----------|----------------|
| Unit | `useCountdown` hook — calculation logic, edge cases, rollover | Vitest | 95%+ |
| Unit | `DigitBox`, `CountdownUnit` — rendering, props, a11y | Vitest + RTL | 90%+ |
| Unit | `CountdownTimer` — integration of hook + components, redirect | Vitest + RTL | 85%+ |
| Integration | `countdown/page.tsx` — server fetch + client render | Vitest + RTL | 80%+ |
| Integration | `middleware.ts` — redirect logic based on event status | Vitest | 80%+ |

### Test Scenarios Outline

**1. Happy Path**
- [x] Countdown displays correct remaining time for a future event
- [x] Digits update when minutes value changes
- [x] Tens/ones split is correct (e.g., 25 → "2", "5")
- [x] Page redirects when countdown reaches zero

**2. Error Handling**
- [x] No event in database → shows "Coming Soon"
- [x] Supabase query fails → shows "Coming Soon"
- [x] Event already started → server-side redirect to `/`

**3. Edge Cases**
- [x] Target date is in the past → `isComplete: true`, immediate redirect
- [x] Countdown crosses day boundary (e.g., 0 days 23:59 → 0 days 23:58)
- [x] Large values: 99 days display correctly
- [x] Zero values: "00" displayed properly in all units

### Mocking Strategy

| Dependency | Strategy | Rationale |
|------------|----------|-----------|
| Supabase client | Mock | Tests shouldn't hit real database; mock query responses |
| `Date.now()` / timers | Vitest fake timers | Control time progression for countdown tests |
| `next/navigation` | Mock `useRouter` | Test redirect calls without actual navigation |
| `next/image` | Default Next.js test mock | Image component doesn't need real optimization in tests |

### Test Environment

- **Framework**: Vitest (fast, ESM-native, good Next.js support)
- **DOM**: jsdom (via Vitest)
- **Utilities**: `@testing-library/react` for component tests
- **CI**: Run via `yarn test` in GitHub Actions

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Digital Numbers font licensing issues | Medium | Medium | Have "DSEG7 Classic" as fallback; verify license before committing |
| `backdrop-filter` not supported in older browsers | Low | Low | CSS `@supports` fallback to solid semi-transparent bg |
| Middleware Supabase query adds latency | Medium | Medium | Cache event status at edge with short TTL; keep query minimal |
| Timer drift on long-running tabs | Low | Low | Recalculate from absolute timestamps, not incremental subtraction |
| Cloudflare Workers runtime constraints | Low | Medium | No Node.js filesystem APIs used; all compatible with V8 isolates |

### Estimated Complexity

- **Frontend**: Medium — glassmorphism effect, custom fonts, responsive scaling
- **Backend**: Low — single Supabase query, no complex logic
- **Testing**: Medium — timer mocking, server component testing

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved
- [x] `design-style.md` reviewed and accurate
- [ ] Digital Numbers font file sourced (`.woff2`)
- [ ] Background image exported from Figma
- [ ] Supabase `events` table created with seed data
- [ ] Vitest + React Testing Library added to devDependencies (handled in Phase 1 step 1)

### External Dependencies

- **Figma**: Background image asset export (node `2268:35129`)
- **Font source**: Digital Numbers `.woff2` file (or DSEG7 Classic alternative)
- **Supabase**: `events` table with at least one row where `status = 'upcoming'`

---

## Database Schema (Supabase)

```sql
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  start_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'active', 'ended')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seed for development
INSERT INTO events (name, start_at, status)
VALUES ('Sun* Annual Awards 2025', '2026-04-15T09:00:00+07:00', 'upcoming');

-- RLS: allow public read access (countdown page is unauthenticated)
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Events are publicly readable" ON events FOR SELECT USING (true);
```

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown from this plan
2. **Review** tasks for parallelization opportunities
3. **Begin** implementation following phase order (0 → 1 → 2 → 3 → 4)

---

## Notes

- **No new npm packages** needed for core functionality. Only Vitest + RTL need to be added as devDependencies for testing.
- The `src/app/page.tsx` (current Next.js boilerplate) is left untouched. It will become the Homepage SAA in a future feature. Middleware handles routing between `/` and `/countdown`.
- The plan uses **Server Component data fetching** (direct Supabase query) instead of creating a `/api/events/current` route. This is simpler, faster (no extra HTTP hop), and follows the constitution's preference for Server Components. The API route can be extracted later when multiple consumers need the same data.
- The middleware event status check should be lightweight. Consider caching the event status using Cloudflare's `Cache` API with a 60-second TTL to avoid hitting Supabase on every page request.
- Tailwind v4 uses `@theme inline` blocks in CSS for custom theme tokens instead of `tailwind.config.ts`. Design tokens will be added to `globals.css` using this pattern.
