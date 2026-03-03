# Feature Specification: Login

**Frame ID**: `662:14387`
**Frame Name**: `Login`
**File Key**: `Z9KFZ0aAoOfkVEIPuwwkZl`
**Created**: 2026-03-03
**Status**: Draft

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
3. **Given** the user completes Google OAuth successfully, **When** the callback is processed, **Then** the user is redirected to the main application dashboard and a session is created.
4. **Given** the user denies Google OAuth consent or an error occurs, **When** the callback is processed, **Then** the user is returned to the Login screen with an appropriate error message.
5. **Given** the user is already authenticated, **When** they visit the login URL, **Then** they are automatically redirected to the main application dashboard.

---

### User Story 2 - Switch Language (Priority: P2)

A visitor wants to change the display language of the application between Vietnamese and English.

**Why this priority**: Internationalization improves accessibility for the diverse Sun* workforce, but is not a blocker for core functionality.

**Independent Test**: Click the language selector, choose a different language, and verify the UI text updates accordingly.

**Acceptance Scenarios**:

1. **Given** the user is on the Login screen with language set to "VN", **When** they click the language selector, **Then** a dropdown appears showing available language options.
2. **Given** the language dropdown is open, **When** the user selects a different language (e.g., "EN"), **Then** the dropdown closes and all UI text on the page updates to the selected language.
3. **Given** the user has selected a language, **When** they refresh the page, **Then** the selected language preference is preserved.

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
- What happens when the user's Google account is not authorized for SAA 2025? Display an access-denied message with instructions.
- What happens when JavaScript is disabled? The page should render server-side with the login button still functional (SSR).
- What happens on very slow connections? The login button should show a loading state to prevent double-clicks.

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
| Content Text (B.2) | `662:14753` | "Bat dau hanh trinh cua ban cung SAA 2025. Dang nhap de kham pha!" | Non-interactive |
| Login Button (B.3) | `662:14425` | "LOGIN With Google" with Google icon, yellow background | Click initiates Google OAuth |
| Background Gradient | `662:14392` | Left-to-right gradient overlay on hero image | Non-interactive |
| Bottom Gradient | `662:14390` | Bottom gradient for depth effect | Non-interactive |
| Footer (7) | `662:14447` | Copyright text centered, with top border | Non-interactive |

### Navigation Flow

- **From**: Direct URL access or redirect from any protected route
- **To**: Main application dashboard (after successful login)
- **Triggers**:
  - Click "LOGIN With Google" → Google OAuth flow → Dashboard
  - Click Language Selector → Language dropdown overlay

### Visual Requirements

- **Responsive breakpoints**: Mobile (320px+), Tablet (768px+), Desktop (1024px+)
- **Animations/Transitions**: Button hover effect (shadow/elevation), language dropdown open/close
- **Accessibility**: WCAG AA compliance, sufficient color contrast for text on dark background, keyboard-navigable login button and language selector

> See `design-style.md` for detailed visual specifications.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide Google OAuth login as the primary authentication method.
- **FR-002**: System MUST redirect authenticated users away from the login page to the dashboard.
- **FR-003**: System MUST create and persist a user session upon successful Google OAuth callback.
- **FR-004**: System MUST display an error message when authentication fails or is denied.
- **FR-005**: System MUST support language switching between Vietnamese and English.
- **FR-006**: System MUST preserve the selected language preference across page reloads.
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
- **Language Preference**: Stored in cookie or localStorage for persistence.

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
- [ ] Screen flow documented (`.momorph/SCREENFLOW.md`) — in progress

---

## Notes

- The login screen uses a full-bleed background image with gradient overlays. The key visual "ROOT FURTHER" is rendered as an image asset, not text — ensure it has proper `alt` text for accessibility.
- The language selector links to frame `721:4942` (Dropdown-ngon-ngu), which should be specified separately.
- All text content is currently in Vietnamese. Internationalization infrastructure (i18n) should be set up to support both VN and EN.
- The Google icon within the login button should be the official Google "G" logo for brand compliance.
