# Phase 6: Page Assembly & Responsive

## Context Links
- [Clarifications](./clarifications.md)
- [Homepage design](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/screens/i87tDx10uM)
- All phase components from Phases 2-5

## Overview
- **Priority:** High
- **Status:** Completed
- **Description:** Assemble all sections into the homepage, ensure responsive design, and verify against Figma.

## Key Insights
- Current page.tsx is Next.js boilerplate — full replacement
- Page is a server component (protected by middleware — user always authenticated)
- Sections order: Header → Hero (keyvisual + countdown + event info + CTA) → Root Further content → Awards → Kudos → Footer
- Widget button floats over everything (fixed position)
- Responsive breakpoints: mobile (default), `md` (tablet), `xl` (desktop) — same as login page

## Related Code Files
- **Modify:** `src/app/page.tsx` — replace boilerplate with homepage
- **Read:** All components from Phases 2-5
- **Potentially modify:** `src/app/login/page.tsx` — if footer variant change needed

## Implementation Steps

1. **Replace `src/app/page.tsx`**:
   ```tsx
   // Server component — user guaranteed authenticated by middleware
   export default function Home() {
     return (
       <div className="min-h-screen bg-bg">
         <Header />
         <main>
           <HeroSection />
           <RootFurtherContent />
           <AwardsSection />
           <KudosSection />
         </main>
         <Footer />
         <WidgetButton />
       </div>
     );
   }
   ```

2. **Responsive verification** — check each section at:
   - Mobile (375px): single column where needed, smaller fonts
   - Tablet (768px): 2-col award grid, adjusted spacing
   - Desktop (1280px+): 3-col award grid, full layout

3. **Final adjustments**:
   - Section spacing/padding consistency
   - Scroll behavior: smooth scroll for anchor links
   - Header sticky/absolute positioning on scroll
   - Z-index layering: header > widget > content
   - Verify all images have alt text

4. **Login page update**: ensure footer variant="simple" is passed

5. **Lint + build check**: `pnpm lint && pnpm build`

## Todo List
- [x] Replace page.tsx with homepage assembly
- [x] Import all section components
- [x] Verify section ordering and spacing
- [x] Test responsive at mobile/tablet/desktop
- [x] Update login page footer if needed
- [x] Run `pnpm lint`
- [x] Run `pnpm build`
- [x] Visual comparison with Figma design

## Success Criteria
- Homepage renders all sections in correct order
- Layout matches Figma at all breakpoints
- No TypeScript/ESLint errors
- `pnpm build` succeeds
- All links functional (even if target pages 404)
- Countdown timer works with env var
- Profile dropdown shows role-appropriate menu items
- Widget button visible and clickable
