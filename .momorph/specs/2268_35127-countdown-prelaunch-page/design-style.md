# Design Style: Countdown - Prelaunch Page

**Frame ID**: `2268:35127`
**Frame Name**: `Countdown - Prelaunch page`
**Figma Link**: [Link](https://momorph.ai/files/9ypp4enmFmdK3YAFJLIu6C/frames/2268:35127)
**Extracted At**: 2026-03-04

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-primary | #00101A | 100% | Page background |
| --color-bg-gradient-start | #00101A | 100% | Gradient overlay start (bottom-left) |
| --color-bg-gradient-mid | #00121D | 46% | Gradient overlay mid |
| --color-bg-gradient-end | #001320 | 0% | Gradient overlay end (top-right) |
| --color-text-primary | #FFFFFF | 100% | Title text, countdown labels |
| --color-digit-text | #FFFFFF | 100% | LED digit numbers |
| --color-digit-border | #FFEA9E | 100% | Digit box border (gold accent) |
| --color-digit-bg-start | #FFFFFF | 100% | Digit box gradient start (top) |
| --color-digit-bg-end | #FFFFFF | 10% | Digit box gradient end (bottom) |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-countdown-title | Montserrat | 36px | 700 (Bold) | 48px | 0px |
| --text-countdown-digit | Digital Numbers | 73.73px | 400 (Regular) | auto | 0% |
| --text-countdown-label | Montserrat | 36px | 700 (Bold) | 48px | 0px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-digit-gap | 21px | Gap between two digit boxes within a unit |
| --spacing-unit-gap | 60px | Gap between countdown units (Days, Hours, Minutes) |
| --spacing-title-to-timer | 24px | Gap between title and countdown timer |
| --spacing-digits-to-label | 21px | Gap between digit boxes and unit label |
| --spacing-container-px | 144px | Container horizontal padding |
| --spacing-container-py | 96px | Container vertical padding |
| --spacing-section-gap | 120px | Gap between sections inside container |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-digit-box | 12px | Digit box border radius |
| --border-digit-box | 0.75px solid #FFEA9E | Digit box border (gold) |

### Shadows & Effects

| Token Name | Value | Usage |
|------------|-------|-------|
| --blur-digit-box | blur(24.96px) | Backdrop blur on digit boxes (glassmorphism) |
| --opacity-digit-box | 0.5 | Opacity of digit box background |

---

## Layout Specifications

### Container (Full Page)

| Property | Value | Notes |
|----------|-------|-------|
| width | 1512px | Full viewport width (design canvas) |
| height | 1077px | Full viewport height |
| background-color | #00101A | Dark navy base |
| overflow | hidden | Clip background image |

### Background Image Layer

| Property | Value | Notes |
|----------|-------|-------|
| position | absolute | Full-bleed behind content |
| width | 1512px | Full width |
| height | 1077px | Full height |
| object-fit | cover | Scale to fill, crop excess |
| object-position | right center | Colorful art visible on right side |

### Gradient Overlay Layer

| Property | Value | Notes |
|----------|-------|-------|
| position | absolute | Overlay on top of background image |
| width | 1512px | Full width |
| height | 1077px | Full height |
| background | linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%) | Fades from solid dark at bottom-left to transparent at top-right |

### Content Container ("Bìa")

| Property | Value | Notes |
|----------|-------|-------|
| width | 1512px | Full width |
| height | 456px | Content area height |
| display | flex | Flexbox layout |
| flex-direction | column | Vertical stacking |
| align-items | center | Horizontally centered |
| justify-content | center | Vertically centered |
| padding | 96px 144px | Large padding for breathing room |
| gap | 120px | Between sections |

### Layout Structure (ASCII)

```
┌──────────────────────────────────────────────────────────────────────┐
│  Page (1512 x 1077, bg: #00101A)                                     │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  BG Image Layer (absolute, full-bleed, colorful abstract art)  │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  Gradient Overlay (absolute, 18deg, dark→transparent)          │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  Content Container (flex, column, center, p: 96px 144px)       │  │
│  │                                                                │  │
│  │           "Sự kiện sẽ bắt đầu sau"                            │  │
│  │        (Montserrat 36px Bold, white, center)                   │  │
│  │                    ↕ 24px                                      │  │
│  │  ┌──────────────────────────────────────────────────────────┐  │  │
│  │  │  Countdown Timer (flex, row, gap: 60px, centered)        │  │  │
│  │  │                                                          │  │  │
│  │  │  ┌─────────┐    ┌─────────┐    ┌─────────┐              │  │  │
│  │  │  │ ┌──┐┌──┐│    │ ┌──┐┌──┐│    │ ┌──┐┌──┐│              │  │  │
│  │  │  │ │0 ││0 ││    │ │0 ││5 ││    │ │2 ││0 ││              │  │  │
│  │  │  │ └──┘└──┘│    │ └──┘└──┘│    │ └──┘└──┘│              │  │  │
│  │  │  │  DAYS   │    │  HOURS  │    │ MINUTES │              │  │  │
│  │  │  └─────────┘    └─────────┘    └─────────┘              │  │  │
│  │  │   (175px w)      (175px w)      (175px w)               │  │  │
│  │  └──────────────────────────────────────────────────────────┘  │  │
│  │                                                                │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Background Image - `MM_MEDIA_BG Image`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2268:35129` | - |
| position | absolute | `position: absolute` |
| width | 100% | `width: 100%` |
| height | 100% | `height: 100%` |
| inset | 0 | `inset: 0` |
| object-fit | cover | `object-fit: cover` |
| z-index | 0 | `z-index: 0` |

---

### Gradient Overlay - `Cover`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2268:35130` | - |
| position | absolute | `position: absolute` |
| width | 100% | `width: 100%` |
| height | 100% | `height: 100%` |
| inset | 0 | `inset: 0` |
| background | linear-gradient(18deg, ...) | `background: linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)` |
| z-index | 1 | `z-index: 1` |

---

### Countdown Title - `"Sự kiện sẽ bắt đầu sau"`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2268:35137` | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 36px | `font-size: 36px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 48px | `line-height: 48px` |
| letter-spacing | 0px | `letter-spacing: 0` |
| color | #FFFFFF | `color: #FFFFFF` |
| text-align | center | `text-align: center` |
| width | 100% | `width: 100%` |

---

### Countdown Timer Container - `Time`

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2268:35138` | - |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| gap | 60px | `gap: 60px` |
| align-items | center | `align-items: center` |
| width | 644px | `width: auto` (content-driven) |
| height | 192px | `height: auto` |

---

### Countdown Unit (Days / Hours / Minutes) - `1_Days`, `2_Hours`, `3_Minutes`

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | `2268:35139`, `2268:35144`, `2268:35149` | - |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| align-items | flex-start | `align-items: flex-start` |
| gap | 21px | `gap: 21px` |
| width | 175px | `width: 175px` |
| height | 192px | `height: auto` |

---

### Digit Pair Row - `Frame 485`

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | `2268:35140`, `2268:35145`, `2268:35150` | - |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| gap | 21px | `gap: 21px` |
| align-items | center | `align-items: center` |
| width | 175px | `width: 175px` |
| height | 123px | `height: 123px` |

---

### Single Digit Box - `Group 5` / `Group 4` (Component Instance)

| Property | Value | CSS |
|----------|-------|-----|
| **Component ID** | `186:2619` | - |
| **Example Node IDs** | `2268:35141`, `2268:35142` | - |
| width | 77px | `width: 77px` |
| height | 123px | `height: 123px` |

#### Inner Rectangle (Glass Background)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID pattern** | `I2268:3514*;186:2616` | - |
| width | 76.8px | `width: 100%` |
| height | 122.88px | `height: 100%` |
| border | 0.75px solid #FFEA9E | `border: 0.75px solid var(--color-digit-border)` |
| border-radius | 12px | `border-radius: 12px` |
| opacity | 0.5 | `opacity: 0.5` |
| background | linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%) | `background: linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)` |
| backdrop-filter | blur(24.96px) | `backdrop-filter: blur(25px)` |

#### Inner Digit Text

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID pattern** | `I2268:3514*;186:2617` | - |
| font-family | Digital Numbers | `font-family: 'Digital Numbers', monospace` |
| font-size | 73.73px | `font-size: 73.73px` |
| font-weight | 400 | `font-weight: 400` |
| color | #FFFFFF | `color: #FFFFFF` |
| text-align | center (override Figma `left`) | `text-align: center` |
| position | centered in box | `position: absolute; inset: 0; display: flex; align-items: center; justify-content: center` |

---

### Countdown Label - `DAYS`, `HOURS`, `MINUTES`

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | `2268:35143`, `2268:35148`, `2268:35153` | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 36px | `font-size: 36px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 48px | `line-height: 48px` |
| letter-spacing | 0px | `letter-spacing: 0` |
| color | #FFFFFF | `color: #FFFFFF` |
| text-align | left | `text-align: left` |

---

## Component Hierarchy with Styles

```
Page (bg: #00101A, w: 100vw, h: 100vh, position: relative, overflow: hidden)
├── BG Image (position: absolute, inset: 0, object-fit: cover, z-index: 0)
│   └── [MM_MEDIA_BG Image] - Colorful abstract topographic art
├── Gradient Overlay (position: absolute, inset: 0, z-index: 1)
│   └── linear-gradient(18deg, #00101A 15.48%, rgba(0,18,29,0.46) 52.13%, transparent 63.41%)
│
└── Content Container "Bìa" (position: relative, z-index: 2, flex, column, center, center)
    └── Countdown Section (flex, column, center, gap: 24px)
        ├── Title "Sự kiện sẽ bắt đầu sau" (Montserrat 36px/48px Bold, #FFF, center)
        │
        └── Timer Row (flex, row, gap: 60px, center)
            ├── Days Unit (flex, column, gap: 21px)
            │   ├── Digit Pair (flex, row, gap: 21px)
            │   │   ├── Digit Box [tens] (77x123px, glass bg, blur, gold border)
            │   │   │   └── Digit Text (Digital Numbers 73.73px, #FFF)
            │   │   └── Digit Box [ones] (77x123px, glass bg, blur, gold border)
            │   │       └── Digit Text (Digital Numbers 73.73px, #FFF)
            │   └── Label "DAYS" (Montserrat 36px/48px Bold, #FFF)
            │
            ├── Hours Unit (same structure as Days)
            │   ├── Digit Pair → [tens] [ones]
            │   └── Label "HOURS"
            │
            └── Minutes Unit (same structure as Days)
                ├── Digit Pair → [tens] [ones]
                └── Label "MINUTES"
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 767px |
| Tablet | 768px | 1023px |
| Desktop | 1024px | ∞ |

### Responsive Changes

> **Note**: The Figma design only provides a desktop layout (1512px). The mobile and tablet values below are **recommended adaptations** — not pixel-exact from Figma. Adjust during implementation based on visual testing.

#### Mobile (< 768px)

| Component | Changes |
|-----------|---------|
| Container padding | 24px 16px |
| Title font-size | 20px |
| Title line-height | 28px |
| Timer row gap | 16px |
| Timer flex-direction | row (keep, but tighter) |
| Digit box width | 48px |
| Digit box height | 77px |
| Digit font-size | 46px |
| Label font-size | 16px |
| Label line-height | 24px |
| Unit width | auto |
| Digit pair gap | 8px |
| Digits-to-label gap | 8px |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Container padding | 48px 32px |
| Title font-size | 28px |
| Timer row gap | 32px |
| Digit box width | 60px |
| Digit box height | 96px |
| Digit font-size | 58px |
| Label font-size | 24px |

#### Desktop (≥ 1024px)

| Component | Changes |
|-----------|---------|
| Container | As designed (padding: 96px 144px) |
| All components | Original Figma dimensions |

---

## Icon Specifications

No icons are used in this frame.

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Digit text | content (number change) | 500ms | ease-in-out | Every minute tick |
| Digit box | transform (flip effect, optional) | 300ms | ease-out | Number change |
| Page | opacity | 500ms | ease-in | Page load |
| Page → Homepage redirect | opacity (fade-out) | 300ms | ease-out | Countdown reaches zero |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Page container | `2268:35127` | `relative min-h-screen overflow-hidden bg-[#00101A]` | `<CountdownPage />` |
| Background image | `2268:35129` | `absolute inset-0 object-cover w-full h-full` | `<Image />` (Next.js) |
| Gradient overlay | `2268:35130` | `absolute inset-0` + inline gradient style | `<div />` |
| Content wrapper | `2268:35131` | `relative z-10 flex items-center justify-center min-h-screen` | `<div />` |
| Countdown section | `2268:35136` | `flex flex-col items-center gap-6` | `<CountdownTimer />` |
| Title text | `2268:35137` | `text-4xl font-bold text-white text-center font-montserrat` | `<h1 />` |
| Timer row | `2268:35138` | `flex flex-row items-center gap-[60px]` | `<div />` |
| Countdown unit | `2268:35139` | `flex flex-col items-start gap-[21px]` | `<CountdownUnit />` |
| Digit pair | `2268:35140` | `flex flex-row items-center gap-[21px]` | `<div />` |
| Digit box | `186:2619` | `w-[77px] h-[123px] relative` | `<DigitBox digit={n} />` |
| Digit glass bg | `186:2616` | `absolute inset-0 rounded-xl border-[0.75px] border-[#FFEA9E] opacity-50 backdrop-blur-[25px]` + gradient | `<div />` |
| Digit number | `186:2617` | `font-['Digital_Numbers'] text-[73.73px] text-white absolute inset-0 flex items-center justify-center` | `<span />` |
| Countdown label | `2268:35143` | `text-4xl font-bold text-white font-montserrat` | `<span />` |

---

## Notes

- **Fonts**: Two custom fonts required:
  - **Montserrat** (700 Bold) - Available via Google Fonts
  - **Digital Numbers** (400 Regular) - Custom font, must be self-hosted or sourced from a font provider
- **Glassmorphism Effect**: The digit boxes use a glassmorphism design pattern with `backdrop-filter: blur()`, semi-transparent gradient background, and gold (#FFEA9E) border. Ensure browser support or provide fallback.
- **Background Image**: The colorful abstract/topographic art is a media asset that must be exported from Figma (node `2268:35129`). Use Next.js `<Image>` component with `priority` for LCP optimization.
- **Gradient Direction**: The gradient is at 18 degrees, creating a diagonal fade from bottom-left (solid dark) to top-right (transparent, revealing the background art).
- **Color Contrast**: White text (#FFFFFF) on dark background (#00101A) exceeds WCAG AAA (contrast ratio > 15:1).
- All countdown labels use uppercase text (DAYS, HOURS, MINUTES) as shown in the design.
- All icons **MUST BE** in **Icon Component** instead of svg files or img tags.
