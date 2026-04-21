# Phase 2: Header & Profile Dropdown

## Context Links
- [Clarifications](./clarifications.md)
- [Homepage specs](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/screens/i87tDx10uM) — items A1, A1.1-A1.8
- [Dropdown-profile](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/screens/z4sCl3_Qtk)
- [Dropdown-profile Admin](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/screens/54rekaCHG1)
- Existing: `src/components/header.tsx`, `src/components/language-dropdown.tsx`

## Overview
- **Priority:** Critical
- **Status:** Completed
- **Description:** Refactor header for homepage with full navigation, notification bell, account button, and role-based profile dropdown.

## Key Insights
- Current header is login-only: logo + language dropdown
- Homepage header is more complex: logo + nav links (3) + notification + language + account button
- Header is positioned `absolute` with semi-transparent bg — keep this pattern
- Need to detect auth state + user role (admin vs regular) for profile dropdown
- Language dropdown already works — reposition within new layout
- Profile dropdown: regular user sees Profile + Logout; admin sees Profile + Dashboard + Logout
- Nav links have 3 states: selected (gold/underline), hover (bright bg), normal (white text)

## Architecture

```
header.tsx (server) — gets user + role from Supabase
├── Logo (link to /)
├── Nav links (About SAA 2025 [active], Awards Info, Sun* Kudos)
├── notification-button.tsx (client) — bell icon + placeholder panel
├── language-dropdown.tsx (client) — existing, repositioned
└── profile-dropdown.tsx (client) — avatar button + dropdown menu
    ├── Profile → /profile
    ├── Dashboard → /admin (admin only)
    └── Logout → signOut + redirect /login
```

## Related Code Files
- **Modify:** `src/components/header.tsx` — complete refactor
- **Create:** `src/components/notification-button.tsx` — bell + placeholder panel
- **Create:** `src/components/profile-dropdown.tsx` — role-based dropdown
- **Modify:** `src/components/language-dropdown.tsx` — minor layout adjustments if needed
- **Read:** `src/lib/supabase/server.ts` — server-side auth

## Implementation Steps

1. **Refactor `src/components/header.tsx`** (server component):
   - Get authenticated user via `createClient()` → `supabase.auth.getUser()`
   - Detect admin role from user metadata (e.g., `user.app_metadata.role === 'admin'`)
   - Layout: flex between left (logo + nav) and right (notification + language + account)
   - Logo: `<Link href="/">` wrapping existing logo image (52x48px)
   - Nav links: map over 3 items with active state detection via `usePathname()` or prop
     - "About SAA 2025" → `/` (active on homepage)
     - "Awards Information" → `/awards`
     - "Sun* Kudos" → `/kudos`
   - Pass `user` and `isAdmin` to client sub-components

2. **Create `src/components/notification-button.tsx`** (client):
   - Bell icon button (40x40px)
   - Badge dot (red, conditional — always hidden for now since no backend)
   - Click: toggle notification panel overlay
   - Panel: simple dropdown with "Không có thông báo" / "No notifications" (i18n)
   - Close on click outside / Esc key

3. **Create `src/components/profile-dropdown.tsx`** (client):
   - Trigger: user avatar icon button (40x40px)
   - Props: `isAdmin: boolean`
   - Menu items:
     - "Profile" + user icon → `/profile`
     - "Dashboard" + grid icon → `/admin` (only if isAdmin)
     - "Logout" + chevron-right → call `supabase.auth.signOut()` + redirect to `/login`
   - Active state on Profile item (glow effect per Figma)
   - Close on click outside / Esc / item click
   - Keyboard navigation: Enter/Space to open, Esc to close

4. **Nav link component** — extract a small `nav-link.tsx` or inline:
   - States: selected (text-text-primary-1 + underline), hover (bg highlight), normal (text-text-secondary-1)
   - Use `usePathname()` client hook to detect active link
   - Wrap in `<Link>` from next/link

## Todo List
- [x] Refactor header.tsx with full nav layout
- [x] Implement nav links with active/hover/normal states
- [x] Create notification-button.tsx (placeholder)
- [x] Create profile-dropdown.tsx (role-based)
- [x] Verify header renders on homepage with auth state
- [x] Test dropdown open/close/keyboard behavior
- [x] Compile check

## Success Criteria
- Header matches Figma layout (logo left, nav center, controls right)
- Nav link "About SAA 2025" shows as selected on `/`
- Notification bell renders with click-to-open empty panel
- Profile dropdown shows correct items based on user role
- Logout works and redirects to `/login`
- All dropdowns close on Esc / click outside
- `pnpm build` succeeds

## Security Considerations
- Admin role detection must come from `app_metadata` (server-set, not user-editable)
- signOut should clear session properly via Supabase client
- No sensitive data exposed in client components
