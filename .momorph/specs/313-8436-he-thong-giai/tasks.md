# Tasks: Hệ thống giải thưởng SAA 2025

**Frame**: `313-8436-he-thong-giai`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4, US5)
- **|**: File path affected by this task

**User Story Mapping** (from spec.md):
- **US1**: Browse Award Categories (P1) — Core award cards display
- **US2**: Navigate Between Award Categories (P1) — Scroll-spy menu
- **US3**: View Page with Header Navigation (P2) — Header/Footer extensions
- **US4**: Discover Sun* Kudos Program (P2) — Kudos promo section
- **US5**: View Keyvisual and Branding (P3) — Hero banner, logo, title

> **Note**: US3 and US5 are absorbed into Phase 2 (Foundation) because their components are structural prerequisites that ALL other user stories depend on. The page cannot render without the header, footer, hero banner, and page route shell. Their acceptance criteria are independently testable after Foundation is complete.

---

## Phase 1: Setup (Asset Preparation)

**Purpose**: Download design assets and prepare project structure

- [ ] T001 Download media assets from Figma using get_media_files tool (keyvisual, award images, kudos bg, Root Further logo) to public/images/awards/
- [ ] T002 [P] Download icon SVGs from Figma and prepare source files for icon component creation
- [ ] T003 [P] Source SVN-Gotham font file from design team and place in public/fonts/SVN-Gotham.woff2

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Core infrastructure, shared components, and page structure required by ALL user stories

**⚠️ CRITICAL**: No user story work (Phase 3+) can begin until this phase is complete

### Infrastructure (all parallel, no inter-dependencies)

- [ ] T004 [P] Create TypeScript interfaces (Award, AwardPrizeValue, AwardWithPrizes) matching DB schema in src/types/awards.ts
- [ ] T005 [P] Add design tokens from design-style.md (--color-primary-gold, --color-primary-gold-10, --color-border-gold, --color-badge-red, --color-kudos-text, spacing tokens) to src/app/globals.css
- [ ] T006 [P] Create database migration with awards + award_prize_values tables, RLS policies, and seed data for all 6 award categories in supabase/migrations/YYYYMMDDHHMMSS_create_awards.sql
- [ ] T007 [P] Add awards page i18n translation keys (page title, stat labels, unit labels, kudos section, footer nav) to src/libs/i18n/vi.json and src/libs/i18n/en.json
- [ ] T008 [P] Create award stat icon components (TargetIcon, DiamondIcon, LicenseIcon) as React components in src/components/icons/
- [ ] T009 [P] Create UI action icon components (BellIcon, ArrowUpRightIcon, UserProfileIcon) as React components in src/components/icons/
- [ ] T010 [P] Configure SVN-Gotham font via next/font/local localFont in src/app/layout.tsx

### Shared Components — Header & Footer (TDD: regression tests → extend)

- [ ] T011 [P] Write regression tests for current Header component behavior (login page layout) in src/components/common/__tests__/Header.test.tsx
- [ ] T012 [P] Write regression tests for current Footer component behavior (login page layout) in src/components/common/__tests__/Footer.test.tsx
- [ ] T013 Extend Header.tsx with navItems prop (array of {label, href, isActive}) and actions prop (ReactNode) — backward compatible with login page in src/components/common/Header.tsx
- [ ] T014 Write tests for Header with nav items, active gold state, underline indicator, and action slots in src/components/common/__tests__/Header.test.tsx
- [ ] T015 Extend Footer.tsx with navLinks prop (array of {label, href}) — backward compatible with login page in src/components/common/Footer.tsx
- [ ] T016 [P] Create NotificationBadge component (BellIcon + red dot badge, static fallback if notifications table unavailable) in src/components/common/NotificationBadge.tsx
- [ ] T017 [P] Create ProfileButton component (UserProfileIcon with 1px solid #998C5F gold border) in src/components/common/ProfileButton.tsx

### Page Structure — Hero & Title (TDD: tests → components → page route)

- [ ] T018 [P] Write tests for HeroBanner rendering (full-width image, priority loading) in src/components/awards/__tests__/HeroBanner.test.tsx
- [ ] T019 [P] Write tests for SectionTitle rendering (subtitle, separator, main title) in src/components/awards/__tests__/SectionTitle.test.tsx
- [ ] T020 [P] Create HeroBanner component (full-width keyvisual 1440x547px, Next.js Image with priority for LCP, cover gradient overlay) in src/components/awards/HeroBanner.tsx
- [ ] T021 [P] Create RootFurtherLogo component (338x150px campaign branding image, centered) in src/components/awards/RootFurtherLogo.tsx
- [ ] T022 [P] Create SectionTitle component ("Sun* Annual Awards 2025" 24px gold subtitle + 1px #2E3940 separator + "Hệ thống giải thưởng SAA 2025" 57px gold title) in src/components/awards/SectionTitle.tsx
- [ ] T023 [P] Create loading skeleton (header static, keyvisual placeholder, shimmer blocks for title, menu 6 items, cards 2 visible) in src/app/he-thong-giai/loading.tsx
- [ ] T024 [P] Create error boundary with retry button ("use client" directive) in src/app/he-thong-giai/error.tsx
- [ ] T025 Write tests for page auth redirect (unauthenticated → /login) and Supabase data fetching in src/app/he-thong-giai/__tests__/page.test.tsx
- [ ] T026 Create awards page Server Component with auth check (supabase.auth.getUser), awards data fetch (supabase.from('awards').select('*, award_prize_values(*)')), and page layout (Header → HeroBanner → Cover → RootFurtherLogo → SectionTitle → [cards placeholder] → Footer) in src/app/he-thong-giai/page.tsx

**Checkpoint**: Foundation ready — page renders with header, hero, title section, and footer. US3 and US5 acceptance criteria are testable. User story implementation can now begin.

---

## Phase 3: User Story 1 — Browse Award Categories (Priority: P1) 🎯 MVP

**Goal**: Display all 6 award categories with title, description, quantity, value, and alternating image layout

**Independent Test**: Load the page and verify all 6 award cards render with correct titles, descriptions, quantities, and values. Signature 2025 shows dual prizes with "Hoặc" separator.

### Tests (US1) — TDD Red

- [ ] T027 [P] [US1] Write tests for AwardCard component (alternating layout: index%2===0 image-left, index%2===1 image-right; renders title, description, stats) in src/components/awards/__tests__/AwardCard.test.tsx
- [ ] T028 [P] [US1] Write tests for AwardStat component (icon + label + number + unit rendering for quantity and value variants) in src/components/awards/__tests__/AwardStat.test.tsx
- [ ] T029 [P] [US1] Write tests for SignaturePrize component (dual prize values with "Hoặc" separator, aria-hidden on separator) in src/components/awards/__tests__/SignaturePrize.test.tsx

### Implementation (US1) — TDD Green

- [ ] T030 [P] [US1] Create AwardImage component (336x336px, border 0.955px solid #FFEA9E, award name overlay, Next.js Image lazy loading) in src/components/awards/AwardImage.tsx
- [ ] T031 [P] [US1] Create AwardStat component (reusable for quantity and value rows: icon + label + number + unit props) in src/components/awards/AwardStat.tsx
- [ ] T032 [P] [US1] Create SignaturePrize component (two AwardStat blocks separated by "Hoặc" divider line, conditional render when award_prize_values.length > 1) in src/components/awards/SignaturePrize.tsx
- [ ] T033 [US1] Create AwardCard component (accepts award data + index, flex-row for even/flex-row-reverse for odd, id="award-{award.id}" for scroll targeting, AwardImage + title with TargetIcon + description + AwardStat quantity + AwardStat value + SignaturePrize conditional) in src/components/awards/AwardCard.tsx
- [ ] T034 [US1] Integrate AwardCard list into page.tsx — map awards data to AwardCard components with index, render all 6 in a vertical list with 80px gap and card separators in src/app/he-thong-giai/page.tsx

**Checkpoint**: User Story 1 complete — all 6 award cards display with correct data and alternating layout. Independently testable.

---

## Phase 4: User Story 2 — Navigate Between Award Categories (Priority: P1)

**Goal**: Sticky left sidebar menu with scroll-spy highlighting, smooth scroll on click, and deep linking via URL hash

**Independent Test**: Click each menu item and verify smooth scroll to corresponding award card with menu item becoming active. Scroll through cards and verify menu auto-updates.

### Tests (US2) — TDD Red

- [ ] T035 [P] [US2] Write tests for useScrollSpy hook (mock IntersectionObserver, track active index, debounce rapid scroll changes) in src/hooks/__tests__/useScrollSpy.test.ts
- [ ] T036 [P] [US2] Write tests for AwardMenu (click triggers scrollIntoView, active item shows gold highlight, scroll-spy updates active state) in src/components/awards/__tests__/AwardMenu.test.tsx
- [ ] T037 [P] [US2] Write tests for AwardCardList (two-column layout: 178px menu left + 853px cards right, gap 80px) in src/components/awards/__tests__/AwardCardList.test.tsx

### Implementation (US2) — TDD Green

- [ ] T038 [US2] Create useScrollSpy hook (accept section IDs array, IntersectionObserver with configurable rootMargin/threshold, debounce, return activeIndex) in src/hooks/useScrollSpy.ts
- [ ] T039 [US2] Create AwardMenu Client Component ("use client", receives awards [{id, title}] from Server Component parent, renders menu items dynamically, onClick smooth scrollIntoView, subscribe to useScrollSpy, sticky top-20, w:178px, active: TargetIcon + gold text + gold bg/10% + border-bottom, inactive: white text) in src/components/awards/AwardMenu.tsx
- [ ] T040 [US2] Create AwardCardList Server Component (two-column flex-row layout, left: AwardMenu client child with serializable props, right: AwardCard server children, gap 80px) in src/components/awards/AwardCardList.tsx
- [ ] T041 [US2] Add deep linking to AwardMenu (useEffect: read window.location.hash on mount → scroll to matching section, update hash via history.replaceState on section change) in src/components/awards/AwardMenu.tsx
- [ ] T042 [US2] Integrate AwardCardList into page.tsx replacing flat card list from Phase 3 in src/app/he-thong-giai/page.tsx

**Checkpoint**: User Story 2 complete — sticky menu with scroll-spy, smooth scroll navigation, and deep linking all functional.

---

## Phase 5: User Story 4 — Discover Sun* Kudos Program (Priority: P2)

**Goal**: Promotional section with campaign info and CTA button linking to Sun* Kudos detail page

**Independent Test**: Verify Kudos section renders with "Phong trào ghi nhận" label, "Sun* Kudos" title, "ĐIỂM MỚI CỦA SAA 2025" sub-heading, description, and clickable "Chi tiết" button.

### Tests (US4) — TDD Red

- [ ] T043 [P] [US4] Write tests for KudosBanner (renders label, title, sub-heading, description, CTA button with correct link target, KUDOS watermark text) in src/components/awards/__tests__/KudosBanner.test.tsx

### Implementation (US4) — TDD Green

- [ ] T044 [US4] Create KudosBanner component (1152x500px, bg image with overflow hidden, content area 470px: label + title 57px gold + sub-heading uppercase + description + CTA button gold bg dark text with ArrowUpRightIcon, KUDOS watermark in SVN-Gotham 96px #DBD1C1) in src/components/awards/KudosBanner.tsx
- [ ] T045 [US4] Integrate KudosBanner into page.tsx below AwardCardList with 120px gap in src/app/he-thong-giai/page.tsx

**Checkpoint**: User Story 4 complete — Sun* Kudos section renders with all content and working CTA.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, responsive design, performance, and production readiness

- [ ] T046 [P] Add ARIA roles (role="navigation", aria-label="Award categories", aria-current on active item), keyboard navigation (Tab + Enter/Space), and skip-to-content link to AwardMenu in src/components/awards/AwardMenu.tsx
- [ ] T047 [P] Add semantic HTML landmarks (header, nav, main, section with aria-labels, footer) to page layout in src/app/he-thong-giai/page.tsx
- [ ] T048 [P] Add descriptive alt text to all award images and aria-hidden="true" + visually-hidden label on "Hoặc" separator in src/components/awards/
- [ ] T049 [P] Implement mobile responsive styles (<768px): stack cards vertically, horizontal scroll menu, hamburger header, reduced padding, full-width images in src/components/awards/
- [ ] T050 [P] Implement tablet responsive styles (768-1023px): reduced image size 240px, flexible content width, smaller gaps in src/components/awards/
- [ ] T051 [P] Optimize image loading: hero banner priority + sizes attribute, award images lazy loading + blur placeholder, appropriate Next.js Image sizes across src/components/awards/
- [ ] T052 Add fallback placeholder for failed award images (maintain 336x336px dimensions) in src/components/awards/AwardImage.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup) ──→ Phase 2 (Foundation) ──┬──→ Phase 3 (US1: P1) ──→ Phase 4 (US2: P1) ──→ Phase 6 (Polish)
                                            │                                                      ↑
                                            ├──→ Phase 5 (US4: P2) ────────────────────────────────┘
                                            │
                                            └──→ [US3 & US5 tested here]
```

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundation (Phase 2)**: Depends on Setup — **BLOCKS all user stories**
- **US1 (Phase 3)**: Depends on Foundation — card components need types, tokens, icons, page shell
- **US2 (Phase 4)**: Depends on US1 — scroll-spy targets award card sections created in US1
- **US4 (Phase 5)**: Depends on Foundation only — can run **in parallel** with US1/US2
- **Polish (Phase 6)**: Depends on all user stories being complete

### Within Each User Story

1. Tests MUST be written and FAIL before implementation (TDD Red)
2. Sub-components (AwardImage, AwardStat) before composite components (AwardCard)
3. Composite components before page integration
4. Story complete and independently testable before moving to next priority

### Parallel Opportunities

**Phase 2 (Foundation)**:
- T004–T010 (infrastructure) — all 7 tasks run in parallel
- T011–T012 (regression tests) — both run in parallel
- T016–T017 (NotificationBadge, ProfileButton) — both run in parallel
- T018–T019 (tests) → T020–T022 (components) — tests parallel, then components parallel
- T023–T024 (loading, error) — both run in parallel

**Phase 3 (US1)**:
- T027–T029 (tests) — all 3 run in parallel
- T030–T032 (sub-components) — all 3 run in parallel
- T033 (AwardCard) depends on T030–T032

**Phase 4 (US2)**:
- T035–T037 (tests) — all 3 run in parallel
- T038 (hook) → T039 (menu) → T040 (layout) — sequential dependency

**Cross-story parallelism**:
- US4 (Phase 5) can run in parallel with US1 (Phase 3) and US2 (Phase 4) since KudosBanner has no dependency on award card components
- All Polish tasks (T046–T052) run in parallel

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + Phase 2 (Setup + Foundation)
2. Complete Phase 3 (US1 — Award Cards) — **This is the MVP**
3. **STOP and VALIDATE**: All 6 awards render correctly with alternating layout
4. Deploy if ready — page shows awards content even without scroll-spy menu

### Incremental Delivery

1. Setup + Foundation → Deploy (page shell with hero + title)
2. Add US1 (Award Cards) → Test → Deploy
3. Add US2 (Scroll-spy Menu) → Test → Deploy
4. Add US4 (Kudos Section) → Test → Deploy
5. Polish → Final deploy

### Suggested MVP Scope

**Phase 1 + Phase 2 + Phase 3** (T001–T034, 34 tasks) delivers:
- Authenticated awards page with hero banner and branding
- All 6 award categories with complete information
- Alternating card layout with correct data
- Header with navigation and action items
- Footer with nav links
- Loading and error states

---

## Notes

- **US3 (Header) in Foundation**: Header/Footer extensions are shared infrastructure used by every page. Placed in Foundation Phase 2 (T011–T017) for backward compatibility with login page. US3 acceptance criteria testable after T026.
- **US5 (Keyvisual) in Foundation**: Hero banner, logo, and section title are structural page elements that must exist before award cards can render in context. Placed in Foundation Phase 2 (T018–T026). US5 acceptance criteria testable after T026.
- **SVN-Gotham font risk**: If unavailable, T010 can use Montserrat bold as fallback for KUDOS watermark. Only affects T044 (KudosBanner watermark). Decorative only.
- **TDD compliance**: Every implementation phase includes tests before implementation per constitution Principle IV. Regression tests (T011–T012) protect existing Header/Footer behavior.
- **Database fallback**: If Supabase setup is blocked, award data can alternatively be served from a static JSON file in src/data/awards.json (noted in plan.md). This would simplify T006 and T026.
- Commit after each task or logical group. Run tests before moving to next phase.
- Mark tasks complete as you go: `[x]`
