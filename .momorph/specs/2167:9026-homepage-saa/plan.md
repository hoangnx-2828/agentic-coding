# Implementation Plan: Homepage SAA

**Frame**: `2167:9026-homepage-saa`
**Date**: 2026-03-04
**Spec**: `specs/2167:9026-homepage-saa/spec.md`

---

## Summary

Implement the Homepage SAA — the main landing page for Sun* Annual Awards 2025. The page features a hero section with a live countdown timer, a 3x2 grid of award category cards linking to the Awards Information page, a Kudos promotional section, and a floating quick-action widget. The Header must be upgraded from its current Login-only version to a full navigation bar with nav links (active state), notification bell, language selector, and profile button. The Footer must be expanded with logo and navigation links. Implementation leverages existing Supabase Auth, i18n infrastructure, and TailwindCSS v4 design tokens from the Login feature.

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

- [x] Follows project coding conventions (PascalCase components, camelCase utils, TypeScript strict)
- [x] Uses approved libraries and patterns (Supabase Auth, @supabase/ssr, TailwindCSS v4, Next.js Image/Link)
- [x] Adheres to folder structure guidelines (`src/app/`, `src/components/`, `src/libs/`, `src/hooks/`, `src/types/`)
- [x] Meets security requirements (server-side auth verification, env var for secrets, no hardcoded ceremony date)
- [x] Follows testing standards (TDD cycle, unit + integration tests planned)

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| Custom font "Digital Numbers" for countdown | Design requires specific digit font — not available via Google Fonts | Using Montserrat digits — doesn't match design; using CSS `@font-face` with self-hosted woff2 file |
| Custom font "SVN-Gotham" for KUDOS watermark | Design requires specific watermark font | Approximating with a Google Font (e.g., Gotham-like alternative) — acceptable if SVN-Gotham unavailable |
| No test framework fully configured yet | Login plan identified Vitest setup as Phase 0; may or may not be done | Proceeding with Vitest setup as part of this plan's Phase 0 if not already configured |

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
  - **Server Component**: `AwardGrid`, `AwardCard`, `KudosSection`, `ContentSection`, `HeroSection` — static content
  - **Client Component**: `Countdown` — real-time timer with `setInterval`
  - **Client Component**: `WidgetButton` — toggle quick action menu
  - **Client Component**: `NotificationButton` — dropdown toggle
  - **Client Component**: `ProfileButton` — dropdown toggle
  - **Client Component**: `LanguageSelector` — already exists, reuse
  - **Client Component**: `NavLinks` — active state tracking via `usePathname()`

### Integration Points

- **Existing Services**: `src/libs/supabase/server.ts` (user session), `src/libs/i18n/` (translations), `src/middleware.ts` (auth guard)
- **Shared Components to Upgrade**: `Header.tsx` (add nav links, notification, profile), `Footer.tsx` (add logo, nav links)
- **Shared Components to Reuse**: `LanguageSelector.tsx`, icon pattern from `src/components/icons/`
- **Navigation Targets (from SCREENFLOW.md)**:
  - "About SAA 2025" → `/` (current page)
  - "Awards Information" → `/awards` (future page, placeholder route)
  - "Sun* Kudos" → `/kudos` (future page, placeholder route)
  - Award card click → `/awards#top-talent`, `/awards#top-project`, etc.
  - "ABOUT AWARDS" CTA → `/awards`
  - "ABOUT KUDOS" CTA → `/kudos`
  - Kudos "Chi tiet" → `/kudos`
  - Widget button → Opens quick action menu (in-page)
  - Logo → `/` (scroll to top if on homepage)
  - "Tieu chuan chung" (footer) → `/standards` (future page, placeholder route)

### Spec Reconciliation Notes

- **APIs are "Predicted"**: All endpoints (`/api/awards`, `/api/events/current`, `/api/notifications/unread`, `/api/users/me`, `/api/kudos/summary`) are predicted status. For MVP, use **static data** for awards and event info, and **Supabase Auth session** for user info. API integration will be a follow-up task.
- **Ceremony date**: Must come from environment variable (`NEXT_PUBLIC_CEREMONY_DATE` in ISO-8601 format). The countdown computes client-side difference.
- **Header is an INSTANCE component**: The current Login Header is minimal. Must be redesigned as a shared layout component that renders differently based on the current page (Login: minimal, Homepage+: full navigation).
- **Footer is an INSTANCE component**: Similarly, the Login Footer is minimal. Must support different configurations.
- **Award card data**: Static for MVP. 6 cards with titles, slugs, descriptions, and placeholder thumbnail images.
- **Notification badge**: Mock for MVP (no real notification API yet). Show/hide based on a flag.
- **Profile dropdown**: Render user avatar from Supabase session; dropdown functionality is out of scope (only trigger button in scope per spec).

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
│   ├── layout.tsx                    # MODIFY — Add Digital Numbers font, update body styles
│   ├── globals.css                   # MODIFY — Add Homepage design tokens (extend existing)
│   ├── page.tsx                      # MODIFY — Replace placeholder with full Homepage content
│   ├── awards/
│   │   └── page.tsx                  # NEW — Placeholder Awards page (navigation target)
│   └── kudos/
│       └── page.tsx                  # NEW — Placeholder Kudos page (navigation target)
├── components/
│   ├── common/
│   │   ├── Header.tsx                # MODIFY — Full navigation variant (logo, nav links, notification, lang, profile)
│   │   ├── Footer.tsx                # MODIFY — Full variant (logo, nav links, copyright)
│   │   ├── NavLinks.tsx              # NEW — Navigation links with active state (Client Component)
│   │   ├── NotificationButton.tsx    # NEW — Bell icon with badge (Client Component)
│   │   └── ProfileButton.tsx         # NEW — Avatar with dropdown trigger (Client Component)
│   ├── homepage/
│   │   ├── HeroSection.tsx           # NEW — Hero with title, countdown, event info, CTAs
│   │   ├── Countdown.tsx             # NEW — Live countdown timer (Client Component)
│   │   ├── CountdownDigit.tsx        # NEW — Single digit card with gradient + blur
│   │   ├── EventInfo.tsx             # NEW — Time, venue, livestream info
│   │   ├── CTAButton.tsx             # NEW — Reusable CTA button (ABOUT AWARDS / ABOUT KUDOS)
│   │   ├── ContentSection.tsx        # NEW — "Root Further" descriptive paragraph
│   │   ├── AwardsSection.tsx         # NEW — Awards section wrapper (header + grid)
│   │   ├── AwardCard.tsx             # NEW — Individual award card
│   │   ├── KudosSection.tsx          # NEW — Kudos promotional banner
│   │   └── WidgetButton.tsx          # NEW — Floating action button (Client Component)
│   └── icons/
│       ├── BellIcon.tsx              # NEW — Notification bell icon
│       ├── ArrowRightIcon.tsx        # NEW — Arrow right icon for links/CTAs
│       ├── PenIcon.tsx               # NEW — Pen icon for widget
│       ├── SaaWidgetIcon.tsx         # NEW — SAA icon for widget
│       └── UserIcon.tsx              # NEW — Fallback user/avatar icon
├── libs/
│   ├── i18n/
│   │   ├── vi.json                   # MODIFY — Add Homepage translation keys
│   │   └── en.json                   # MODIFY — Add Homepage translation keys
│   └── constants/
│       └── awards.ts                 # NEW — Static award categories data (MVP)
├── types/
│   ├── i18n.ts                       # MODIFY — Add Homepage translation key types
│   └── awards.ts                     # NEW — Award type definitions
└── public/
    ├── images/
    │   ├── awards/                   # NEW — Award thumbnail images (6 images from Figma)
    │   │   ├── top-talent.png
    │   │   ├── top-project.png
    │   │   ├── top-project-leader.png
    │   │   ├── best-manager.png
    │   │   ├── signature-2025-creator.png
    │   │   └── mvp.png
    │   └── kudos-illustration.png    # NEW — Kudos section illustration
    └── fonts/
        └── digital-numbers.woff2     # NEW — Custom countdown font
```

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next/font` (built-in) | - | Montserrat fonts (already configured) |
| `next/image` (built-in) | - | Optimized image components |
| `next/link` (built-in) | - | Client-side navigation |

> No new production dependencies needed. Custom fonts (Digital Numbers, SVN-Gotham) will be self-hosted as woff2 files loaded via CSS `@font-face` or `next/font/local`.

---

## Implementation Strategy

### Phase 0: Asset Preparation & Foundation

1. **Download UI assets from Figma** using `get_media_files`:
   - 6 award category thumbnail images → `public/images/awards/`
   - Kudos illustration → `public/images/kudos-illustration.png`
   - SAA logo for footer (69x64px variant if different from header logo)
2. **Obtain custom fonts**:
   - "Digital Numbers" → `public/fonts/digital-numbers.woff2`
   - "SVN-Gotham" → `public/fonts/svn-gotham.woff2` (or use fallback)
3. **Add Homepage design tokens** to `globals.css`:
   - Extend `@theme inline` with colors: `--color-accent-gold`, `--color-accent-gold-10`, `--color-border-gold`, `--color-divider`, `--color-notification-red`, `--color-glow-gold`, `--color-kudos-watermark`
   - Add gradients, shadows, and spacing tokens
   - Register `@font-face` for Digital Numbers
4. **Add environment variable**: `NEXT_PUBLIC_CEREMONY_DATE` (ISO-8601) to `.env.example` and `.env`
5. **Extend i18n dictionaries** (`vi.json`, `en.json`) with all Homepage text keys
6. **Extend `TranslationKeys`** type with new keys

### Phase 1: Shared Component Upgrades (US3 — Navigation)

The Header and Footer are shared layout components used across all pages. Upgrading them first unblocks all subsequent phases.

1. **Upgrade `Header.tsx`**:
   - Accept a `variant` prop: `"minimal"` (Login) | `"full"` (Homepage+)
   - `"full"` variant renders: Logo, NavLinks, NotificationButton, LanguageSelector, ProfileButton
   - `"minimal"` variant renders: Logo + children slot (current behavior for Login)
   - Sticky positioning with `backdrop-filter: blur(10px)`
   - Responsive: hamburger menu on mobile (`< 768px`)
2. **Create `NavLinks.tsx`** (Client Component):
   - Renders navigation links: "About SAA 2025", "Awards Information", "Sun* Kudos"
   - Uses `usePathname()` to determine active link
   - Active: gold text + gold bottom border
   - Hover: gold bg at 10% + gold text
   - Focus: 2px gold outline
   - All links use Next.js `<Link>` component
3. **Create `NotificationButton.tsx`** (Client Component):
   - Bell icon (40x40) with optional red badge dot (8px)
   - Accepts `hasUnread` prop
   - Click handler (placeholder — opens notification panel in future)
4. **Create `ProfileButton.tsx`** (Client Component):
   - User avatar (40x40) with gold border
   - Accepts `avatarUrl` and `userName` props
   - Click handler (placeholder — opens profile dropdown in future)
5. **Upgrade `Footer.tsx`**:
   - Accept `variant` prop: `"minimal"` (Login) | `"full"` (Homepage+)
   - `"full"` variant renders: Logo (69x64), nav links (gap: 48px), copyright
   - Nav links: "About SAA 2025", "Awards Information", "Sun* Kudos", "Tieu chuan chung"
   - Footer nav link states: hover gold bg 10%, focus outline
   - `"minimal"` variant: copyright only (current behavior)
6. **Create new icon components** (`BellIcon`, `ArrowRightIcon`, `PenIcon`, `SaaWidgetIcon`, `UserIcon`):
   - Follow existing pattern from `GoogleIcon.tsx`
   - Accept `className` prop, use `aria-hidden="true"`

### Phase 2: Hero Section (US1 — View Homepage, US6 — CTA Buttons)

1. **Create `HeroSection.tsx`** (Server Component):
   - "ROOT FURTHER" title (57px, bold, gold) — reuse existing `root-further.png` or render as text
   - Background: reuse existing `hero-bg.jpg` with gradient overlay (per design-style.md gradient spec — different from Login)
   - Contains: Title, Countdown, EventInfo, CTA buttons
   - Responsive: stacks vertically on mobile
2. **Create `Countdown.tsx`** (Client Component):
   - Reads `NEXT_PUBLIC_CEREMONY_DATE` env var
   - Calculates remaining days/hours/minutes
   - Updates every 60 seconds via `setInterval`
   - Displays "Coming soon" label (hidden when expired)
   - Shows 00/00/00 when expired or env var missing/invalid
   - Uses `CountdownDigit` for each digit pair
3. **Create `CountdownDigit.tsx`**:
   - Gradient background (white to white/10%)
   - Gold border (0.5px)
   - Backdrop blur (16.64px)
   - Digital Numbers font for digits
   - Label below (Montserrat 24px/700)
4. **Create `EventInfo.tsx`** (Server Component):
   - Time: "18h30"
   - Venue: "Nha hat nghe thuat quan doi"
   - Livestream: "Tuong thuat truc tiep tai Group Facebook Sun* Family"
   - Horizontal layout, gap: 60px; stacks on mobile
5. **Create `CTAButton.tsx`**:
   - Reusable for "ABOUT AWARDS" and "ABOUT KUDOS"
   - Normal: transparent bg, gold border (#998C5F), white text
   - Hover: gold bg (#FFEA9E), dark text (#00101A)
   - Active: darker gold (#E8D48E), dark text
   - Focus: 2px gold outline
   - Uses Next.js `<Link>` for navigation
   - 276x60px, rounded-lg, 24px bold text

### Phase 3: Content Section (US1)

1. **Create `ContentSection.tsx`** (Server Component):
   - "Root Further" descriptive paragraph
   - Container: 1152px, padding 120px/104px, radius 8px, bg white/5%
   - Text: 24px, bold, justified, white
   - Responsive: reduce padding on mobile/tablet

### Phase 4: Awards Section (US2 — Browse Awards)

1. **Create `AwardsSection.tsx`** (Server Component):
   - Section header: "Sun* annual awards 2025" label (24px gold) + "He thong giai thuong" title (57px gold) + description
   - Contains the award grid
2. **Create `AwardCard.tsx`**:
   - Card: 336px wide, flex col, gap 24px
   - Image: 336x336, gold border, gold glow shadow
   - Title: 24px/400, gold
   - Description: 16px/400, white, max 2 lines with ellipsis (`line-clamp-2`)
   - "Chi tiet" link: 16px/500, gold, arrow icon
   - Clickable: entire card (image, title, "Chi tiet") links to `/awards#{slug}`
   - Hover: `translateY(-4px)`, enhanced box-shadow
   - Focus-within: 2px gold outline
   - Uses Next.js `<Link>`
3. **Create `src/libs/constants/awards.ts`**: Static data for 6 award categories
4. **Create `src/types/awards.ts`**: `AwardCategory` interface (name, slug, description, thumbnailPath)
5. **Award grid layout**: CSS grid — 3 columns on desktop, 2 on tablet, 1 on mobile. Row gap 80px.

### Phase 5: Kudos Section (US4)

1. **Create `KudosSection.tsx`** (Server Component):
   - Container: 1224x500px, flex col, centered
   - Left content: "Phong trao ghi nhan" label, "Sun* Kudos" title (57px gold), description, "Chi tiet" button
   - Right: illustration/image
   - "KUDOS" watermark: SVN-Gotham 96px, color #DBD1C1
   - "Chi tiet" button: border gold, bg gold/10%, gold text
   - Button links to `/kudos`
   - Responsive: stacks vertically on mobile

### Phase 6: Widget Button (US5)

1. **Create `WidgetButton.tsx`** (Client Component):
   - Fixed position, bottom-right (bottom: 24px, right: 24px)
   - Pill shape: 106x64px, rounded-full, gold bg
   - Gold glow box-shadow
   - Contains pen icon + "/" separator + SAA icon
   - Hover: `scale(1.05)`
   - Click: placeholder (opens quick action menu in future)
   - `aria-label` for accessibility

### Phase 7: Page Assembly & Polish

1. **Update `src/app/page.tsx`**:
   - Server Component — check auth (existing pattern)
   - Compose: Header (full), HeroSection, ContentSection, AwardsSection, KudosSection, Footer (full), WidgetButton
   - Keyvisual background: absolute positioned, full-width, with gradient overlay
   - Main content: centered 1224px, vertical gap 120px, padding 144px/96px
   - Set metadata: title "SAA 2025 — ROOT FURTHER"
2. **Create placeholder pages**:
   - `src/app/awards/page.tsx` — minimal placeholder for navigation target
   - `src/app/kudos/page.tsx` — minimal placeholder for navigation target
3. **Responsive testing**: Verify all breakpoints (320px, 768px, 1024px, 1512px)
4. **Accessibility audit**: Tab order, focus indicators, ARIA landmarks, alt text, color contrast
5. **Performance check**: LCP < 2s, minimize client-side JS, Image optimization

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: Header nav links active state, Countdown timer logic, Award card click navigation
- [x] **External dependencies**: Supabase Auth (mock), ceremony date env var
- [x] **User workflows**: Homepage load → browse awards → click detail, countdown behavior

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Countdown timer calculation and update, nav link active state, award card hover/click |
| App ↔ External API | No (MVP) | Static data for awards; no API calls in MVP |
| App ↔ Data Layer | No (MVP) | No database access beyond auth |
| Cross-platform | Yes | Responsive layout on mobile/tablet/desktop |

### Test Environment

- **Environment type**: Local (Vitest + happy-dom)
- **Test data strategy**: Static award data fixtures, mocked Date for countdown
- **Isolation approach**: Fresh state per test, mocked env vars

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase Auth | Mock | Avoid external dependency; test auth redirect logic |
| Date/Time (`Date.now()`) | Mock | Deterministic countdown testing |
| `next/navigation` | Mock | `usePathname()`, `useRouter()` for nav tests |
| Environment variables | Mock (`vi.stubEnv`) | Test different ceremony date scenarios |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Homepage renders all sections (hero, content, awards, kudos, widget)
   - [x] Countdown displays correct remaining time from env var
   - [x] All 6 award cards render with correct data
   - [x] Award card click navigates to `/awards#{slug}`
   - [x] CTA buttons navigate to correct pages
   - [x] Header shows active state for "About SAA 2025"
   - [x] Footer renders all navigation links

2. **Error Handling**
   - [x] Missing ceremony date env var → countdown shows 00/00/00
   - [x] Invalid ceremony date format → countdown shows 00/00/00, no crash
   - [x] Unauthenticated user → redirect to login (middleware)

3. **Edge Cases**
   - [x] Countdown reaches zero → hides "Coming soon", shows 00/00/00
   - [x] Award card with no description → description area hidden
   - [x] Extremely narrow viewport (< 320px) → no horizontal overflow
   - [x] Countdown timer updates every 60 seconds

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Countdown timer logic | 90%+ | High |
| Component rendering (all sections) | 80%+ | High |
| Navigation (links, active state) | 80%+ | High |
| i18n (translations) | 75%+ | Medium |
| Responsive layout | Manual testing | Medium |

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Custom fonts (Digital Numbers, SVN-Gotham) unavailable | Medium | Medium | Use CSS fallback fonts. Digital Numbers: monospace fallback with letter-spacing. SVN-Gotham: use sans-serif bold as approximation. |
| Hero background image too large (current 9.5MB) | High | High | Compress to WebP (target < 500KB), use `next/image` with responsive `sizes`, consider a smaller hero for mobile. |
| Header upgrade breaks Login page | Low | High | Use `variant` prop to maintain backward compatibility. Test Login page after Header changes. |
| Award card images not available from Figma | Medium | Medium | Use colored placeholder images with award names. Replace when actual assets arrive. |
| Countdown accuracy across timezones | Low | Medium | Use `Date.now()` client-side and parse ISO-8601 with timezone. Countdown is cosmetic, not transactional. |
| Cloudflare Workers edge runtime compatibility | Low | High | Only the countdown (client-side) uses dynamic logic. Server components are static. Test deployment early. |

### Estimated Complexity

- **Frontend**: High (12+ new components, responsive, interactive countdown, upgraded shared components, custom fonts)
- **Backend**: Low (no new API endpoints for MVP, static data)
- **Testing**: Medium (countdown timer mocking, component render tests, navigation tests)

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved (status: Reviewed)
- [x] `design-style.md` complete
- [ ] Figma assets downloaded (Phase 0)
- [ ] Custom fonts obtained (Phase 0)
- [ ] Hero background image compressed (Phase 0)
- [ ] `NEXT_PUBLIC_CEREMONY_DATE` env var configured

### External Dependencies

- Figma file access for asset downloads (fileKey: `9ypp4enmFmdK3YAFJLIu6C`)
- Custom font files ("Digital Numbers", optionally "SVN-Gotham")
- Supabase project running (for auth — existing)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate detailed task breakdown
2. **Review** tasks for parallelization opportunities (e.g., icons can be built in parallel with sections)
3. **Begin** Phase 0 (asset preparation + design tokens + i18n)
4. **Follow** TDD cycle for each component (Red → Green → Refactor)

---

## Notes

- The Header and Footer upgrades are the most critical path items — they affect both the Login page (regression risk) and the Homepage. The `variant` prop pattern ensures backward compatibility.
- The hero background image (`hero-bg.jpg`) is currently 9.5MB — this MUST be compressed before production use. Target WebP at < 500KB.
- The countdown uses `NEXT_PUBLIC_` prefix because it's computed client-side. The ceremony date is not a secret — it's publicly displayed on the page.
- Award card data is static for MVP. The plan structures it as a constants file (`src/libs/constants/awards.ts`) so it can be easily swapped for API data later.
- Navigation target pages (`/awards`, `/kudos`, `/standards`) will be minimal placeholder pages. Their full implementation is out of scope for this feature.
- The "Digital Numbers" font may need to be sourced from a CDN or converted from TTF/OTF. Ensure WOFF2 format for optimal performance.
- The widget button's quick action menu content is out of scope — only the trigger button is implemented.
- The notification panel content is out of scope — only the bell icon with badge indicator is implemented.
- The profile dropdown content is out of scope — only the avatar trigger button is implemented.
