# Design Style: Hệ thống giải thưởng SAA 2025

**Frame ID**: `313:8436`
**Frame Name**: `Hệ thống giải`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Extracted At**: 2026-03-04

---

## Design Tokens

### Colors

| Token Name | Value | Opacity | Usage |
|------------|-------|---------|-------|
| --color-primary-gold | #FFEA9E | 100% | Headings, active nav, award titles, CTA button bg |
| --color-primary-gold-10 | rgba(255, 234, 158, 0.10) | 10% | Active nav item background |
| --color-text-white | #FFFFFF | 100% | Body text, descriptions, prize values |
| --color-bg-dark | #00101A | 100% | Page background, cover gradient |
| --color-bg-header | rgba(16, 20, 23, 0.80) | 80% | Header overlay background |
| --color-separator | #2E3940 | 100% | Divider lines, "Hoac" separator |
| --color-border-gold | #998C5F | 100% | Award image borders |
| --color-badge-red | rgba(212, 39, 29, 1) | 100% | Notification badge dot |
| --color-kudos-text | #DBD1C1 | 100% | KUDOS watermark text |
| --color-btn-text-dark | #00101A | 100% | Button text on gold background |
| --color-transparent | rgba(0, 0, 0, 0) | 0% | Transparent button backgrounds |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-display | Montserrat | 57px | 700 | 64px | 0 |
| --text-heading | Montserrat | 24px | 700 | 32px | 0 |
| --text-body | Montserrat | 16px | 700 | 24px | 0 |
| --text-small | Montserrat | 14px | 700 | 20px | 0 |
| --text-number | Montserrat | 36px | 700 | 44px | 0 |
| --text-kudos-watermark | SVN-Gotham | 96px | 400 | 24px | 0 |
| --text-footer-body | Montserrat Alternates | 16px | 700 | 24px | 0 |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-page-y | 96px | Page vertical padding |
| --spacing-page-x | 144px | Page horizontal padding |
| --spacing-section | 120px | Gap between major sections (title, awards, kudos) |
| --spacing-award-group | 80px | Gap between award cards |
| --spacing-card-internal | 40px | Gap between image and content in award card |
| --spacing-content-block | 32px | Gap between content sections within card |
| --spacing-field | 24px | Gap between label/value groups |
| --spacing-menu-item | 16px | Gap between menu items |
| --spacing-inline | 16px | Gap between icon and text |
| --spacing-header-y | 12px | Header vertical padding |
| --spacing-header-x | 144px | Header horizontal padding |
| --spacing-btn | 16px | Button internal padding |
| --spacing-sm | 8px | Small gaps (quantity label) |
| --spacing-xs | 4px | Tight gaps (icon + text in nav) |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-none | 0px | Containers, page frame |
| --radius-sm | 4px | Buttons, nav items |
| --radius-md | 16px | Content blocks |
| --radius-full | 100px | Badge dots |
| --border-award | 0.955px solid #FFEA9E | Award image border |
| --border-nav | 1px solid #998C5F | Header profile button border |
| --border-separator | 1px solid #2E3940 | Content dividers |

### Shadows

No box-shadows used in this frame. Elevation is achieved through color contrast and borders.

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 1440px | Fixed desktop width |
| height | 6410px | Full page height |
| background | #00101A | Dark theme |

### Page Content (Bia)

| Property | Value | Notes |
|----------|-------|-------|
| width | 1152px | 1440 - 2*144px padding |
| padding | 96px 144px | Vertical and horizontal |
| gap | 120px | Between major sections |
| layout | vertical flex | Column stack |

### Two-Column Awards Layout

| Property | Value | Notes |
|----------|-------|-------|
| display | flex row | Horizontal layout |
| gap | 80px | Space between menu and cards (Figma itemSpacing) |
| left column | 178px | Menu list width |
| right column | 853px | Award cards width |
| justify-content | - | Parent width 1152px; 178+80+853=1111px — remaining 41px distributed by alignment |

### Layout Structure (ASCII)

```
+----------------------------------------------------------------------+
|  [313:8436] Hệ thống giải (w:1440, h:6410, bg:#00101A)              |
|                                                                      |
|  +------------------------------------------------------------------+|
|  | [313:8439] Cover - gradient overlay (w:1440, h:627)              ||
|  +------------------------------------------------------------------+|
|                                                                      |
|  +------------------------------------------------------------------+|
|  | [313:8440] Header (w:1440, h:80, p:12px 144px)                  ||
|  | +---+ +----------------------------------+ +---+ +---+ +---+     ||
|  | |LOG| |NavBtn|NavBtn(active)|NavBtn      | |NTF| |LNG| |USR|     ||
|  | +---+ +----------------------------------+ +---+ +---+ +---+     ||
|  +------------------------------------------------------------------+|
|                                                                      |
|  +------------------------------------------------------------------+|
|  | [313:8437] Keyvisual (w:1440, h:547)                             ||
|  |  Full-width hero banner image                                    ||
|  +------------------------------------------------------------------+|
|                                                                      |
|  +------------------------------------------------------------------+|
|  | [313:8449] Bìa (p:96px 144px, gap:120px)                        ||
|  |                                                                  ||
|  | +--------------------------------------------------------------+ ||
|  | | [313:8450] KV - Root Further Logo (w:338, h:150)             | ||
|  | +--------------------------------------------------------------+ ||
|  |                        gap: 120px                                ||
|  | +--------------------------------------------------------------+ ||
|  | | [313:8453] Title Section (gap:16px)                          | ||
|  | | "Sun* Annual Awards 2025" (24px, gold)                       | ||
|  | | ──────────────── separator ──────────────                     | ||
|  | | "Hệ thống giải thưởng SAA 2025" (57px, gold)                 | ||
|  | +--------------------------------------------------------------+ ||
|  |                        gap: 120px                                ||
|  | +--------------------------------------------------------------+ ||
|  | | [313:8458] Awards Section (gap:80px)                         | ||
|  | |                                                              | ||
|  | | +--------+  +------------------------------------------+     | ||
|  | | |C_Menu  |  | D_Award Cards List                       |     | ||
|  | | |w:178   |  | w:853                                    |     | ||
|  | | |        |  |                                          |     | ||
|  | | |Top     |  | +--------------------------------------+ |     | ||
|  | | |Talent* |  | | D.1 Top Talent (h:631)               | |     | ||
|  | | |        |  | | +--------+ +------------------------+ | |     | ||
|  | | |Top     |  | | | Image  | | Title + Description    | | |     | ||
|  | | |Project |  | | | 336x336| | Quantity: 10 Ca nhan   | | |     | ||
|  | | |        |  | | |        | | Value: 7.000.000 VND   | | |     | ||
|  | | |Top PL  |  | | +--------+ +------------------------+ | |     | ||
|  | | |        |  | +--------------------------------------+ |     | ||
|  | | |Best    |  |              gap: 80px                    |     | ||
|  | | |Manager |  | +--------------------------------------+ |     | ||
|  | | |        |  | | D.2 Top Project (h:679)              | |     | ||
|  | | |Signa-  |  | | (reversed: content left, img right)  | |     | ||
|  | | |ture    |  | +--------------------------------------+ |     | ||
|  | | |2025    |  |              gap: 80px                    |     | ||
|  | | |        |  | D.3 Top Project Leader (img left)        |     | ||
|  | | |MVP     |  | D.4 Best Manager (img right)             |     | ||
|  | | |        |  | D.5 Signature 2025 (img left)            |     | ||
|  | | +--------+  | D.6 MVP (img right)                      |     | ||
|  | |             +------------------------------------------+     | ||
|  | +--------------------------------------------------------------+ ||
|  |                        gap: 120px                                ||
|  | +--------------------------------------------------------------+ ||
|  | | [335:12023] Sun*Kudos (w:1152, h:500)                        | ||
|  | | +---------------------------------------------+ +---------+  | ||
|  | | | Content: "Phong trào ghi nhận"               | | Image   |  | ||
|  | | | "Sun* Kudos" (57px, gold)                    | |         |  | ||
|  | | | Description text                            | |  KUDOS  |  | ||
|  | | | [Chi tiết] button (gold bg, dark text)       | | (water- |  | ||
|  | | +---------------------------------------------+ | mark)   |  | ||
|  | |                                                 +---------+  | ||
|  | +--------------------------------------------------------------+ ||
|  +------------------------------------------------------------------+|
|                                                                      |
|  +------------------------------------------------------------------+|
|  | [354:4323] Footer (p:40px 90px)                                  ||
|  | +---+ +-------+                                                  ||
|  | |LOG| |NavLinks|                                                  ||
|  | +---+ +-------+                                                  ||
|  | "Bản quyền thuộc về Sun* (c) 2025"                               ||
|  +------------------------------------------------------------------+|
+----------------------------------------------------------------------+
```

---

## Component Style Details

### Cover Gradient Overlay

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8439 | - |
| width | 1440px | `width: 100%` |
| height | 627px | `height: 627px` |
| background | linear-gradient(0deg, #00101A -4.23%, rgba(0, 19, 32, 0.00) 52.79%) | `background: linear-gradient(to top, #00101A -4.23%, transparent 52.79%)` |
| position | - | `position: absolute; top: 0` (overlays keyvisual area) |

### Header Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8440 | - |
| width | 1440px | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| gap | 238px | `gap: 238px` (between nav and actions) |
| background | rgba(16, 20, 23, 0.80) | `background: rgba(16, 20, 23, 0.80)` |
| position | - | `position: sticky; top: 0` |

### Header Nav Button (Active)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8440;186:1587 | - |
| padding | 16px | `padding: 16px` |
| font | Montserrat 16px/24px 700 | `font: 700 16px/24px 'Montserrat'` |
| color | #FFEA9E | `color: var(--color-primary-gold)` |

**States:**
| State | Changes |
|-------|---------|
| Default | color: #FFFFFF, background: transparent |
| Active | color: #FFEA9E, border-bottom: 2px solid #FFEA9E (underline indicator) |
| Hover | color: #FFEA9E (predicted) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px (predicted) |

### Header Nav Button (Inactive)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8440;186:1579 | - |
| padding | 16px | `padding: 16px` |
| border-radius | 4px | `border-radius: 4px` |
| font | Montserrat 16px/24px 700 | `font: 700 16px/24px 'Montserrat'` |
| color | #FFFFFF | `color: white` |

### Keyvisual (Hero Banner)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8437 | - |
| width | 1440px | `width: 100%` |
| height | 547px | `height: 547px` |
| background | image (cover) | `background: url(...) center/cover` |

### Section Title

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8453 | - |
| width | 1152px | `width: 100%` |
| gap | 16px | `gap: 16px` |

#### Sub-title Text ("Sun* Annual Awards 2025")

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8454 | - |
| font | Montserrat 24px/32px 700 | `font: 700 24px/32px 'Montserrat'` |
| color | #FFEA9E | `color: var(--color-primary-gold)` |

#### Main Title ("Hệ thống giải thưởng SAA 2025")

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8457 | - |
| font | Montserrat 57px/64px 700 | `font: 700 57px/64px 'Montserrat'` |
| color | #FFEA9E | `color: var(--color-primary-gold)` |

#### Separator Line

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8455 | - |
| width | 1152px | `width: 100%` |
| height | 1px | `height: 1px` |
| background | #2E3940 | `background: var(--color-separator)` |

### Menu List (Left Navigation)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8459 | - |
| width | 178px | `width: 178px` |
| gap | 16px | `gap: 16px` |
| position | - | `position: sticky; top: 80px` (predicted) |
| layout | flex column | `display: flex; flex-direction: column` |

### Menu Item (Active)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8460 | - |
| padding | 16px | `padding: 16px` |
| border-radius | 4px | `border-radius: 4px` |
| background | rgba(255, 234, 158, 0.10) | `background: var(--color-primary-gold-10)` |
| border-bottom | 2px solid #FFEA9E | `border-bottom: 2px solid var(--color-primary-gold)` |
| font | Montserrat 14px/20px 700 | `font: 700 14px/20px 'Montserrat'` |
| color | #FFEA9E | `color: var(--color-primary-gold)` |
| gap | 4px | `gap: 4px` (icon + text) |
| icon | 24x24 Target icon | `width: 24px; height: 24px` |

**States:**
| State | Changes |
|-------|---------|
| Default | background: transparent, color: #FFFFFF, border-bottom: none |
| Active | background: rgba(255,234,158,0.10), color: #FFEA9E, border-bottom: 2px solid #FFEA9E |
| Hover | background: rgba(255,234,158,0.10) (predicted) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px (predicted) |

### Menu Item (Inactive)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8461 (example: Top Project) | - |
| padding | 16px | `padding: 16px` |
| border-radius | 4px | `border-radius: 4px` |
| font | Montserrat 14px/20px 700 | `font: 700 14px/20px 'Montserrat'` |
| color | #FFFFFF | `color: white` |

### Award Card (Standard Layout - Image Left)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8467 (D.1 Top Talent) | - |
| width | 856px | `width: 100%` |
| gap | 80px | `gap: 80px` (between card content and separator) |
| layout | flex column | `display: flex; flex-direction: column` |

#### Award Card Inner (Image + Content)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8467;214:2803 | - |
| gap | 40px | `gap: 40px` |
| layout | flex row | `display: flex; flex-direction: row` |

#### Award Image

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8467;214:2525 | - |
| width | 336px | `width: 336px` |
| height | 336px | `height: 336px` |
| border | 0.955px solid #FFEA9E | `border: 0.955px solid var(--color-primary-gold)` |
| background | image (cover) | `background: url(...) center/cover` |

#### Award Title

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8467;214:2530 | - |
| font | Montserrat 24px/32px 700 | `font: 700 24px/32px 'Montserrat'` |
| color | #FFEA9E | `color: var(--color-primary-gold)` |
| icon | 24x24 Target icon (left) | Gap: 16px |

#### Award Description

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8467;214:2531 | - |
| font | Montserrat 16px/24px 700 | `font: 700 16px/24px 'Montserrat'` |
| color | #FFFFFF | `color: white` |
| width | 480px | `width: 480px` |

#### Award Quantity Label

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8467;214:2536 | - |
| font | Montserrat 24px/32px 700 | `font: 700 24px/32px 'Montserrat'` |
| color | #FFEA9E | `color: var(--color-primary-gold)` |
| text | "So luong giai thuong:" | - |
| icon | 24x24 Diamond icon (left) | Gap: 16px |

#### Award Quantity Number

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8467;214:2538 | - |
| font | Montserrat 36px/44px 700 | `font: 700 36px/44px 'Montserrat'` |
| color | #FFFFFF | `color: white` |

#### Award Quantity Unit

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8467;214:3532 | - |
| font | Montserrat 14px/20px 700 | `font: 700 14px/20px 'Montserrat'` |
| color | #FFFFFF | `color: white` |

#### Award Value Label

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8467;214:2544 | - |
| font | Montserrat 24px/32px 700 | `font: 700 24px/32px 'Montserrat'` |
| color | #FFEA9E | `color: var(--color-primary-gold)` |
| text | "Gia tri giai thuong:" | - |
| icon | 24x24 License icon (left) | Gap: 16px |

#### Award Value Amount

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8467;214:2546 | - |
| font | Montserrat 36px/44px 700 | `font: 700 36px/44px 'Montserrat'` |
| color | #FFFFFF | `color: white` |

#### Award Value Note

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8467;214:2547 | - |
| font | Montserrat 14px/20px 700 | `font: 700 14px/20px 'Montserrat'` |
| color | #FFFFFF | `color: white` |

#### Award Card Separator

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I313:8467;214:2771 | - |
| width | 853px | `width: 100%` |
| height | 1px | `height: 1px` |
| background | #2E3940 | `background: var(--color-separator)` |

### Award Card (Reversed Layout - Image Right)

Applies to D.2 (Top Project), D.4 (Best Manager), D.6 (MVP).

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8468 (D.2) | - |
| Same as standard layout | - | `flex-direction: row-reverse` for inner |

### Signature 2025 Card (Dual Prize Variant)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8471 | - |
| height | 1047px | Taller due to dual prizes |

#### "Hoac" (Or) Separator

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8498 | - |
| layout | flex row | `display: flex; align-items: center; gap: 8px` |
| text | "Hoặc" 14px #2E3940 | `font: 700 14px 'Montserrat'; color: var(--color-separator)` |
| **a11y note** | Contrast ~1.5:1 vs #00101A (fails WCAG AA) | Decorative; use `aria-hidden="true"` + visually-hidden alt |
| line | 434px x 1px #2E3940 | `flex: 1; height: 1px; background: var(--color-separator)` |

### Sun* Kudos Block

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 335:12023 | - |
| width | 1152px | `width: 100%` |
| height | 500px | `height: 500px` |
| background | image (cover) | `background: url(...) center/cover` |
| overflow | hidden | `overflow: hidden` |

#### Kudos Content

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I335:12023;313:8419 | - |
| width | 470px | `width: 470px` |
| gap | 32px | `gap: 32px` |

#### Kudos Label ("Phong trào ghi nhận")

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I335:12023;313:8421 | - |
| font | Montserrat 24px/32px 700 | `font: 700 24px/32px 'Montserrat'` |
| color | #FFFFFF | `color: white` |

#### Kudos Title ("Sun* Kudos")

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I335:12023;313:8422 | - |
| font | Montserrat 57px/64px 700 | `font: 700 57px/64px 'Montserrat'` |
| color | #FFEA9E | `color: var(--color-primary-gold)` |

#### Kudos Sub-heading ("ĐIỂM MỚI CỦA SAA 2025")

| Property | Value | CSS |
|----------|-------|-----|
| font | Montserrat 16px/24px 700 | `font: 700 16px/24px 'Montserrat'` |
| color | #FFFFFF | `color: white` |
| text-transform | uppercase | `text-transform: uppercase` |

#### Kudos CTA Button

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I335:12023;313:8426 | - |
| width | 127px | `width: auto` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| background | #FFEA9E | `background: var(--color-primary-gold)` |
| border-radius | 4px (predicted) | `border-radius: 4px` |
| font | Montserrat 16px/24px 700 | `font: 700 16px/24px 'Montserrat'` |
| color | #00101A | `color: var(--color-btn-text-dark)` |
| icon | 24x24 arrow icon (right) | Gap: 4px |

**States:**
| State | Changes |
|-------|---------|
| Default | background: #FFEA9E, color: #00101A |
| Hover | opacity: 0.9 or background: #FFE080 (predicted) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px (predicted) |

#### Kudos Watermark

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I335:12023;329:2949 | - |
| font | SVN-Gotham 96px/24px 400 | `font: 400 96px 'SVN-Gotham'` |
| color | #DBD1C1 | `color: var(--color-kudos-text)` |
| text | "KUDOS" | - |

### Footer

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 354:4323 | - |
| width | 1440px | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| logo | 69x64px | - |
| copyright font | Montserrat Alternates 16px/24px 700 | - |

---

## Component Hierarchy with Styles

```
Screen (bg: #00101A, w: 1440px)
├── Cover (w: 1440, h: 627, gradient: linear-gradient(to top, #00101A → transparent), absolute)
├── Header (w: 1440, h: 80, bg: rgba(16,20,23,0.80), p: 12px 144px, sticky top)
│   ├── Logo (w: 52, h: 48)
│   ├── NavButtons (flex, gap: 24px)
│   │   ├── Button "About SAA 2025" (p: 16px, text: 16px/700, color: white)
│   │   ├── Button "Award Information" (active, color: #FFEA9E, underline indicator)
│   │   └── Button "Sun* Kudos" (p: 16px, text: 16px/700, color: white)
│   └── Actions (flex, gap: 16px)
│       ├── Notification (w: 40, h: 40, bell icon + red dot badge)
│       ├── Language (w: 108, h: 56, flag + "VN" + dropdown)
│       └── Profile (w: 40, h: 40, border: 1px solid #998C5F)
│
├── Keyvisual (w: 1440, h: 547, bg: image cover)
│
├── Bìa (w: 1152, p: 96px 144px, gap: 120px)
│   ├── KV Logo (w: 338, h: 150, "Root Further" image)
│   │
│   ├── Title Section (gap: 16px)
│   │   ├── SubTitle "Sun* Annual Awards 2025" (24px/700, #FFEA9E)
│   │   ├── Separator (h: 1px, bg: #2E3940)
│   │   └── Title "Hệ thống giải thưởng SAA 2025" (57px/700, #FFEA9E)
│   │
│   ├── Awards Section (flex-row)
│   │   ├── Menu (w: 178, sticky, gap: 16px)
│   │   │   ├── "Top Talent" (active: bg gold/10%, color: #FFEA9E, icon: Target, border-bottom: gold)
│   │   │   ├── "Top Project" (inactive: color: white, r: 4px)
│   │   │   ├── "Top Project Leader" (inactive, multiline)
│   │   │   ├── "Best Manager" (inactive)
│   │   │   ├── "Signature 2025 - Creator" (inactive, multiline)
│   │   │   └── "MVP" (inactive)
│   │   │
│   │   └── Cards (w: 853, gap: 80px)
│   │       ├── D.1 Top Talent (img-left, 336x336 + content 480px)
│   │       │   ├── Image (border: 0.955px #FFEA9E) + AwardName overlay
│   │       │   ├── Title "Top Talent" (24px gold + Target icon)
│   │       │   ├── Description (16px white, 480px)
│   │       │   ├── ── separator ──
│   │       │   ├── Quantity: "10" (36px) "Cá nhân" (14px) + Diamond icon
│   │       │   ├── ── separator ──
│   │       │   ├── Value: "7.000.000 VNĐ" (36px) + License icon
│   │       │   └── ══ card separator (853px) ══
│   │       │
│   │       ├── D.2 Top Project (img-right, reversed layout)
│   │       ├── D.3 Top Project Leader (img-left)
│   │       ├── D.4 Best Manager (img-right)
│   │       ├── D.5 Signature 2025 (img-left, DUAL PRIZE: 5M individual / 8M team)
│   │       └── D.6 MVP (img-right)
│   │
│   └── Sun*Kudos (w: 1152, h: 500, bg: image)
│       ├── Content (w: 470, gap: 32px)
│       │   ├── "Phong trào ghi nhận" (24px white)
│       │   ├── "Sun* Kudos" (57px gold)
│       │   ├── "ĐIỂM MỚI CỦA SAA 2025" (16px white, uppercase)
│       │   ├── Description (16px white)
│       │   └── [Chi tiết →] button (bg: #FFEA9E, text: #00101A)
│       ├── Illustration (w: 272, h: 219)
│       └── "KUDOS" watermark (SVN-Gotham 96px, #DBD1C1)
│
└── Footer (w: 1440, p: 40px 90px)
    ├── Logo (w: 69, h: 64)
    ├── NavLinks (gap: 48px)
    └── Copyright "Bản quyền thuộc về Sun* © 2025"
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 767px |
| Tablet | 768px | 1023px |
| Desktop | 1024px | infinity |

### Responsive Changes (Predicted)

#### Mobile (< 768px)

| Component | Changes |
|-----------|---------|
| Header | Collapse nav to hamburger menu, padding: 12px 16px |
| Keyvisual | Height: ~300px, crop center |
| Page padding | 24px 16px |
| Title | font-size: 32px |
| Menu list | Horizontal scroll or accordion, full width |
| Award cards | Stack vertically (image on top, content below), full width |
| Award image | 100% width, maintain aspect ratio |
| Content width | 100% |
| Sun*Kudos | Stack vertically, hide watermark |
| Footer | Stack vertically |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Page padding | 48px 40px |
| Title | font-size: 40px |
| Menu list | Horizontal tabs or collapsed |
| Award cards | Reduced image size (240px), smaller gap |
| Content width | Flexible |
| Sun*Kudos | Reduce image, keep side-by-side |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| All | As designed at 1440px, centered with max-width |

---

## Icon Specifications

| Icon Name | Size | Color | Node ID Pattern | Usage |
|-----------|------|-------|----------------|-------|
| MM_MEDIA_Logo | 52x48 | - | I313:8440;178:1033 | Header logo |
| MM_MEDIA_Target | 24x24 | #FFEA9E / #FFF | Various | Award title icon, menu icon |
| MM_MEDIA_Diamond | 24x24 | #FFEA9E | Various | Quantity label icon |
| MM_MEDIA_License | 24x24 | #FFEA9E | Various | Value label icon |
| MM_MEDIA_Down | 24x24 | #FFF | I313:8440;186:1696;186:1821;186:1441 | Language dropdown |
| MM_MEDIA_Noti | 24x24 | #FFF | I313:8440;186:2101;186:2020;186:1420 | Notification bell |
| MM_MEDIA_User Profile | 24x24 | #FFF | I313:8440;186:1597;186:1420 | User profile |
| MM_MEDIA_VN | 24x24 | - | I313:8440;186:1696;186:1821;186:1709 | Vietnam flag |
| IC (arrow) | 24x24 | #00101A | I335:12023;313:8426;186:1766 | CTA button arrow |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Nav Button | color, background | 150ms | ease-in-out | Hover |
| Menu Item | background, color | 150ms | ease-in-out | Click/Scroll |
| Kudos Button | opacity, background | 150ms | ease-in-out | Hover |
| Scroll to section | scroll-position | 300ms | ease-out | Menu click |
| Menu sticky | position | - | - | Scroll threshold |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Page Container | 313:8436 | `bg-[#00101A] min-h-screen` | `<AwardsPage />` |
| Header | 313:8440 | `sticky top-0 z-50 backdrop-blur` | `<Header />` |
| Nav Button | 186:1579 | `px-4 py-4 text-sm font-bold` | `<NavButton />` |
| Keyvisual | 313:8437 | `w-full h-[547px] bg-cover bg-center` | `<HeroBanner />` |
| Title Section | 313:8453 | `flex flex-col gap-4` | `<SectionTitle />` |
| Menu List | 313:8459 | `w-[178px] sticky top-20 flex flex-col gap-4` | `<AwardMenu />` |
| Menu Item | 313:8460 | `p-4 rounded text-sm font-bold` | `<AwardMenuItem />` |
| Award Card | 313:8467 | `flex gap-10` | `<AwardCard />` |
| Award Image | 214:2525 | `w-[336px] h-[336px] border border-[#FFEA9E]` | `<AwardImage />` |
| Award Content | 214:2526 | `flex flex-col gap-8` | `<AwardContent />` |
| Quantity Row | 214:2534 | `flex items-center gap-4` | `<AwardStat />` |
| Value Row | 214:2541 | `flex flex-col gap-4` | `<AwardStat />` |
| Sun*Kudos | 335:12023 | `w-full h-[500px] bg-cover relative overflow-hidden` | `<KudosBanner />` |
| CTA Button | I335:12023;313:8426 | `bg-[#FFEA9E] text-[#00101A] px-4 py-4 font-bold` | `<Button variant="cta">` |
| Footer | 354:4323 | `px-[90px] py-10` | `<Footer />` |

---

## Notes

- All colors should use CSS variables for theming support
- Font "Montserrat" must be loaded via Google Fonts (weights: 700)
- Font "SVN-Gotham" is a custom font - load from local files
- Font "Montserrat Alternates" needed for footer (weight: 700)
- All icons **MUST BE** in **Icon Component** instead of svg files or img tags
- Award cards alternate layout: odd cards (D.1, D.3, D.5) = image left, even cards (D.2, D.4, D.6) = image right
- Signature 2025 (D.5) is a special variant with dual prize values separated by "Hoac" (Or)
- Menu list should use Intersection Observer for scroll-spy behavior
- Page is dark-themed throughout - ensure all text has sufficient contrast against #00101A
