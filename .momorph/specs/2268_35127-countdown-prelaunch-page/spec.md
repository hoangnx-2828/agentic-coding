# Feature Specification: Countdown - Prelaunch Page

**Frame ID**: `2268:35127`
**Frame Name**: `Countdown - Prelaunch page`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-04
**Status**: Draft

---

## Overview

The Countdown - Prelaunch Page is a full-screen landing page displayed to users before the Sun* Annual Awards (SAA) 2025 event officially begins. It features a visually striking dark background with colorful abstract art and a real-time countdown timer showing days, hours, and minutes remaining until the event starts. When the countdown reaches zero, users are automatically redirected to the Homepage SAA. This page serves as a teaser and builds anticipation for the upcoming event.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Event Countdown (Priority: P1)

A user visits the SAA application before the event has started. They see a full-screen countdown page with a visually appealing dark background and colorful art. The page displays the remaining time (days, hours, minutes) until the event begins. The countdown updates in real-time so the user knows exactly when the event will start.

**Why this priority**: This is the core and only functionality of this page. Without the countdown, the page has no purpose.

**Independent Test**: Navigate to the app before the event start date. Verify the countdown timer is displayed with correct remaining time values for days, hours, and minutes. Wait at least one minute and verify the minutes value decrements by 1.

**Acceptance Scenarios**:

1. **Given** the current date/time is before the event start date, **When** a user navigates to the application, **Then** they see the Countdown - Prelaunch page with the title "Sự kiện sẽ bắt đầu sau" and a countdown timer showing remaining days, hours, and minutes.

2. **Given** the countdown page is displayed, **When** one minute elapses, **Then** the minutes value decrements by 1 (and hours/days update accordingly on rollover).

3. **Given** the event is 2 days, 5 hours, and 20 minutes away, **When** the page loads, **Then** the countdown shows "0" in the days tens-digit box, "2" in the days ones-digit box, "0" in the hours tens-digit box, "5" in the hours ones-digit box, "2" in the minutes tens-digit box, and "0" in the minutes ones-digit box.

---

### User Story 2 - Automatic Redirect When Event Starts (Priority: P1)

A user is on the countdown page when the countdown reaches zero. The page automatically redirects them to the Homepage SAA without requiring any user interaction.

**Why this priority**: This is essential for the transition from prelaunch to live event. Without this, users would be stuck on a zeroed-out countdown page.

**Independent Test**: Set the event start time to a near-future moment (e.g., 1 minute from now). Wait for the countdown to reach zero and verify automatic redirection to the Homepage SAA.

**Acceptance Scenarios**:

1. **Given** the user is viewing the countdown page, **When** the countdown reaches 00 days, 00 hours, 00 minutes, **Then** the user is automatically redirected to the Homepage SAA.

2. **Given** the event has already started (start date is in the past), **When** a user navigates to the countdown page URL directly, **Then** they are immediately redirected to the Homepage SAA.

---

### User Story 3 - Responsive Countdown Display (Priority: P2)

A user accesses the countdown page from a mobile phone or tablet. The countdown timer and background adapt to the smaller screen size while remaining fully readable and visually appealing.

**Why this priority**: Important for accessibility across devices, but the primary experience is designed for desktop.

**Independent Test**: Open the countdown page on mobile (320px width) and tablet (768px width) viewports. Verify the countdown timer is fully visible, digits are readable, and the background image/gradient renders correctly without horizontal scrolling.

**Acceptance Scenarios**:

1. **Given** a user opens the page on a mobile device (< 768px), **When** the page loads, **Then** the countdown timer is visible within the viewport with appropriately scaled digit boxes and text.

2. **Given** a user opens the page on a tablet (768px-1023px), **When** the page loads, **Then** the countdown timer is displayed with medium-sized components that fit the viewport.

3. **Given** any viewport width, **When** the page loads, **Then** there is no horizontal scrollbar and all content is visible.

---

### User Story 4 - Internationalization of Countdown Labels (Priority: P3)

The countdown page title and unit labels can be displayed in different languages based on the user's language preference (Vietnamese, English, Japanese).

**Why this priority**: Nice-to-have since the current design uses a mix of Vietnamese title with English labels, suggesting i18n may be needed later.

**Independent Test**: Switch the application language to each supported locale and verify the title text and countdown labels update accordingly.

**Acceptance Scenarios**:

1. **Given** the user's language is set to Vietnamese, **When** the page loads, **Then** the title shows "Sự kiện sẽ bắt đầu sau" and labels show "DAYS", "HOURS", "MINUTES" (or Vietnamese equivalents if translated).

2. **Given** the user's language is set to English, **When** the page loads, **Then** the title shows the English equivalent and labels remain "DAYS", "HOURS", "MINUTES".

---

### Edge Cases

- What happens when the server clock and client clock are out of sync? The countdown target should come from the server (event start time), and the client calculates the remaining time locally to avoid drift.
- How does the page handle network errors when fetching the event start time? Show a loading state or fallback message, then retry.
- What if no event is currently configured (no start date)? Show a generic "Coming Soon" message instead of a zeroed-out countdown.
- What happens if the user has JavaScript disabled? The page should render with server-side values for the initial countdown, but real-time updates will not work.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Background Image | Full-bleed colorful abstract/topographic art on right side | Static, no interaction |
| Gradient Overlay | Diagonal gradient (18deg) fading from solid dark (#00101A) at bottom-left to transparent at top-right | Static, no interaction |
| Countdown Title | "Sự kiện sẽ bắt đầu sau" - centered text | Static display (i18n-ready) |
| Countdown Timer | Three units (Days, Hours, Minutes) with LED-style digit boxes | Auto-updates every minute |
| Digit Box | Glassmorphism card (77x123px) with gold border, blur backdrop, and large digit | Updates when parent value changes |
| Countdown Label | Bold uppercase text (DAYS / HOURS / MINUTES) below digit pair | Static display |

### Navigation Flow

- **From**: Direct URL access (app root before event starts), or redirect from any protected route before event date
- **To**: Homepage SAA (automatic redirect when countdown reaches zero)
- **Triggers**: Countdown reaching zero triggers redirect; event start date passing triggers redirect on page load

### Visual Requirements

- **Responsive breakpoints**: Mobile (< 768px), Tablet (768px-1023px), Desktop (>= 1024px)
- **Animations/Transitions**: Optional digit flip animation on value change (300ms ease-out); page fade-in on load (500ms)
- **Accessibility**: Color contrast ratio > 15:1 for white text on dark background (WCAG AAA); countdown values should be announced by screen readers using `aria-live="polite"`
- **See [design-style.md](./design-style.md)** for complete visual specifications

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a countdown timer showing remaining days, hours, and minutes until the event start date.
- **FR-002**: System MUST fetch the event start date/time from the server via API on page load.
- **FR-003**: System MUST update the countdown timer in real-time (at least once per minute).
- **FR-004**: System MUST automatically redirect users to the Homepage SAA when the countdown reaches zero.
- **FR-005**: System MUST immediately redirect users to the Homepage SAA if the event has already started (start date is in the past).
- **FR-006**: System MUST display each countdown digit individually in a separate digit box (2 boxes per unit: tens and ones).
- **FR-007**: System MUST display the countdown title text "Sự kiện sẽ bắt đầu sau" above the timer.
- **FR-008**: System MUST display unit labels (DAYS, HOURS, MINUTES) below each digit pair.

### Technical Requirements

- **TR-001**: The countdown calculation MUST use the server-provided event start time as the target, with client-side `Date.now()` for current time to ensure accuracy.
- **TR-002**: The page MUST be a Server Component with client-side interactivity only for the countdown timer logic (`"use client"` directive on the timer component only).
- **TR-003**: The background image MUST use Next.js `<Image>` component with `priority` attribute for LCP optimization.
- **TR-004**: The page MUST be compatible with Cloudflare Workers edge runtime.
- **TR-005**: Custom font "Digital Numbers" MUST be self-hosted and loaded via `next/font/local` or equivalent.
- **TR-006**: The glassmorphism effect (`backdrop-filter: blur()`) MUST have a graceful fallback for browsers that don't support it.

### Key Entities *(if feature involves data)*

- **Event**: Represents the SAA event. Key attributes: `id`, `name`, `start_at` (ISO 8601 datetime), `status` (upcoming/active/ended).

---

## State Management

### Local Component State

| State | Type | Initial Value | Purpose |
|-------|------|---------------|---------|
| `countdownTarget` | `Date \| null` | `null` | Event start datetime from API |
| `days` | `number` | `0` | Remaining days (0–99) |
| `hours` | `number` | `0` | Remaining hours (0–23) |
| `minutes` | `number` | `0` | Remaining minutes (0–59) |
| `isLoading` | `boolean` | `true` | API fetch in progress |
| `error` | `string \| null` | `null` | API error message |

### Global State

| State | Store | Read/Write | Purpose |
|-------|-------|------------|---------|
| `eventStartAt` | Event store (shared with Homepage SAA) | Read | Cached event start datetime to avoid redundant API calls |

### Loading & Error States

| State | UI Behavior |
|-------|-------------|
| **Loading** | Dark background with gradient renders immediately (static). Countdown area shows a subtle skeleton or no digits until API responds. |
| **Error (recoverable)** | Retry API call with exponential backoff (max 3 attempts). Show last cached `eventStartAt` if available. |
| **Error (unrecoverable)** | Display "Coming Soon" message in place of countdown timer. No digits shown. |
| **Active Countdown** | Full countdown display with ticking digits, title, labels. |
| **Countdown Complete** | All digits show "00". Brief fade-out transition (300ms), then redirect to Homepage SAA via `router.replace('/')`. |

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/api/events/current` | GET | Fetch current/upcoming event details including `start_at` for countdown target | Predicted (may exist from Homepage SAA) |

### Predicted Response Schema

```json
{
  "id": "string",
  "name": "string",
  "start_at": "2026-04-15T09:00:00+07:00",
  "status": "upcoming" | "active" | "ended"
}
```

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Countdown timer displays correct remaining time (within 1-minute accuracy) relative to the server-provided event start date.
- **SC-002**: Automatic redirect to Homepage SAA occurs within 5 seconds of the countdown reaching zero.
- **SC-003**: Page loads within 2 seconds on desktop and 3 seconds on mobile (LCP metric).
- **SC-004**: Page renders correctly across all supported viewports (320px to 1920px+) without horizontal scrolling.
- **SC-005**: Glassmorphism digit boxes render correctly in Chrome, Firefox, Safari, and Edge (latest versions).

---

## Out of Scope

- Seconds display in the countdown (design only shows Days, Hours, Minutes)
- User authentication on the countdown page (this is a public/pre-auth page)
- Notification/reminder for users about event start time
- Countdown to multiple events (only the current/upcoming event)
- Admin interface for setting the event start date
- Sound effects or audio on countdown reaching zero

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/API.yml`) — Predicted API only
- [ ] Database design completed (`.momorph/database.sql`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)

---

## Notes

- The Figma design shows Vietnamese title text ("Sự kiện sẽ bắt đầu sau") with English countdown labels (DAYS, HOURS, MINUTES). This mixed-language approach may be intentional for the design aesthetic, or it may need i18n support — confirm with the design team.
- The design does not show a header, footer, or navigation elements. This page is intended to be a standalone full-screen experience.
- The background image (node `2268:35129`) must be exported from Figma as a high-quality asset. It is a colorful abstract topographic/wave pattern.
- The "Digital Numbers" font is a specialty LED/LCD-style font. Ensure licensing allows web usage, or find an equivalent open-source alternative (e.g., "DSEG" family).
- The countdown page should be the default route (`/`) when the event hasn't started. Consider using Next.js middleware to check event status and redirect accordingly.
- The design uses only 3 time units (Days, Hours, Minutes) — no Seconds. This simplifies the update interval to once per minute rather than once per second.
