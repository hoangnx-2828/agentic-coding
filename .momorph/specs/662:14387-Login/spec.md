# Feature Specification: Login

**Frame ID**: `662:14387`
**Frame Name**: `Login`
**File Key**: `Z9KFZ0aAoOfkVEIPuwwkZl`
**Created**: 2026-03-03
**Status**: Approved

---

## Overview

Login screen for the Sun* Annual Awards (SAA) 2025 application. This is the entry point where unauthenticated users land. The screen features a full-bleed hero visual with the "ROOT FURTHER" event branding, a brief call-to-action message, and a single Google OAuth login button. A header provides the event logo and a language switcher (Vietnamese/English). A footer displays copyright information.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Login with Google (Priority: P1)

A visitor arrives at the SAA 2025 application and needs to authenticate using their Google account to access the platform.

**Why this priority**: Authentication is the gateway to the entire application. Without it, no other feature is accessible.

**Independent Test**: Navigate to the login page, click "LOGIN With Google", complete Google OAuth, and verify redirect to the authenticated home page.

**Acceptance Scenarios**:

1. **Given** the user is not authenticated, **When** they visit the application root URL, **Then** the Login screen is displayed with the "LOGIN With Google" button visible.
2. **Given** the user is on the Login screen, **When** they click the "LOGIN With Google" button, **Then** the Google OAuth consent screen is opened.
3. **Given** the user completes Google OAuth successfully, **When** the callback is processed, **Then** the user is redirected to the intended page (or home `/` by default) and a session is created.
4. **Given** the user denies Google OAuth consent or an error occurs, **When** the callback is processed, **Then** the user is returned to the Login screen with the error message "Account not authorized" (or relevant error for other failure types).
5. **Given** the user is already authenticated, **When** they visit the login URL, **Then** they are automatically redirected to the intended page (or home `/` by default).

---

### User Story 2 - Switch Language (Priority: P2)

A visitor wants to change the display language of the application between Vietnamese and English.

**Why this priority**: Internationalization improves accessibility for the diverse Sun* workforce, but is not a blocker for core functionality.

**Independent Test**: Click the language selector, choose a different language, and verify the UI text updates accordingly.

**Acceptance Scenarios**:

1. **Given** the user is on the Login screen with language set to "VN", **When** they click the language selector, **Then** a dropdown appears showing available language options.
2. **Given** the language dropdown is open, **When** the user selects a different language (e.g., "EN"), **Then** the dropdown closes and all UI text on the page updates to the selected language.
3. **Given** the user has selected a language (e.g., "EN"), **When** they refresh the page, **Then** the URL retains `?lang=en` and the selected language is preserved.

---

### User Story 3 - View Login Page Content (Priority: P3)

A visitor sees the SAA 2025 branding and event messaging before logging in, which builds excitement and provides context about the event.

**Why this priority**: Branding and marketing content enhance user experience but do not affect core login functionality.

**Independent Test**: Load the login page and verify all visual elements (logo, key visual, title, description, footer) render correctly.

**Acceptance Scenarios**:

1. **Given** the user loads the Login page, **When** the page finishes rendering, **Then** the SAA logo, "ROOT FURTHER" key visual, descriptive text, login button, and copyright footer are all visible.
2. **Given** the page loads on a mobile device (< 768px), **When** rendered, **Then** all content stacks vertically and remains readable without horizontal scrolling.

---

### Edge Cases

- What happens when Google OAuth service is unavailable? Display a user-friendly error and retry option.
- What happens when the user's Google account is not authorized for SAA 2025? Display "Account not authorized" error message with a retry option.
- What happens when JavaScript is disabled? The page should render server-side with the login button still functional (SSR).
- What happens on very slow connections? The login button should show a loading state to prevent double-clicks.
- What happens if the browser blocks the OAuth popup? Display a message instructing the user to allow popups and provide a direct link fallback.
- What happens when the user navigates back after OAuth redirect? Redirect back to login if session was not created, or to home `/` if session exists.
- What happens when the user arrives via a deep link (e.g., `/dashboard/profile`)? Preserve the original URL via `?redirect=` param and redirect there after successful login instead of the default home `/`.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| Header (A) | `662:14391` | Top bar with logo and language selector, semi-transparent dark background | Fixed at top |
| Logo (A.1) | `I662:14391;186:2166` | Sun Annual Awards 2025 logo, top-left | Non-interactive |
| Language Selector (A.2) | `I662:14391;186:1601` | "VN" with flag icon and chevron, top-right | Click opens dropdown (frame `721:4942`) |
| Hero Section (B) | `662:14393` | Full-width background with key visual and gradient overlay | Non-interactive |
| Key Visual (B.1) | `662:14395` | "ROOT FURTHER" event title/branding image | Non-interactive |
| Content Text (B.2) | `662:14753` | "Bắt đầu hành trình của bạn cùng SAA 2025. Đăng nhập để khám phá!" | Non-interactive |
| Login Button (B.3) | `662:14425` | "LOGIN With Google" with Google icon, yellow background | Click initiates Google OAuth |
| Background Gradient | `662:14392` | Left-to-right gradient overlay on hero image | Non-interactive |
| Bottom Gradient | `662:14390` | Bottom gradient for depth effect | Non-interactive |
| Footer (7) | `662:14447` | Copyright text centered, with top border | Non-interactive |

### Navigation Flow

- **From**: Direct URL access or redirect from any protected route
- **To**: Original page (via `?redirect=` param) or home `/` by default (after successful login)
- **Triggers**:
  - Click "LOGIN With Google" → Google OAuth flow → Dashboard
  - Click Language Selector → Language dropdown overlay

### Visual Requirements

- **Responsive breakpoints**: Mobile (320px+), Tablet (768px+), Desktop (1024px+)
- **Animations/Transitions**: Button hover effect (shadow/elevation), language dropdown open/close
- **Accessibility**: WCAG AA compliance, sufficient color contrast for text on dark background, keyboard-navigable login button and language selector
  - Login button MUST have `role="button"` and be focusable via `Tab` key
  - Language selector MUST have `aria-haspopup="listbox"` and `aria-expanded` state
  - Language dropdown options MUST be navigable via `Arrow Up`/`Arrow Down` keys
  - Key visual image MUST have descriptive `alt` text: "ROOT FURTHER - SAA 2025"
  - Tab order: Logo → Language Selector → Login Button
  - Screen reader: Announce page as "SAA 2025 Login" via `<title>` and `<h1>` (visually hidden if needed)
  - Focus indicators MUST be visible on all interactive elements (see design-style.md Focus states)

> See `design-style.md` for detailed visual specifications.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide Google OAuth login as the primary authentication method. Any valid Google account is allowed (no domain restriction).
- **FR-002**: System MUST redirect authenticated users away from the login page to the original page they were trying to access (via `?redirect=` param), or to home `/` by default.
- **FR-003**: System MUST create and persist a user session upon successful Google OAuth callback.
- **FR-004**: System MUST display a specific error message when authentication fails: "Account not authorized" for unauthorized accounts, and appropriate messages for other failure types (network error, OAuth denied, etc.).
- **FR-005**: System MUST support language switching between Vietnamese and English.
- **FR-006**: System MUST preserve the selected language preference via query string parameter (`?lang=vi` or `?lang=en`). When the user switches language, the URL updates with the `lang` param. If no `lang` param is present, default to Vietnamese (`vi`).
- **FR-007**: Login button MUST show a loading/disabled state while OAuth is in progress to prevent double-clicks.

### Technical Requirements

- **TR-001**: Authentication MUST use Supabase Auth with Google OAuth provider, as specified in the constitution.
- **TR-002**: Session management MUST be handled via Supabase SSR helper (`@supabase/ssr`) and middleware (`src/libs/supabase/middleware.ts`).
- **TR-003**: The login page MUST be a Server Component by default; only the login button interaction requires `"use client"`.
- **TR-004**: All server-side code MUST be compatible with Cloudflare Workers runtime.
- **TR-005**: Page MUST achieve Largest Contentful Paint (LCP) under 2.5 seconds on 4G connections.

### Key Entities *(if feature involves data)*

- **User**: Google profile information (email, name, avatar) stored via Supabase Auth.
- **Session**: Authentication token managed by Supabase, refreshed via middleware.
- **Language Preference**: Persisted via URL query string (`?lang=vi` or `?lang=en`). Default: `vi`.

---

## State Management

### Local State (Component-level)

| State | Type | Default | Owner Component | Description |
|-------|------|---------|-----------------|-------------|
| `isLoggingIn` | `boolean` | `false` | `<LoginButton />` | True while OAuth flow is in progress; disables button and shows loading spinner |
| `loginError` | `string \| null` | `null` | `<LoginPage />` | Error message from failed OAuth callback; displayed as toast or inline message |
| `isLangDropdownOpen` | `boolean` | `false` | `<LanguageSelector />` | Controls language dropdown visibility |

### Global State / Cookies

| State | Storage | Description |
|-------|---------|-------------|
| Session | Supabase Auth (httpOnly cookie) | Managed by `@supabase/ssr` middleware; checked on every request |
| Language preference | URL query string (`?lang=vi`) | Persists selected language (`vi` / `en`); read server-side via search params for SSR. Default: `vi` |
| Redirect URL | URL search param (`?redirect=`) | Original URL before auth redirect; used to return user to intended page after login |

### Loading & Error States

| State | Visual Behavior |
|-------|-----------------|
| Page loading | Server-rendered HTML appears immediately (SSR); background image uses `priority` for fast LCP |
| OAuth in progress | Login button shows spinner icon, text changes to "Logging in...", button is disabled |
| OAuth error | Error toast/banner appears below header with message and "Try again" action |
| OAuth success | Brief redirect (no visible state — immediate navigation to `?redirect=` URL or home `/`) |

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/auth/callback` | GET | Handle Google OAuth callback and create session | New (predicted) |
| `/api/auth/login` | POST | Initiate Google OAuth redirect via Supabase | New (predicted) |
| Supabase Auth (external) | - | Google OAuth provider | Exists (Supabase built-in) |

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of users can successfully authenticate via Google OAuth within 3 clicks.
- **SC-002**: Login page loads and becomes interactive within 2.5 seconds on a standard 4G connection.
- **SC-003**: Zero authentication-related errors in production logs under normal operating conditions.
- **SC-004**: Language switching updates all visible text within 500ms without page reload.

---

## Out of Scope

- Email/password authentication (only Google OAuth for SAA 2025)
- User registration flow (handled automatically by Supabase Auth on first Google login)
- Password reset functionality
- Multi-factor authentication (MFA)
- Admin/role-based access control on the login page

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/API.yml`)
- [ ] Database design completed (`.momorph/database.sql`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)

---

## Notes

- The login screen uses a full-bleed background image with gradient overlays. The key visual "ROOT FURTHER" is rendered as an image asset, not text — ensure it has proper `alt` text for accessibility.
- The language selector links to frame `721:4942` (Dropdown-ngon-ngu), which should be specified separately.
- All text content is currently in Vietnamese. Internationalization infrastructure (i18n) should be set up to support both VN and EN.
- The Google icon within the login button should be the official Google "G" logo for brand compliance.
- This screen has **no user-input form fields** — authentication is entirely delegated to Google OAuth. Therefore, no client-side input validation is required. Server-side validation occurs at the OAuth callback endpoint (verify token, check email domain if restricted).
