# Feature Specification: Homepage SAA

**Frame ID**: `2167:9026`
**Frame Name**: `Homepage SAA`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-03
**Status**: Reviewed

---

## Overview

The Homepage SAA is the main landing page for the **Sun* Annual Awards 2025** (SAA) web application. It serves as the central hub introducing the awards ceremony with the theme "ROOT FURTHER". The page features a hero section with a countdown timer to the ceremony, an overview of the 6 award categories displayed in a grid, and a promotional section for the "Sun* Kudos" recognition initiative. The target audience is Sun* employees who participate in, nominate candidates for, or attend the annual awards ceremony.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Homepage and Understand Event (Priority: P1)

A visitor lands on the Homepage SAA and immediately understands the event theme, date, venue, and how long until the ceremony begins. The countdown timer provides a live sense of urgency.

**Why this priority**: This is the core purpose of the homepage — orienting the visitor and building anticipation for the event. Without this, the page has no purpose.

**Independent Test**: Navigate to `/` and verify the hero section displays the title "ROOT FURTHER", the countdown timer showing days/hours/minutes, the event time "18h30", and the venue "Nha hat nghe thuat quan doi". Verify the countdown updates in real-time.

**Acceptance Scenarios**:

1. **Given** the ceremony date is in the future, **When** a user visits the homepage, **Then** the hero section displays "ROOT FURTHER" title, "Coming soon" label, a countdown timer with DAYS/HOURS/MINUTES blocks showing zero-padded values, event time ("18h30"), venue ("Nha hat nghe thuat quan doi"), and livestream note ("Tuong thuat truc tiep tai Group Facebook Sun* Family").
2. **Given** the countdown reaches 00:00:00, **When** the timer hits zero, **Then** the "Coming soon" label is hidden and the countdown displays 00/00/00.
3. **Given** the user is on the homepage, **When** 1 minute passes, **Then** the countdown timer updates automatically to reflect the new remaining time.
4. **Given** the ceremony date is configured via environment variable (ISO-8601 datetime), **When** the page loads, **Then** the countdown calculates the difference from the current time to the configured ceremony date.

---

### User Story 2 - Browse Award Categories (Priority: P1)

A visitor explores the 6 award categories to understand the awards system and navigate to specific award details.

**Why this priority**: The awards are the central purpose of SAA — users must be able to discover and explore each award category from the homepage.

**Independent Test**: Scroll to the awards section and verify 6 award cards are visible in a 3-column grid layout. Click any card's image, title, or "Chi tiet" link and verify navigation to the Awards Information page with the URL hash corresponding to the award slug.

**Acceptance Scenarios**:

1. **Given** a user is on the homepage, **When** they scroll to the awards section, **Then** they see a section header ("Sun* annual awards 2025" / "He thong giai thuong"), a description, and 6 award cards in a 3x2 grid: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP.
2. **Given** the awards section is visible, **When** a user clicks an award card's image, title, or "Chi tiet" link, **Then** they are navigated to the Awards Information page with a URL hash (e.g., `#top-talent`) that auto-scrolls to the relevant award detail section.
3. **Given** a user hovers over an award card, **When** the cursor enters the card area, **Then** the card elevates slightly with an enhanced golden glow effect.
4. **Given** an award description exceeds 2 lines, **When** the card renders, **Then** the description is truncated with an ellipsis (...).
5. **Given** an award card has no description from the data source, **When** the card renders, **Then** the description area is hidden and the card layout adjusts (title followed directly by "Chi tiet" link).

---

### User Story 3 - Navigate Between Main Sections (Priority: P1)

A user navigates between the three main sections of the application (About SAA 2025, Awards Information, Sun* Kudos) using the header or footer navigation.

**Why this priority**: Navigation is fundamental to the application — users must be able to reach all main sections reliably.

**Independent Test**: Click each header navigation link and verify correct page navigation. Verify the active page is highlighted with gold color and underline. Repeat with footer links.

**Acceptance Scenarios**:

1. **Given** a user is on the homepage, **When** they view the header, **Then** they see the logo, navigation links ("About SAA 2025", "Awards Information", "Sun* Kudos"), notification bell, language selector ("VN"), and profile avatar.
2. **Given** the user is on "About SAA 2025" (homepage), **When** they view the header nav, **Then** "About SAA 2025" is highlighted in gold with an underline (selected state).
3. **Given** a user hovers over a non-selected nav link, **When** the cursor enters the link area, **Then** the link background changes to gold at 10% opacity and text turns gold (hover state).
4. **Given** a user navigates via keyboard (Tab), **When** focus reaches a nav link, **Then** the link displays a visible focus indicator (outline or ring) meeting WCAG 2.1 AA requirements.
5. **Given** a user clicks a selected nav link, **When** they are already on that page, **Then** the page scrolls to the top.
6. **Given** a user clicks the logo in the header or footer, **When** the click is registered, **Then** the page navigates to the homepage (or scrolls to top if already on homepage).
7. **Given** the footer is visible, **When** a user views it, **Then** they see the SAA logo, navigation links (About SAA 2025, Awards Information, Sun* Kudos, Tieu chuan chung), and copyright text "Ban quyen thuoc ve Sun* (c) 2025".

---

### User Story 4 - Learn About Sun* Kudos Initiative (Priority: P2)

A user discovers the Sun* Kudos recognition initiative from the homepage and navigates to its detail page.

**Why this priority**: Kudos is a secondary feature promoted on the homepage — important but not the primary purpose of the page.

**Independent Test**: Scroll to the Kudos section and verify the promotional banner shows "Sun* Kudos" title, "Phong trao ghi nhan" label, description text, and a "Chi tiet" button. Click the button and verify navigation to the Sun* Kudos page.

**Acceptance Scenarios**:

1. **Given** a user scrolls to the Kudos section, **When** the section is visible, **Then** they see the label "Phong trao ghi nhan", title "Sun* Kudos", a description paragraph, an illustration/image, and a "Chi tiet" button.
2. **Given** the Kudos section is visible, **When** a user clicks the "Chi tiet" button, **Then** they are navigated to the Sun* Kudos detail page.

---

### User Story 5 - Use Quick Action Widget (Priority: P2)

A user uses the floating widget button to access quick actions (e.g., writing a Kudo).

**Why this priority**: The widget provides a convenient shortcut for a common action but is supplementary to core page functionality.

**Independent Test**: Verify the floating widget button is visible in the bottom-right corner of the viewport. Click it and verify a quick action menu opens.

**Acceptance Scenarios**:

1. **Given** a user is on any scroll position of the homepage, **When** they look at the bottom-right corner, **Then** they see a fixed gold pill-shaped button (106x64px) with pen and SAA icons.
2. **Given** the widget button is visible, **When** a user clicks it, **Then** a menu of quick action options opens.

---

### User Story 6 - Use CTA Buttons in Hero Section (Priority: P2)

A user clicks the "ABOUT AWARDS" or "ABOUT KUDOS" CTA buttons in the hero section to navigate directly to the relevant pages.

**Why this priority**: These CTAs provide prominent entry points to key sections but are duplicated by header navigation.

**Independent Test**: Click "ABOUT AWARDS" and verify navigation to Awards Information page. Click "ABOUT KUDOS" and verify navigation to Sun* Kudos page.

**Acceptance Scenarios**:

1. **Given** the hero section is visible, **When** a user sees the CTA area, **Then** two buttons are displayed: "ABOUT AWARDS" and "ABOUT KUDOS".
2. **Given** a CTA button is in normal state, **When** displayed, **Then** it has a transparent background with a muted gold border and white text.
3. **Given** a user hovers over a CTA button, **When** the cursor enters the button, **Then** the background changes to gold (#FFEA9E) and text changes to dark (#00101A).
4. **Given** a user clicks "ABOUT AWARDS", **When** the click is registered, **Then** they are navigated to the Awards Information page.
5. **Given** a user clicks "ABOUT KUDOS", **When** the click is registered, **Then** they are navigated to the Sun* Kudos page.

---

### User Story 7 - Switch Language (Priority: P3)

A user switches the application language between Vietnamese and English.

**Why this priority**: Bilingual support is nice-to-have and affects the entire application, not just the homepage.

**Independent Test**: Click the "VN" language selector and verify a dropdown shows VN/EN options. Select "EN" and verify the UI text updates.

**Acceptance Scenarios**:

1. **Given** the header is visible, **When** a user clicks the language selector ("VN"), **Then** a dropdown menu appears with VN and EN options.
2. **Given** the language dropdown is open, **When** a user selects a language, **Then** the page content updates to the selected language.

---

### User Story 8 - Access Notifications (Priority: P3)

A user checks notifications via the bell icon in the header.

**Why this priority**: Notifications are a supplementary feature — the homepage functions fully without them.

**Independent Test**: Click the notification bell and verify a notification panel opens. Verify a red badge (8px dot) appears when there are unread notifications.

**Acceptance Scenarios**:

1. **Given** the user has unread notifications, **When** the header loads, **Then** a red badge dot appears on the bell icon.
2. **Given** a user clicks the notification bell, **When** the click is registered, **Then** a notification panel opens showing recent notifications.

---

### User Story 9 - Access User Profile Menu (Priority: P3)

A user opens their profile menu from the header to access profile settings or sign out.

**Why this priority**: Profile management is a secondary concern on the homepage.

**Independent Test**: Click the avatar/profile icon and verify a dropdown appears with Profile, Sign out, and Admin Dashboard (for admin users) options.

**Acceptance Scenarios**:

1. **Given** a user clicks the profile icon, **When** the dropdown opens, **Then** it shows options: Profile, Sign out, and (for admin role) Admin Dashboard.
2. **Given** the profile dropdown is open, **When** a user clicks "Sign out", **Then** they are logged out and redirected to the login page.

---

### Edge Cases

- What happens when the countdown target date is not configured? Display 00/00/00 with "Coming soon" hidden.
- What happens when the countdown env var has an invalid/malformed value? Fall back to 00/00/00 display and log a warning; do not crash the page.
- What happens when the user is not authenticated? Redirect to login page (existing auth middleware handles this).
- What happens when the awards API fails to load? Show a loading skeleton or error state for the awards section while keeping the rest of the page functional.
- What happens when the Kudos summary API fails? Show a fallback static Kudos section or hide the section gracefully.
- What happens when an award card has no description? Hide the description element; show only image, title, and "Chi tiet" link.
- What happens on extremely narrow viewports (< 320px)? Ensure no horizontal overflow; components stack vertically.
- What happens when the user has no unread notifications? The bell icon displays without a badge dot.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Header (A1) | Sticky navigation bar with logo, nav links, notification, language, profile | Click logo -> home, click links -> navigate, hover -> highlight |
| Hero/Keyvisual (3.5) | Full-width background image with gradient overlay | Static background |
| Countdown (B1) | Days/Hours/Minutes counter with digit cards | Auto-updates every minute |
| Event Info (B2) | Time, venue, and livestream note display | Static display |
| CTA Buttons (B3) | "ABOUT AWARDS" and "ABOUT KUDOS" buttons | Click -> navigate, hover -> gold fill |
| Content (B4) | "Root Further" descriptive paragraph | Static text |
| Awards Header (C1) | Section header with title and description | Static display |
| Award List (C2) | 3x2 grid of award category cards | Click -> navigate to award detail, hover -> elevate |
| Award Card (C2.x) | Card with image, title, description, detail link | Click -> navigate, hover -> glow |
| Kudos Section (D1) | Promotional banner with text and illustration | Click "Chi tiet" -> navigate |
| Widget Button (6) | Floating action button (bottom-right) | Click -> open quick action menu |
| Footer (7) | Logo, navigation links, copyright | Click links -> navigate |

### State Management

| State | Scope | Description |
|-------|-------|-------------|
| Countdown remaining time | Local (`"use client"`) | Days/hours/minutes from env var target date; updated every 60s via `setInterval` |
| Countdown expired flag | Local (`"use client"`) | Boolean; hides "Coming soon" label when true |
| Dropdown open states | Local (`"use client"`) | Boolean toggles for language, profile, notification, widget menus |
| Awards data | Server Component | Award categories fetched server-side; can be static for MVP |
| Unread notification count | Server Component | Fetched server-side; drives badge visibility |
| Current user | Global (Auth context) | User profile and role from Supabase Auth session |
| Current locale | Global (i18n context) | VN or EN; persisted via cookie or user preference |

**Loading States**: Awards section shows 6 skeleton cards; Kudos shows skeleton block; notification badge hidden until fetched.

**Error States**: Awards API failure shows error with retry; Kudos failure hides section gracefully.

### Navigation Flow

- From: Login page (after authentication), Countdown-Prelaunch page
- To:
  - Awards Information page (via header nav, CTA button, award card clicks)
  - Sun* Kudos page (via header nav, CTA button, Kudos "Chi tiet" button)
  - Profile dropdown (via profile icon)
  - Notification panel (via bell icon)
  - Language dropdown (via language selector)
  - Quick action menu (via widget button)
- See: `.momorph/SCREENFLOW.md` for full navigation map

### Visual Requirements

- **Design Style Reference**: See `design-style.md` for complete visual specs
- Responsive breakpoints: mobile (320px+), tablet (768px+), desktop (1024px+)
- Mobile-first approach per constitution (Principle II)
- Dark theme throughout (bg: #00101A)
- Gold accent (#FFEA9E) for highlights, active states, and key text
- Animations: Hover transitions on buttons (150-200ms ease), card hover elevation
- Accessibility: WCAG AA compliance, 44x44px minimum touch targets, proper alt text on images
- ARIA landmarks: `<header>` (banner), `<main>`, `<footer>` (contentinfo), `<nav>` for navigation regions
- All interactive elements must be keyboard-accessible with visible focus indicators (see design-style.md for focus states)

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a real-time countdown timer (days, hours, minutes) to the ceremony date configured via ISO-8601 environment variable.
- **FR-002**: System MUST display 6 award category cards (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP) in a responsive grid.
- **FR-003**: Users MUST be able to navigate to award detail pages by clicking award card images, titles, or "Chi tiet" links, with URL hash for auto-scroll.
- **FR-004**: System MUST display header navigation with active state highlighting (gold + underline for current page).
- **FR-005**: System MUST display a sticky header with semi-transparent background that remains visible during scroll.
- **FR-006**: Users MUST be able to switch language between VN and EN via the header language selector.
- **FR-007**: System MUST display a floating widget button (fixed position, bottom-right) for quick actions.
- **FR-008**: System MUST display unread notification badge (red dot) on the bell icon when notifications exist.
- **FR-009**: Users MUST be able to open a profile dropdown with Profile/Sign out/Admin Dashboard options.
- **FR-010**: System MUST display the footer with navigation links and copyright information.
- **FR-011**: When countdown reaches zero, system MUST hide the "Coming soon" label and display 00/00/00.
- **FR-012**: Award card descriptions MUST truncate at 2 lines with ellipsis.

### Technical Requirements

- **TR-001**: Countdown timer MUST update every minute without full page reload (client-side interval).
- **TR-002**: Page MUST be rendered as a Server Component where possible; only interactive sections (countdown, dropdowns, widget) use `"use client"`.
- **TR-003**: All images (award thumbnails, hero background, logos) MUST use Next.js Image component for optimization.
- **TR-004**: Header MUST use `position: sticky` with `backdrop-filter` or semi-transparent background.
- **TR-005**: The ceremony target date MUST be read from an environment variable (not hardcoded).
- **TR-006**: Page MUST be compatible with Cloudflare Workers edge runtime.
- **TR-007**: All navigation links MUST use Next.js `Link` component for client-side routing.

### Key Entities *(if feature involves data)*

- **Award Category**: Represents one of the 6 award types (name, slug, description, thumbnail image). Used to render the award grid and generate detail page links. Static data for MVP:

  | Name | Slug | Description |
  |------|------|-------------|
  | Top Talent | top-talent | Vinh danh top ca nhan xuat sac tren moi phuong dien |
  | Top Project | top-project | Vinh danh top du an xuat sac nhat trong nam |
  | Top Project Leader | top-project-leader | Vinh danh top truong du an xuat sac nhat |
  | Best Manager | best-manager | Vinh danh top quan ly xuat sac nhat |
  | Signature 2025 - Creator | signature-2025-creator | Vinh danh top ca nhan sang tao dot pha nhat |
  | MVP (Most Valuable Person) | mvp | Vinh danh ca nhan co dong gop gia tri nhat |
- **Event**: Ceremony event details (date/time, venue, livestream info). Used for countdown and event info display.
- **Notification**: User notification with read/unread status. Used for badge display on bell icon.
- **User**: Authenticated user profile with role (employee/admin). Used for profile dropdown options.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| /api/awards | GET | Load award categories (name, slug, description, image) | Predicted |
| /api/events/current | GET | Get current event details (ceremony date, venue, time) | Predicted |
| /api/notifications/unread | GET | Check unread notification count for badge | Predicted |
| /api/users/me | GET | Get current user profile and role | Predicted |
| /api/users/me/language | PUT | Update user language preference | Predicted |
| /api/kudos/summary | GET | Get Kudos initiative summary for homepage section | Predicted |

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Homepage loads within 2 seconds on desktop (LCP < 2s) when deployed to Cloudflare Workers edge.
- **SC-002**: All 6 award category cards are visible and clickable, each navigating to the correct award detail section.
- **SC-003**: Countdown timer accurately reflects the time remaining to the configured ceremony date, updating every minute.
- **SC-004**: Page renders correctly across mobile (320px+), tablet (768px+), and desktop (1024px+) viewports with no horizontal overflow.
- **SC-005**: Header navigation correctly highlights the active page and all links navigate to the correct destinations.
- **SC-006**: All interactive elements (buttons, links, cards) have visible hover/focus states for accessibility.

---

## Out of Scope

- Notification panel content and list (only badge indicator is in scope)
- Profile page and settings (only dropdown trigger is in scope)
- Admin Dashboard functionality
- Quick action menu content (only widget button trigger is in scope)
- Award detail page content (navigation target only)
- Sun* Kudos detail page content (navigation target only)
- "Tieu chuan chung" page (footer link only)
- Livestream functionality (static text display only)
- User authentication flow (handled by existing middleware)

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/API.yml`)
- [ ] Database design completed (`.momorph/database.sql`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)
- [x] Design style document (`.momorph/specs/2167:9026-homepage-saa/design-style.md`)

---

## Notes

- The page is designed at 1512px width — content area is 1224px centered within.
- The hero background uses an absolute-positioned image with a gradient overlay for the dark-to-transparent effect.
- The countdown timer uses a special "Digital Numbers" font for the digit display — this must be loaded as a custom web font.
- The "KUDOS" watermark uses "SVN-Gotham" font — load as a custom font or use a similar alternative.
- Footer copyright uses "Montserrat Alternates" — distinct from the main "Montserrat" font.
- Award card data (titles, descriptions, images) should ideally come from an API but can be statically defined for MVP.
- The header is an INSTANCE component (reused across screens) — implement as a shared layout component.
- The footer is also an INSTANCE component — implement as a shared layout component.
- The ceremony date in the design shows "26/12/2025" but the actual date should be configurable via environment variable.
