# Phase 4: Awards Section

## Context Links
- [Clarifications](./clarifications.md)
- [Homepage specs](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/screens/i87tDx10uM) — items C1, C2, C2.1-C2.6
- Award data: hardcoded in i18n (per clarifications)

## Overview
- **Priority:** High
- **Status:** Completed
- **Description:** Implement awards section with header and responsive grid of 6 award cards.

## Key Insights
- Section header: "Sun* annual awards 2025" caption + "Hệ thống giải thưởng" title + subtitle
- 6 award cards in grid: 3 columns desktop, 2 columns tablet/mobile
- Each card: square thumbnail image + title (text image) + description (1-2 lines, ellipsis) + "Chi tiết" link
- Click card (image, title, or "Chi tiết"): navigate to `/awards#slug` for auto-scroll
- Hover: card elevates slightly + enhanced border/glow effect
- Award slugs: top-talent, top-project, top-project-leader, best-manager, signature-2025-creator, mvp

## Architecture

```
awards-section.tsx (server)
├── Section header (caption + title + subtitle)
└── Award card grid (responsive)
    └── award-card.tsx × 6 (server)
        ├── Thumbnail image (336x336px with glow border)
        ├── Title (award name text image)
        ├── Description (1-2 lines, truncated)
        └── "Chi tiết" link with arrow icon
```

## Related Code Files
- **Create:** `src/components/awards-section.tsx`
- **Create:** `src/components/award-card.tsx`
- **Read:** `src/locales/{vi,en}/homepage.json` (award data)

## Implementation Steps

1. **Define award data structure** in homepage.json:
   ```json
   "awards": {
     "caption": "Sun* annual awards 2025",
     "title": "Hệ thống giải thưởng",
     "subtitle": "Các hạng mục sẽ được trao giải theo TOP những người xuất sắc nhất.",
     "detail": "Chi tiết",
     "items": [
       { "slug": "top-talent", "title": "Top Talent", "description": "Vinh danh top cá nhân xuất sắc trên mọi phương diện", "image": "award-top-talent.png", "nameImage": "award-name-top-talent.png" },
       ...6 items
     ]
   }
   ```

2. **Create `src/components/award-card.tsx`** (server):
   - Props: `slug`, `title`, `description`, `image`, `nameImage`, `detailLabel`
   - Entire card is clickable → `<Link href={/awards#${slug}}>`
   - Image: square with rounded corners, gold border, glow effect on hover
   - Title: award name image below thumbnail
   - Description: 1-2 lines max with `line-clamp-2` truncation
   - "Chi tiết" link with arrow-up-right icon
   - Hover: `transform scale-[1.02]` + enhanced border glow + transition

3. **Create `src/components/awards-section.tsx`** (server):
   - Section header: "Sun* annual awards 2025" (small caps) + gold divider + title + subtitle
   - Grid: `grid grid-cols-2 xl:grid-cols-3 gap-6`
   - Map over award items from translations

## Todo List
- [x] Create award-card.tsx component
- [x] Create awards-section.tsx with header + grid
- [x] Style card hover effects (elevation + glow)
- [x] Verify responsive grid (2 col mobile/tablet, 3 col desktop)
- [x] Verify card click navigates to /awards#slug
- [x] Compile check

## Success Criteria
- 6 award cards render in correct grid layout
- Cards show thumbnail, title image, description, and "Chi tiết" link
- Hover effect: slight elevation + border glow
- Click navigates to `/awards#{slug}`
- Description truncated at 2 lines with ellipsis
- Responsive: 2 columns on mobile/tablet, 3 on desktop
