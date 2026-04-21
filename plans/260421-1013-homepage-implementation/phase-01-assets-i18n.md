# Phase 1: Assets & i18n Setup

## Context Links
- [Clarifications](./clarifications.md)
- [Homepage design](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/screens/i87tDx10uM)
- Existing i18n: `src/locales/{vi,en}/common.json`, `src/i18n/request.ts`

## Overview
- **Priority:** Critical
- **Status:** Completed
- **Description:** Download required media assets from Figma, create homepage translations, add countdown env var.

## Key Insights
- Existing assets in `public/images/`: saa-logo.png, root-further.png, key-visual-bg.png, flags, google-icon
- key-visual-bg.png already exists (reuse for hero background)
- saa-logo.png already exists (reuse for header/footer logo)
- Need new assets: award card images (6), kudos background, award name images, widget icons
- i18n uses `next-intl` with `getMessages()` loading all namespaces; adding `homepage.json` auto-included

## Requirements

### Functional
- All homepage text translatable (VN/EN)
- Event start time configurable via env var (ISO-8601)
- All Figma media assets available in `public/images/`

### Non-functional
- Images optimized (WebP where possible, reasonable sizes)
- Translation keys descriptive and grouped by section

## Related Code Files
- **Modify:** `src/locales/vi/common.json`, `src/locales/en/common.json`
- **Create:** `src/locales/vi/homepage.json`, `src/locales/en/homepage.json`
- **Modify:** `.env.local.example` (add EVENT_START_TIME)

## Implementation Steps

1. **Download media assets** from Figma via MCP `get_figma_image`:
   - Award card backgrounds (6): `public/images/award-top-talent.png`, `award-top-project.png`, `award-top-project-leader.png`, `award-best-manager.png`, `award-signature-creator.png`, `award-mvp.png`
   - Award name text images (6): `public/images/award-name-top-talent.png`, etc.
   - Kudos section: `public/images/kudos-bg.png`, `public/images/kudos-logo.png`
   - Icons: notification bell, user profile, chevron-up (arrow), pen icon — use inline SVGs or existing
   - Root Further text images: `public/images/root-text.png`, `public/images/further-text.png`

2. **Create `src/locales/vi/homepage.json`** with sections:
   - `nav`: About SAA 2025, Awards Information, Sun* Kudos, Tiêu chuẩn chung
   - `hero`: Coming soon
   - `countdown`: DAYS, HOURS, MINUTES labels
   - `eventInfo`: Thời gian, Địa điểm, livestream note
   - `cta`: ABOUT AWARDS, ABOUT KUDOS
   - `awards`: section title, subtitle, description + 6 award entries (title, description, detailLink)
   - `kudos`: section label, title, description, detail button
   - `widget`: tooltip/label
   - `profile`: Profile, Dashboard, Logout labels
   - `notification`: empty state message

3. **Create `src/locales/en/homepage.json`** — English translations of above

4. **Update `src/locales/{vi,en}/common.json`** — move nav labels to homepage.json if needed; keep footer

5. **Update `.env.local.example`** — add `NEXT_PUBLIC_EVENT_START_TIME=2025-12-31T18:30:00+07:00`

## Todo List
- [x] Download award card images (6 cards) from Figma
- [x] Download award name images (6) from Figma
- [x] Download kudos section assets from Figma
- [x] Download Root Further text images from Figma
- [x] Create `src/locales/vi/homepage.json`
- [x] Create `src/locales/en/homepage.json`
- [x] Update `.env.local.example` with EVENT_START_TIME
- [x] Verify all assets load correctly

## Success Criteria
- All media assets present in `public/images/`
- Both language files load without errors
- `pnpm build` succeeds
