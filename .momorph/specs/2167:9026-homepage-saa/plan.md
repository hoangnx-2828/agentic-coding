# Implementation Plan: Homepage SAA

**Frame**: `2167:9026-homepage-saa`
**Date**: 2026-03-04
**Spec**: `specs/2167:9026-homepage-saa/spec.md`

---

## Summary

Implement the Homepage SAA — the main landing page for Sun* Annual Awards 2025. The page features a hero section with a live countdown timer, a 3x2 grid of award category cards linking to the Awards Information page, a Kudos promotional section, and a floating quick-action widget. The Header must be upgraded from its current Login-only version to a full navigation bar with nav links (active state), notification bell, language selector, and profile button with dropdown menu. The Footer must be expanded with logo and navigation links. Implementation leverages existing Supabase Auth, i18n infrastructure, and TailwindCSS v4 design tokens from the Login feature.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, TailwindCSS v4, @supabase/ssr, @supabase/supabase-js, next/font
**Database**: Supabase (PostgreSQL) — read-only for MVP (awards data static initially)
**Testing**: Vitest (to be configured from Login plan, or already set up)
**State Management**: Server Components (default) + React local state (`useState`, `useEffect`) for countdown, dropdowns, widget
**API Style**: Next.js Server Components (data fetching) + predicted REST endpoints for future

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] **Principle I — Clean Code**: PascalCase components, camelCase utils, TypeScript strict, path aliases (`@/*`), files < 200 lines
- [x] **Principle II — Responsive-First**: Mobile-first TailwindCSS, breakpoints 320/768/1024, touch targets >= 44x44px on mobile
- [x] **Principle III — Security**: Server-side auth via middleware, `NEXT_PUBLIC_` only for non-secrets (ceremony date is public), no user input forms on this page
- [x] **Principle IV — Test-First**: TDD planned per phase, Vitest + happy-dom, unit tests for countdown logic, component render tests
- [x] **Principle V — Simplicity**: Server Components by default, static data for MVP (no premature API abstraction), minimal `"use client"`, Cloudflare Workers compatible

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| Custom font "Digital Numbers" for countdown | Design requires specific digit font — not available via Google Fonts | Using Montserrat digits — doesn't match design; using CSS `@font-face` with self-hosted woff2 |
| Custom font "SVN-Gotham" for KUDOS watermark | Design requires specific watermark font | Approximating with a Google Font (e.g., Gotham-like alternative) — acceptable if SVN-Gotham unavailable |
| No test framework fully configured yet | Login plan identified Vitest setup as Phase 0; may or may not be done | Proceeding with Vitest setup as part of this plan's Phase 0 if not already configured |
| Touch target sizes: Notification (40px) & Profile (40px) buttons | Design specifies 40x40px but constitution requires 44x44px on mobile | On mobile, increase hit area to 44x44px via padding/`min-w-11 min-h-11` while keeping visual size |
| Header uses `position: fixed` in Login impl but design-style says `position: sticky` | Must migrate to `sticky` per TR-004 and design-style.md | Keep `fixed` — rejected because `sticky` is the design spec and avoids manual padding-top offsets |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based, following established Login pattern
  - `src/components/homepage/` — Homepage-specific components (Countdown, AwardCard, AwardGrid, KudosSection, HeroSection, ContentSection, CTAButton, WidgetButton)
  - `src/components/common/` — **Upgrade** existing Header and Footer to support full navigation
  - `src/components/icons/` — New icon components (BellIcon, ArrowRightIcon, PenIcon, SaaWidgetIcon, UserIcon)
- **Styling Strategy**: TailwindCSS v4 utility classes with additional design tokens in `globals.css` via `@theme inline`
- **Data Fetching**: Server Components for page-level data (session, awards); client components only for interactive elements (countdown, dropdowns, widget)
- **Server vs Client boundary**:
  - **Server Component**: `HomePage` (page.tsx) — fetches user session, renders layout, passes static data
  - **Server Component**: `AwardsSection`, `AwardCard`, `KudosSection`, `ContentSection`, `HeroSection`, `EventInfo` — static content
  - **Client Component**: `Countdown` — real-time timer with `setInterval`
  - **Client Component**: `WidgetButton` — toggle quick action menu
  - **Client Component**: `NotificationButton` — badge display + click handler (placeholder)
  - **Client Component**: `ProfileButton` — dropdown with Sign out, Profile, Admin Dashboard options
  - **Client Component**: `LanguageSelector` — already exists, reuse as-is
  - **Client Component**: `NavLinks` — active state tracking via `usePathname()`, scroll-to-top on active link click

### Integration Points

- **Existing Services**: `src/libs/supabase/server.ts` (user session), `src/libs/i18n/` (translations), `src/middleware.ts` (auth guard)
- **Shared Components to Upgrade**: `Header.tsx` (add nav links, notification, profile), `Footer.tsx` (add logo, nav links)
- **Shared Components to Reuse**: `LanguageSelector.tsx`, icon pattern from `src/components/icons/`
- **Navigation Map (from SCREENFLOW.md)**:

  | Trigger | Destination | Source |
  |---------|-------------|--------|
  | Header "About SAA 2025" link | `/` (current page — scroll to top) | SCREENFLOW + US3 AS5 |
  | Header "Awards Information" link | `/awards` | SCREENFLOW |
  | Header "Sun* Kudos" link | `/kudos` | SCREENFLOW |
  | "ABOUT AWARDS" CTA button | `/awards` | SCREENFLOW |
  | "ABOUT KUDOS" CTA button | `/kudos` | SCREENFLOW |
  | Award card click (image/title/"Chi tiet") | `/awards#{slug}` | US2 AS2 |
  | Kudos "Chi tiet" button | `/kudos` | SCREENFLOW |
  | Widget button click | In-page quick action menu | SCREENFLOW (→ Viet Kudo) |
  | Header/Footer logo click | `/` (scroll to top if on homepage) | US3 AS6 |
  | Footer "About SAA 2025" | `/` | US3 AS7 |
  | Footer "Awards Information" | `/awards` | US3 AS7 |
  | Footer "Sun* Kudos" | `/kudos` | US3 AS7 |
  | Footer "Tieu chuan chung" | `/standards` (placeholder) | US3 AS7 |
  | Profile "Sign out" | Supabase signOut → `/login` | US9 AS2 |
  | Profile "Profile" | No destination (placeholder) | Out of Scope |
  | Profile "Admin Dashboard" | No destination (placeholder, admin only) | Out of Scope |

### Spec Reconciliation Notes

- **APIs are "Predicted"**: All endpoints (`/api/awards`, `/api/events/current`, `/api/notifications/unread`, `/api/users/me`, `/api/kudos/summary`) are predicted status. For MVP, use **static data** for awards and event info, and **Supabase Auth session** for user info. API integration will be a follow-up task.
- **Ceremony date**: Must come from environment variable (`NEXT_PUBLIC_CEREMONY_DATE` in ISO-8601 format). The countdown computes client-side difference. Invalid values fall back to 00/00/00 with `console.warn()`.
- **Header `fixed` → `sticky` migration**: Current Login Header uses `position: fixed` (see `Header.tsx:6`). Design-style.md and TR-004 require `position: sticky`. This changes scrolling behavior — the Login page must be re-tested after the Header upgrade. The `pt-24` compensation padding on Login page content may need adjustment.
- **Profile dropdown (FR-009, US9)**: The spec requires the dropdown to open with menu items (Profile, Sign out, Admin Dashboard for admins). "Sign out" MUST trigger Supabase `signOut()` and redirect to `/login`. "Profile" and "Admin Dashboard" are placeholder links (the actual Profile page and Admin Dashboard are out of scope per spec's Out of Scope section). This means `ProfileButton` needs a working dropdown — not just a trigger.
- **Notification button (FR-008, US8)**: The badge display (red dot) is in scope. The notification panel content is out of scope. The click handler will be a no-op placeholder (no panel opens).
- **Award card data**: Static for MVP. 6 cards with titles, slugs, descriptions, and thumbnail images.
- **Loading & error states for future API integration**: When APIs are connected, the awards section should show 6 skeleton cards during loading, and an error state with retry button on failure. Kudos section should hide gracefully on failure. For MVP with static data, these states are not needed — but the component structure should allow easy addition.
- **Montserrat Alternates**: Already loaded in `layout.tsx` (variable: `--font-montserrat-alternates`). No additional setup needed for footer copyright.

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/2167:9026-homepage-saa/
├── spec.md              # Feature specification (Reviewed)
├── design-style.md      # Design specifications
├── plan.md              # This file
├── assets/
│   └── frame.png        # Design screenshot
└── tasks.md             # Task breakdown (next step)
```

### Source Code (affected areas)

```text
src/
├── app/
│   ├── layout.tsx                    # MODIFY — Add Digital Numbers + SVN-Gotham via next/font/local, keep Montserrat (already there)
│   ├── globals.css                   # MODIFY — Add Homepage design tokens (extend existing @theme inline)
│   ├── page.tsx                      # MODIFY — Replace placeholder with full Homepage content (Server Component)
│   ├── awards/
│   │   └── page.tsx                  # NEW — Placeholder Awards page (navigation target)
│   ├── kudos/
│   │   └── page.tsx                  # NEW — Placeholder Kudos page (navigation target)
│   └── standards/
│       └── page.tsx                  # NEW — Placeholder Standards page (footer nav target)
├── components/
│   ├── common/
│   │   ├── Header.tsx                # MODIFY — Add variant prop; "full" renders logo+nav+notification+lang+profile; "minimal" keeps current Login behavior; migrate fixed → sticky
│   │   ├── Footer.tsx                # MODIFY — Add variant prop; "full" renders logo+nav+copyright; "minimal" keeps current copyright-only behavior
│   │   ├── NavLinks.tsx              # NEW — Navigation links with active state, scroll-to-top on active link click (Client Component)
│   │   ├── NotificationButton.tsx    # NEW — Bell icon (40px visual, 44px hit area on mobile) with red badge dot (Client Component)
│   │   └── ProfileButton.tsx         # NEW — Avatar (40px) with dropdown menu: Profile, Sign out, Admin Dashboard; Sign out calls supabase.signOut() (Client Component)
│   ├── homepage/
│   │   ├── HeroSection.tsx           # NEW — Hero with title, countdown, event info, CTAs (Server Component wrapper)
│   │   ├── Countdown.tsx             # NEW — Live countdown timer, reads NEXT_PUBLIC_CEREMONY_DATE, updates every 60s (Client Component)
│   │   ├── CountdownDigit.tsx        # NEW — Single digit card: gradient bg, gold border, backdrop-blur, Digital Numbers font
│   │   ├── EventInfo.tsx             # NEW — Time, venue, livestream info (Server Component)
│   │   ├── CTAButton.tsx             # NEW — Reusable CTA link button with hover states (uses Next.js Link)
│   │   ├── ContentSection.tsx        # NEW — "Root Further" descriptive paragraph block (Server Component)
│   │   ├── AwardsSection.tsx         # NEW — Section header + 3x2 award grid (Server Component)
│   │   ├── AwardCard.tsx             # NEW — Card: image, title, description (2-line clamp), "Chi tiet" link (Server Component)
│   │   ├── KudosSection.tsx          # NEW — Promotional banner with text, illustration, watermark (Server Component)
│   │   └── WidgetButton.tsx          # NEW — Fixed floating button, bottom-right, gold pill (Client Component)
│   └── icons/
│       ├── BellIcon.tsx              # NEW — Notification bell SVG icon component
│       ├── ArrowRightIcon.tsx        # NEW — Arrow right SVG icon for links/CTAs
│       ├── PenIcon.tsx               # NEW — Pen SVG icon for widget
│       ├── SaaWidgetIcon.tsx         # NEW — SAA SVG icon for widget
│       └── UserIcon.tsx              # NEW — Fallback user/avatar SVG icon
├── libs/
│   ├── i18n/
│   │   ├── vi.json                   # MODIFY — Add Homepage translation keys (nav, countdown, awards, kudos, profile menu, etc.)
│   │   └── en.json                   # MODIFY — Add Homepage translation keys
│   └── constants/
│       └── awards.ts                 # NEW — Static award categories data array (MVP)
├── types/
│   ├── i18n.ts                       # MODIFY — Extend TranslationKeys interface with Homepage keys
│   └── awards.ts                     # NEW — AwardCategory interface (name, slug, description, thumbnailPath)
└── public/
    ├── images/
    │   ├── awards/                   # NEW — Award thumbnail images (6 images from Figma)
    │   │   ├── top-talent.png
    │   │   ├── top-project.png
    │   │   ├── top-project-leader.png
    │   │   ├── best-manager.png
    │   │   ├── signature-2025-creator.png
    │   │   └── mvp.png
    │   └── kudos-illustration.png    # NEW — Kudos section illustration from Figma
    └── fonts/
        ├── digital-numbers.woff2     # NEW — Custom countdown digit font
        └── svn-gotham.woff2          # NEW — Custom KUDOS watermark font (or use fallback if unavailable)
```

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next/font/google` (built-in) | - | Montserrat + Montserrat Alternates (already configured) |
| `next/font/local` (built-in) | - | Digital Numbers + SVN-Gotham (self-hosted woff2) |
| `next/image` (built-in) | - | Optimized image components (TR-003) |
| `next/link` (built-in) | - | Client-side navigation (TR-007) |

> No new production dependencies needed. All fonts self-hosted or via Google Fonts.

---

## Implementation Strategy

### Phase 0: Asset Preparation & Foundation

1. **Download UI assets from Figma** using `get_media_files`:
   - 6 award category thumbnail images → `public/images/awards/`
   - Kudos illustration → `public/images/kudos-illustration.png`
   - SAA logo for footer (69x64px variant — check if same as header logo or different asset)
2. **Obtain custom fonts**:
   - "Digital Numbers" → `public/fonts/digital-numbers.woff2`
   - "SVN-Gotham" → `public/fonts/svn-gotham.woff2` (if unavailable, define fallback: `font-family: 'Gotham', 'Arial Black', sans-serif`)
3. **Register custom fonts in `layout.tsx`** via `next/font/local`:
   ```ts
   import localFont from "next/font/local";
   const digitalNumbers = localFont({ src: "../../public/fonts/digital-numbers.woff2", variable: "--font-digital-numbers" });
   ```
4. **Add Homepage design tokens** to `globals.css` `@theme inline`:
   - Colors: `--color-accent-gold: #FFEA9E`, `--color-accent-gold-10: rgba(255,234,158,0.10)`, `--color-header-bg: rgba(16,20,23,0.80)`, `--color-border-gold: #998C5F`, `--color-divider: #2E3940`, `--color-notification-red: #D4271D`, `--color-glow-gold: #FAE287`, `--color-kudos-watermark: #DBD1C1`, `--color-kudos-bg: #0F0F0F`
   - Shadows: `--shadow-gold-glow: 0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287`
   - Fonts: `--font-digital-numbers`, `--font-svn-gotham`
5. **Add environment variable**: `NEXT_PUBLIC_CEREMONY_DATE` (ISO-8601) to `.env.example` and `.env`
6. **Extend i18n dictionaries** (`vi.json`, `en.json`) with all Homepage text keys:
   - Navigation: `navAboutSAA`, `navAwardsInfo`, `navSunKudos`, `navTieuChuan`
   - Hero: `heroTitle`, `comingSoon`, `countdownDays`, `countdownHours`, `countdownMinutes`
   - Event: `eventTime`, `eventVenue`, `eventLivestream`
   - CTA: `ctaAboutAwards`, `ctaAboutKudos`
   - Content: `contentParagraph`
   - Awards: `awardsLabel`, `awardsTitle`, `awardsDescription`, `awardDetail`
   - Kudos: `kudosLabel`, `kudosTitle`, `kudosDescription`, `kudosDetail`
   - Profile menu: `profileMenuProfile`, `profileMenuSignOut`, `profileMenuAdminDashboard`
   - Accessibility: `notificationLabel` ("Notifications"), `widgetQuickActions` ("Quick actions")
   - Metadata: `homePageTitle` ("SAA 2025 — ROOT FURTHER")
   - Footer: `footerCopyright` (already exists)
7. **Extend `TranslationKeys`** type in `src/types/i18n.ts` with all new keys
8. **Compress hero background**: Convert `hero-bg.jpg` (9.5MB) to WebP, target < 500KB. Use `next/image` with `sizes` and responsive srcSet.

### Phase 1: Shared Component Upgrades (US3 — Navigation, US7 — Language, US8 — Notifications, US9 — Profile)

The Header and Footer are shared INSTANCE components used across all pages. Upgrading them first unblocks all subsequent phases.

1. **Upgrade `Header.tsx`**:
   - Add `variant` prop: `"minimal"` (Login) | `"full"` (Homepage+)
   - **`"full"` variant** renders three groups in a flex row:
     - Left: Logo (52x48, `<Link href="/">`) + NavLinks (gap: 16px)  — with gap: 64px between logo and nav
     - Right: NotificationButton + LanguageSelector + ProfileButton (gap: 24px)
   - **`"minimal"` variant**: Logo + children slot (preserves current Login behavior)
   - **Migrate `position: fixed` → `position: sticky`** with `top: 0; z-index: 50`
   - Background: `rgba(16,20,23,0.80)` with `backdrop-filter: blur(10px)` (per design-style.md — note: current Login uses `#0B0F12/80%`, update to `#101417/80%`)
   - Height: 80px; padding: `12px 144px` (desktop), `12px 40px` (tablet), `12px 16px` (mobile)
   - **Login page impact**: Migrating from `fixed` to `sticky` changes layout behavior: `fixed` removes the header from document flow (hero renders behind it), while `sticky` keeps the header in flow (hero starts below it). The Login page's hero intentionally goes behind the header for the full-bleed effect. **Fix**: Add negative margin-top (`-mt-20` or `mt-[-80px]`) on Login's `<main>` element to pull the hero content back behind the sticky header. Alternatively, if Login's wrapper uses `relative` + full-screen hero, adjust the hero to use `min-h-screen` including the header height. Re-test Login layout visually at all breakpoints after the change.
   - **Logo click**: When on homepage (`/`), `window.scrollTo({ top: 0, behavior: 'smooth' })`. Otherwise navigate to `/`.
   - **ARIA**: Use semantic `<header>` element (already) with `<nav>` wrapper around NavLinks.

2. **Create `NavLinks.tsx`** (Client Component — `"use client"`):
   - Renders 3 navigation links: "About SAA 2025" → `/`, "Awards Information" → `/awards`, "Sun* Kudos" → `/kudos`
   - Uses `usePathname()` to determine active link
   - **States** (per design-style.md A1.2-A1.5):
     - Normal: `color: #FFFFFF`, `background: transparent`, `border-bottom: none`
     - Hover: `background: rgba(255,234,158,0.10)`, `color: #FFEA9E`
     - Selected: `color: #FFEA9E`, `border-bottom: 1px solid #FFEA9E`
     - Focus: `outline: 2px solid #FFEA9E`, `outline-offset: 2px`
   - **Scroll-to-top (US3 AS5)**: If user clicks the already-active link, call `window.scrollTo({ top: 0, behavior: 'smooth' })` and prevent default navigation.
   - All links use Next.js `<Link>` component (TR-007)
   - Font: Montserrat 16px/700, letter-spacing 0.15px
   - Transition: `background-color, color 150ms ease-in-out`

3. **Create `NotificationButton.tsx`** (Client Component):
   - Bell icon (24x24 in 40x40 container), with `min-w-11 min-h-11` on mobile for 44px touch target
   - Red badge dot: 8px circle, `#D4271D`, `border-radius: 100px`, positioned top-right
   - Accepts `hasUnread: boolean` prop — badge shown when true, hidden when false
   - Click handler: no-op placeholder (notification panel is out of scope per spec's Out of Scope)
   - `aria-label="Notifications"` (or localized)

4. **Create `ProfileButton.tsx`** (Client Component):
   - Avatar container: 40x40, `border: 1px solid #998C5F`, `border-radius: 4px`, with `min-w-11 min-h-11` on mobile for 44px touch target
   - Accepts `avatarUrl?: string`, `userName: string`, `userRole?: 'employee' | 'admin'`
   - Displays user avatar image or `UserIcon` fallback
   - **Dropdown menu** (per FR-009, US9):
     - Opens on click, closes on click outside or Escape
     - Menu items: "Profile" (placeholder link), "Sign out" (triggers `supabase.auth.signOut()` then `router.push('/login')`), "Admin Dashboard" (placeholder link, visible only for admin role)
     - Dropdown styled: dark bg `#0B0F12`, border `#2E3940`, same pattern as LanguageSelector dropdown
   - Keyboard accessible: `aria-haspopup="menu"`, `aria-expanded`, arrow key navigation

5. **Upgrade `Footer.tsx`**:
   - Add `variant` prop: `"minimal"` (Login) | `"full"` (Homepage+)
   - **`"full"` variant**: Three-part flex row, `justify-content: space-between`, `align-items: center`
     - Left: Logo (69x64) — `<Link href="/">`
     - Center: Nav links (gap: 48px): "About SAA 2025" `/`, "Awards Information" `/awards`, "Sun* Kudos" `/kudos`, "Tieu chuan chung" `/standards`
     - Right: Copyright text "Ban quyen thuoc ve Sun* (c) 2025" in Montserrat Alternates 16px/700
   - Footer nav link states (per design-style.md):
     - Normal: `color: #FFFFFF`, `background: transparent`
     - Hover: `background: rgba(255,234,158,0.10)`, `color: #FFEA9E`
     - Focus: `outline: 2px solid #FFEA9E`, `outline-offset: 2px`
   - **`"minimal"` variant**: Copyright only, **retains `position: absolute; bottom: 0`** (current Login behavior — pinned to bottom of relative container)
   - **`"full"` variant positioning**: Remove `position: absolute; bottom: 0` — use normal document flow (`position: static`). The Homepage is scrollable, so the footer must sit at the natural end of the page content, not be pinned.
   - Padding: `40px 90px`, `border-top: 1px solid #2E3940`
   - Responsive: stack vertically on mobile, center-aligned
   - **ARIA**: Use semantic `<footer>` element with `<nav>` wrapper around footer links

6. **Create new icon components** (`BellIcon`, `ArrowRightIcon`, `PenIcon`, `SaaWidgetIcon`, `UserIcon`):
   - Follow existing `GoogleIcon.tsx` pattern: accept `className` prop, use `aria-hidden="true"`, inline SVG
   - Sizes per design-style.md: BellIcon 24x24, ArrowRightIcon 16x16, PenIcon 24x24, SaaWidgetIcon 24x24, UserIcon 24x24

### Phase 2: Hero Section (US1 — View Homepage, US6 — CTA Buttons)

1. **Create `HeroSection.tsx`** (Server Component wrapper):
   - "ROOT FURTHER" title: Montserrat 57px/700, color `#FFEA9E`, letter-spacing -0.25px
   - Contains: Title, `<Countdown>`, `<EventInfo>`, CTA buttons group
   - Layout: `flex flex-col gap-10` (40px), `align-items: flex-start`
   - The hero section sits inside the main content area (z-index higher than keyvisual background)

2. **Create `Countdown.tsx`** (Client Component — `"use client"`):
   - Reads `process.env.NEXT_PUBLIC_CEREMONY_DATE` at component level
   - **Initialization**: Parse ISO-8601 string → target `Date`. If missing or invalid, set `isExpired = true` and log `console.warn('NEXT_PUBLIC_CEREMONY_DATE is missing or invalid, countdown disabled')`
   - **Timer logic**: Calculate `days = Math.floor(diff / 86400000)`, `hours = Math.floor((diff % 86400000) / 3600000)`, `minutes = Math.floor((diff % 3600000) / 60000)`. Pad to 2 digits.
   - **Interval**: `setInterval` every 60_000ms. Clean up on unmount.
   - **Expired state**: When `diff <= 0`, set `isExpired = true`, clear interval, display 00/00/00, hide "Coming soon" label.
   - "Coming soon" label: Montserrat 24px/700, white. Hidden when `isExpired`.
   - Timer row: 3 `<CountdownDigit>` groups (Days, Hours, Minutes) with `gap: 40px`

3. **Create `CountdownDigit.tsx`** (presentational):
   - Container for a single time unit (e.g., "23" + "DAYS")
   - Each digit in its own card: `51.2px x 81.92px`
   - Card background: `linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)`
   - Card border: `0.5px solid #FFEA9E`
   - Card backdrop-filter: `blur(16.64px)`
   - Digit font: Digital Numbers 49.15px/400, color `#00101A`
   - Gap between digit cards: 14px
   - Label below: Montserrat 24px/700, color `#FFEA9E`

4. **Create `EventInfo.tsx`** (Server Component):
   - Three info items in a flex row, gap: 60px
   - Time: "18h30" (16px/700, white)
   - Venue: "Nha hat nghe thuat quan doi" (16px/700, white)
   - Livestream: "Tuong thuat truc tiep tai Group Facebook Sun* Family" (16px/700, white)
   - Responsive: `flex-direction: column` on mobile, gap: 16px

5. **Create `CTAButton.tsx`** (uses `<Link>`):
   - Accepts `href`, `children`, `icon?` props
   - Size: `276px x 60px`, padding `16px 24px`, `border-radius: 8px`
   - Font: Montserrat 24px/700
   - Icon + text gap: 8px; group gap between buttons: 40px
   - **States** (per design-style.md B3):
     - Normal: `background: transparent`, `border: 1px solid #998C5F`, `color: #FFFFFF`
     - Hover: `background: #FFEA9E`, `color: #00101A`
     - Active: `background: #E8D48E`, `color: #00101A`
     - Focus: `outline: 2px solid #FFEA9E`, `outline-offset: 2px`
   - Transition: `background-color, color 200ms ease-in-out`
   - Responsive: stack vertically on mobile, `width: 100%`

### Phase 3: Content Section (US1)

1. **Create `ContentSection.tsx`** (Server Component):
   - "Root Further" descriptive paragraph
   - Container: max-width 1152px, padding `104px 120px`, `border-radius: 8px`, `background: rgba(255,255,255,0.05)`
   - Text: Montserrat 24px/700, `text-align: justify`, color white
   - Responsive: padding `40px 24px` on mobile, `60px 40px` on tablet

### Phase 4: Awards Section (US2 — Browse Awards)

1. **Create `AwardsSection.tsx`** (Server Component):
   - Section header (`flex col, gap: 32px`):
     - Label: "Sun* annual awards 2025" — Montserrat 24px/700, gold
     - Title: "He thong giai thuong" — Montserrat 57px/700, gold, letter-spacing -0.25px
     - Description text — Montserrat 16px/700, white
   - Gap between header and grid: 80px
   - Imports award data from `@/libs/constants/awards`

2. **Create `AwardCard.tsx`** (Server Component):
   - Card: `336px` wide (on desktop), `flex flex-col, gap: 24px`
   - **Image** (C2.x.1): `336 x 336px`, `border: 0.955px solid #FFEA9E`, `box-shadow: 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287`, Next.js `<Image>` with proper `alt` text
   - **Title** (C2.x.2): Montserrat 24px/400, color `#FFEA9E`
   - **Description** (C2.x.3): Montserrat 16px/400, color `#FFFFFF`, letter-spacing 0.5px, `line-clamp-2` for 2-line truncation with ellipsis. **If description is empty/null, hide this element entirely** (US2 AS5).
   - **"Chi tiet" link** (C2.x.4): Montserrat 16px/500, color `#FFEA9E`, letter-spacing 0.15px, with `<ArrowRightIcon>`. Link states: hover → underline, focus → 2px gold outline.
   - **Entire card clickable**: Wrap image, title, and "Chi tiet" in `<Link href="/awards#{slug}">` elements (TR-007)
   - **Card hover state**: `translateY(-4px)`, `box-shadow: 0 4px 8px rgba(0,0,0,0.3), 0 0 12px #FAE287`. Transition: `transform, box-shadow 200ms ease-out`.
   - **Focus-within**: `outline: 2px solid #FFEA9E, outline-offset: 4px`
   - Responsive: `width: 100%` on mobile, fill container

3. **Create `src/libs/constants/awards.ts`**: Static data array with 6 `AwardCategory` objects:
   ```ts
   export const AWARDS: AwardCategory[] = [
     { name: "Top Talent", slug: "top-talent", description: "Vinh danh top ca nhan xuat sac...", thumbnailPath: "/images/awards/top-talent.png" },
     // ...
   ];
   ```

4. **Create `src/types/awards.ts`**:
   ```ts
   export interface AwardCategory {
     name: string;
     slug: string;
     description: string;
     thumbnailPath: string;
   }
   ```

5. **Award grid layout** (C2):
   - Desktop: `flex flex-col`, row-gap 80px. Each row: `flex flex-row`, `justify-content: space-between`, 3 cards per row.
   - Tablet: 2-column grid
   - Mobile: single column, full-width cards

### Phase 5: Kudos Section (US4)

1. **Create `KudosSection.tsx`** (Server Component):
   - Container: `1224px x 500px` (desktop), `flex flex-col`, centered
   - Two-column layout:
     - **Left (D2)**: width 457px, `flex col, gap: 24px`
       - "Phong trao ghi nhan" label: Montserrat 24px/700, white
       - "Sun* Kudos" title: Montserrat 57px/700, color `#FFEA9E`, letter-spacing -0.25px
       - Description: Montserrat 16px/700, letter-spacing 0.5px, `text-align: justify`, white
       - "Chi tiet" button (D2.1): `padding: 16px`, `border-radius: 4px`, `border: 1px solid #998C5F`, `background: rgba(255,234,158,0.10)`, font Montserrat 16px/700, color `#FFEA9E`. Links to `/kudos` via `<Link>`. Hover: bg gold/20%, border gold. Focus: 2px gold outline.
     - **Right**: Illustration image from Figma + "KUDOS" watermark text (SVN-Gotham 96.16px/400, color `#DBD1C1`, letter-spacing -13%)
   - Responsive: stack vertically on mobile, hide watermark or reduce size

### Phase 6: Widget Button (US5)

1. **Create `WidgetButton.tsx`** (Client Component — `"use client"`):
   - `position: fixed`, `bottom: 24px`, `right: 24px`
   - Size: `106px x 64px`, `border-radius: 100px` (pill shape), `background: #FFEA9E`
   - `box-shadow: 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287`
   - Contents: `<PenIcon>` + "/" text + `<SaaWidgetIcon>` — icon color `#00101A`
   - Hover: `transform: scale(1.05)`, transition 150ms ease-in-out
   - Focus: `outline: 2px solid #00101A`, `outline-offset: 2px`
   - Click: no-op placeholder for MVP (quick action menu content is out of scope)
   - `aria-label="Quick actions"` (or localized)
   - `z-index` above main content but below modals

### Phase 7: Page Assembly & Polish

1. **Update `src/app/page.tsx`**:
   - Server Component — check auth (existing `createClient` + `getUser()` pattern)
   - Fetch user data for profile button (avatar URL, role)
   - Pass user data and translations to components
   - **Page structure** (per design-style.md layout):
     ```
     <div> (page wrapper, bg: #00101A, min-h-screen)
       <Header variant="full" ... />
       <div> (keyvisual: absolute, 1512x1392, z-1, hero-bg.jpg + gradient overlay)
       <main> (content: relative, z-2, flex col, center, px:144, py:96, gap:120)
         <HeroSection />
         <ContentSection />
         <AwardsSection />
         <KudosSection />
       </main>
       <Footer variant="full" ... />
       <WidgetButton />
     </div>
     ```
   - **Keyvisual gradient overlay**: `linear-gradient(12deg, #00101A 23.7%, rgba(0,18,29,0.46) 38.34%, rgba(0,19,32,0) 48.92%)` — different from Login gradients
   - Set metadata: `title: translations.homePageTitle` (i18n key `homePageTitle`, default "SAA 2025 — ROOT FURTHER")
   - **ARIA landmarks**: `<header>` (banner), `<main>` (main), `<footer>` (contentinfo), `<nav>` inside header and footer

2. **Create placeholder pages** (minimal):
   - `src/app/awards/page.tsx`: Server Component, auth check, render "Awards Information — Coming Soon" with Header/Footer full variant
   - `src/app/kudos/page.tsx`: Server Component, auth check, render "Sun* Kudos — Coming Soon" with Header/Footer full variant
   - `src/app/standards/page.tsx`: Server Component, auth check, render "Tieu chuan chung — Coming Soon" with Header/Footer full variant (linked from Footer nav)

3. **Update Login page** after Header migration:
   - Verify Login still works with `Header variant="minimal"` + `sticky`
   - Add negative margin-top (`-mt-20`) on Login's `<main>` to restore hero-behind-header effect (see Phase 1, step 1 for details)
   - Verify Footer `variant="minimal"` retains `absolute bottom-0` positioning
   - Run Login page tests and visual check at all breakpoints

4. **Responsive testing**: Verify all breakpoints (320px, 768px, 1024px, 1512px)
5. **Accessibility audit**:
   - Tab order: Header → Main content → Footer; skip-to-content link optional
   - Focus indicators: all interactive elements have 2px gold outline
   - ARIA landmarks: `<header>`, `<main>`, `<footer>`, `<nav>` regions
   - Alt text: all images have descriptive alt text (award thumbnails, logos)
   - Color contrast: gold `#FFEA9E` on dark `#00101A` passes WCAG AA (4.5:1)
   - Touch targets: >= 44x44px on mobile
6. **Performance check**:
   - LCP < 2s (SC-001) — hero image optimization critical
   - Minimal client-side JS: only Countdown, WidgetButton, ProfileButton, NavLinks, NotificationButton
   - Image optimization: all images via `<Image>` with responsive `sizes`

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: Header nav links active state, Countdown timer logic, Award card click navigation, ProfileButton sign-out flow
- [x] **External dependencies**: Supabase Auth (mock for session + signOut), ceremony date env var
- [x] **User workflows**: Homepage load → browse awards → click detail, countdown behavior, sign out

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Countdown timer calculation and update, nav link active state, award card hover/click, profile dropdown sign-out |
| App ↔ External API | No (MVP) | Static data for awards; no API calls in MVP |
| App ↔ Data Layer | No (MVP) | No database access beyond auth |
| Cross-platform | Yes | Responsive layout on mobile/tablet/desktop |

### Test Environment

- **Environment type**: Local (Vitest + happy-dom)
- **Test data strategy**: Static award data fixtures, mocked `Date.now()` for countdown, mocked Supabase session
- **Isolation approach**: Fresh state per test, mocked env vars (`vi.stubEnv`)

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase Auth (`getUser`, `signOut`) | Mock | Avoid external dependency; test auth redirect + sign-out logic |
| Date/Time (`Date.now()`) | Mock (`vi.useFakeTimers`) | Deterministic countdown testing |
| `next/navigation` | Mock | `usePathname()` for NavLinks, `useRouter()` for ProfileButton sign-out |
| Environment variables | Mock (`vi.stubEnv`) | Test missing/invalid/valid ceremony date scenarios |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Homepage renders all sections (hero, content, awards, kudos, widget)
   - [x] Countdown displays correct remaining time from env var
   - [x] Countdown digits are zero-padded (e.g., "05" not "5")
   - [x] All 6 award cards render with correct data (name, description, image)
   - [x] Award card click navigates to `/awards#{slug}`
   - [x] CTA "ABOUT AWARDS" navigates to `/awards`
   - [x] CTA "ABOUT KUDOS" navigates to `/kudos`
   - [x] Header shows active state for "About SAA 2025" when on `/`
   - [x] Footer renders all 4 navigation links + copyright
   - [x] Profile dropdown opens and shows menu items
   - [x] Sign out triggers `supabase.signOut()` and redirects to `/login`
   - [x] Widget button renders in fixed bottom-right position

2. **Error Handling**
   - [x] Missing ceremony date env var → countdown shows 00/00/00, no "Coming soon", `console.warn` logged
   - [x] Invalid ceremony date format → countdown shows 00/00/00, no crash, `console.warn` logged
   - [x] Unauthenticated user → redirect to `/login` (middleware)

3. **Edge Cases**
   - [x] Countdown reaches zero → hides "Coming soon", shows 00/00/00, clears interval
   - [x] Award card with empty description → description area hidden, layout adjusts
   - [x] Extremely narrow viewport (< 320px) → no horizontal overflow
   - [x] Countdown timer updates every 60 seconds (test with fake timers)
   - [x] Click active nav link → scrolls to top instead of navigating
   - [x] Logo click on homepage → scrolls to top
   - [x] No unread notifications → bell icon without badge dot

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Countdown timer logic (calculation, update, edge cases) | 90%+ | High |
| Component rendering (all sections render correctly) | 80%+ | High |
| Navigation (links, active state, scroll-to-top) | 80%+ | High |
| Profile dropdown (open/close, sign-out, role-based menu) | 85%+ | High |
| i18n (translations applied) | 75%+ | Medium |
| Responsive layout | Manual testing | Medium |

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Custom fonts (Digital Numbers, SVN-Gotham) unavailable | Medium | Medium | Use CSS fallback: Digital Numbers → `'Courier New', monospace` with letter-spacing; SVN-Gotham → `'Arial Black', sans-serif`. Document in code comments. |
| Hero background image too large (current 9.5MB) | High | High | Compress to WebP < 500KB in Phase 0. Use `next/image` with `sizes="100vw"` and `priority`. Serve different sizes per viewport. |
| Header `fixed → sticky` migration breaks Login page | Medium | High | Test Login layout immediately after Header changes in Phase 1. Adjust Login content padding if needed. Run existing Login tests. |
| Award card images not available from Figma | Medium | Medium | Create colored SVG placeholders (336x336, dark bg with gold text of award name). Replace when actual assets arrive. |
| Countdown accuracy across timezones | Low | Medium | ISO-8601 includes timezone offset. `new Date(isoString)` handles this correctly in all browsers. Test with UTC and local times. |
| Cloudflare Workers edge runtime compatibility | Low | High | All dynamic logic (countdown, dropdowns) is client-side. Server Components render static content. Deploy to Workers staging early in Phase 7. |
| ProfileButton sign-out fails silently | Low | Medium | Show error toast/message if `signOut()` returns error. Test sign-out flow in integration tests. |

### Estimated Complexity

- **Frontend**: High (14+ new/modified components, responsive, interactive countdown, profile dropdown with sign-out, upgraded shared components, custom fonts)
- **Backend**: Low (no new API endpoints for MVP, static data, only auth signOut call)
- **Testing**: Medium (countdown timer mocking, component render tests, navigation tests, sign-out flow)

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved (status: Reviewed)
- [x] `design-style.md` complete
- [x] Montserrat + Montserrat Alternates fonts configured (`layout.tsx`)
- [x] Supabase Auth middleware configured (`src/middleware.ts`)
- [x] i18n infrastructure exists (`src/libs/i18n/`)
- [ ] Figma assets downloaded (Phase 0)
- [ ] Custom fonts obtained — Digital Numbers, SVN-Gotham (Phase 0)
- [ ] Hero background image compressed (Phase 0)
- [ ] `NEXT_PUBLIC_CEREMONY_DATE` env var configured (Phase 0)
- [ ] Vitest configured (Phase 0, if not done from Login plan)

### External Dependencies

- Figma file access for asset downloads (fileKey: `9ypp4enmFmdK3YAFJLIu6C`)
- Custom font files ("Digital Numbers" woff2, optionally "SVN-Gotham" woff2)
- Supabase project running (for auth session + signOut — existing)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate detailed task breakdown
2. **Review** tasks for parallelization opportunities (e.g., icons can be built in parallel with sections, Countdown can be developed in parallel with Awards)
3. **Begin** Phase 0 (asset preparation + design tokens + i18n + hero image compression)
4. **Follow** TDD cycle for each component (Red → Green → Refactor)

---

## Notes

- The Header and Footer upgrades are the most critical path items — they affect both the Login page (regression risk) and the Homepage. The `variant` prop pattern ensures backward compatibility.
- The hero background image (`hero-bg.jpg`) is currently 9.5MB — this MUST be compressed before production use. Target WebP at < 500KB.
- The countdown uses `NEXT_PUBLIC_` prefix because it's computed client-side. The ceremony date is not a secret — it's publicly displayed on the page.
- Award card data is static for MVP. The plan structures it as a constants file (`src/libs/constants/awards.ts`) so it can be easily swapped for API data later without changing component interfaces.
- Navigation target pages (`/awards`, `/kudos`, `/standards`) will be minimal placeholder pages. Their full implementation is out of scope for this feature.
- The "Digital Numbers" font may need to be sourced from a CDN or converted from TTF/OTF. Ensure WOFF2 format for optimal performance.
- The widget button's quick action menu content is out of scope — only the trigger button is implemented.
- The notification panel content and list are out of scope — only the bell icon with badge indicator is implemented. Click is a no-op.
- The profile dropdown IS in scope (FR-009) — it must open with "Profile", "Sign out", and "Admin Dashboard" (admin only) menu items. "Sign out" must work. Other items are placeholder links.
- The hero gradient for Homepage (`12deg, #00101A 23.7%...`) is **different** from the Login page gradients (`90deg` and `0deg`). The HeroSection must use the Homepage-specific gradient.
- Mobile hamburger menu: design-style.md responsive section recommends "hamburger menu replaces nav links" on mobile but no Figma frame exists. Defer to implementation — at minimum, hide nav links on mobile and rely on footer navigation. If a hamburger is built, keep it simple (toggle visibility of nav links).
