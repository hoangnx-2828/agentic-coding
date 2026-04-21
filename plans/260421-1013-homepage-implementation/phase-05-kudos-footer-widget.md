# Phase 5: Sun* Kudos, Footer & Widget

## Context Links
- [Clarifications](./clarifications.md)
- [Homepage specs](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/screens/i87tDx10uM) — items D1, D2, 6, 7
- Existing footer: `src/components/footer.tsx`

## Overview
- **Priority:** High
- **Status:** Completed
- **Description:** Implement Sun* Kudos promo section, refactor footer with full navigation, and add floating widget button.

## Key Insights
- Sun* Kudos: promo block with background image, title, description, CTA
- Footer: different from login footer — has logo (left), nav links (center), copyright (right)
- Footer is NOT fixed on homepage (login has fixed footer); homepage footer is at page bottom
- Widget button: fixed bottom-right, pill shape (105x64px), yellow bg, pen + SAA icons
- Footer links: About SAA 2025, Awards Information, Sun* Kudos, Tiêu chuẩn chung (4 links vs 3 in header)

## Related Code Files
- **Create:** `src/components/kudos-section.tsx`
- **Modify:** `src/components/footer.tsx` — refactor for homepage (logo + links + copyright)
- **Create:** `src/components/widget-button.tsx` (client)

## Implementation Steps

1. **Create `src/components/kudos-section.tsx`** (server):
   - Background: kudos-bg.png (1120x500px area, rounded corners)
   - Left content: "Phong trào ghi nhận" label + "Sun* Kudos" title + description + "Chi tiết" button
   - Right: Kudos logo image
   - "Chi tiết" button → `<Link href="/kudos">`
   - Layout: flex row (content left, image right) with padding

2. **Refactor `src/components/footer.tsx`**:
   - Current: simple centered copyright text, fixed position
   - New: 3-column layout — logo (left), nav links (center), copyright (right)
   - Logo: SAA logo image (69x64px) → link to `/` (scroll to top)
   - Nav links: "About SAA 2025" (`/`), "Awards Information" (`/awards`), "Sun* Kudos" (`/kudos`), "Tiêu chuẩn chung" (`/standards`)
   - Copyright: "Bản quyền thuộc về Sun* © 2025" (from i18n)
   - NOT fixed — part of page flow (remove `fixed` class)
   - Border-top divider remains
   - Need to handle that login page still uses the old simple footer → use a `variant` prop or separate component
   - **Decision:** Add `variant?: 'simple' | 'full'` prop. Default 'full' for homepage, login passes 'simple'.

3. **Create `src/components/widget-button.tsx`** (client):
   - Fixed position: bottom-right corner (`fixed bottom-6 right-6`)
   - Pill shape: 105x64px, yellow background (`bg-text-primary-1`), rounded-full
   - Content: pen icon + "/" separator + SAA icon
   - Click: toggle a small empty menu above it (placeholder)
   - Menu: empty state "Coming soon" or just close
   - z-index above other content

## Todo List
- [x] Create kudos-section.tsx with background + content layout
- [x] Refactor footer.tsx with variant prop (simple/full)
- [x] Implement full footer: logo + nav links + copyright
- [x] Update login page to pass `variant="simple"` to footer
- [x] Create widget-button.tsx (floating, placeholder menu)
- [x] Compile check

## Success Criteria
- Kudos section matches Figma (bg image, text layout, CTA button)
- Footer shows logo, 4 nav links, copyright in 3-column layout
- Login page footer still works as before (simple variant)
- Widget button fixed bottom-right, clickable with placeholder
- All links navigate to correct routes
