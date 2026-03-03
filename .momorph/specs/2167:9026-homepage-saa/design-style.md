# Design Style: Homepage SAA

**Frame ID**: `2167:9026`
**Frame Name**: `Homepage SAA`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Extracted At**: 2026-03-03

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-page-bg | #00101A | 100% | Page background |
| --color-header-bg | #101417 | 80% | Header background (semi-transparent) |
| --color-accent-gold | #FFEA9E | 100% | Primary accent — headings, buttons, award names, borders |
| --color-accent-gold-10 | #FFEA9E | 10% | Secondary button bg, footer button bg |
| --color-white | #FFFFFF | 100% | White text, icon fills |
| --color-border-gold | #998C5F | 100% | Muted gold borders (profile btn, Kudos CTA) |
| --color-divider | #2E3940 | 100% | Footer top divider, section dividers |
| --color-notification-red | #D4271D | 100% | Notification badge dot |
| --color-kudos-watermark | #DBD1C1 | 100% | "KUDOS" watermark text |
| --color-glow-gold | #FAE287 | 100% | Box-shadow glow on award cards & widget |
| --color-kudos-bg | #0F0F0F | 100% | Kudos section background fallback |

### Gradients

| Token Name | Value | Usage |
|------------|-------|-------|
| --gradient-hero-overlay | `linear-gradient(12deg, #00101A 23.7%, rgba(0,18,29,0.46) 38.34%, rgba(0,19,32,0) 48.92%)` | Hero keyvisual overlay |
| --gradient-countdown-card | `linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)` | Countdown digit card bg |

### Typography

> **Color mapping**: Headings/titles use `--color-accent-gold` (#FFEA9E). Body text, nav links, labels use `--color-white` (#FFFFFF). See Component Style Details for per-element colors.

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-hero-title | Montserrat | 57px | 700 | 64px | -0.25px |
| --text-section-title | Montserrat | 57px | 700 | 64px | -0.25px |
| --text-subtitle | Montserrat | 24px | 700 | 32px | 0px |
| --text-award-name | Montserrat | 24px | 400 | 32px | 0px |
| --text-section-label | Montserrat | 24px | 700 | 32px | 0px |
| --text-card-title | Montserrat | 22px | 700 | 28px | 0px |
| --text-body | Montserrat | 16px | 700 | 24px | 0.5px |
| --text-body-regular | Montserrat | 16px | 400 | 24px | 0.5px |
| --text-nav-link | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-button | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-link | Montserrat | 16px | 500 | 24px | 0.15px |
| --text-nav-sm | Montserrat | 14px | 700 | 20px | 0.1px |
| --text-countdown-digit | Digital Numbers | 49.15px | 400 | auto | 0 |
| --text-countdown-label | Montserrat | 24px | 700 | 32px | 0px |
| --text-copyright | Montserrat Alternates | 16px | 700 | 24px | 0 |
| --text-kudos-watermark | SVN-Gotham | 96.16px | 400 | 24.04px | -13% |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-2 | 2px | Button inner gaps |
| --spacing-4 | 4px | Icon+text gaps, nav link padding |
| --spacing-8 | 8px | Event info, CTA buttons, Kudos button |
| --spacing-10 | 10px | Logo inner, Kudos section, countdown item |
| --spacing-14 | 14px | Countdown digit pairs |
| --spacing-16 | 16px | Standard button padding, nav items, countdown sections |
| --spacing-24 | 24px | Nav button group, award cards, Kudos content |
| --spacing-32 | 32px | Awards section header, content text |
| --spacing-40 | 40px | Hero column, countdown groups, CTA group |
| --spacing-48 | 48px | Footer nav links |
| --spacing-60 | 60px | Event info columns |
| --spacing-64 | 64px | Header logo+nav |
| --spacing-80 | 80px | Awards main gap, footer logo+nav, awards rows |
| --spacing-96 | 96px | Main content vertical padding |
| --spacing-120 | 120px | Main content section gaps |
| --spacing-144 | 144px | Header horizontal padding, main content horizontal padding |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-sm | 4px | Nav buttons, Kudos button, footer buttons |
| --radius-md | 8px | CTA "About" button, content text frame |
| --radius-full | 100px | Notification dot, widget floating button (pill) |
| --border-default | 1px solid var(--Details-Border, #998C5F) | Profile button, Kudos CTA |
| --border-selected | 1px solid var(--Details-Text-Primary-1, #FFEA9E) | Selected nav tab bottom |
| --border-divider | 1px solid var(--Details-Divider, #2E3940) | Footer top divider |
| --border-countdown | 0.5px solid var(--Details-Text-Primary-1, #FFEA9E) | Countdown digit cards |
| --border-award-card | 0.955px solid var(--Details-Text-Primary-1, #FFEA9E) | Award picture borders |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-gold-glow | 0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287 | Widget button, award picture cards |
| --backdrop-frosted | blur(16.64px) | Countdown digit card backgrounds |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| max-width | 1512px | Page design width |
| content-width | 1224px | Inner content max-width |
| padding-x (header) | 144px | Horizontal padding |
| padding-y (header) | 12px | Vertical padding |
| padding-x (main) | 144px | Main content horizontal padding |
| padding-y (main) | 96px | Main content vertical padding |

### Layout Structure (ASCII)

```
┌──────────────────────────────────────────────────────────────────────┐
│  Page (1512 x 4480px, bg: #00101A)                                   │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────────┐│
│  │  A1_Header (1512 x 80px, bg: #101417/80%, sticky, z-index: top) ││
│  │  ┌─────────┐ ┌──────────────────────────┐  ┌─────┬────┬────┐   ││
│  │  │  Logo    │ │ About SAA | Awards | Kudos│  │Bell │ VN │ Ava│   ││
│  │  │  52x48   │ │ (nav links, gap: 16px)   │  │40px │    │40px│   ││
│  │  └─────────┘ └──────────────────────────┘  └─────┴────┴────┘   ││
│  │  px: 144px, py: 12px, flex row, justify: space-between          ││
│  └──────────────────────────────────────────────────────────────────┘│
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────────┐│
│  │  3.5_Keyvisual (1512 x 1392px, absolute, z: 1)                  ││
│  │  ┌────────────────────────────────────────────────────────────┐  ││
│  │  │  Background image + Cover gradient overlay (1512 x 1480px) │  ││
│  │  └────────────────────────────────────────────────────────────┘  ││
│  └──────────────────────────────────────────────────────────────────┘│
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────────┐│
│  │  Bia / Main Content (1512 x 4220px, flex col, center)            ││
│  │  px: 144px, py: 96px, gap: 120px                                 ││
│  │                                                                   ││
│  │  ┌────────────────────────────────────────────────────────────┐  ││
│  │  │  Hero Section (1224px, flex col, gap: 40px)                │  ││
│  │  │  ┌──────────────────────────────────────────┐              │  ││
│  │  │  │  "ROOT FURTHER" title (57px, bold, gold)  │              │  ││
│  │  │  └──────────────────────────────────────────┘              │  ││
│  │  │  ┌──────────────────────────────────────────┐              │  ││
│  │  │  │  B1_Countdown (429 x 128px, flex col)     │              │  ││
│  │  │  │  "Coming soon" (24px bold)                │              │  ││
│  │  │  │  ┌──────┐  ┌──────┐  ┌──────┐            │              │  ││
│  │  │  │  │ DAYS │  │HOURS │  │ MINS │  (gap:40px)│              │  ││
│  │  │  │  │51x82 │  │51x82 │  │51x82 │            │              │  ││
│  │  │  │  └──────┘  └──────┘  └──────┘            │              │  ││
│  │  │  └──────────────────────────────────────────┘              │  ││
│  │  │  ┌──────────────────────────────────────────┐              │  ││
│  │  │  │  B2_Event Info (flex row, gap: 60px)      │              │  ││
│  │  │  │  Time: 18h30  |  Location: Nha hat...     │              │  ││
│  │  │  └──────────────────────────────────────────┘              │  ││
│  │  │  ┌──────────────────────────────────────────┐              │  ││
│  │  │  │  B3_CTA (flex row, gap: 40px)             │              │  ││
│  │  │  │  [ABOUT AWARDS] [ABOUT KUDOS] (276x60px) │              │  ││
│  │  │  └──────────────────────────────────────────┘              │  ││
│  │  └────────────────────────────────────────────────────────────┘  ││
│  │                                         gap: 120px               ││
│  │  ┌────────────────────────────────────────────────────────────┐  ││
│  │  │  B4_Content (1152px, px:120, py:104, radius:8px, bg:rgba(255,255,255,0.05)) ││
│  │  │  "Root Further" descriptive paragraph (24px, justified)    │  ││
│  │  └────────────────────────────────────────────────────────────┘  ││
│  │                                         gap: 120px               ││
│  │  ┌────────────────────────────────────────────────────────────┐  ││
│  │  │  Awards Section (1224px, flex col, gap: 80px)              │  ││
│  │  │  ┌──────────────────────────────────────────────────┐      │  ││
│  │  │  │  C1_Header ("He thong giai thuong", 57px bold)    │      │  ││
│  │  │  │  "Sun* annual awards 2025" (24px label)           │      │  ││
│  │  │  └──────────────────────────────────────────────────┘      │  ││
│  │  │  ┌──────────────────────────────────────────────────┐      │  ││
│  │  │  │  C2_Award List (grid, gap: 80px rows)             │      │  ││
│  │  │  │  Row 1: [TopTalent] [TopProject] [TopProjLeader] │      │  ││
│  │  │  │  Row 2: [BestMgr]  [Signature]  [MVP]            │      │  ││
│  │  │  │  Each card: 336px wide, flex col                  │      │  ││
│  │  │  │    ┌─────────┐                                    │      │  ││
│  │  │  │    │ 336x336 │ image w/ gold border + glow        │      │  ││
│  │  │  │    ├─────────┤                                    │      │  ││
│  │  │  │    │ Title   │ 24px/400                           │      │  ││
│  │  │  │    │ Desc    │ 16px/400 (max 2 lines)             │      │  ││
│  │  │  │    │ [Detail]│ 16px/500 link                      │      │  ││
│  │  │  │    └─────────┘                                    │      │  ││
│  │  │  └──────────────────────────────────────────────────┘      │  ││
│  │  └────────────────────────────────────────────────────────────┘  ││
│  │                                         gap: 120px               ││
│  │  ┌────────────────────────────────────────────────────────────┐  ││
│  │  │  D1_Sunkudos (1224 x 500px, flex col, center)             │  ││
│  │  │  ┌─────────────────────┐  ┌──────────────────────────┐    │  ││
│  │  │  │  D2_Content          │  │  Illustration/Image      │    │  ││
│  │  │  │  "Phong trao..."    │  │  (right side)             │    │  ││
│  │  │  │  "Sun* Kudos" 57px  │  │                           │    │  ││
│  │  │  │  Description 16px   │  │  "KUDOS" watermark 96px   │    │  ││
│  │  │  │  [Chi tiet] btn     │  │                           │    │  ││
│  │  │  └─────────────────────┘  └──────────────────────────┘    │  ││
│  │  └────────────────────────────────────────────────────────────┘  ││
│  └──────────────────────────────────────────────────────────────────┘│
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────────┐│
│  │  7_Footer (1512px, px:90px, py:40px, border-top: 1px #2E3940)   ││
│  │  ┌─────────┐ ┌──────────────────────────┐ ┌───────────────────┐ ││
│  │  │  Logo    │ │ About | Awards | Kudos    │ │ Copyright text    │ ││
│  │  │  69x64   │ │ (gap: 48px)              │ │ Montserrat Alt.   │ ││
│  │  └─────────┘ └──────────────────────────┘ └───────────────────┘ ││
│  │  flex row, justify: space-between, align: center                 ││
│  └──────────────────────────────────────────────────────────────────┘│
│                                                                      │
│  ┌──────────┐  (fixed position, bottom-right)                        │
│  │ 6_Widget │  106 x 64px, radius:100px, gold bg                    │
│  │ [pen/SAA]│  box-shadow: gold glow                                 │
│  └──────────┘                                                        │
└──────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Header (A1) - Navigation Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9091` | - |
| width | 1512px (100%) | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| background | rgba(16,20,23,0.80) | `background-color: rgba(16,20,23,0.80)` |
| backdrop-filter | blur(10px) | `backdrop-filter: blur(10px)` (frosted glass effect behind semi-transparent bg) |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| position | sticky | `position: sticky; top: 0; z-index: 50` |

---

### Header Logo (A1.1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;178:1033` | - |
| width | 52px | `width: 52px` |
| height | 48px | `height: 48px` |
| cursor | pointer | `cursor: pointer` |

---

### Header Nav Button - Selected State (A1.2)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;186:1579` | - |
| padding | 4px | `padding: 4px` |
| border-radius | 4px | `border-radius: 4px` |
| border-bottom | 1px solid #FFEA9E | `border-bottom: 1px solid var(--color-accent-gold)` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| letter-spacing | 0.15px | `letter-spacing: 0.15px` |
| color | #FFEA9E | `color: var(--color-accent-gold)` |

**States:**

| State | Changes |
|-------|---------|
| Normal | color: #FFFFFF, border-bottom: none |
| Hover | background: rgba(255,234,158,0.10), color: #FFEA9E |
| Selected | color: #FFEA9E, border-bottom: 1px solid #FFEA9E |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Header Nav Button - Hover State (A1.3)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;186:1587` | - |
| padding | 4px | `padding: 4px` |
| border-radius | 4px | `border-radius: 4px` |
| background | rgba(255,234,158,0.10) | `background: var(--color-accent-gold-10)` |
| color | #FFEA9E | `color: var(--color-accent-gold)` |

---

### Header Nav Button - Normal State (A1.5)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;186:1593` | - |
| padding | 4px | `padding: 4px` |
| border-radius | 4px | `border-radius: 4px` |
| background | transparent | `background: transparent` |
| color | #FFFFFF | `color: var(--color-white)` |

---

### Notification Button (A1.6)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;186:2101` | - |
| width | 40px | `width: 40px` |
| height | 40px | `height: 40px` |
| icon-size | 24px | `font-size: 24px` |
| badge | 8px circle, #D4271D | `width: 8px; height: 8px; bg: #D4271D; border-radius: 100px` |

---

### Language Selector (A1.7)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;186:1696` | - |
| padding | 10px | `padding: 10px` |
| gap | 12.5px | `gap: 12.5px` |
| font-size | 14px | `font-size: 14px` |
| font-weight | 700 | `font-weight: 700` |
| color | #FFFFFF | `color: var(--color-white)` |

---

### Profile Button (A1.8)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I2167:9091;186:1597` | - |
| width | 40px | `width: 40px` |
| height | 40px | `height: 40px` |
| border | 1px solid #998C5F | `border: 1px solid var(--color-border-gold)` |
| border-radius | 4px | `border-radius: 4px` |

---

### Countdown Timer (B1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2167:9035` | - |
| width | 429px | `width: 429px` |
| height | 128px | `height: 128px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 16px | `gap: 16px` |

---

### Countdown Digit Card (B1.3.x)

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | `2167:9038`, `2167:9043`, `2167:9048` | - |
| width | 51.2px | `width: 51.2px` |
| height | 81.92px | `height: 81.92px` |
| background | linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%) | `background: var(--gradient-countdown-card)` |
| border | 0.5px solid #FFEA9E | `border: 0.5px solid var(--color-accent-gold)` |
| backdrop-filter | blur(16.64px) | `backdrop-filter: blur(16.64px)` |
| font-family | Digital Numbers | `font-family: 'Digital Numbers'` |
| font-size | 49.15px | `font-size: 49.15px` |
| color (digit) | #00101A | `color: var(--color-page-bg)` (dark on light gradient) |
| gap (between pairs) | 14px | `gap: 14px` |
| label font | Montserrat 24px/700 | `font: 700 24px/32px 'Montserrat'` |
| group gap | 40px | `gap: 40px` (between Days/Hours/Minutes groups) |

---

### CTA Buttons - "ABOUT AWARDS" (B3.1) / "ABOUT KUDOS" (B3.2)

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | `2167:9063`, `2167:9064` | - |
| width | 276px | `width: 276px` |
| height | 60px | `height: 60px` |
| padding | 16px 24px | `padding: 16px 24px` |
| border-radius | 8px | `border-radius: 8px` |
| font-family | Montserrat | `font-family: 'Montserrat'` |
| font-size | 24px | `font-size: 24px` |
| font-weight | 700 | `font-weight: 700` |
| gap | 8px | `gap: 8px` (icon + text) |
| group gap | 40px | `gap: 40px` (between buttons) |

**States (both buttons share the same state styles):**

| State | Changes |
|-------|---------|
| Normal | background: transparent, border: 1px solid #998C5F, color: #FFFFFF |
| Hover | background: #FFEA9E, color: #00101A (dark text on gold) |
| Active | background: #E8D48E, color: #00101A (slightly darker gold) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Award Card (C2.x)

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | `2167:9075` - `2167:9081` | - |
| width | 336px | `width: 336px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| align-items | flex-start | `align-items: flex-start` |
| gap | 24px | `gap: 24px` |

**Sub-elements:**

| Element | Property | Value |
|---------|----------|-------|
| Picture (C2.x.1) | size | 336 x 336px |
| Picture | border | 0.955px solid #FFEA9E |
| Picture | box-shadow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 |
| Picture | padding | ~150px 53px (image centered) |
| Title (C2.x.2) | font | Montserrat 24px/400/32px |
| Title | color | #FFEA9E |
| Description (C2.x.3) | font | Montserrat 16px/400/24px, ls: 0.5px |
| Description | color | #FFFFFF |
| Description | max-lines | 2 (ellipsis overflow) |
| "Chi tiet" link (C2.x.4) | font | Montserrat 16px/500/24px, ls: 0.15px |
| "Chi tiet" link | color | #FFEA9E |

**Card Interactive States:**

| State | Changes |
|-------|---------|
| Hover | translateY(-4px), box-shadow: 0 4px 8px rgba(0,0,0,0.3), 0 0 12px #FAE287 |
| Focus-within | outline: 2px solid #FFEA9E, outline-offset: 4px |

**"Chi tiet" Link States:**

| State | Changes |
|-------|---------|
| Normal | color: #FFEA9E |
| Hover | text-decoration: underline |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Award Grid Layout (C2)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `5005:14974` | - |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| row-gap | 80px | `row-gap: 80px` |
| Row layout | flex row, justify: space-between | 3 cards per row |
| Card width | 336px | Each card is 336px in a 1224px container |

---

### Kudos Section (D1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `3390:10349` | - |
| width | 1224px | `width: 1224px` |
| height | 500px | `height: 500px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |

**Kudos Content (D2):**

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I3390:10349;313:8419` | - |
| width | 457px | `width: 457px` |
| height | 408px | `height: 408px` |
| flex-direction | column | `flex-direction: column` |
| gap | 24px | `gap: 24px` |
| "Phong trao..." label | Montserrat 24px/700/32px, color: #FFFFFF |
| "Sun* Kudos" title | Montserrat 57px/700/64px, ls: -0.25px, color: #FFEA9E |
| Body text | Montserrat 16px/700/24px, ls: 0.5px, justified |
| "KUDOS" watermark | SVN-Gotham 96.16px/400, color: #DBD1C1, ls: -13% |

---

### Kudos "Chi tiet" Button (D2.1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I3390:10349;313:8426` | - |
| padding | 16px | `padding: 16px` |
| border-radius | 4px | `border-radius: 4px` |
| border | 1px solid #998C5F | `border: 1px solid var(--color-border-gold)` |
| background | rgba(255,234,158,0.10) | `background: var(--color-accent-gold-10)` |
| font | Montserrat 16px/700/24px | `font: 700 16px/24px 'Montserrat'` |
| color | #FFEA9E | `color: var(--color-accent-gold)` |

**States:**

| State | Changes |
|-------|---------|
| Hover | background: rgba(255,234,158,0.20), border-color: #FFEA9E |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Widget Floating Button (6)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `5022:15169` | - |
| width | 106px | `width: 106px` |
| height | 64px | `height: 64px` |
| border-radius | 100px | `border-radius: 100px` |
| background | #FFEA9E | `background: var(--color-accent-gold)` |
| box-shadow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | `box-shadow: var(--shadow-gold-glow)` |
| position | fixed | `position: fixed; bottom: 24px; right: 24px` |

**States:**

| State | Changes |
|-------|---------|
| Hover | transform: scale(1.05) |
| Focus | outline: 2px solid #00101A, outline-offset: 2px |

---

### Footer (7)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `5001:14800` | - |
| width | 1512px (100%) | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| border-top | 1px solid #2E3940 | `border-top: 1px solid var(--color-divider)` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| Logo | 69 x 64px |
| Nav links gap | 48px | `gap: 48px` |
| Nav font | Montserrat 16px/700/24px, ls: 0.15px |
| Nav color | #FFFFFF |
| Copyright font | Montserrat Alternates 16px/700/24px |
| Copyright color | #FFFFFF |

**Footer Nav Link States:**

| State | Changes |
|-------|---------|
| Normal | color: #FFFFFF, background: transparent |
| Hover | background: rgba(255,234,158,0.10), color: #FFEA9E |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

## Component Hierarchy with Styles

```
Page (bg: #00101A, 1512 x 4480px)
├── A1_Header (w:100%, h:80px, bg:rgba(16,20,23,0.8), sticky, flex row, space-between, px:144)
│   ├── Frame 488 (flex row, gap:64px, align:center)
│   │   ├── A1.1_Logo (52x48px, cursor:pointer)
│   │   └── Frame 476 (flex row, gap:16px)
│   │       ├── A1.2_NavBtn-Selected ("About SAA 2025", gold, border-bottom gold)
│   │       ├── A1.3_NavBtn-Hover ("Awards Information", bg:gold/10%)
│   │       └── A1.5_NavBtn-Normal ("Sun* Kudos", white, transparent)
│   └── Frame 482 (flex row, gap:24px, align:center)
│       ├── A1.6_Notification (40x40, bell icon, red badge 8px)
│       ├── A1.7_Language ("VN", 14px/700)
│       └── A1.8_Profile (40x40, border:1px #998C5F)
│
├── 3.5_Keyvisual (1512x1392px, absolute, z:1, bg-image)
│   └── Cover (1512x1480px, gradient overlay)
│
├── Bia / Main Content (1512x4220px, flex col, center, px:144, py:96, gap:120px)
│   ├── Frame 487 / Hero (flex col, gap:40px, align:flex-start)
│   │   ├── Title ("ROOT FURTHER", 57px/700, gold)
│   │   ├── B1_Countdown (429x128px, flex col, gap:16px)
│   │   │   ├── "Coming soon" (24px/700, white)
│   │   │   └── B1.3_Timer (flex row, gap:40px)
│   │   │       ├── Days (flex col, digit:49px Digital Numbers, label:24px/700)
│   │   │       ├── Hours (same)
│   │   │       └── Minutes (same)
│   │   ├── B2_EventInfo (flex row, gap:60px)
│   │   │   ├── Time: "18h30" (16px/700)
│   │   │   ├── Location: "Nha hat nghe thuat quan doi" (16px/700)
│   │   │   └── Livestream: "Tuong thuat truc tiep..." (16px/700)
│   │   └── B3_CTA (flex row, gap:40px)
│   │       ├── B3.1_AboutAwards (276x60px, px:24, py:16, radius:8px)
│   │       └── B3.2_AboutKudos (276x60px, same layout)
│   │
│   ├── B4_Content (1152px, px:120, py:104, radius:8px)
│   │   └── Paragraph (24px/700, justified, white)
│   │
│   ├── Awards Section (1224px, flex col, gap:80px)
│   │   ├── C1_Header (flex col, gap:32px)
│   │   │   ├── "Sun* annual awards 2025" (24px/700, gold)
│   │   │   ├── "He thong giai thuong" (57px/700, gold)
│   │   │   └── Description (16px/700, white)
│   │   └── C2_AwardList (flex col, row-gap:80px)
│   │       ├── Row1 (flex row, space-between)
│   │       │   ├── C2.1_TopTalent (336px, card)
│   │       │   ├── C2.2_TopProject (336px, card)
│   │       │   └── C2.3_TopProjLeader (336px, card)
│   │       └── Row2 (flex row, space-between)
│   │           ├── C2.4_BestManager (336px, card)
│   │           ├── C2.5_Signature2025 (336px, card)
│   │           └── C2.6_MVP (336px, card)
│   │
│   └── D1_Sunkudos (1224x500px, flex col, center)
│       ├── D2_Content (457x408px, flex col, gap:24px)
│       │   ├── "Phong trao ghi nhan" (24px/700)
│       │   ├── "Sun* Kudos" (57px/700, gold)
│       │   ├── Description (16px/700, justified)
│       │   └── D2.1_Button ("Chi tiet", border:1px #998C5F, bg:gold/10%)
│       └── Illustration/Image (right side)
│           └── "KUDOS" watermark (SVN-Gotham 96px, #DBD1C1)
│
├── 7_Footer (w:100%, px:90, py:40, border-top:1px #2E3940, flex row, space-between)
│   ├── 7.1_Logo (69x64px)
│   ├── Footer Nav (flex row, gap:48px)
│   │   ├── 7.2_AboutSAA (16px/700, white)
│   │   ├── 7.3_Awards (16px/700, white)
│   │   ├── 7.4_Kudos (16px/700, white)
│   │   └── 7.5_TieuChuan (16px/700, white)
│   └── Copyright (Montserrat Alternates 16px/700, white)
│
└── 6_Widget (fixed, bottom-right, 106x64px, radius:100px, bg:#FFEA9E, shadow:gold-glow)
    ├── Pen icon
    ├── "/" separator
    └── SAA icon
```

---

## Responsive Specifications

> **Note**: The Figma frame is designed at 1512px (desktop only). The responsive values below are **recommended** based on constitution Principle II (Responsive-First Design) and standard patterns. No mobile/tablet Figma frames were provided.

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 320px | 767px |
| Tablet | 768px | 1023px |
| Desktop | 1024px | + |

### Responsive Changes

#### Mobile (< 768px)

| Component | Changes |
|-----------|---------|
| Header | padding: 12px 16px; hamburger menu replaces nav links |
| Hero section | Full width, padding: 24px 16px |
| Countdown | Scale down digit cards; stack vertically if needed |
| CTA buttons | Stack vertically (flex-direction: column), width: 100% |
| Event info | Stack vertically (flex-direction: column), gap: 16px |
| Content (B4) | padding: 24px 16px |
| Award grid | 2-column grid (2 cards per row) or single column |
| Award card | width: 100% (fill container) |
| Kudos section | Stack content/image vertically |
| Footer | Stack vertically, center-aligned |
| Widget button | Keep fixed position, possibly smaller |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Header | padding: 12px 40px |
| Main content | padding: 48px 40px |
| Award grid | 2-column grid |
| Kudos section | Reduce height, adjust layout |
| Footer | padding: 40px 40px |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| Container | max-width: 1512px, margin: 0 auto |
| Content width | 1224px centered |
| Award grid | 3-column grid (as designed) |
| All sections | As specified in design |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| icon-bell | 24x24 | #FFFFFF | Header notification |
| icon-globe/language | 24x24 | #FFFFFF | Language selector |
| icon-user/avatar | 40x40 | #FFFFFF | Profile button |
| icon-arrow-right | 16x16 | #FFEA9E | "Chi tiet" link suffix, CTA buttons |
| icon-pen | 24x24 | #00101A | Widget button (left) |
| icon-saa | 24x24 | #00101A | Widget button (right) |
| icon-notification-dot | 8x8 | #D4271D | Unread notification badge |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Nav buttons | background-color, color | 150ms | ease-in-out | Hover |
| CTA buttons | background-color, color | 200ms | ease-in-out | Hover |
| Award cards | transform, box-shadow | 200ms | ease-out | Hover |
| Countdown digits | - | 1000ms | - | Timer tick (per minute) |
| Widget button | transform | 150ms | ease-in-out | Hover |
| "Chi tiet" links | color | 150ms | ease-in-out | Hover |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Header | 2167:9091 | `sticky top-0 z-50 flex items-center justify-between px-36 py-3 bg-[rgba(16,20,23,0.8)]` | `<Header />` |
| Logo | I2167:9091;178:1033 | `w-[52px] h-[48px] cursor-pointer` | `<Logo />` |
| Nav Link | I2167:9091;186:1579+ | `px-1 py-1 rounded text-base font-bold tracking-[0.15px]` | `<NavLink />` |
| Notification | I2167:9091;186:2101 | `relative w-10 h-10` | `<NotificationButton />` |
| Language | I2167:9091;186:1696 | `p-2.5 text-sm font-bold` | `<LanguageSelector />` |
| Profile | I2167:9091;186:1597 | `w-10 h-10 border border-[#998C5F] rounded` | `<ProfileButton />` |
| Countdown | 2167:9035 | `flex flex-col gap-4` | `<Countdown />` |
| Countdown Digit | 2167:9038+ | `w-[51px] h-[82px] backdrop-blur-[17px]` | `<CountdownDigit />` |
| CTA Button | 2167:9063 | `w-[276px] h-[60px] px-6 py-4 rounded-lg text-2xl font-bold` | `<CTAButton />` |
| Award Card | 2167:9075+ | `w-[336px] flex flex-col gap-6` | `<AwardCard />` |
| Award Picture | I2167:9075;214:1019 | `w-[336px] h-[336px] border border-[#FFEA9E] shadow-[0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287]` | `<AwardImage />` |
| Kudos Section | 3390:10349 | `w-[1224px] h-[500px] flex flex-col items-center justify-center` | `<KudosSection />` |
| Widget Button | 5022:15169 | `fixed bottom-6 right-6 w-[106px] h-16 rounded-full bg-[#FFEA9E]` | `<WidgetButton />` |
| Footer | 5001:14800 | `w-full px-[90px] py-10 border-t border-[#2E3940] flex items-center justify-between` | `<Footer />` |

---

## Notes

- All colors should use CSS variables (defined via Figma's `--Details-*` tokens) for theming support
- **Montserrat** is the primary font — load via Google Fonts
- **Digital Numbers** font is used only for countdown digits — load as a custom font
- **Montserrat Alternates** is used only in footer copyright
- **SVN-Gotham** is used only for the "KUDOS" watermark text
- Ensure color contrast meets WCAG AA (gold #FFEA9E on dark #00101A passes 4.5:1)
- All icons **MUST BE** in **Icon Components** instead of svg files or img tags
- Award card images should have proper alt text for accessibility
- The page uses a dark theme throughout — no light mode variant in this frame
