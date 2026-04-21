# Phase 3: Hero & Countdown

## Context Links
- [Clarifications](./clarifications.md)
- [Homepage specs](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/screens/i87tDx10uM) — items 3.5, B1-B4
- Existing: `public/images/key-visual-bg.png`, `public/images/root-further.png`

## Overview
- **Priority:** Critical
- **Status:** Completed
- **Description:** Implement hero section with keyvisual background, ROOT FURTHER branding, real-time countdown timer, event info, CTA buttons, and Root Further descriptive content.

## Key Insights
- Keyvisual BG is 1512x1392px — spans entire hero area
- ROOT FURTHER logo image already exists as `root-further.png`; Figma also has separate "Root Text" + "Further Text" images in the content section
- Countdown target: `NEXT_PUBLIC_EVENT_START_TIME` env var (ISO-8601)
- Countdown updates every minute (not every second — per spec "cập nhật theo phút")
- When countdown reaches 0: hide "Coming soon" label, show 00:00:00
- Event info is static text (time, venue, livestream note)
- CTA buttons: "ABOUT AWARDS" (hover-style = gold fill), "ABOUT KUDOS" (normal-style = outline)
- B4 content is a long descriptive text about Root Further — uses "Root Further" text images + paragraphs

## Architecture

```
hero-section.tsx (server) — static parts + server translations
├── Keyvisual background image (full-width)
├── ROOT FURTHER logo image
├── countdown-timer.tsx (client) — real-time countdown
├── Event info block (static text)
├── CTA buttons (About Awards, About Kudos)
└── root-further-content.tsx (server) — long text + Root/Further images
```

## Related Code Files
- **Create:** `src/components/hero-section.tsx`
- **Create:** `src/components/countdown-timer.tsx` (client component)
- **Create:** `src/components/root-further-content.tsx`
- **Read:** `src/locales/{vi,en}/homepage.json` (from Phase 1)

## Implementation Steps

1. **Create `src/components/countdown-timer.tsx`** (client):
   - Read `NEXT_PUBLIC_EVENT_START_TIME` from `process.env`
   - Calculate remaining days, hours, minutes from now to target
   - Update every 60 seconds via `setInterval`
   - Display 3 blocks: DAYS / HOURS / MINUTES — each with 2-digit padded number
   - Digit styling: large numbers in bordered boxes per Figma design
   - When target reached (remaining <= 0): show 00/00/00
   - Handle invalid datetime gracefully (show 00/00/00, no crash)
   - Props: `targetDate: string` (ISO-8601) passed from server
   - Also expose `isEventStarted: boolean` to parent (or compute in parent)

2. **Create `src/components/hero-section.tsx`** (server):
   - Background: `key-visual-bg.png` as full-width background image with cover
   - Gradient overlay (left-side dark gradient over background)
   - ROOT FURTHER logo image centered/left
   - "Coming soon" label — conditionally visible (pass to client or use countdown state)
   - Countdown timer component
   - Event info: "Thời gian: 18h30" / "Địa điểm: Nhà hát nghệ thuật quân đội" / livestream note
   - CTA buttons row:
     - "ABOUT AWARDS" → `<Link href="/awards">` — gold filled button with arrow icon
     - "ABOUT KUDOS" → `<Link href="/kudos">` — outline button with arrow icon
   - Button states: hover toggles between filled/outline styles

3. **Create `src/components/root-further-content.tsx`** (server):
   - Root / Further text images side by side
   - Long Vietnamese/English paragraphs from i18n (or hardcode VN + use i18n key)
   - Quote block: "A tree with deep roots fears no storm"
   - Additional paragraphs
   - Simple text layout with proper typography

## Todo List
- [x] Create countdown-timer.tsx with real-time updates
- [x] Create hero-section.tsx with background + layout
- [x] Implement "Coming soon" conditional visibility
- [x] Create CTA buttons (About Awards / About Kudos)
- [x] Create root-further-content.tsx with text + images
- [x] Handle invalid/missing EVENT_START_TIME gracefully
- [x] Compile check

## Success Criteria
- Countdown displays correct remaining time from env var
- Countdown updates every minute without page reload
- "Coming soon" hidden when event started
- CTA buttons navigate to `/awards` and `/kudos`
- Background image renders full-width with gradient overlay
- Content text renders properly with typography matching Figma
- `pnpm build` succeeds

## Risk Assessment
- **Countdown hydration mismatch**: Server renders initial value, client hydrates with current time. Use `suppressHydrationWarning` or render only on client.
- **Large background image**: Optimize with Next.js Image component + priority loading.
