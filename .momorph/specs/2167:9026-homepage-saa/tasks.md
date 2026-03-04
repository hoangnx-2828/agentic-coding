# Tasks: Homepage SAA

**Frame**: `2167:9026-homepage-saa`
**Prerequisites**: plan.md ✅, spec.md ✅, design-style.md ✅

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story (US1–US9)
- **|**: File path affected

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Asset preparation, design tokens, i18n, types, environment configuration

- [ ] T001 Download UI assets from Figma using get_media_files — 6 award category thumbnails → `public/images/awards/` (top-talent.png, top-project.png, top-project-leader.png, best-manager.png, signature-2025-creator.png, mvp.png), kudos illustration → `public/images/kudos-illustration.png`, verify footer logo (check if same as header logo or different 69x64 variant)
- [ ] T002 [P] Obtain custom font files — Digital Numbers → `public/fonts/digital-numbers.woff2`, SVN-Gotham → `public/fonts/svn-gotham.woff2`. If SVN-Gotham unavailable, document CSS fallback: `font-family: 'Gotham', 'Arial Black', sans-serif`
- [ ] T003 [P] Compress hero background image from 9.5MB JPEG to WebP < 500KB, generate responsive variants if possible | `public/images/hero-bg.webp`
- [ ] T004 Register custom fonts via next/font/local — add `digitalNumbers` (variable: `--font-digital-numbers`) and `svnGotham` (variable: `--font-svn-gotham`), apply CSS variables to html className alongside existing Montserrat fonts | `src/app/layout.tsx`
- [ ] T005 [P] Add Homepage design tokens to `@theme inline` — colors: `--color-accent-gold: #FFEA9E`, `--color-accent-gold-10: rgba(255,234,158,0.10)`, `--color-header-bg: rgba(16,20,23,0.80)`, `--color-border-gold: #998C5F`, `--color-divider: #2E3940`, `--color-notification-red: #D4271D`, `--color-glow-gold: #FAE287`, `--color-kudos-watermark: #DBD1C1`, `--color-kudos-bg: #0F0F0F`; shadows: `--shadow-gold-glow`; fonts: `--font-digital-numbers`, `--font-svn-gotham` | `src/app/globals.css`
- [ ] T006 [P] Add `NEXT_PUBLIC_CEREMONY_DATE` environment variable (ISO-8601 format, e.g., `2025-12-26T18:30:00+07:00`) | `.env`, `.env.example`
- [ ] T007 [P] Extend i18n dictionaries with all Homepage keys — navigation: `navAboutSAA`, `navAwardsInfo`, `navSunKudos`, `navTieuChuan`; hero: `heroTitle`, `comingSoon`, `countdownDays`, `countdownHours`, `countdownMinutes`; event: `eventTime`, `eventVenue`, `eventLivestream`; CTA: `ctaAboutAwards`, `ctaAboutKudos`; content: `contentParagraph`; awards: `awardsLabel`, `awardsTitle`, `awardsDescription`, `awardDetail`; kudos: `kudosLabel`, `kudosTitle`, `kudosDescription`, `kudosDetail`; profile menu: `profileMenuProfile`, `profileMenuSignOut`, `profileMenuAdminDashboard`; accessibility: `notificationLabel`, `widgetQuickActions`; metadata: `homePageTitle` | `src/libs/i18n/vi.json`, `src/libs/i18n/en.json`
- [ ] T008 [P] Extend TranslationKeys interface with all new Homepage keys matching T007 | `src/types/i18n.ts`
- [ ] T009 [P] Create AwardCategory interface — `name: string`, `slug: string`, `description: string`, `thumbnailPath: string` | `src/types/awards.ts`
- [ ] T010 [P] Create static awards data array — 6 categories: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP — with Vietnamese descriptions and thumbnail paths pointing to `public/images/awards/` | `src/libs/constants/awards.ts`

**Checkpoint**: All shared infrastructure ready — components can now be built

---

## Phase 2: Foundation (Icon Components)

**Purpose**: Reusable icon components following existing `GoogleIcon.tsx` pattern (`src/components/icons/`)

**⚠️ CRITICAL**: Components in subsequent phases depend on these icons

- [ ] T011 [P] Create BellIcon component (24x24, accept `className` prop, `aria-hidden="true"`, inline SVG) | `src/components/icons/BellIcon.tsx`
- [ ] T012 [P] Create ArrowRightIcon component (16x16, same pattern) | `src/components/icons/ArrowRightIcon.tsx`
- [ ] T013 [P] Create PenIcon component (24x24, same pattern) | `src/components/icons/PenIcon.tsx`
- [ ] T014 [P] Create SaaWidgetIcon component (24x24, same pattern) | `src/components/icons/SaaWidgetIcon.tsx`
- [ ] T015 [P] Create UserIcon component (24x24, fallback avatar icon, same pattern) | `src/components/icons/UserIcon.tsx`

**Checkpoint**: All icon components available — feature components can now use them

---

## Phase 3: US3 — Navigate Between Main Sections (Priority: P1) 🎯 MVP Foundation

**Goal**: Upgrade Header and Footer shared components to support full navigation with active state, notification badge, language selector, and profile avatar. Create placeholder pages for navigation targets.

**Independent Test**: Visit `/` → Header shows logo + 3 nav links ("About SAA 2025" highlighted gold with underline, "Awards Information", "Sun* Kudos") + bell icon + "VN" language selector + profile avatar. Click "About SAA 2025" → scrolls to top. Click logo → scrolls to top. Footer shows logo + 4 nav links + copyright. Click footer "Awards Information" → navigates to `/awards`. Visit `/login` → Header/Footer render in "minimal" mode (unchanged from before).

**Also covers**: US7 (LanguageSelector already exists, integrated in Header "full" variant), US8 (NotificationButton badge created here)

### Tests (US3)

- [ ] T016 [P] [US3] Write NavLinks unit tests — renders 3 links with correct hrefs, highlights active link based on `usePathname()`, scroll-to-top when clicking active link (prevent default + `window.scrollTo`), hover/focus CSS classes, keyboard navigation | `src/components/common/__tests__/NavLinks.test.tsx`

### Implementation (US3)

- [ ] T017 [P] [US3] Create NavLinks — `"use client"`, `usePathname()` for active detection, 3 links: "About SAA 2025" → `/`, "Awards Information" → `/awards`, "Sun* Kudos" → `/kudos`. States: Normal (white, transparent bg), Hover (gold/10% bg, gold text), Selected (gold text, border-bottom 1px gold), Focus (2px gold outline offset 2px). Click on active link → `window.scrollTo({ top: 0, behavior: 'smooth' })` + `e.preventDefault()`. All links use `<Link>`. Font: Montserrat 16px/700, letter-spacing 0.15px. Transition: background-color, color 150ms ease-in-out | `src/components/common/NavLinks.tsx`
- [ ] T018 [P] [US3] Create NotificationButton — `"use client"`, BellIcon inside 40x40 container, `min-w-11 min-h-11` on mobile for 44px touch target. Red badge dot: 8px circle `#D4271D` border-radius:100px positioned top-right, shown only when `hasUnread` prop is true. Click handler: no-op (notification panel out of scope). `aria-label` from `translations.notificationLabel` | `src/components/common/NotificationButton.tsx`
- [ ] T019 [P] [US3] Create ProfileButton (stub) — `"use client"`, avatar container 40x40 `border: 1px solid #998C5F` `border-radius: 4px`, `min-w-11 min-h-11` on mobile. Props: `avatarUrl?: string`, `userName: string`, `userRole?: 'employee' | 'admin'`. Shows user avatar via `<Image>` or `<UserIcon>` fallback. Dropdown shell: opens on click, closes on click-outside or Escape, `aria-haspopup="menu"`, `aria-expanded`. Menu items render as placeholder text (sign-out action completed in Phase 8 US9) | `src/components/common/ProfileButton.tsx`
- [ ] T020 [US3] Upgrade Header — add `variant` prop (`"minimal"` | `"full"`, default `"minimal"`). Migrate `position: fixed` → `position: sticky` with `top: 0; z-index: 50`. Update background to `rgba(16,20,23,0.80)` with `backdrop-filter: blur(10px)`. **"full" variant**: Left group (gap:64px) = Logo (52x48, `<Link href="/">`, click on homepage → `scrollTo top`) + NavLinks (gap:16px). Right group (gap:24px) = NotificationButton + LanguageSelector + ProfileButton. **"minimal" variant**: Logo + children slot (current behavior). Header height: 80px, padding: `12px 144px` desktop, `12px 40px` tablet, `12px 16px` mobile. Semantic `<nav>` wrapper around NavLinks | `src/components/common/Header.tsx`
- [ ] T021 [US3] Upgrade Footer — add `variant` prop (`"minimal"` | `"full"`, default `"minimal"`). **"full" variant**: 3-part flex row justify:space-between align:center — Left: Logo 69x64 (`<Link href="/">`), Center: 4 nav links (gap:48px) "About SAA 2025" `/`, "Awards Information" `/awards`, "Sun* Kudos" `/kudos`, "Tieu chuan chung" `/standards`, Right: copyright Montserrat Alternates 16px/700 white. Footer nav link states: Normal (white, transparent), Hover (gold/10% bg, gold text), Focus (2px gold outline). **"full" positioning**: Remove `absolute bottom-0`, use normal document flow (`position: static`). **"minimal" variant**: Retains `absolute bottom-0` + copyright only (current Login behavior). Padding: `40px 90px`. Border-top: `1px solid #2E3940`. Responsive: stack vertically on mobile, center-aligned. `<nav>` wrapper around links | `src/components/common/Footer.tsx`
- [ ] T022 [P] [US3] Create placeholder Awards page — Server Component, auth check via `createClient` + `getUser()`, `Header variant="full"`, "Awards Information — Coming Soon" content, `Footer variant="full"` | `src/app/awards/page.tsx`
- [ ] T023 [P] [US3] Create placeholder Kudos page — same pattern as T022 | `src/app/kudos/page.tsx`
- [ ] T024 [P] [US3] Create placeholder Standards page — same pattern as T022 | `src/app/standards/page.tsx`
- [ ] T025 [US3] Update Login page for Header/Footer migration — pass `variant="minimal"` to Header, pass `variant="minimal"` to Footer. Add `-mt-20` (negative margin-top 80px) on `<main>` to restore hero-behind-header effect after sticky migration. Verify Footer retains `absolute bottom-0` in minimal mode. Visual check at 320px, 768px, 1024px breakpoints | `src/app/login/page.tsx`

**Checkpoint**: Header + Footer upgraded, all navigation links work, placeholder pages exist, Login regression verified

---

## Phase 4: US1 + US6 — View Homepage & CTA Buttons (Priority: P1 + P2) 🎯 MVP

**Goal**: Hero section with live countdown timer, event information, two CTA navigation buttons, and "Root Further" content paragraph — the core homepage experience.

**Independent Test**: Navigate to `/` → "ROOT FURTHER" title visible in gold, countdown shows DD/HH/MM blocks with zero-padded digits updating every 60 seconds, "Coming soon" label above countdown, event info row (18h30, Nha hat nghe thuat quan doi, livestream note), two CTA buttons ("ABOUT AWARDS" → `/awards`, "ABOUT KUDOS" → `/kudos`). Set `NEXT_PUBLIC_CEREMONY_DATE` to a past date → countdown shows 00/00/00, "Coming soon" hidden. Remove env var → 00/00/00 + `console.warn`. "Root Further" content paragraph visible below hero.

### Tests (US1)

- [ ] T026 [P] [US1] Write Countdown unit tests — correct days/hours/minutes calculation from env var date, zero-padding (e.g., "05" not "5"), expired state (diff≤0 → shows 00/00/00, hides "Coming soon", clears interval), missing env var (→ 00/00/00 + `console.warn`), invalid env var format (→ 00/00/00 + `console.warn`, no crash), interval updates every 60s using `vi.useFakeTimers` + `vi.advanceTimersByTime(60000)` | `src/components/homepage/__tests__/Countdown.test.tsx`

### Implementation (US1 + US6)

- [ ] T027 [P] [US1] Create CountdownDigit — presentational component, single time unit (e.g., "23" + "DAYS"). Each digit in its own card: 51.2x81.92px, background `linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)`, border `0.5px solid #FFEA9E`, `backdrop-filter: blur(16.64px)`. Digit font: Digital Numbers 49.15px/400 color `#00101A`. Gap between digit cards: 14px. Label below: Montserrat 24px/700 color `#FFEA9E`. Props: `value: string` (2-char zero-padded), `label: string` | `src/components/homepage/CountdownDigit.tsx`
- [ ] T028 [P] [US1] Create Countdown — `"use client"`, reads `process.env.NEXT_PUBLIC_CEREMONY_DATE`. Parse ISO-8601 → target Date. If missing/invalid → `isExpired = true`, `console.warn('NEXT_PUBLIC_CEREMONY_DATE is missing or invalid, countdown disabled')`. Timer: `days = Math.floor(diff / 86400000)`, `hours = Math.floor((diff % 86400000) / 3600000)`, `minutes = Math.floor((diff % 3600000) / 60000)`, pad to 2 digits. `setInterval` every 60_000ms, cleanup on unmount. When `diff ≤ 0`: set `isExpired`, clear interval, display 00/00/00. "Coming soon" label: Montserrat 24px/700 white, hidden when expired. Timer row: 3 CountdownDigit groups gap:40px. Countdown container gap:16px | `src/components/homepage/Countdown.tsx`
- [ ] T029 [P] [US1] Create EventInfo — Server Component, flex row gap:60px, 3 info items: Time "18h30" (from translations), Venue "Nha hat nghe thuat quan doi" (from translations), Livestream "Tuong thuat truc tiep tai Group Facebook Sun* Family" (from translations). Montserrat 16px/700 white. Responsive: flex-col on mobile gap:16px | `src/components/homepage/EventInfo.tsx`
- [ ] T030 [P] [US6] Create CTAButton — uses `<Link>` from next/link. Props: `href: string`, `children: ReactNode`, `icon?: ReactNode`. Size: 276x60px, padding 16px 24px, border-radius 8px. Font: Montserrat 24px/700. Icon+text gap: 8px. States: Normal (transparent bg, border 1px #998C5F, white text), Hover (bg #FFEA9E, color #00101A), Active (bg #E8D48E, color #00101A), Focus (2px gold outline offset 2px). Transition: background-color, color 200ms ease-in-out. Responsive: stack vertically width:100% on mobile | `src/components/homepage/CTAButton.tsx`
- [ ] T031 [US1] Create HeroSection — Server Component wrapper. "ROOT FURTHER" title: Montserrat 57px/700 gold letter-spacing -0.25px. Contains: title → Countdown → EventInfo → CTA buttons row (flex row gap:40px, "ABOUT AWARDS" → `/awards` with ArrowRightIcon, "ABOUT KUDOS" → `/kudos` with ArrowRightIcon). Layout: flex col gap:40px align:flex-start. Accepts translations prop | `src/components/homepage/HeroSection.tsx`
- [ ] T032 [P] [US1] Create ContentSection — Server Component. "Root Further" descriptive paragraph. Container: max-width 1152px, padding 104px 120px, border-radius 8px, background `rgba(255,255,255,0.05)`. Text: Montserrat 24px/700 text-justify white. Content from `translations.contentParagraph`. Responsive: padding 40px 24px on mobile, 60px 40px on tablet | `src/components/homepage/ContentSection.tsx`

**Checkpoint**: Hero section complete with countdown, event info, CTAs, and content block

---

## Phase 5: US2 — Browse Award Categories (Priority: P1)

**Goal**: Display 6 award category cards in a responsive 3x2 grid with golden glow, linking to the awards detail page with URL hash for auto-scroll.

**Independent Test**: Scroll to awards section → section header visible ("Sun* annual awards 2025" / "He thong giai thuong"), 6 cards in 3-column grid. Each card: image with gold border + glow, title (gold), description (white, truncated at 2 lines with ellipsis), "Chi tiet" link with arrow icon. Click card → navigates to `/awards#top-talent` (etc.). Hover card → elevates with enhanced golden glow.

### Implementation (US2)

- [ ] T033 [P] [US2] Create AwardCard — Server Component, 336px wide (desktop), flex col gap:24px. Image (C2.x.1): 336x336px via `<Image>`, border `0.955px solid #FFEA9E`, box-shadow `0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287`, proper alt text. Title (C2.x.2): Montserrat 24px/400 gold. Description (C2.x.3): Montserrat 16px/400 white letter-spacing 0.5px, `line-clamp-2` for 2-line truncation — **if description is empty/null, hide element entirely** (US2 AS5). "Chi tiet" link (C2.x.4): Montserrat 16px/500 gold letter-spacing 0.15px with ArrowRightIcon, hover → underline, focus → 2px gold outline. Card wrapped in `<Link href="/awards#{slug}">`. Hover: `translateY(-4px)`, enhanced shadow `0 4px 8px rgba(0,0,0,0.3), 0 0 12px #FAE287`, transition 200ms ease-out. Focus-within: 2px gold outline offset 4px. Responsive: width:100% on mobile | `src/components/homepage/AwardCard.tsx`
- [ ] T034 [US2] Create AwardsSection — Server Component. Section header (flex col gap:32px): Label "Sun* annual awards 2025" Montserrat 24px/700 gold, Title "He thong giai thuong" Montserrat 57px/700 gold letter-spacing -0.25px, Description Montserrat 16px/700 white. Gap between header and grid: 80px. Award grid: flex col, row-gap 80px, each row flex row justify:space-between with 3 cards. Imports data from `@/libs/constants/awards`. Responsive: 2-col grid on tablet, single-col on mobile | `src/components/homepage/AwardsSection.tsx`

**Checkpoint**: Awards grid complete and navigable

---

## Phase 6: US4 — Learn About Sun* Kudos Initiative (Priority: P2)

**Goal**: Promotional Kudos section with description text, illustration, watermark, and navigation button to the Kudos detail page.

**Independent Test**: Scroll to Kudos section → "Phong trao ghi nhan" label, "Sun* Kudos" title in gold, description paragraph, illustration image on right, "KUDOS" watermark text, "Chi tiet" button. Click button → navigates to `/kudos`.

### Implementation (US4)

- [ ] T035 [US4] Create KudosSection — Server Component. Container: 1224x500px (desktop), flex col items-center justify-center. Two-column layout inner: Left column (457px width, flex col gap:24px) — "Phong trao ghi nhan" Montserrat 24px/700 white, "Sun* Kudos" Montserrat 57px/700 gold letter-spacing -0.25px, Description Montserrat 16px/700 letter-spacing 0.5px text-justify white, "Chi tiet" button (`<Link href="/kudos">`, padding:16px border-radius:4px border:1px solid #998C5F background:rgba(255,234,158,0.10) font:Montserrat 16px/700 color:#FFEA9E, hover→bg:gold/20% border-color:gold, focus→2px gold outline). Right column — illustration image via `<Image>` + "KUDOS" watermark (SVN-Gotham 96.16px/400 color:#DBD1C1 letter-spacing:-13%). Responsive: stack vertically on mobile, hide/reduce watermark | `src/components/homepage/KudosSection.tsx`

**Checkpoint**: Kudos section complete and navigable

---

## Phase 7: US5 — Use Quick Action Widget (Priority: P2)

**Goal**: Floating widget button visible at all scroll positions for quick actions.

**Independent Test**: At any scroll position → gold pill button (106x64px) visible in bottom-right corner with pen icon + "/" + SAA icon. Hover → scales up slightly. Focus → dark outline. Click → no-op (menu content out of scope).

### Implementation (US5)

- [ ] T036 [US5] Create WidgetButton — `"use client"`. Position: fixed bottom:24px right:24px. Size: 106x64px border-radius:100px. Background: #FFEA9E. Box-shadow: `0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287`. Contents: PenIcon + "/" text + SaaWidgetIcon, all color #00101A. Hover: `transform: scale(1.05)` transition 150ms ease-in-out. Focus: `outline: 2px solid #00101A, outline-offset: 2px`. Click: no-op placeholder (quick action menu content out of scope). `aria-label` from `translations.widgetQuickActions`. Z-index above main content but below modals | `src/components/homepage/WidgetButton.tsx`

**Checkpoint**: Widget button visible and accessible

---

## Phase 8: US9 — Access User Profile Menu (Priority: P3)

**Goal**: Complete the profile dropdown with working sign-out action, profile link, and admin dashboard link (role-based).

**Independent Test**: Click profile avatar → dropdown opens with "Profile", "Sign out", and "Admin Dashboard" (admin role only) menu items. Click "Sign out" → Supabase `signOut()` fires, user redirected to `/login`. Click outside dropdown or press Escape → closes. Tab through menu items → arrow key navigation works.

### Tests (US9)

- [ ] T037 [P] [US9] Write ProfileButton dropdown tests — dropdown opens on click, closes on Escape, closes on click-outside, renders "Profile" + "Sign out" menu items, "Admin Dashboard" visible only when `userRole="admin"`, sign-out calls mocked `supabase.auth.signOut()` + `router.push('/login')`, keyboard arrow navigation between items | `src/components/common/__tests__/ProfileButton.test.tsx`

### Implementation (US9)

- [ ] T038 [US9] Complete ProfileButton dropdown — enhance stub from T019. Menu items: "Profile" (placeholder `<Link>`, text from `translations.profileMenuProfile`), "Sign out" (button, triggers `createBrowserClient().auth.signOut()` then `router.push('/login')`, text from `translations.profileMenuSignOut`), "Admin Dashboard" (placeholder `<Link>`, visible only when `userRole === 'admin'`, text from `translations.profileMenuAdminDashboard`). Dropdown style: dark bg `#0B0F12`, border `#2E3940`, same pattern as LanguageSelector. Keyboard: `aria-haspopup="menu"`, `aria-expanded`, arrow key navigation between items, Enter/Space to select | `src/components/common/ProfileButton.tsx`

**Checkpoint**: Profile menu functional with working sign-out

---

## Phase 9: Page Assembly & Polish

**Purpose**: Assemble the full homepage, verify cross-cutting concerns, ensure production readiness

- [ ] T039 Assemble page.tsx — Server Component. Auth check: `createClient()` + `getUser()` → redirect to `/login` if no user. Fetch user data for ProfileButton (avatar URL, role). Get translations via `getTranslations(lang)`. Page structure: `<div>` wrapper (bg:#00101A min-h-screen) → `<Header variant="full" user={user} translations={translations} />` → keyvisual div (absolute 1512x1392 z-[1], hero-bg.webp via `<Image priority sizes="100vw">` + gradient overlay `linear-gradient(12deg, #00101A 23.7%, rgba(0,18,29,0.46) 38.34%, rgba(0,19,32,0) 48.92%)`) → `<main>` (relative z-[2] flex col items-center px-36 py-24 gap-[120px]) → HeroSection, ContentSection, AwardsSection, KudosSection → `<Footer variant="full" translations={translations} />` → `<WidgetButton translations={translations} />`. Set metadata: `title` from `translations.homePageTitle` via `generateMetadata` | `src/app/page.tsx`
- [ ] T040 [P] Verify responsive layout at all breakpoints — 320px (mobile), 768px (tablet), 1024px (desktop), 1512px (design width). No horizontal overflow at any width. Award grid: 3-col desktop, 2-col tablet, 1-col mobile. CTA buttons: row on desktop, column on mobile. Event info: row on desktop, column on mobile. Footer: row on desktop, stacked on mobile. Header: full nav on desktop, consider hiding nav links on mobile (rely on footer nav)
- [ ] T041 [P] Accessibility audit — ARIA landmarks: `<header>` (banner), `<main>`, `<footer>` (contentinfo), `<nav>` in header and footer. Focus indicators: all interactive elements have 2px gold outline. Alt text: all images (award thumbnails, logos, hero bg, kudos illustration). Color contrast: gold #FFEA9E on dark #00101A ≥ 4.5:1 (WCAG AA). Touch targets: ≥ 44x44px on mobile for NotificationButton, ProfileButton, nav links, CTA buttons. Keyboard tab order: Header → Main content → Footer → Widget
- [ ] T042 [P] Performance check — hero-bg.webp loads with `priority` via `<Image>`, LCP < 2s target (SC-001). Verify minimal client JS: only Countdown, NavLinks, NotificationButton, ProfileButton, WidgetButton use `"use client"`. All images use `<Image>` with responsive `sizes`. No unnecessary re-renders
- [ ] T043 Final code review — verify all component files < 200 lines (constitution Principle I), no TypeScript `any` types, all imports use `@/*` path aliases, naming: PascalCase components, camelCase utils, UPPER_SNAKE_CASE constants. Run `yarn lint`. Verify no security issues (no `dangerouslySetInnerHTML`, env secrets not exposed)

**Checkpoint**: Homepage SAA feature complete and production-ready

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup)          ──→ Phase 2 (Icons)
                              │
Phase 1 ──→ Phase 3 (US3) ←──┘
             │
             ├──→ Phase 8 (US9)  ──→ Phase 9 (Polish)
             │                             ↑
Phase 1 ──→ Phase 4 (US1+US6) ───────────┤
Phase 1 ──→ Phase 5 (US2)     ───────────┤
Phase 1 ──→ Phase 6 (US4)     ───────────┤
Phase 2 ──→ Phase 7 (US5)     ───────────┘
```

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Icons)**: Depends on Phase 1 (font registration for icon context)
- **Phase 3 (US3)**: Depends on Phase 1 + 2 (icons used in Header)
- **Phase 4 (US1+US6)**: Depends on Phase 1 — can run in **PARALLEL** with Phase 3
- **Phase 5 (US2)**: Depends on Phase 1 — can run in **PARALLEL** with Phase 3 and 4
- **Phase 6 (US4)**: Depends on Phase 1 — can run in **PARALLEL** with Phase 3–5
- **Phase 7 (US5)**: Depends on Phase 2 — can run in **PARALLEL** with Phase 3–6
- **Phase 8 (US9)**: Depends on Phase 3 (ProfileButton stub must exist)
- **Phase 9 (Polish)**: Depends on **ALL** previous phases

### User Story Independence

| Story | Phase | Depends On | Can Parallel With |
|-------|-------|-----------|-------------------|
| US3 (Navigation) | 3 | Phase 1 + 2 | — (Foundation, do first) |
| US1+US6 (Hero+CTAs) | 4 | Phase 1 | US3, US2, US4, US5 |
| US2 (Awards) | 5 | Phase 1 | US3, US1, US4, US5 |
| US4 (Kudos) | 6 | Phase 1 | US3, US1, US2, US5 |
| US5 (Widget) | 7 | Phase 2 | US3, US1, US2, US4 |
| US7 (Language) | 3 | — | Already implemented (LanguageSelector) |
| US8 (Notifications) | 3 | — | Covered by T018 in Phase 3 |
| US9 (Profile) | 8 | Phase 3 | US1, US2, US4, US5 |

### Parallel Execution Examples

**Single developer (sequential)**:
Phase 1 → Phase 2 → Phase 3 → Phase 4 → Phase 5 → Phase 6 → Phase 7 → Phase 8 → Phase 9

**Two developers**:
- Dev A: Phase 1 → Phase 2 → Phase 3 (US3) → Phase 8 (US9) → Phase 9
- Dev B: *(waits for Phase 1)* → Phase 4 (US1+US6) → Phase 5 (US2) → Phase 6 (US4) → Phase 7 (US5)

**Three developers**:
- Dev A: Phase 1 → Phase 3 (US3) → Phase 8 (US9) → Phase 9
- Dev B: Phase 2 (Icons) → Phase 4 (US1+US6) → Phase 6 (US4)
- Dev C: *(waits for Phase 1)* → Phase 5 (US2) → Phase 7 (US5)

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 (Setup) + Phase 2 (Icons)
2. Complete Phase 3 (US3 — Navigation) — Header/Footer upgrades
3. Complete Phase 4 (US1+US6 — Hero & CTAs)
4. **STOP and VALIDATE**: Homepage loads with hero, countdown, navigation. Verify Login regression.
5. Deploy MVP if ready

### Incremental Delivery

1. Setup + Icons → Phase 3 (Navigation) → **Deploy**: Header/Footer work on all pages
2. Phase 4 (Hero+CTAs) → **Deploy**: Homepage shows hero + countdown
3. Phase 5 (Awards) → **Deploy**: Awards grid visible
4. Phase 6 (Kudos) + Phase 7 (Widget) → **Deploy**: Full page content
5. Phase 8 (Profile) + Phase 9 (Polish) → **Deploy**: Complete feature

---

## Story Coverage Summary

| Story | Phase | Task Count | Tasks |
|-------|-------|------------|-------|
| US1 (Homepage View) | 4 | 6 | T026–T029, T031–T032 |
| US2 (Awards) | 5 | 2 | T033–T034 |
| US3 (Navigation) | 3 | 10 | T016–T025 |
| US4 (Kudos) | 6 | 1 | T035 |
| US5 (Widget) | 7 | 1 | T036 |
| US6 (CTAs) | 4 | 1 | T030 |
| US7 (Language) | 3 | 0 | Existing LanguageSelector |
| US8 (Notifications) | 3 | 1 | T018 (within US3 phase) |
| US9 (Profile) | 8 | 2 | T037–T038 |
| Setup | 1 | 10 | T001–T010 |
| Icons | 2 | 5 | T011–T015 |
| Polish | 9 | 5 | T039–T043 |
| **Total** | | **43** | |

---

## Notes

- **US7 (Language Switch)** requires no new tasks — the existing `LanguageSelector` component is integrated in Header "full" variant during Phase 3 (T020)
- **US8 (Notifications)** is fully covered by T018 (NotificationButton) in Phase 3 — badge display is the only scope; notification panel content is out of scope per spec
- Follow TDD cycle for interactive components: write test first (RED) → implement (GREEN) → refactor
- Commit after each task or logical group of parallel tasks
- Run existing Login tests after Header/Footer upgrades (Phase 3) to catch regressions
- Mark tasks complete as you go: `- [x]`
- The `NEXT_PUBLIC_CEREMONY_DATE` env var is public by design — the ceremony date is displayed on the page, not a secret
- Award card data is static for MVP — swapping to API data later only requires changing the import source in `AwardsSection.tsx`
