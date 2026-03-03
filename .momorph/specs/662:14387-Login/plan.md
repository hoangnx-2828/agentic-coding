# Implementation Plan: Login

**Frame**: `662:14387-Login`
**Date**: 2026-03-03
**Spec**: `specs/662:14387-Login/spec.md`

---

## Summary

Implement the Login screen for SAA 2025 — a full-bleed hero page with Google OAuth authentication via Supabase Auth, a language switcher (VN/EN via `?lang=` query param), and responsive layout. The page is the application entry point: unauthenticated users see the login UI; authenticated users are redirected to their intended page (or home `/` by default). Implementation leverages the existing Supabase setup (`src/libs/supabase/`) and deploys on Cloudflare Workers.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, TailwindCSS v4, @supabase/ssr, @supabase/supabase-js
**Database**: Supabase (PostgreSQL) — auth tables only (managed by Supabase Auth)
**Testing**: Vitest (unit/integration) — to be set up
**State Management**: React local state (`useState`) + URL search params
**API Style**: Next.js Route Handlers + Supabase Auth SDK

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (PascalCase components, camelCase utils, TypeScript strict)
- [x] Uses approved libraries and patterns (Supabase Auth, @supabase/ssr, TailwindCSS v4)
- [x] Adheres to folder structure guidelines (`src/app/`, `src/components/`, `src/libs/`, `src/hooks/`, `src/types/`)
- [x] Meets security requirements (server-side auth verification, no exposed secrets, CSRF protection)
- [x] Follows testing standards (TDD cycle, unit + integration tests)

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| No test framework installed yet | Must add Vitest as dev dependency | Jest — heavier, less compatible with ESM/Cloudflare Workers |
| Montserrat font not loaded | Design requires Montserrat + Montserrat Alternates | Keeping Geist — doesn't match Figma design |
| No i18n library | Simple query-param approach with JSON dictionaries; no library needed for 2 languages | next-intl — over-engineered for current scope per YAGNI |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based, following constitution folder structure
  - `src/components/login/` — Login-specific components (LoginButton, HeroSection)
  - `src/components/common/` — Reusable components (Header, Footer, LanguageSelector)
- **Styling Strategy**: TailwindCSS v4 utility classes with `@theme inline` design tokens in `globals.css`
- **Data Fetching**: Server Components for page-level data (session check); no client-side data fetching needed
- **Server vs Client boundary**:
  - **Server Component**: `LoginPage` (page.tsx) — checks session, renders layout, SSR content
  - **Client Component**: `LoginButton` — handles click → OAuth redirect, loading state
  - **Client Component**: `LanguageSelector` — handles dropdown open/close, URL param update

### Backend Approach

- **Auth Flow**: Supabase Auth PKCE flow (server-side)
  1. User clicks "LOGIN With Google" → client calls `supabase.auth.signInWithOAuth({ provider: 'google' })` with `redirectTo` pointing to `/auth/callback`
  2. Google OAuth consent screen → callback to `/auth/callback`
  3. Route handler at `/auth/callback` exchanges code for session via `supabase.auth.exchangeCodeForSession(code)`
  4. Session cookie set → redirect to `?redirect=` URL (or home `/` by default)
- **Middleware**: Existing `src/libs/supabase/middleware.ts` handles session refresh. Add root `middleware.ts` to protect routes and redirect authenticated users from `/login`.

### Integration Points

- **Existing Services**: `src/libs/supabase/client.ts`, `src/libs/supabase/server.ts`, `src/libs/supabase/middleware.ts`
- **Shared Components**: Header and Footer will be reusable across all pages
- **API Contracts**: Supabase Auth SDK (no custom API needed beyond the callback route)

### Spec Reconciliation Notes

- **`/api/auth/login` POST** (spec prediction): NOT needed. Supabase client SDK's `signInWithOAuth()` handles OAuth initiation directly from the browser — it constructs the Google OAuth URL and redirects the user. No server-side endpoint is required to initiate login.
- **Popup blocker edge case** (spec): NOT applicable. Supabase PKCE flow uses **full-page redirect** to Google's consent screen, not a popup window. The browser navigates away entirely, so popup blockers do not interfere.
- **JS-disabled edge case** (spec): The LoginButton requires JavaScript since `signInWithOAuth()` is a client-side SDK call. For a no-JS fallback, the button would need a `<noscript>` message instructing users to enable JavaScript. This is acceptable given the app is a SPA-style React application.
- **CSRF protection** (constitution III): The Supabase PKCE (Proof Key for Code Exchange) flow provides built-in CSRF protection via the `code_verifier`/`code_challenge` pair. No additional CSRF token is needed for the `/auth/callback` route.

### i18n Strategy (Simple)

- JSON dictionary files: `src/libs/i18n/vi.json`, `src/libs/i18n/en.json`
- Helper function `getTranslations(lang: string)` returns the appropriate dictionary
- Server Component reads `?lang=` from search params and passes translations as props
- Client Components receive translations via props — no context provider needed
- Default language: `vi` (Vietnamese)

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/662:14387-Login/
├── spec.md              # Feature specification (Approved)
├── design-style.md      # Design specifications
├── plan.md              # This file
└── assets/              # Screenshots
```

### Source Code (affected areas)

```text
src/
├── app/
│   ├── layout.tsx              # MODIFY — Add Montserrat font, update metadata
│   ├── globals.css             # MODIFY — Add Login design tokens to @theme
│   ├── page.tsx                # MODIFY — Redirect to /login (or make this the login page)
│   ├── login/
│   │   └── page.tsx            # NEW — Login page (Server Component)
│   └── auth/
│       └── callback/
│           └── route.ts        # NEW — OAuth callback handler
├── components/
│   ├── common/
│   │   ├── Header.tsx          # NEW — Reusable header (logo + language selector)
│   │   ├── Footer.tsx          # NEW — Reusable footer (copyright)
│   │   └── LanguageSelector.tsx # NEW — Language dropdown (Client Component)
│   ├── login/
│   │   ├── LoginButton.tsx     # NEW — Google OAuth button (Client Component)
│   │   └── HeroSection.tsx     # NEW — Hero content (key visual + text)
│   └── icons/
│       ├── GoogleIcon.tsx      # NEW — Google "G" logo icon component
│       ├── ChevronDownIcon.tsx # NEW — Chevron down icon for dropdown
│       └── FlagVnIcon.tsx      # NEW — Vietnamese flag icon
├── libs/
│   ├── supabase/
│   │   ├── client.ts           # EXISTS — No changes
│   │   ├── server.ts           # EXISTS — No changes
│   │   └── middleware.ts       # EXISTS — No changes
│   └── i18n/
│       ├── index.ts            # NEW — getTranslations() helper
│       ├── vi.json             # NEW — Vietnamese translations
│       └── en.json             # NEW — English translations
├── types/
│   └── i18n.ts                 # NEW — Translation type definitions
├── middleware.ts                # NEW — Root middleware (auth redirect + session refresh)
├── vitest.config.ts            # NEW — Vitest configuration (jsdom env, path aliases)
└── public/
    └── images/
        ├── saa-logo.png        # NEW — SAA 2025 logo (download from Figma)
        └── root-further.png    # NEW — "ROOT FURTHER" key visual (download from Figma)
        └── hero-bg.jpg         # NEW — Hero background image (download from Figma)
```

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next/font` (built-in) | - | Load Montserrat + Montserrat Alternates fonts |
| `vitest` | latest | Test framework (dev dependency) |
| `@testing-library/react` | latest | Component testing (dev dependency) |
| `@vitejs/plugin-react` | latest | Vitest React support (dev dependency) |
| `happy-dom` | latest | Vitest DOM environment (dev dependency) |

> No new production dependencies needed — leverages existing Supabase + Next.js stack.
>
> **Test file convention**: Co-locate test files with source using `*.test.ts(x)` suffix (e.g., `LoginButton.test.tsx` next to `LoginButton.tsx`). Constitution allows both co-located and `__tests__/` — we choose co-located for discoverability.

---

## Implementation Strategy

### Phase 0: Asset Preparation & Project Setup

1. Download UI assets from Figma using `get_media_files`:
   - SAA 2025 logo → `public/images/saa-logo.png`
   - "ROOT FURTHER" key visual → `public/images/root-further.png`
   - Hero background image → `public/images/hero-bg.jpg`
   - Google "G" icon (use official SVG or Icon Component)
   - Vietnamese flag icon (for language selector)
2. Install dev dependencies: `vitest`, `@testing-library/react`, `@vitejs/plugin-react`, `happy-dom`
3. Configure Vitest (`vitest.config.ts`): happy-dom environment, `@/*` path alias, React plugin
4. Add Montserrat + Montserrat Alternates fonts via `next/font/google` in `layout.tsx`
5. Update `globals.css` with Login design tokens from `design-style.md`

### Phase 1: Foundation — Auth Infrastructure (US1 backend)

1. Create root `middleware.ts`:
   - Call Supabase session refresh (using existing `src/libs/supabase/middleware.ts`)
   - Check auth status: redirect authenticated users from `/login` to `?redirect=` URL or home `/`
   - Redirect unauthenticated users from protected routes to `/login`
2. Create `/auth/callback/route.ts`:
   - Exchange OAuth code for session
   - Handle `?redirect=` param for deep link support
   - Handle errors (set error in URL params, redirect to `/login?error=...`)
3. Create i18n infrastructure:
   - `src/libs/i18n/vi.json` — Vietnamese translations for Login screen
   - `src/libs/i18n/en.json` — English translations
   - `src/libs/i18n/index.ts` — `getTranslations(lang)` helper
   - `src/types/i18n.ts` — Type definitions for translation keys

### Phase 2: Core UI Components (US1 + US3)

1. Create `src/components/login/HeroSection.tsx`:
   - Server Component (static content)
   - Hero background image with Next.js `<Image priority>`
   - Left gradient + bottom gradient overlays
   - "ROOT FURTHER" key visual image
   - Description text (from translations)
2. Create `src/components/login/LoginButton.tsx`:
   - Client Component (`"use client"`)
   - Google OAuth trigger via `supabase.auth.signInWithOAuth()`
   - Loading state (`isLoggingIn`) with spinner
   - Error display from URL params (`?error=`)
   - Accessible: `role="button"`, keyboard support
3. Create `src/components/common/Header.tsx`:
   - Server Component wrapper with Client Component `LanguageSelector`
   - SAA logo (Next.js `<Image>`)
   - Semi-transparent dark background
4. Create `src/components/common/Footer.tsx`:
   - Server Component
   - Copyright text with top border
5. Create `src/components/common/LanguageSelector.tsx`:
   - Client Component (`"use client"`)
   - Dropdown with VN/EN options
   - Updates URL `?lang=` param via `useRouter().replace()`
   - Accessible: `aria-haspopup`, `aria-expanded`, keyboard navigation
6. Create icon components in `src/components/icons/`:
   - `GoogleIcon.tsx` — Official Google "G" logo as SVG component
   - `ChevronDownIcon.tsx` — Dropdown chevron indicator
   - `FlagVnIcon.tsx` — Vietnamese flag icon
   - Per design-style.md: "Icons MUST be in Icon Components instead of svg files or img tags"

### Phase 3: Login Page Assembly (US1 + US3)

1. Create `src/app/login/page.tsx`:
   - Server Component
   - Read `searchParams.lang` for i18n (default: `vi`)
   - Read `searchParams.error` for error display
   - Check session: if authenticated, redirect to home `/`
   - Compose: Header + HeroSection + LoginButton + Footer
   - Set metadata: `title: "SAA 2025 Login"`
2. Update `src/app/page.tsx`:
   - Redirect to `/login` (or make `/login` the root page — TBD based on app structure)
3. Update `src/app/layout.tsx`:
   - Replace Geist fonts with Montserrat + Montserrat Alternates
   - Update metadata (title, description)
   - Update `<html lang>` based on query param if accessible

### Phase 4: Language Switching (US2)

1. Wire `LanguageSelector` dropdown to update `?lang=` param
2. Ensure all text components use translation keys
3. Verify SSR renders correct language from search params
4. Test language persistence across navigation

### Phase 5: Polish & Edge Cases

1. Loading states: LoginButton spinner, page skeleton
2. Error handling: OAuth error display, retry button
3. Responsive testing: Mobile (320px), Tablet (768px), Desktop (1440px)
4. Accessibility audit: Tab order, screen reader, focus indicators, color contrast
5. Performance: LCP check, image optimization, minimal client JS

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: LoginButton → Supabase OAuth → Callback → Redirect
- [x] **External dependencies**: Supabase Auth (mock in tests)
- [x] **User workflows**: Full login flow, language switching, error recovery

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | LoginButton click triggers OAuth, LanguageSelector updates URL |
| App ↔ External API | Yes | Supabase Auth OAuth flow (mocked) |
| App ↔ Data Layer | No | No direct DB access (Supabase Auth handles) |
| Cross-platform | Yes | Responsive layout on mobile/tablet/desktop |

### Test Environment

- **Environment type**: Local (Vitest + JSDOM/happy-dom)
- **Test data strategy**: Mocked Supabase responses
- **Isolation approach**: Fresh state per test, mocked modules

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase Auth SDK | Mock | Avoid external dependency in unit tests; test auth flow logic |
| Next.js navigation | Mock | `useRouter`, `redirect()` are framework internals |
| Fetch/HTTP | Mock | OAuth callback route handler testing |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Login page renders all components (header, hero, button, footer)
   - [x] Click "LOGIN With Google" initiates OAuth redirect
   - [x] OAuth callback successfully creates session and redirects to home `/` (or `?redirect=` URL)
   - [x] Authenticated user visiting `/login` is redirected to home `/`
   - [x] Language selector switches between VN and EN

2. **Error Handling**
   - [x] OAuth callback with error code displays error message
   - [x] LoginButton shows loading state during OAuth flow
   - [x] "Try again" button clears error and allows retry

3. **Edge Cases**
   - [x] Deep link redirect: `/login?redirect=/events/123` → after login, goes to `/events/123`
   - [x] Invalid `?lang=` value defaults to Vietnamese
   - [x] Double-click prevention: button disabled while loading

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Auth flow (login, callback, redirect) | 90%+ | High |
| UI components (render, interaction) | 80%+ | High |
| i18n (translations, switching) | 80%+ | Medium |
| Edge cases (errors, deep links) | 75%+ | Medium |

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Supabase OAuth PKCE flow incompatible with Cloudflare Workers | Low | High | PKCE is client-side; callback route uses standard Web APIs. Test on Workers early. |
| Montserrat font loading slows LCP | Medium | Medium | Use `next/font` with `display: swap` and `preload`. Subset to Latin + Vietnamese characters. |
| Hero background image too large for fast LCP | Medium | Medium | Compress to WebP, use Next.js `<Image>` with `priority` and responsive `sizes`. |
| Language switching causes full page reload | Low | Low | Use `router.replace()` with shallow navigation to update only search params. Server Component re-renders with new translations. |

### Estimated Complexity

- **Frontend**: Medium (multiple components, responsive, i18n, animations)
- **Backend**: Low (one callback route, middleware config)
- **Testing**: Medium (auth flow mocking, component tests, i18n tests)

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved by stakeholders
- [x] `design-style.md` complete
- [ ] Figma assets downloaded (Phase 0)
- [ ] Vitest configured (Phase 0)

### External Dependencies

- Supabase project with Google OAuth provider configured
- Google Cloud Console: OAuth 2.0 credentials (Client ID + Secret)
- Cloudflare Workers account for deployment

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate detailed task breakdown
2. **Review** tasks for parallelization opportunities
3. **Begin** Phase 0 (asset preparation + project setup)
4. **Follow** TDD cycle for each component (Red → Green → Refactor)

---

## Notes

- The root page (`/`) strategy needs confirmation: either make `/login` the root or redirect `/` → `/login`. For simplicity, recommend making the login page at `/login` and adding a redirect from `/` in middleware.
- The i18n approach is intentionally simple (JSON + helper function) per YAGNI. If the app grows to need more languages or complex pluralization, consider `next-intl` later.
- No custom API endpoints needed beyond `/auth/callback` — Supabase Auth SDK handles OAuth initiation client-side.
- The Header and Footer are designed as reusable components for the entire application, not just the Login page.
