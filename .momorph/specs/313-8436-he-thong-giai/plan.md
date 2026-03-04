# Implementation Plan: Hệ thống giải thưởng SAA 2025

**Frame**: `313:8436-he-thong-giai`
**Date**: 2026-03-04
**Spec**: `specs/313-8436-he-thong-giai/spec.md`

---

## Summary

Build the SAA 2025 Award System page — an informational page displaying 6 award categories with a hero keyvisual, sticky scroll-spy navigation menu, alternating award cards, Sun* Kudos promo section, and shared header/footer. The page is primarily static content fetched from Supabase, with the scroll-spy menu as the main interactive feature. Server Components for data fetching and rendering; Client Component only for scroll-spy behavior.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15.x (App Router)
**Primary Dependencies**: React 19.x, TailwindCSS v4, Supabase (@supabase/ssr)
**Database**: Supabase (PostgreSQL) with RLS
**Testing**: Vitest + @testing-library/react (unit/integration)
**State Management**: React useState + custom useScrollSpy hook (local only)
**API Style**: Direct Supabase client queries in Server Components (no REST API layer)
**Runtime**: Cloudflare Workers (via @opennextjs/cloudflare)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] **Principle I — Clean Code**: PascalCase components, camelCase hooks, path aliases, TypeScript strict mode, files under 200 lines
- [x] **Principle II — Responsive-First**: Mobile-first base styles, TailwindCSS `md:`/`lg:` breakpoints, touch targets ≥44×44px, no horizontal scroll
- [x] **Principle III — Security (OWASP)**: Supabase Auth + RLS, parameterized queries, no `NEXT_PUBLIC_` secrets, input validation at boundaries
- [x] **Principle IV — Test-First (TDD)**: Red→Green→Refactor cycle, co-located `__tests__/` directories, regression tests before refactors
- [x] **Principle V — Simplicity & YAGNI**: Server Components by default, no custom API layer, no premature abstractions, only `"use client"` where genuinely needed (AwardMenu scroll-spy)
- [x] Uses approved libraries and patterns (Next.js App Router, TailwindCSS v4, Supabase @supabase/ssr)
- [x] Adheres to folder structure guidelines (`src/app/`, `src/components/`, `src/hooks/`, `src/types/`)

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| Custom font SVN-Gotham (not from Google Fonts) | Required for KUDOS watermark per Figma design — only used in one decorative element | Using Montserrat for watermark (doesn't match design) |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based directory under `src/components/awards/` with individual component files. Shared header/footer extended in `src/components/common/`.
- **Server vs Client Components**:
  - **Server Components** (default): Page, AwardCard, AwardImage, AwardContent, AwardStat, SectionTitle, HeroBanner, KudosBanner, Footer
  - **Client Components** (`"use client"`): AwardMenu (scroll-spy needs Intersection Observer + event listeners)
- **Styling Strategy**: TailwindCSS utility classes with CSS custom properties for design tokens. Extend existing `globals.css` `@theme inline` block with new tokens from design-style.md.
- **Data Fetching**: Server Component `page.tsx` fetches awards from Supabase at request time. Data passed as props to child components. Campaign data is near-static so Cloudflare edge caching provides low latency.
- **Responsive**: Mobile-first per constitution. Base styles = mobile; `md:` = tablet; `lg:` = desktop (1440px design).

### Backend Approach

- **No custom API routes needed**: Data fetched directly via Supabase client in Server Components (constitution prefers Next.js built-in features over custom API layers)
- **Database**: New `awards` + `award_prize_values` tables in Supabase with RLS policies (authenticated users read-only)
- **Data Access**: Direct Supabase query with join:
  ```typescript
  const { data, error } = await supabase
    .from('awards')
    .select('*, award_prize_values(*)')
    .order('display_order')
    .order('display_order', { referencedTable: 'award_prize_values' });
  ```
- **User data**: `supabase.auth.getUser()` (already used in existing pages) → passed to Header for ProfileButton
- **Notification count**: Query `notifications` table if exists, otherwise static badge. See Phase 2 NotificationBadge.
- **Seed data**: Static campaign data seeded via Supabase migration (all 6 awards + prize values)

### Integration Points

- **Existing Services**:
  - `src/libs/supabase/server.ts` — Server-side Supabase client (reuse for data fetching)
  - `src/libs/supabase/middleware.ts` — Auth middleware (already protects routes)
  - `src/libs/i18n/` — Translation system (extend with new keys)
- **Shared Components**:
  - `src/components/common/Header.tsx` — Extend to support nav buttons and action items
  - `src/components/common/Footer.tsx` — Extend to support nav links
  - `src/components/common/LanguageSelector.tsx` — Reuse in header actions
  - `src/components/icons/` — Add new icon components (Target, Diamond, License, Bell, Arrow, UserProfile)
- **API Contracts**: No external API — Supabase direct queries. Schema defined below.

---

## Database Schema

### `awards` Table

```sql
CREATE TABLE awards (
  id TEXT PRIMARY KEY,                    -- e.g., 'top-talent', 'mvp'
  title TEXT NOT NULL,                    -- Display title
  title_en TEXT,                          -- English translation
  description TEXT NOT NULL,              -- Vietnamese description
  description_en TEXT,                    -- English description
  image_url TEXT NOT NULL,               -- Path to award image asset
  quantity INTEGER NOT NULL,              -- Number of prizes
  unit_type TEXT NOT NULL,                -- 'individual', 'team', 'individual_or_team'
  unit_label TEXT NOT NULL,               -- Vietnamese unit label
  unit_label_en TEXT,                     -- English unit label
  display_order INTEGER NOT NULL,         -- Sort order (1-6)
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE award_prize_values (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  award_id TEXT NOT NULL REFERENCES awards(id),
  amount BIGINT NOT NULL,                 -- Prize amount in VND
  label TEXT NOT NULL,                    -- e.g., "cho mỗi giải thưởng"
  label_en TEXT,                          -- English label
  display_order INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS: Authenticated users can read
ALTER TABLE awards ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can read awards"
  ON awards FOR SELECT TO authenticated USING (true);

ALTER TABLE award_prize_values ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can read award_prize_values"
  ON award_prize_values FOR SELECT TO authenticated USING (true);
```

**Rationale**: Separate `award_prize_values` table handles the dual-prize variant (Signature 2025) cleanly. Most awards have 1 row; Signature 2025 has 2 rows.

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/313-8436-he-thong-giai/
├── spec.md              # Feature specification ✅
├── design-style.md      # Design specifications ✅
├── plan.md              # This file ✅
├── assets/              # Reference screenshots ✅
└── tasks.md             # Task breakdown (next step)
```

### Source Code (affected areas)

```text
# New Files
src/
├── app/he-thong-giai/
│   ├── page.tsx                        # Awards page (Server Component)
│   ├── loading.tsx                     # Skeleton loading state (App Router convention)
│   └── error.tsx                       # Error boundary (Client Component, App Router convention)
├── components/
│   ├── awards/
│   │   ├── HeroBanner.tsx              # Keyvisual hero banner + cover gradient
│   │   ├── RootFurtherLogo.tsx         # Root Further branding image (338x150px)
│   │   ├── SectionTitle.tsx            # "SAA 2025" subtitle + main title
│   │   ├── AwardMenu.tsx              # Sticky scroll-spy menu (Client Component)
│   │   ├── AwardCardList.tsx          # Awards section wrapper (two-column layout)
│   │   ├── AwardCard.tsx              # Individual award card (image + content)
│   │   ├── AwardImage.tsx             # 336x336 bordered award image
│   │   ├── AwardStat.tsx              # Quantity/Value stat row with icon
│   │   ├── SignaturePrize.tsx         # Dual prize variant with "Hoặc" separator
│   │   └── KudosBanner.tsx            # Sun* Kudos promotional section
│   ├── common/
│   │   ├── NotificationBadge.tsx       # Bell icon + red dot badge (reads unread count)
│   │   └── ProfileButton.tsx           # User avatar with gold border
│   └── icons/
│       ├── TargetIcon.tsx              # Award title + menu icon
│       ├── DiamondIcon.tsx             # Quantity label icon
│       ├── LicenseIcon.tsx             # Value label icon
│       ├── BellIcon.tsx                # Notification bell
│       ├── ArrowUpRightIcon.tsx        # CTA button arrow
│       └── UserProfileIcon.tsx         # Profile icon
├── hooks/
│   └── useScrollSpy.ts                # Intersection Observer scroll-spy hook
└── types/
    └── awards.ts                       # Award TypeScript interfaces

# Modified Files
src/
├── app/globals.css                     # Add new design tokens
├── app/layout.tsx                      # Add SVN-Gotham via `localFont` from `next/font/local` (src: public/fonts/SVN-Gotham.woff2)
├── components/common/
│   ├── Header.tsx                      # Extend with nav buttons + action items
│   └── Footer.tsx                      # Extend with nav links
├── libs/i18n/
│   ├── vi.json                         # Add award page translations
│   ├── en.json                         # Add English translations
│   └── index.ts                        # No changes needed
└── types/i18n.ts                       # Extend TranslationKeys interface

# Tests (co-located per constitution Principle IV)
src/
├── components/
│   ├── awards/__tests__/
│   │   ├── AwardCard.test.tsx
│   │   ├── AwardStat.test.tsx
│   │   ├── SignaturePrize.test.tsx
│   │   ├── AwardMenu.test.tsx
│   │   ├── AwardCardList.test.tsx
│   │   ├── KudosBanner.test.tsx
│   │   ├── HeroBanner.test.tsx
│   │   └── SectionTitle.test.tsx
│   └── common/__tests__/
│       ├── Header.test.tsx              # Regression + new nav tests
│       └── Footer.test.tsx              # Regression + new nav link tests
├── hooks/__tests__/
│   └── useScrollSpy.test.ts
└── app/he-thong-giai/__tests__/
    └── page.test.tsx                    # Auth redirect, data fetching

# Database
supabase/migrations/
└── YYYYMMDDHHMMSS_create_awards.sql    # Migration + seed data
```

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| (none new) | - | All dependencies are already available in the project |

**Note**: SVN-Gotham font file must be sourced from the design team and placed in `public/fonts/`. This is a custom/proprietary font not available via package managers.

---

## Implementation Strategy

### Phase 0: Asset Preparation

- Download media assets from Figma using `get_media_files` tool (keyvisual, award images, kudos background, Root Further logo)
- Place in `public/images/awards/` directory
- Source SVN-Gotham font file from design team → `public/fonts/SVN-Gotham.woff2`
- Download icon SVGs and create React icon components

### Phase 1: Foundation (Types, Tokens, Database)

**Goal**: Establish the data layer and design system extensions.

1. **TypeScript types** (`src/types/awards.ts`):
   - `Award` interface (matching DB schema + joined prize values)
   - `AwardPrizeValue` interface
   - `AwardWithPrizes` composite type

2. **Design tokens** (`src/app/globals.css`):
   - Add tokens from design-style.md that don't already exist:
     - `--color-primary-gold: #FFEA9E` (alias for existing `--color-btn-login`)
     - `--color-primary-gold-10: rgba(255, 234, 158, 0.10)`
     - `--color-border-gold: #998C5F`
     - `--color-badge-red: rgba(212, 39, 29, 1)`
     - `--color-kudos-text: #DBD1C1`
     - Spacing tokens for the awards page

3. **Database migration**: Create `awards` + `award_prize_values` tables with RLS + seed all 6 award categories

4. **i18n keys**: Add translation keys for awards page content to `vi.json` and `en.json`. Extend `TranslationKeys` interface. Award-specific keys:
   - Page title, subtitle, section headings
   - Stat labels ("Số lượng giải thưởng:", "Giá trị giải thưởng:")
   - Unit labels ("Cá nhân", "Tập thể", etc.)
   - Kudos section static text
   - Footer nav link labels
   - **Language switch behavior**: Existing LanguageSelector updates `?lang=` URL param → Server Component re-renders with new translations. Award titles/descriptions come from DB (`title` vs `title_en` columns), selected based on `lang` param in page.tsx. DB fields with `_en` suffix provide English content.

### Phase 2: Shared Component Extensions (Header, Footer, Icons)

**Goal**: Extend Header and Footer to support the awards page layout.

**Tests first** (TDD): Write regression tests for current Header/Footer behavior (login page) BEFORE modifying. Then write tests for new nav items, active state, actions slot.

1. **Header.tsx evolution**:
   - Accept `navItems` prop (array of `{ label: string, href: string, isActive: boolean }`)
   - Accept `actions` prop (ReactNode) for right-side items
   - Keep backward compatibility: login page passes no navItems → renders current minimal layout
   - Awards page passes 3 nav items ("About SAA 2025", "Award Information" active, "Sun* Kudos") + action items (NotificationBadge, LanguageSelector, ProfileButton)
   - Active nav button: gold text + underline indicator (`border-bottom: 2px solid #FFEA9E`)

2. **Footer.tsx evolution**:
   - Accept `navLinks` prop (array of `{ label: string, href: string }`)
   - Awards page passes 4 nav links ("About SAA 2025", "Award Information", "Sun* Kudos", "Tiêu chuẩn chung") + copyright
   - Login page continues to show copyright only (backward compatible)

3. **NotificationBadge.tsx** (`src/components/common/`):
   - Server Component: fetches unread count via `supabase.from('notifications').select('id', { count: 'exact', head: true }).eq('user_id', user.id).eq('is_read', false)`
   - Renders BellIcon + red dot badge (visible when count > 0)
   - **Fallback**: If notifications table doesn't exist yet, render static red dot (hardcoded). Mark as TODO for notification system implementation.

4. **ProfileButton.tsx** (`src/components/common/`):
   - Receives `user` from parent (page fetches via `supabase.auth.getUser()`)
   - Renders UserProfileIcon with gold border (`1px solid #998C5F`)
   - Future: dropdown menu for profile/logout actions

5. **New icon components**: TargetIcon, DiamondIcon, LicenseIcon, BellIcon, ArrowUpRightIcon, UserProfileIcon

### Phase 3: Page Layout & Hero (US5 — P3, but structural foundation)

**Goal**: Build the page skeleton with hero banner.

**Tests first** (TDD): Write tests for page auth redirect, data fetching (mock Supabase), and component rendering. Test HeroBanner, SectionTitle, RootFurtherLogo as unit tests.

1. **Route**: `src/app/he-thong-giai/page.tsx`
   - Server Component
   - Auth check: `const { data: { user } } = await supabase.auth.getUser(); if (!user) redirect('/login');`
   - Fetch awards: `const { data: awards } = await supabase.from('awards').select('*, award_prize_values(*)').order('display_order');`
   - Fetch translations: `const t = getTranslations(lang);`
   - Render order: Header (with nav + actions) → HeroBanner → CoverGradient → Bìa (RootFurtherLogo → SectionTitle → AwardCardList → KudosBanner) → Footer

2. **loading.tsx**: Skeleton UI — header (static), keyvisual placeholder, shimmer blocks for title, menu (6 items), cards (2 visible)
3. **error.tsx**: Error boundary with retry button, "use client" directive (App Router requirement)
4. **HeroBanner.tsx**: Full-width keyvisual image (1440x547px responsive, Next.js Image with priority for LCP)
5. **Cover gradient**: Absolute-positioned `linear-gradient(0deg, #00101A -4.23%, rgba(0, 19, 32, 0.00) 52.79%)` overlay (627px height)
6. **RootFurtherLogo.tsx**: Campaign branding image (338x150px, centered in Bìa content area)
7. **SectionTitle.tsx**: "Sun* Annual Awards 2025" subtitle (24px gold) + separator line (1px #2E3940) + "Hệ thống giải thưởng SAA 2025" main title (57px gold)

### Phase 4: Award Cards (US1 — P1, core feature)

**Goal**: Build award card components. Render them in a flat list first (single column); Phase 5 integrates the two-column layout with menu.

**Tests first** (TDD): Write tests for AwardCard, AwardImage, AwardStat, SignaturePrize with mocked award data before implementing components.

1. **AwardCard.tsx**:
   - Accepts `award: AwardWithPrizes` data + `index` (0-based array index for alternating layout)
   - **IMPORTANT**: Use 0-based index: `index % 2 === 0` → image LEFT (spec cards 1,3,5), `index % 2 === 1` → image RIGHT (spec cards 2,4,6)
   - `flex-row` for even indices, `flex-row-reverse` for odd indices
   - Renders with `id="award-{award.id}"` for scroll-spy targeting in Phase 5
   - Contains: AwardImage, title (with TargetIcon), description, AwardStat (quantity), AwardStat (value), separator
   - Conditionally renders SignaturePrize when `award.award_prize_values.length > 1`

2. **AwardImage.tsx**: 336x336px bordered image (`0.955px solid #FFEA9E`) with award name overlay, Next.js Image with `loading="lazy"`
3. **AwardStat.tsx**: Reusable component for quantity and value rows (icon + label + number + unit/note). Accepts `icon`, `label`, `value`, `unit` props.
4. **SignaturePrize.tsx**: Dual prize layout with "Hoặc" separator (used only by Signature 2025). Two AwardStat blocks separated by `"Hoặc"` divider line.

### Phase 5: Navigation & Scroll-Spy (US2 — P1, essential UX)

**Goal**: Sticky menu with scroll-spy, two-column layout integration, and deep linking.

**Tests first** (TDD): Write tests for useScrollSpy hook (mock Intersection Observer), AwardMenu click/active state, and AwardCardList layout.

1. **useScrollSpy.ts** hook:
   - Accept array of section IDs (e.g., `['award-top-talent', 'award-top-project', ...]`)
   - Use Intersection Observer with configurable `rootMargin` and `threshold` to track visible sections
   - Debounce rapid scroll changes (settle on final visible section)
   - Return `activeIndex: number`

2. **AwardMenu.tsx** (`"use client"`):
   - Receives `awards` prop (array of `{ id, title }`) — serializable data from Server Component parent
   - Renders menu items dynamically (one per award, not hardcoded to 6)
   - onClick → `document.getElementById('award-{id}')?.scrollIntoView({ behavior: 'smooth' })`
   - Subscribe to useScrollSpy for active state updates
   - Sticky positioning (`sticky top-20`, w: 178px)
   - Active item: TargetIcon + gold text + gold bg/10% + border-bottom
   - Inactive item: white text + 4px border-radius

3. **AwardCardList.tsx** (Server Component — explicitly NOT `"use client"`):
   - Two-column layout wrapper (`flex-row`, gap 80px per design-style.md)
   - Left column: `<AwardMenu awards={awards} />` (Client Component child, receives serializable props)
   - Right column: maps `awards` to `<AwardCard />` components (Server Components)
   - Replaces the flat card list from Phase 4 with the final two-column layout

4. **Deep linking**:
   - In AwardMenu `useEffect`: read `window.location.hash` on mount → scroll to matching section
   - Optionally update hash on section change via `history.replaceState()` (non-navigating)

### Phase 6: Sun* Kudos Section (US4 — P2)

**Goal**: Promotional section with CTA.

**Tests first** (TDD): Write tests for KudosBanner rendering (label, title, sub-heading, CTA link target).

1. **KudosBanner.tsx**:
   - Background image with overflow hidden
   - Content: label, title, sub-heading "ĐIỂM MỚI CỦA SAA 2025", description, CTA button
   - KUDOS watermark (SVN-Gotham font)
   - "Chi tiết" button linking to `/sun-kudos` (or appropriate route)

### Phase 7: Polish (Accessibility, Loading, Error, Responsive)

**Goal**: Production readiness.

1. **Accessibility**:
   - ARIA roles on menu nav (`role="navigation"`, `aria-label`, `aria-current`)
   - Keyboard nav for menu items (Tab + Enter/Space)
   - Skip link to bypass header
   - `alt` text on all award images
   - `aria-hidden="true"` on "Hoặc" separator + visually-hidden label
   - Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)

2. **Loading states**:
   - Skeleton placeholders for award cards (via Suspense + loading.tsx or React Suspense boundaries)
   - Blur placeholder for lazy-loaded images

3. **Error states**:
   - Error boundary for awards section
   - Retry button on API failure
   - Fallback placeholder for failed award images

4. **Responsive** (mobile-first, per constitution):
   - Mobile (<768px): Stack cards vertically, horizontal scroll menu or collapse
   - Tablet (768-1023px): Reduced image size, flexible layout
   - Desktop (>=1024px): Full design at 1440px

5. **Performance**:
   - Lazy load award images (`loading="lazy"`)
   - Next.js Image optimization for hero banner and award images
   - Edge caching on Cloudflare Workers

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| SVN-Gotham font not available | Medium | Low | Fall back to Montserrat bold for KUDOS watermark. Only decorative. |
| Scroll-spy accuracy with dynamic content heights | Medium | Medium | Tune Intersection Observer thresholds; test with all 6 cards at various viewports |
| Header/Footer refactor breaks login page | Low | High | Keep backward compatible API; write regression tests for login page before modifying |
| Cloudflare Workers runtime limits for Supabase queries | Low | Medium | Awards data is small (6 rows); well within Workers CPU/memory limits |
| Award images too large for performance budget (LCP < 2.5s) | Medium | Medium | Use Next.js Image with appropriate sizes; serve WebP; lazy load below-fold images |
| Notifications table doesn't exist yet | High | Low | NotificationBadge renders static red dot as placeholder. No functional regression — badge is decorative until notification system is built. |

### Estimated Complexity

- **Frontend**: Medium (scroll-spy interaction, alternating layouts, responsive adaptation)
- **Backend**: Low (simple read-only table with seed data)
- **Testing**: Medium (scroll-spy behavior testing, responsive testing, accessibility testing)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: AwardMenu ↔ useScrollSpy ↔ AwardCard sections
- [x] **External dependencies**: Supabase data fetching in Server Components
- [x] **Data layer**: Awards table queries with RLS
- [x] **User workflows**: Page load → scroll → menu click → deep link navigation

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Scroll-spy updates active menu item; menu click scrolls to section |
| Service ↔ Service | No | No inter-service communication |
| App ↔ External API | Yes | Supabase awards query returns correct data; handles empty/error |
| App ↔ Data Layer | Yes | Awards + prize_values join returns correct structure |
| Cross-platform | Yes | Responsive layout at mobile/tablet/desktop breakpoints |

### Test Environment

- **Environment type**: Local (Supabase Docker via `make up`)
- **Test data strategy**: Seeded database (migration includes seed data for all 6 awards)
- **Isolation approach**: Fresh Supabase instance per test suite (or transaction rollback)

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase client | Mock | Unit tests for components should not depend on DB |
| Intersection Observer | Mock | Not available in happy-dom; use mock implementation |
| next/navigation | Mock | Standard Next.js testing pattern for router hooks |
| next/image | Stub | Replace with `<img>` in test environment |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Page renders all 6 award cards with correct data (title, description, quantity, value)
   - [x] Menu highlights correct item when scrolling through sections
   - [x] Menu click smooth-scrolls to target section
   - [x] Deep link URL hash scrolls to correct section on load
   - [x] Signature 2025 card renders dual prizes with "Hoặc" separator

2. **Error Handling**
   - [x] Shows error state when Supabase query fails
   - [x] Shows fallback when award image fails to load
   - [x] Redirects to login when session is invalid

3. **Edge Cases**
   - [x] Menu items match API-returned awards (not hardcoded 6)
   - [x] Invalid URL hash gracefully falls back to first section
   - [x] Fast scrolling debounces correctly
   - [x] Language switch re-renders page with translated content
   - [x] Alternating card layout: index 0 = image-left, index 1 = image-right (0-based)
   - [x] Signature 2025 card (only card with dual prizes) renders correctly among standard cards

### Tooling & Framework

- **Test framework**: Vitest + @testing-library/react (already configured)
- **Supporting tools**: happy-dom (already configured), mock Intersection Observer
- **CI integration**: `vitest run` in CI pipeline

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| useScrollSpy hook | 90%+ | High |
| AwardMenu interactions | 85%+ | High |
| AwardCard rendering | 80%+ | High |
| Page data fetching | 80%+ | Medium |
| Responsive behavior | 70%+ | Medium |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved by stakeholders
- [ ] Figma media assets downloaded (keyvisual, award images, kudos bg)
- [ ] SVN-Gotham font file sourced from design team
- [ ] Database migration written and tested locally

### External Dependencies

- Supabase local instance (`make up`)
- Figma media assets (via MoMorph `get_media_files` tool)
- SVN-Gotham font file (from design team)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following phase order (Phase 0 → 7)

---

## Notes

- The existing Header.tsx and Footer.tsx are minimal. Extending them is preferred over creating parallel components, but the refactor must maintain backward compatibility with the login page.
- Award data is campaign-static — could alternatively be hardcoded as a JSON file in `src/data/awards.json` if the team wants to avoid a database dependency for purely static content. The Supabase approach is recommended for i18n flexibility and future editability, but the simpler approach is a valid fallback.
- The page uses `#00101A` as background throughout. The existing `--color-bg-primary` token already maps to this value — reuse it.
- `--color-btn-login` (`#FFEA9E`) is the same as `--color-primary-gold` in the spec. Consider aliasing/renaming for clarity during token extension, or just add `--color-primary-gold` as a semantic alias.
- The Signature 2025 card is the only card with a dual-prize layout. This is handled as a conditional render within AwardCard rather than a separate component variant, though a dedicated `SignaturePrize.tsx` sub-component keeps the logic isolated.
- SVN-Gotham is used ONLY for the "KUDOS" watermark text. If the font is unavailable, a Montserrat fallback with adjusted styling is acceptable since it's purely decorative.
