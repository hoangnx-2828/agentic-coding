# Feature Specification: Hệ thống giải thưởng SAA 2025

**Frame ID**: `313:8436`
**Frame Name**: `Hệ thống giải`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-04
**Status**: Draft

---

## Overview

The "Hệ thống giải thưởng SAA 2025" (SAA 2025 Award System) page is a dedicated informational page for the Sun* Annual Awards 2025 campaign. It presents the complete award categories, their descriptions, prize quantities, and monetary values in a visually rich, dark-themed layout. The page features a hero keyvisual banner, a two-column layout with a sticky left-side category navigation and detailed award cards on the right, and a promotional Sun* Kudos section at the bottom.

**Target Users**: All Sun* employees (Sunners) who want to learn about the SAA 2025 award categories and prize details.

**Business Context**: Part of the Sun* Annual Awards 2025 (SAA 2025) internal campaign website. This page serves as the primary reference for understanding all available award categories, their criteria, and prize values.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse Award Categories (Priority: P1)

A Sunner visits the award system page to understand what award categories exist in SAA 2025, what each award recognizes, how many prizes are available, and the monetary value of each prize.

**Why this priority**: Core purpose of the page - without this, the page delivers no value. Every user comes here to learn about the awards.

**Independent Test**: Load the page and verify all 6 award categories render with correct titles, descriptions, quantities, and values.

**Acceptance Scenarios**:

1. **Given** a logged-in Sunner, **When** they navigate to the awards page, **Then** they see a hero banner, section title "Hệ thống giải thưởng SAA 2025", and all 6 award cards (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP) with their descriptions, prize quantities, and values.
2. **Given** the page is loaded, **When** the user scrolls through the award cards, **Then** each card displays: award image (336x336px), title with icon, description text, "Số lượng giải thưởng" with number and unit, and "Giá trị giải thưởng" with VND amount.
3. **Given** the Signature 2025 card, **When** it renders, **Then** it shows two prize values separated by "Hoặc" (Or): "5.000.000 VNĐ cho giải cá nhân" and "8.000.000 VNĐ cho giải tập thể".

---

### User Story 2 - Navigate Between Award Categories (Priority: P1)

A Sunner uses the left sidebar menu to quickly jump between award categories without manually scrolling through the long page.

**Why this priority**: Essential for usability on a long page (6410px). Without navigation, users must scroll through all content to find a specific award.

**Independent Test**: Click each menu item and verify smooth scroll to the corresponding award card, with the menu item becoming active.

**Acceptance Scenarios**:

1. **Given** the page is loaded, **When** the user clicks "Top Project" in the left menu, **Then** the page smoothly scrolls to the Top Project award card and the "Top Project" menu item becomes visually active (gold highlight).
2. **Given** the user is viewing the Best Manager card, **When** they scroll up to the Top Talent section, **Then** the left menu automatically updates to highlight "Top Talent" (scroll-spy behavior).
3. **Given** the left menu is visible, **When** the user scrolls down through award cards, **Then** the menu remains sticky/fixed in the viewport alongside the content.
4. **Given** a direct URL with hash fragment (e.g., `/awards#mvp`), **When** the page loads, **Then** it scrolls to the MVP award card and activates the corresponding menu item.

---

### User Story 3 - View Page with Header Navigation (Priority: P2)

A Sunner uses the shared header to navigate between the main SAA 2025 pages (About SAA, Award Information, Sun* Kudos) and access account actions.

**Why this priority**: Header navigation is shared across all SAA pages and provides global navigation context. Important but not unique to this page.

**Independent Test**: Verify header renders with correct nav items, active state on "Award Information", and all links work.

**Acceptance Scenarios**:

1. **Given** the page is loaded, **When** the header renders, **Then** it shows: Logo, "About SAA 2025" link, "Award Information" link (active/gold, with underline indicator), "Sun* Kudos" link, Notification bell (with badge), Language selector (VN flag), and Profile icon.
2. **Given** the header, **When** the user clicks "About SAA 2025", **Then** they navigate to the About SAA page.
3. **Given** the header, **When** the user scrolls down the page, **Then** the header remains sticky at the top.

---

### User Story 4 - Discover Sun* Kudos Program (Priority: P2)

A Sunner learns about the Sun* Kudos recognition program through the promotional section at the bottom of the awards page.

**Why this priority**: Promotes a new SAA 2025 feature. Secondary to the main awards content but drives engagement with the Kudos program.

**Independent Test**: Verify the Kudos section renders with title, description, and a clickable "Chi tiết" button.

**Acceptance Scenarios**:

1. **Given** the user scrolls past all award cards, **When** the Sun* Kudos section appears, **Then** it displays: "Phong trào ghi nhận" label, "Sun* Kudos" title (large, gold), "ĐIỂM MỚI CỦA SAA 2025" sub-heading, description text about the recognition program, and a "Chi tiết" CTA button with arrow icon.
2. **Given** the Kudos section is visible, **When** the user clicks "Chi tiết", **Then** they navigate to the Sun* Kudos detail page.

---

### User Story 5 - View Keyvisual and Branding (Priority: P3)

A Sunner sees the campaign branding through the hero banner and Root Further logo when landing on the page.

**Why this priority**: Branding and atmosphere. Important for the campaign feel but doesn't deliver functional value.

**Independent Test**: Verify hero banner image loads and Root Further logo renders correctly.

**Acceptance Scenarios**:

1. **Given** a logged-in Sunner, **When** they land on the page, **Then** they see the keyvisual hero banner (full-width, 547px height) with the campaign artwork.
2. **Given** the page is loaded, **When** the banner renders, **Then** the Root Further logo (338x150px) appears below it.

---

### Edge Cases

- What happens when the awards API fails to load? Display a loading skeleton or error state with retry option.
- What happens when an award image fails to load? Show a fallback placeholder maintaining the 336x336px dimensions.
- What happens on very small screens where the two-column layout doesn't fit? Collapse menu to horizontal tabs or hide, stack cards vertically.
- What happens when the user navigates directly via URL hash to a non-existent award ID? Scroll to the top of the awards section.
- What happens when the page is accessed without authentication? Redirect to login page.
- What happens while the awards API is loading? Show skeleton placeholders for the award cards and menu items.
- What happens if the API returns fewer than 6 awards? Render only the returned awards; menu items should match the returned set.
- What happens when the user switches language while on this page? Reload award data in the new language; maintain current scroll position.
- What happens if the user scrolls quickly through all sections? Scroll-spy should debounce and settle on the final visible section.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Header | Sticky top bar with logo, nav links, language, notifications, profile | Click nav links, sticky on scroll |
| Keyvisual | Full-width hero banner image (1440x547px) | Static display |
| Root Further Logo | Campaign branding image (338x150px) | Static display |
| Section Title | "Sun* Annual Awards 2025" subtitle + "Hệ thống giải thưởng SAA 2025" main title | Static display |
| Award Menu (Left) | Sticky sidebar with 6 category links | Click to scroll, scroll-spy active state |
| Award Card | Info block with image, title, description, quantity, value | Static display (scroll target) |
| Award Image | 336x336px bordered image with award name overlay | Static display |
| Award Content | Title + description + stats section | Static display |
| Quantity Stat | "Số lượng giải thưởng:" label + number + unit | Static display |
| Value Stat | "Giá trị giải thưởng:" label + VND amount + note | Static display |
| "Hoặc" Separator | Divider between dual prize values (Signature 2025 only) | Static display |
| Sun* Kudos Block | Promotional section with label ("Phong trào ghi nhận"), title ("Sun* Kudos"), sub-heading ("ĐIỂM MỚI CỦA SAA 2025"), description, CTA | Click "Chi tiết" button |
| Footer | Logo, nav links ("About SAA 2025", "Award Information", "Sun* Kudos", "Tiêu chuẩn chung"), copyright text | Click nav links |

### Navigation Flow

- **From**: Homepage SAA (via "About Awards" CTA, header nav, award card "Chi tiết" buttons, footer link)
- **To**: About SAA 2025 (header/footer), Sun* Kudos (header/footer/"Chi tiết" button), Language/Notification/Profile dropdowns
- **In-page**: Menu items → corresponding award cards (smooth scroll)
- **Deep links**: `/awards` or `/he-thong-giai` with hash fragment support (`#top-talent`, `#top-project`, etc.)

### Visual Requirements

- **Theme**: Dark (background #00101A, gold accents #FFEA9E, white text)
- **Responsive breakpoints**: Mobile (<768px), Tablet (768-1023px), Desktop (>=1024px)
- **Animations/Transitions**: Smooth scroll on menu click (300ms), menu item state transitions (150ms), sticky header/menu
- **Accessibility**: See detailed requirements below
- **See**: `design-style.md` for complete visual specifications

### Accessibility Requirements

- **WCAG AA compliance**: All text must meet 4.5:1 contrast ratio against #00101A background (gold #FFEA9E = 11.2:1, white #FFF = 18.1:1 — both pass)
- **Keyboard navigation**: Left menu items must be focusable via Tab key and activatable via Enter/Space
- **Focus indicators**: Visible focus ring on all interactive elements (menu items, header nav, CTA button)
- **ARIA roles**: Menu list should use `role="navigation"` with `aria-label="Award categories"`; each menu item should use `aria-current="true"` when active
- **Scroll behavior**: When a menu item is activated via keyboard, scroll to the target section and move focus to the section heading
- **Skip link**: Provide a "Skip to content" link that bypasses the header
- **Images**: All award images must have descriptive `alt` text (e.g., "Top Talent award illustration")
- **Landmarks**: Use semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)
- **Note**: "Hoặc" (Or) separator text uses color #2E3940 on #00101A background (~1.5:1 ratio, fails WCAG). This is decorative — the dual values above/below provide sufficient context. Consider adding `aria-hidden="true"` and using a visually-hidden "or" label for screen readers

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display all 6 award categories with title, description, quantity, unit type, and prize value
- **FR-002**: System MUST render a sticky left-side navigation menu with all 6 award category names
- **FR-003**: Users MUST be able to click a menu item to smooth-scroll to the corresponding award card
- **FR-004**: System MUST implement scroll-spy to automatically highlight the menu item corresponding to the currently visible award card
- **FR-005**: System MUST display the Signature 2025 card with dual prize values (individual: 5M VNĐ, collective: 8M VNĐ) separated by "Hoặc"
- **FR-006**: System MUST render the Sun* Kudos promotional section with a "Chi tiết" CTA button linking to the Kudos detail page
- **FR-007**: System MUST display a sticky header with navigation links, language selector, notification bell, and profile icon
- **FR-008**: System MUST support deep linking via URL hash fragments for each award category
- **FR-009**: System MUST render award cards in alternating layout: odd cards (1,3,5) image-left, even cards (2,4,6) image-right
- **FR-010**: System MUST display the keyvisual hero banner at full width with proper cropping

### Technical Requirements

- **TR-001**: Page MUST load within 3 seconds on a standard connection (LCP < 2.5s)
- **TR-002**: Page MUST require authentication - redirect unauthenticated users to login
- **TR-003**: Award images MUST be lazy-loaded as they scroll into viewport
- **TR-004**: Intersection Observer API SHOULD be used for scroll-spy behavior
- **TR-005**: Page MUST support i18n (Vietnamese as default, with language selector)

### Key Entities *(data)*

- **Award Category**: Represents a single award type (id, title, description, image, quantity, unit_type, prize_value, prize_note). Special case: Signature 2025 has dual prize values.
- **Award Data Summary**:

| Award | Quantity | Unit | Prize Value |
|-------|----------|------|-------------|
| Top Talent | 10 | Cá nhân (Individual) | 7.000.000 VNĐ / giải |
| Top Project | 02 | Tập thể (Team) | 15.000.000 VNĐ / giải |
| Top Project Leader | 03 | Cá nhân (Individual) | 7.000.000 VNĐ / giải |
| Best Manager | 01 | Cá nhân (Individual) | 10.000.000 VNĐ / giải |
| Signature 2025 - Creator | 01 | Cá nhân hoặc Tập thể | 5.000.000 VNĐ (cá nhân) / 8.000.000 VNĐ (tập thể) |
| MVP | 01 | Cá nhân (Individual) | 15.000.000 VNĐ / giải |

---

## State Management

### Local Component State

| State | Type | Initial Value | Updated By |
|-------|------|---------------|------------|
| activeMenuIndex | number | 0 (or from URL hash) | Scroll-spy (Intersection Observer), menu click |
| isLoading | boolean | true | API response |
| error | Error \| null | null | API failure |
| awards | Award[] | [] | API response |
| scrollPositions | Map<string, number> | {} | Calculated on mount |

### Global State (Shared)

| State | Store | Used For |
|-------|-------|----------|
| user | Auth Store | Header profile display, auth check |
| token | Auth Store | API authorization header |
| language | Settings Store | i18n, API locale parameter |
| unreadCount | Notification Store | Header notification badge |

### Loading States

| State | UI Behavior |
|-------|-------------|
| Initial load | Skeleton placeholders for menu (6 items) and cards (first 2 visible). Header and keyvisual render immediately (static). |
| Award images | Lazy-loaded with blur placeholder or shimmer effect |
| API error | Error message with retry button in the awards section. Header, keyvisual, and footer still visible. |
| Empty data | "No awards available" message (unlikely but handled) |

### Cache Strategy

- Awards data is campaign-static — cache aggressively (SWR with long stale time or static generation)
- User/notification data — standard SWR with short stale time
- Images — browser cache with immutable headers (campaign assets don't change)

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| /api/awards | GET | Load all award categories with details | Predicted (New) |
| /api/awards/:id | GET | Load a single award category (for deep link preload) | Predicted (New) |
| /api/notifications/unread | GET | Get unread notification count for badge | Predicted (Exists) |
| /api/users/me | GET | Get current user profile for header | Predicted (Exists) |

### Predicted API Response: GET /api/awards

```json
{
  "awards": [
    {
      "id": "top-talent",
      "title": "Top Talent",
      "description": "Giải thưởng Top Talent vinh danh những cá nhân xuất sắc...",
      "imageUrl": "/awards/top-talent.png",
      "quantity": 10,
      "unitType": "individual",
      "unitLabel": "Cá nhân",
      "prizeValues": [
        {
          "amount": 7000000,
          "currency": "VND",
          "label": "cho mỗi giải thưởng"
        }
      ],
      "order": 1
    },
    {
      "id": "signature-2025",
      "title": "Signature 2025 - Creator",
      "description": "Giải thưởng Signature vinh danh...",
      "imageUrl": "/awards/signature-2025.png",
      "quantity": 1,
      "unitType": "individual_or_team",
      "unitLabel": "Cá nhân hoặc tập thể",
      "prizeValues": [
        {
          "amount": 5000000,
          "currency": "VND",
          "label": "cho giải cá nhân"
        },
        {
          "amount": 8000000,
          "currency": "VND",
          "label": "cho giải tập thể"
        }
      ],
      "order": 5
    }
  ]
}
```

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 6 award categories render correctly with complete information (title, description, image, quantity, value) - 100% content accuracy
- **SC-002**: Menu scroll-spy correctly tracks and highlights the visible section during scroll - tested across all 6 sections
- **SC-003**: Page achieves LCP < 2.5s on desktop, < 4s on mobile (3G)
- **SC-004**: All navigation links (header, footer, menu, Kudos CTA) navigate to correct targets
- **SC-005**: Deep link URLs with hash fragments correctly scroll to the target award section on page load

---

## Out of Scope

- Voting or nomination functionality for awards (this is an informational page only)
- Admin panel for managing award categories
- Award winner announcements or results display
- Mobile-specific alternate designs (predicted responsive behavior only - no Figma mobile frame provided)
- Language switching implementation (UI element present, but translation workflow is separate)
- Notification panel/dropdown content

---

## Dependencies

- [ ] Constitution document exists (`.momorph/constitution.md`) — Not found, proceed with project defaults
- [ ] API specifications available (`.momorph/API.yml`) — Predicted in this spec
- [ ] Database design completed (`.momorph/database.sql`) — Not yet
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`) — Created
- [x] Screen spec documented (`.momorph/contexts/screen_specs/he_thong_giai.md`) — Created

---

## Notes

- Award card images use a bordered frame (0.955px solid #FFEA9E) with award name overlays - these are decorative assets from the campaign design team
- The "Hoặc" (Or) separator in Signature 2025 card is a unique layout variant not shared by other cards
- Font "SVN-Gotham" is used only for the KUDOS watermark text - verify licensing and availability
- The page is heavily content-driven with minimal interactivity (scroll-spy menu is the main interactive feature)
- All award data appears to be static/campaign-specific content that could be served from a CMS or static JSON
- Footer includes a "Tiêu chuẩn chung" link whose target page was not analyzed in this spec
