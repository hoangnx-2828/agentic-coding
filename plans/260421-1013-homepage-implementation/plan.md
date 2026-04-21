---
status: completed
created: 2026-04-21
blockedBy: []
blocks: []
---

# Homepage Implementation Plan

## Overview

Implement the `/` homepage for SAA 2025 matching Figma design 100%. Includes header with navigation/notification/account, hero section with countdown timer, awards grid, Sun* Kudos section, widget button, footer, and role-based profile dropdown.

## MoMorph References

- **Homepage SAA**: screenId `i87tDx10uM`, fileKey `9ypp4enmFmdK3YAFJLIu6C`
- **Dropdown-profile**: screenId `z4sCl3_Qtk`, fileKey `9ypp4enmFmdK3YAFJLIu6C`
- **Dropdown-profile Admin**: screenId `54rekaCHG1`, fileKey `9ypp4enmFmdK3YAFJLIu6C`
- **Clarifications**: [clarifications.md](./clarifications.md)

## Design Summary

- Dark theme: bg `#00101A`, gold accents `#FFEA9E`, border `#998C5F`
- Header: Logo + Nav links (About SAA 2025 active, Awards Info, Sun* Kudos) + Controls (notification bell, language VN/EN, account avatar)
- Hero: Keyvisual background + ROOT FURTHER logo + countdown (DAYS/HOURS/MINUTES) + event info + CTA buttons
- Content: Root Further description text
- Awards: Section header + 6 award cards in responsive grid (3 col desktop, 2 col mobile/tablet)
- Sun* Kudos: Promo section with CTA
- Widget: Floating pill button (bottom-right)
- Footer: Logo + nav links + copyright
- Profile dropdown: Regular (Profile, Logout) / Admin (Profile, Dashboard, Logout)

## Phases

| # | Phase | Status | Priority | Effort |
|---|-------|--------|----------|--------|
| 1 | [Assets & i18n Setup](./phase-01-assets-i18n.md) | completed | critical | S |
| 2 | [Header & Profile Dropdown](./phase-02-header-profile-dropdown.md) | completed | critical | L |
| 3 | [Hero & Countdown](./phase-03-hero-countdown.md) | completed | critical | L |
| 4 | [Awards Section](./phase-04-awards-section.md) | completed | high | M |
| 5 | [Sun* Kudos, Footer & Widget](./phase-05-kudos-footer-widget.md) | completed | high | M |
| 6 | [Page Assembly & Responsive](./phase-06-page-assembly.md) | completed | high | M |

## Key Dependencies

- Phase 2 blocked by Phase 1 (needs assets + translations)
- Phase 3 blocked by Phase 1 (needs assets + translations)
- Phase 4 blocked by Phase 1 (needs assets + translations)
- Phase 5 blocked by Phase 1 (needs assets + translations)
- Phase 6 blocked by Phases 2-5 (assembles all sections)

## Tech Stack

- Next.js 16.2.3 (App Router)
- Supabase Auth (role detection for admin dropdown)
- next-intl (cookie-based, homepage namespace)
- Tailwind CSS 4 (design tokens from CSS variables)
- Cloudflare deployment via OpenNext

## Routes (placeholder for future pages)

| Route | Purpose |
|-------|---------|
| `/` | Homepage (this plan) |
| `/awards` | Awards Information page |
| `/kudos` | Sun* Kudos page |
| `/standards` | Tiêu chuẩn chung page |
| `/profile` | User profile page |
| `/admin` | Admin dashboard |
