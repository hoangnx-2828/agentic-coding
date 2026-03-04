# Tasks: Countdown - Prelaunch Page

**Frame**: `2268_35127-countdown-prelaunch-page`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4)
- **|**: File path affected by this task
- **TDD**: Constitution mandates Test-First Development. Within each implementation task, write failing tests FIRST, then implement minimal code to pass, then refactor.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Assets, test tooling, and design tokens — everything needed before writing feature code.

- [ ] T001 [P] Export background image from Figma (node `2268:35129`) using `get_media_files` tool, save as WebP if possible | `public/images/countdown-bg.png`
- [ ] T002 [P] Source Digital Numbers font `.woff2` file (verify licensing; fallback: DSEG7 Classic) | `src/app/countdown/fonts/DigitalNumbers-Regular.woff2`
- [ ] T003 Set up Vitest test infrastructure: install `vitest @testing-library/react @testing-library/jest-dom jsdom` as devDependencies, create config files, add test scripts to package.json, verify with `yarn test` | `vitest.config.ts`, `vitest.setup.ts`, `package.json`
- [ ] T004 Extend existing `@theme inline` block in globals.css with countdown design tokens (--color-countdown-bg, --color-countdown-text, --color-countdown-digit-border, --spacing-countdown-digit-gap, --spacing-countdown-unit-gap, --radius-countdown-digit). Do NOT replace the existing block — add to it | `src/app/globals.css`

**Checkpoint**: Assets ready, test infrastructure working, design tokens available.

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Types, hooks, and database schema required by ALL user stories.

**CRITICAL**: No user story work can begin until this phase is complete.

- [ ] T005 [P] Create Event type and EventStatus union type (`'upcoming' | 'active' | 'ended'`) with `id`, `name`, `start_at` (ISO 8601 string), `status` fields | `src/types/event.ts`
- [ ] T006 [P] Create Supabase `events` table migration with RLS public read policy and seed data for development (`Sun* Annual Awards 2025`, status `upcoming`) | Supabase migration SQL (see plan.md Database Schema)
- [ ] T007 Implement `useCountdown` hook (TDD: write tests first). Input: `targetDate: string`. Output: `{ days, hours, minutes, isComplete }`. Logic: calculate diff from `Date.now()` to target, update every 60s (every 1s when < 1 minute for precise redirect). Edge case: target in past → `isComplete: true` immediately. Tests must cover: correct calculation, rollover (23:59→23:58), large values (99 days), zero values, past date, timer cleanup on unmount | `src/hooks/useCountdown.ts`, `src/hooks/__tests__/useCountdown.test.ts`

**Checkpoint**: Foundation ready — types defined, hook tested, database seeded. User story implementation can begin.

---

## Phase 3: User Story 1 — View Event Countdown (Priority: P1)

**Goal**: Full working countdown page with LED-style glassmorphism digit boxes, background art, and real-time countdown from server data.

**Independent Test**: Navigate to `/countdown` before the event start date. Verify the countdown timer displays correct remaining days, hours, and minutes. Wait 1 minute and verify the minutes value decrements by 1.

**Acceptance Criteria**:
- Page shows title "Sự kiện sẽ bắt đầu sau" and countdown timer
- Each digit in a separate glassmorphism box (2 per unit, 3 units)
- Labels DAYS / HOURS / MINUTES below each digit pair
- Timer updates in real-time (at least once per minute)
- Data comes from server (Supabase `events` table)

### Components (US1)

- [ ] T008 [US1] Implement DigitBox atom component (TDD). Props: `digit: number` (0–9). Renders glassmorphism card (77x123px desktop) with Digital Numbers font digit centered. Styles: 12px radius, 0.75px solid #FFEA9E border, gradient bg `linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)`, opacity 0.5, `backdrop-filter: blur(25px)`. Use `position: relative` wrapper with `absolute inset-0` glass layer and digit text. Tests: renders correct digit, applies glassmorphism styles, handles single digits 0-9 | `src/components/countdown/DigitBox.tsx`, `src/components/countdown/__tests__/DigitBox.test.tsx`
- [ ] T009 [US1] Implement CountdownUnit molecule component (TDD). Props: `value: number, label: string`. Renders two DigitBox components (tens: `Math.floor(value/10)`, ones: `value % 10`) in a row with `gap: 21px`, plus label text (Montserrat 36px Bold, uppercase) below with `gap: 21px`. Flex column, `align-items: flex-start`. Tests: splits value correctly (e.g., 25→"2","5"), renders label text, handles zero (00), handles single digit (05) | `src/components/countdown/CountdownUnit.tsx`, `src/components/countdown/__tests__/CountdownUnit.test.tsx`
- [ ] T010 [US1] Implement CountdownTimer client component (TDD). `"use client"` directive. Props: `targetDate: string`. Uses `useCountdown` hook. Renders: `<h1>` title "Sự kiện sẽ bắt đầu sau" (Montserrat 36px Bold, white, centered), then timer row (flex, gap: 60px) with 3 CountdownUnit components (days/DAYS, hours/HOURS, minutes/MINUTES). When `isComplete` is true, calls `router.replace('/')`. Tests: renders title and all 3 units, displays correct values from hook, calls router.replace on completion | `src/components/countdown/CountdownTimer.tsx`, `src/components/countdown/__tests__/CountdownTimer.test.tsx`

### Route & Layout (US1)

- [ ] T011 [P] [US1] Create countdown route layout with scoped font loading. Import Montserrat (Bold 700) from `next/font/google` and Digital Numbers from `next/font/local` (`./fonts/DigitalNumbers-Regular.woff2`). Apply font CSS variables to `<div>` wrapper so children can reference them | `src/app/countdown/layout.tsx`
- [ ] T012 [US1] Create countdown page Server Component. Fetch event from Supabase using `.in('status', ['upcoming', 'active']).order('start_at').limit(1).single()`. If status is `active` → `redirect('/')`. If no event → render "Coming Soon" fallback. If status is `upcoming` → render full-page layout: dark bg (#00101A), `<Image>` background (priority, fill, object-cover, object-right), gradient overlay div (`linear-gradient(18deg, #00101A 15.48%, rgba(0,18,29,0.46) 52.13%, rgba(0,19,32,0.00) 63.41%)`), content wrapper (relative z-10, flex center), and `<CountdownTimer targetDate={event.start_at} />`. Error handling: try/catch Supabase query, render "Coming Soon" on failure | `src/app/countdown/page.tsx`

**Checkpoint**: User Story 1 complete — countdown page renders with real data, timer ticks, digits display correctly. Independently testable at `/countdown`.

---

## Phase 4: User Story 2 — Automatic Redirect When Event Starts (Priority: P1)

**Goal**: Route-level prelaunch/live detection via Next.js middleware so users are automatically directed to the right page.

**Independent Test**: Set event start time to near-future (1 min from now). Access `/` → should redirect to `/countdown`. Wait for countdown to reach zero → auto-redirected to `/`. Access `/countdown` directly after event started → redirected to `/`.

**Acceptance Criteria**:
- Visiting `/` before event starts redirects to `/countdown`
- Visiting `/countdown` after event starts redirects to `/`
- Countdown reaching zero triggers client-side redirect to `/`
- No event in DB → `/countdown` redirects to `/`

### Middleware (US2)

- [ ] T013 [US2] Implement root middleware (TDD). Use Supabase middleware helper for session refresh. Query event status: `.select('status').in('status', ['upcoming', 'active']).order('start_at').limit(1).single()`. Redirect rules: upcoming + path `/` → `/countdown`; active/ended + path `/countdown` → `/`; no event + path `/countdown` → `/`. Matcher: `['/', '/countdown']`. Tests: all redirect scenarios (upcoming→countdown, active→home, no event→home, correct path passes through), mock Supabase responses | `src/middleware.ts`, `src/__tests__/middleware.test.ts`

**Checkpoint**: User Stories 1 & 2 complete — full prelaunch experience with automatic routing.

---

## Phase 5: User Story 3 — Responsive Countdown Display (Priority: P2)

**Goal**: Countdown page adapts to mobile and tablet viewports while remaining readable.

**Independent Test**: Open `/countdown` at 320px, 768px, and 1024px+ widths. Verify: no horizontal scroll, digits readable, background renders correctly.

**Acceptance Criteria**:
- Mobile (< 768px): digit boxes 48x77px, font 46px, gap 8px, title 20px
- Tablet (768-1023px): digit boxes 60x96px, font 58px, gap 32px, title 28px
- Desktop (>= 1024px): original Figma dimensions
- No horizontal scrollbar at any width

### Responsive (US3)

- [ ] T014 [US3] Add mobile-first responsive styles to DigitBox. Base (mobile): `w-12 h-[77px]` with `text-[46px]`. Tablet (`md:`): `w-[60px] h-24` with `text-[58px]`. Desktop (`lg:`): `w-[77px] h-[123px]` with `text-[73.73px]`. Adjust inner glass bg and digit text accordingly | `src/components/countdown/DigitBox.tsx`
- [ ] T015 [P] [US3] Add mobile-first responsive styles to CountdownUnit. Base: `gap-2`, label `text-base`. Tablet (`md:`): `gap-4`, label `text-2xl`. Desktop (`lg:`): `gap-[21px]`, label `text-4xl` | `src/components/countdown/CountdownUnit.tsx`
- [ ] T016 [US3] Add mobile-first responsive styles to CountdownTimer. Base: timer row `gap-4`, title `text-xl`. Tablet (`md:`): `gap-8`, title `text-[28px]`. Desktop (`lg:`): `gap-[60px]`, title `text-4xl`. Adjust container padding: base `p-6`, md `p-12`, lg `py-24 px-36` | `src/components/countdown/CountdownTimer.tsx`
- [ ] T017 [US3] Add responsive styles to countdown page. Ensure background image and gradient scale correctly. Verify `overflow-hidden` and `min-h-screen` on page container. Visual test at 320px, 768px, 1024px, 1920px | `src/app/countdown/page.tsx`

**Checkpoint**: User Stories 1, 2, 3 complete — responsive prelaunch experience.

---

## Phase 6: User Story 4 — i18n Preparation (Priority: P3)

**Goal**: Extract text strings to a constants object for future i18n support without adding a full i18n library.

**Independent Test**: Verify all displayed text (title, labels) comes from a single constants object, not hardcoded inline.

- [ ] T018 [US4] Extract text strings from CountdownTimer to a constants object (e.g., `COUNTDOWN_TEXT = { title: "Sự kiện sẽ bắt đầu sau", days: "DAYS", hours: "HOURS", minutes: "MINUTES", comingSoon: "Coming Soon" }`). Replace all inline strings with constant references. Leave as Vietnamese title / English labels per current design | `src/components/countdown/CountdownTimer.tsx`

**Checkpoint**: All user stories complete.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Error handling, accessibility, animations, browser fallbacks, and metadata — refinements affecting multiple files.

- [ ] T019 [P] Add accessibility attributes to countdown components. CountdownTimer: `role="timer"`, `aria-live="polite"` on timer region. CountdownUnit: `aria-label` (e.g., "5 hours remaining"). Title: ensure rendered as `<h1>`. Verify screen reader announcements | `src/components/countdown/CountdownTimer.tsx`, `src/components/countdown/CountdownUnit.tsx`
- [ ] T020 [P] Add `backdrop-filter` CSS fallback for older browsers. Use `@supports not (backdrop-filter: blur(1px))` to apply solid semi-transparent background (`rgba(255,255,255,0.15)`) instead of glassmorphism | `src/components/countdown/DigitBox.tsx`
- [ ] T021 [P] Add optional page animations. Page fade-in: CSS animation `opacity 0→1` over 500ms ease-in on mount. Digit transition: 300ms ease-out CSS transition on digit text content change. Page fade-out before redirect: 300ms ease-out opacity transition before `router.replace('/')` (can defer if complex) | `src/components/countdown/CountdownTimer.tsx`, `src/components/countdown/DigitBox.tsx`
- [ ] T022 [P] Add loading state to CountdownTimer. Show dark background + gradient immediately (server-rendered). Display skeleton/placeholder for digit boxes while `useCountdown` initializes (first tick). Use CSS transition for skeleton→digits appearance | `src/components/countdown/CountdownTimer.tsx`
- [ ] T023 Update root layout metadata for SAA. Change title to "Sun* Annual Awards 2025", update description. Change `<html lang="en">` to `<html lang="vi">`. Keep existing Geist font CSS variables | `src/app/layout.tsx`
- [ ] T024 Final verification: run `yarn lint` and `yarn test`, verify all tests pass, check responsive layouts at 320px/768px/1024px/1920px, test countdown with near-future event start time for auto-redirect

**Checkpoint**: Production-ready countdown page.

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup) ─────────────────────────────┐
  T001, T002 [P] ─ assets                    │
  T003 ─ test infra                           │
  T004 ─ design tokens                        ├──▶ Phase 2 (Foundation)
                                              │
Phase 2 (Foundation) ────────────────────────┐│
  T005 [P] ─ types                           ││
  T006 [P] ─ database                        ││
  T007 ─ useCountdown (depends on T003,T005) │├──▶ Phase 3+ (User Stories)
                                              │
Phase 3 (US1) ──────────────┐                 │
  T008 → T009 → T010 ─ components (sequential)│
  T011 [P] ─ layout (parallel to components)  │
  T012 ─ page (depends on T010, T011)         ├──▶ Phase 5 (US3, depends on US1)
                                              │
Phase 4 (US2) ──────────────┐                 │
  T013 ─ middleware (depends on Phase 2 only) ├──▶ Can run parallel with Phase 3
                                              │
Phase 5 (US3) ──────────────┐                 │
  T014-T017 ─ responsive (depends on Phase 3) ├──▶ Phase 6 (US4)
                                              │
Phase 6 (US4)                                 │
  T018 ─ i18n prep (depends on Phase 3)       │
                                              │
Phase 7 (Polish)                              │
  T019-T024 [P] ─ all parallel (depends on Phase 3-5)
```

### Parallel Opportunities

**Within Phase 1**: T001 + T002 can run in parallel (independent asset sourcing)
**Within Phase 2**: T005 + T006 can run in parallel (types + database)
**Phase 3 vs Phase 4**: US1 components (T008-T012) and US2 middleware (T013) can run in parallel — they share only the Event type from Phase 2
**Within Phase 3**: T011 (layout) can run in parallel with T008-T010 (components)
**Within Phase 5**: T014 + T015 can run in parallel (different component files)
**Within Phase 7**: All tasks T019-T023 can run in parallel

### Within Each User Story

1. Tests MUST be written and FAIL before implementation (TDD)
2. Atom components before molecules before organisms (DigitBox → CountdownUnit → CountdownTimer)
3. Components before page integration
4. Story complete and testable before moving to next priority

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 (Setup) + Phase 2 (Foundation)
2. Complete Phase 3 (US1 — View Event Countdown)
3. **STOP and VALIDATE**: Navigate to `/countdown`, verify timer displays and ticks
4. Deploy MVP if ready

### Incremental Delivery

1. Setup + Foundation → **verify test infrastructure works**
2. US1 (View Countdown) → **test at `/countdown`** → Deploy
3. US2 (Auto Redirect) → **test routing between `/` and `/countdown`** → Deploy
4. US3 (Responsive) → **test at 320px, 768px, 1024px** → Deploy
5. US4 (i18n prep) → **verify constants extraction** → Deploy
6. Polish → **full regression** → Deploy

### Suggested MVP Scope

**User Story 1 only** (Phase 1 + 2 + 3 = Tasks T001–T012). This delivers a fully functional countdown page with:
- Real-time countdown from server data
- LED-style glassmorphism digits
- Background art with gradient overlay
- Auto-redirect when countdown reaches zero (client-side via `useCountdown.isComplete`)

The middleware (US2) and responsive (US3) can be added incrementally.

---

## Notes

- Commit after each task or logical group using conventional commits (`feat:`, `test:`, `chore:`)
- Run `yarn test` before moving to next phase
- TDD is NON-NEGOTIABLE per constitution: write failing test → implement → refactor
- All component dimensions in tasks use desktop (lg:) values as reference; mobile-first base styles are added in Phase 5 (US3)
- Update spec.md if requirements change during implementation
- Mark tasks complete as you go: `[x]`
- Total tasks: 24
