# Tasks: Login

**Frame**: `662:14387-Login`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install dependencies, configure tooling, prepare assets, set up fonts and design tokens.

- [x] T001 Install dev dependencies: vitest, @testing-library/react, @vitejs/plugin-react, happy-dom via yarn add -D
- [x] T002 [P] Create Vitest configuration with happy-dom environment, `@/*` path alias, React plugin | vitest.config.ts
- [x] T003 [P] Replace Geist fonts with Montserrat + Montserrat Alternates via next/font/google, update html metadata (title: "SAA 2025", description) | src/app/layout.tsx
- [x] T004 [P] Add Login design tokens to @theme inline: --color-bg-primary (#00101A), --color-btn-login (#FFEA9E), --color-bg-header (#0B0F12), --color-border-footer (#2E3940), typography tokens, spacing tokens per design-style.md | src/app/globals.css
- [x] T005 Download UI assets from Figma using get_media_files: saa-logo.png, root-further.png, hero-bg.jpg → public/images/ | public/images/

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Core i18n infrastructure and auth backend required by ALL user stories.

**CRITICAL**: No user story work can begin until this phase is complete.

- [x] T006 [P] Create i18n TypeScript type definitions: TranslationKeys interface with all Login screen string keys | src/types/i18n.ts
- [x] T007 [P] Create Vietnamese translation dictionary with all Login screen strings (hero text, button labels, footer, errors) | src/libs/i18n/vi.json
- [x] T008 [P] Create English translation dictionary with all Login screen strings matching vi.json keys | src/libs/i18n/en.json
- [x] T009 Create getTranslations(lang: string) helper: import dictionaries, validate lang param, fallback to "vi" for invalid values, return typed dictionary | src/libs/i18n/index.ts
- [x] T010 [P] Create OAuth callback route handler: extract code from searchParams, call supabase.auth.exchangeCodeForSession(code), read ?redirect= param for deep link support, redirect to ?redirect= URL (or home `/` by default) on success, redirect to /login?error=... on failure | src/app/auth/callback/route.ts
- [x] T011 Create root middleware: call existing supabase middleware for session refresh, redirect authenticated users from /login to ?redirect= URL or home `/`, redirect unauthenticated users from protected routes to /login (preserve original URL in ?redirect= param) | src/middleware.ts

**Checkpoint**: Foundation ready — i18n + auth infrastructure complete. User story implementation can now begin.

---

## Phase 3: User Story 1 — Login with Google (Priority: P1) MVP

**Goal**: A visitor can authenticate via Google OAuth and be redirected to the intended page (or home `/` by default). The login page renders with full visual design (hero, header, footer) and a working "LOGIN With Google" button.

**Independent Test**: Navigate to /login → see the login page with all visual elements → click "LOGIN With Google" → complete Google OAuth consent → verify redirect to home `/` with active session. Also: visit /login while authenticated → auto-redirect to home `/`.

### UI Components (US1)

- [x] T012 [P] [US1] Create GoogleIcon SVG component: official Google "G" logo as inline SVG, 24x24, full-color brand colors | src/components/icons/GoogleIcon.tsx
- [x] T013 [P] [US1] Create LoginButton client component ("use client"): call supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: '/auth/callback' } }) on click, isLoggingIn state with spinner + "Logging in..." text, disabled while loading, button styles per design-style.md B.3 (bg #FFEA9E, hover #FFE27A, 305x60, radius 8px), read ?error= from URL for error display, accept translations as props | src/components/login/LoginButton.tsx
- [x] T014 [P] [US1] Create HeroSection server component: hero background image via Next.js Image (priority, fill, object-cover), left gradient overlay (linear-gradient 90deg #00101A → transparent), bottom gradient overlay (linear-gradient 0deg #00101A 22.48% → transparent 51.74%), key visual "ROOT FURTHER" image (451x200), content description text from translations, responsive styles per design-style.md (mobile: px-4 py-12, tablet: px-12 py-16, desktop: px-36 py-24) | src/components/login/HeroSection.tsx
- [x] T015 [P] [US1] Create Header server component: SAA logo via Next.js Image (52x56), semi-transparent bg rgba(11,15,18,0.8), fixed top z-50, flex justify-between items-center, responsive px (mobile: 16px, tablet: 48px, desktop: 144px), placeholder slot for LanguageSelector (added in US2) | src/components/common/Header.tsx
- [x] T016 [P] [US1] Create Footer server component: copyright text "Bản quyền thuộc về Sun* © 2025" from translations, Montserrat Alternates 16/24 Bold white, border-top 1px #2E3940, centered, responsive px (mobile: 16px, tablet: 48px, desktop: 90px) | src/components/common/Footer.tsx

### Page Assembly (US1)

- [x] T017 [US1] Create Login page server component: check session via createClient() — redirect to home `/` if authenticated, read searchParams.lang (default "vi") and searchParams.error, call getTranslations(lang), compose Header + HeroSection + LoginButton + Footer, set page metadata (title: "SAA 2025 Login"), add visually-hidden h1 "SAA 2025 Login", full-screen layout with relative positioning | src/app/login/page.tsx
- [x] T018 [US1] Update root page to redirect to /login using Next.js redirect() | src/app/page.tsx

**Checkpoint**: User Story 1 complete — Google OAuth login works end-to-end with full visual design. This is the MVP.

---

## Phase 4: User Story 2 — Switch Language (Priority: P2)

**Goal**: A visitor can switch the display language between Vietnamese and English using a dropdown in the header. The selected language persists via URL query parameter.

**Independent Test**: On /login → click language selector → dropdown opens showing VN/EN → select "EN" → URL updates to ?lang=en → all page text changes to English → refresh page → language is preserved.

### UI Components (US2)

- [x] T019 [P] [US2] Create FlagVnIcon SVG component: Vietnamese flag as inline SVG, 20x15, red background with yellow star | src/components/icons/FlagVnIcon.tsx
- [x] T020 [P] [US2] Create ChevronDownIcon SVG component: chevron down indicator, 24x24, #FFFFFF stroke | src/components/icons/ChevronDownIcon.tsx
- [x] T021 [US2] Create LanguageSelector client component ("use client"): button showing current language (flag + "VN"/"EN" + chevron), dropdown with VN/EN options, update URL ?lang= param via useRouter().replace() with shallow navigation, click-outside to close, aria-haspopup="listbox" + aria-expanded, keyboard navigation (Arrow Up/Down to select, Enter to confirm, Escape to close), hover bg rgba(255,255,255,0.1), styles per design-style.md A.2 (108x56, gap 4px, radius 4px) | src/components/common/LanguageSelector.tsx

### Integration (US2)

- [x] T022 [US2] Integrate LanguageSelector into Header: add as right-side element, pass current lang prop, flex items-center layout | src/components/common/Header.tsx

**Checkpoint**: User Stories 1 & 2 complete — Login with working language switching.

---

## Phase 5: User Story 3 — View Login Page Content (Priority: P3)

**Goal**: All visual elements (logo, key visual, title, description, login button, footer) render correctly at all responsive breakpoints with proper accessibility.

**Independent Test**: Load /login → verify SAA logo, "ROOT FURTHER" key visual, description text, login button, copyright footer all visible. Resize to mobile (320px) → all content stacks vertically, no horizontal scroll. Run Lighthouse accessibility audit → no critical issues.

- [x] T023 [P] [US3] Optimize hero images for performance: add responsive sizes attribute to background image (sizes="100vw"), add priority to hero bg for LCP, verify key visual uses Next.js Image with appropriate width/height, ensure WebP/AVIF delivery, target LCP < 2.5s per TR-005 | src/components/login/HeroSection.tsx
- [x] T024 [P] [US3] Verify and refine accessibility: confirm tab order (Logo → Language Selector → Login Button), visible focus indicators on all interactive elements (outline: 2px solid), key visual alt text "ROOT FURTHER - SAA 2025", login button role="button" with aria-label, screen reader page announcement via title + h1 | src/app/login/page.tsx + src/components/
- [x] T025 [US3] Test and refine responsive layout at all breakpoints per design-style.md responsive tables: mobile 320px (px-4, font-size 16px, full-width button, stacked vertical), tablet 768px (px-12, key visual 380px), desktop 1024px+ (px-36, full Figma layout 1440px max) | src/components/ (cross-file)

**Checkpoint**: All user stories complete — fully functional, accessible, responsive Login page.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Error handling, edge cases, and production readiness.

- [x] T026 [P] Implement OAuth error display: error banner/toast below header when ?error= present, show specific messages ("Account not authorized" for unauthorized, generic for others), "Try again" button that clears error param and re-enables login | src/components/login/LoginButton.tsx
- [x] T027 [P] Add noscript fallback: display message instructing users to enable JavaScript for login functionality | src/app/login/page.tsx
- [x] T028 [P] Add login button hover/active/focus transitions per design-style.md: transition-all 200ms ease-out, hover translateY(-1px) + shadow, active translateY(0), focus outline 2px solid #FFEA9E offset 2px | src/components/login/LoginButton.tsx
- [x] T029 [P] Add language dropdown open/close animation: opacity + transform transition 200ms ease-out per design-style.md animations table | src/components/common/LanguageSelector.tsx
- [x] T030 Perform final code cleanup: remove unused imports, verify TypeScript strict compliance, ensure no console.log in production code, verify all components follow PascalCase naming convention per constitution
- [x] T031 Fix Footer font bug: load Montserrat Alternates via next/font/google in layout.tsx, add --font-montserrat-alternates CSS variable to @theme inline in globals.css, update Footer.tsx to use font-montserrat-alternates utility class instead of broken font-['Montserrat_Alternates'] arbitrary value | src/app/layout.tsx + src/app/globals.css + src/components/common/Footer.tsx
- [x] T032 Fix post-login redirect bug: change default redirect from /dashboard to home `/`. Middleware now reads `?redirect=` param from /login URL for authenticated users. Auth callback defaults to `/` instead of `/dashboard`. Login page redirects authenticated users to `/`. Root page (`/`) now checks auth — only redirects to /login for unauthenticated users, shows placeholder content for authenticated users. | src/middleware.ts + src/app/auth/callback/route.ts + src/app/login/page.tsx + src/app/page.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1: Setup ─────────────┐
                             ▼
Phase 2: Foundation ─────────┐
                             ▼
Phase 3: US1 (P1) MVP ──────┐──── Can deploy after this phase
                             ▼
Phase 4: US2 (P2) ──────────┐
                             ▼
Phase 5: US3 (P3) ──────────┐
                             ▼
Phase 6: Polish ─────────────┘
```

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundation (Phase 2)**: Depends on T001 (dev deps installed). BLOCKS all user stories.
- **US1 (Phase 3)**: Depends on Foundation completion. All component tasks (T012-T016) can run in parallel. T017 (page assembly) depends on all components. T018 depends on T017.
- **US2 (Phase 4)**: Depends on US1 completion (Header must exist). T019+T020 parallel, then T021, then T022.
- **US3 (Phase 5)**: Depends on US2 completion (all components must exist). T023+T024 parallel, then T025.
- **Polish (Phase 6)**: Depends on all user stories complete. T026-T029 all parallel.

### Parallel Opportunities

**Phase 1** (after T001):
```
T001 (install deps)
 ├── T002 (vitest config)     ──┐
 ├── T003 (fonts/layout)      ──┤── all parallel
 ├── T004 (design tokens)     ──┤
 └── T005 (download assets)   ──┘
```

**Phase 2**:
```
T006 (i18n types)     ──┐
T007 (vi.json)        ──┤── all parallel
T008 (en.json)        ──┤
T010 (auth callback)  ──┘
         │
         ▼
T009 (getTranslations) ── depends on T006-T008
T011 (middleware)       ── depends on T010
```

**Phase 3 (US1)**:
```
T012 (GoogleIcon)     ──┐
T013 (LoginButton)    ──┤
T014 (HeroSection)    ──┤── all parallel (different files)
T015 (Header)         ──┤
T016 (Footer)         ──┘
         │
         ▼
T017 (Login page)     ── depends on T012-T016
         │
         ▼
T018 (Root redirect)  ── depends on T017
```

**Phase 4 (US2)**:
```
T019 (FlagVnIcon)     ──┐── parallel
T020 (ChevronDownIcon)──┘
         │
         ▼
T021 (LanguageSelector) ── depends on T019-T020
         │
         ▼
T022 (Header update)    ── depends on T021
```

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 (Setup) + Phase 2 (Foundation)
2. Complete Phase 3 (US1: Login with Google)
3. **STOP and VALIDATE**: Test OAuth flow end-to-end
4. Deploy if ready — users can log in

### Incremental Delivery

1. Setup + Foundation → commit
2. US1 (Login with Google) → Test → Deploy as MVP
3. US2 (Language Switching) → Test → Deploy
4. US3 (Visual Polish) → Test → Deploy
5. Polish → Final deploy

---

## Notes

- Commit after each phase or logical group of tasks
- Each component task includes responsive styles (mobile-first per constitution Principle II)
- The Header in US1 does NOT include LanguageSelector — it's added in US2 (T022)
- The LoginButton handles error display from `?error=` URL param; T026 refines the UX
- All text uses translation props from i18n — no hardcoded strings
- Test files (*.test.tsx) can be added alongside each component following TDD cycle if desired
- Mark tasks complete as you go: `- [x]`
