# Design Style: Login

**Frame ID**: `662:14387`
**Frame Name**: `Login`
**Figma Link**: https://momorph.ai/files/Z9KFZ0aAoOfkVEIPuwwkZl/frames/662:14387
**Extracted At**: 2026-03-03

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-primary | #00101A | 100% | Page background, dark theme base |
| --color-bg-header | #0B0F12 | 80% | Header background (semi-transparent) |
| --color-btn-login | #FFEA9E | 100% | Login button background |
| --color-text-white | #FFFFFF | 100% | Body text, labels, language text |
| --color-text-dark | #00101A | 100% | Login button text |
| --color-border-footer | #2E3940 | 100% | Footer top border (divider) |
| --color-gradient-start | #00101A | 100% | Left gradient overlay start |
| --color-gradient-end | #00101A | 0% | Left gradient overlay end |
| --color-gradient-bottom-start | #00101A | 100% | Bottom gradient start (22.48%) |
| --color-gradient-bottom-end | #001320 | 0% | Bottom gradient end (51.74%) |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-body-hero | Montserrat | 20px | 700 (Bold) | 40px | 0.5px |
| --text-btn-label | Montserrat | 22px | 700 (Bold) | 28px | 0px |
| --text-lang-label | Montserrat | 16px | 700 (Bold) | 24px | 0.15px |
| --text-footer | Montserrat Alternates | 16px | 700 (Bold) | 24px | 0% |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-header-px | 144px | Header horizontal padding |
| --spacing-header-py | 12px | Header vertical padding |
| --spacing-hero-px | 144px | Hero section horizontal padding |
| --spacing-hero-py | 96px | Hero section vertical padding |
| --spacing-content-gap | 24px | Gap between content text and login button |
| --spacing-hero-sections-gap | 80px | Gap between key visual and content block |
| --spacing-btn-px | 24px | Login button horizontal padding |
| --spacing-btn-py | 16px | Login button vertical padding |
| --spacing-btn-inner-gap | 8px | Gap between button text/icon sections |
| --spacing-footer-px | 90px | Footer horizontal padding |
| --spacing-footer-py | 40px | Footer vertical padding |
| --spacing-content-pl | 16px | Content block left padding |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-btn | 8px | Login button border radius |
| --radius-lang-btn | 4px | Language selector button radius |
| --border-footer | 1px solid #2E3940 | Footer top border |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-btn-hover | 0 4px 12px rgba(255,234,158,0.3) | Login button hover elevation (predicted) |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 1440px | Full desktop width |
| height | 1024px | Full viewport height |
| background | #00101A | Dark base background |

### Page Layout

| Property | Value | Notes |
|----------|-------|-------|
| display | block | Stacked sections (absolute positioning) |
| position | relative | Container for absolute children |

### Layout Structure (ASCII)

```
┌──────────────────────────────────────────────────────────────────────────┐
│  Screen (1440 x 1024, bg: #00101A)                                       │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │  Background Image (1441 x 1022, z-index: 1)                       │  │
│  │  [Full-bleed key visual artwork]                                   │  │
│  └────────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │  Left Gradient Overlay (1442 x 1024, z-index: 1)                  │  │
│  │  linear-gradient(90deg, #00101A 0%, #00101A 25.41%, transparent)   │  │
│  └────────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │  Bottom Gradient (1440 x 1093, z-index: 1)                        │  │
│  │  linear-gradient(0deg, #00101A 22.48%, transparent 51.74%)         │  │
│  └────────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │  A_Header (1440 x 80, px: 144, py: 12, bg: #0B0F12 @ 80%)        │  │
│  │  ┌──────────┐                                      ┌──────────┐   │  │
│  │  │ A.1_Logo │                                      │ A.2_Lang │   │  │
│  │  │ 52x48    │                                      │ 108x56   │   │  │
│  │  └──────────┘                                      └──────────┘   │  │
│  └────────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │  B_Hero (1440 x 845, px: 144, py: 96, z-index: 1)                │  │
│  │                                                                    │  │
│  │  ┌────────────────────────────────┐                                │  │
│  │  │  B.1_Key Visual (451 x 200)   │                                │  │
│  │  │  "ROOT FURTHER" branding img   │                                │  │
│  │  └────────────────────────────────┘                                │  │
│  │           ↕ gap: 80px                                              │  │
│  │  ┌────────────────────────────────┐                                │  │
│  │  │  B.2_Content (480 x 80)       │                                │  │
│  │  │  "Bắt đầu hành trình..."      │                                │  │
│  │  │  font: Montserrat 20/40 Bold   │                                │  │
│  │  └────────────────────────────────┘                                │  │
│  │           ↕ gap: 24px                                              │  │
│  │  ┌────────────────────────────────┐                                │  │
│  │  │  B.3_Login Button (305 x 60)  │                                │  │
│  │  │  "LOGIN With Google" [G icon]  │                                │  │
│  │  │  bg: #FFEA9E, radius: 8px     │                                │  │
│  │  └────────────────────────────────┘                                │  │
│  │                                                                    │  │
│  └────────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │  7_Footer (1440 x auto, px: 90, py: 40, border-top: 1px #2E3940) │  │
│  │              "Bản quyền thuộc về Sun* © 2025"                      │  │
│  └────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### A_Header - Navigation Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14391` | - |
| width | 1440px | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| background | rgba(11, 15, 18, 0.8) | `background-color: rgba(11, 15, 18, 0.8)` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| position | absolute, top: 0 | `position: fixed; top: 0; z-index: 50` |

---

### A.1_Logo - Sun Annual Awards Logo

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I662:14391;186:2166` | - |
| width | 52px | `width: 52px` |
| height | 56px | `height: 56px` |
| content | Image (cover) | `background: url(...) 50% / cover no-repeat` |

---

### A.2_Language Selector - Language Toggle Button

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I662:14391;186:1601` | - |
| width | 108px | `width: auto` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 4px (inner) | `gap: 4px` |
| border-radius | 4px | `border-radius: 4px` |
| cursor | pointer | `cursor: pointer` |

**Child Elements:**
| Element | Specs |
|---------|-------|
| Flag Icon (VN) | 24x24, contains 20x15 flag image |
| Label "VN" | Montserrat 16px/24px Bold, #FFFFFF, letter-spacing: 0.15px |
| Chevron Icon | 24x24, dropdown indicator |

**States:**
| State | Changes |
|-------|---------|
| Default | transparent background |
| Hover | background: rgba(255, 255, 255, 0.1), cursor: pointer |
| Focus | outline: 2px solid rgba(255, 255, 255, 0.5), outline-offset: 2px |
| Active | Opens dropdown (frame 721:4942) |

---

### B.1_Key Visual - Event Branding Image

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2939:9548` | - |
| width | 451px | `width: 451px` |
| height | 200px | `height: auto` |
| content | Image (cover) | `background: url(...) 50% / cover no-repeat` |
| aspect-ratio | 451/200 | `aspect-ratio: 451 / 200` |
| alt text | "ROOT FURTHER - SAA 2025" | Required for accessibility |

---

### B.2_Content - Hero Description Text

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14753` | - |
| width | 480px | `max-width: 480px` |
| height | 80px (auto) | `height: auto` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 20px | `font-size: 20px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 40px | `line-height: 40px` |
| letter-spacing | 0.5px | `letter-spacing: 0.5px` |
| color | #FFFFFF | `color: #FFFFFF` |
| text-align | left | `text-align: left` |

**Content:**
```
Line 1: "Bắt đầu hành trình của bạn cùng SAA 2025."
Line 2: "Đăng nhập để khám phá!"
```

---

### B.3_Login Button - Google OAuth CTA

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14426` | - |
| width | 305px | `width: auto; min-width: 305px` |
| height | 60px | `height: 60px` |
| padding | 16px 24px | `padding: 16px 24px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| cursor | pointer | `cursor: pointer` |

**Child Elements:**
| Element | Specs |
|---------|-------|
| Label "LOGIN With Google" | Montserrat 22px/28px Bold, #00101A, letter-spacing: 0px |
| Google Icon (IC) | 24x24, official Google "G" logo |

**States:**
| State | Changes |
|-------|---------|
| Default | background: #FFEA9E |
| Hover | background: #FFE27A, box-shadow: 0 4px 12px rgba(255,234,158,0.3), transform: translateY(-1px) |
| Active | background: #FFD94D, transform: translateY(0) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |
| Disabled | background: #9CA3AF, color: #6B7280, cursor: not-allowed, opacity: 0.7 |
| Loading | Show spinner icon, text changes to "Logging in...", disabled state |

---

### Background Gradient (Left)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14392` | - |
| width | 1442px | `width: 100%` |
| height | 1024px | `height: 100%` |
| background | linear-gradient(90deg, #00101A 0%, #00101A 25.41%, transparent 100%) | `background: linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)` |
| position | absolute | `position: absolute; inset: 0` |

---

### Background Gradient (Bottom)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14390` | - |
| width | 1440px | `width: 100%` |
| height | 1093px | `height: 100%` |
| background | linear-gradient(0deg, #00101A 22.48%, transparent 51.74%) | `background: linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)` |
| position | absolute, bottom: 0 | `position: absolute; bottom: 0` |

---

### 7_Footer - Copyright Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14447` | - |
| width | 1440px | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| border-top | 1px solid #2E3940 | `border-top: 1px solid #2E3940` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |

**Child - Copyright Text:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I662:14447;342:1413` | - |
| font-family | Montserrat Alternates | `font-family: 'Montserrat Alternates', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| color | #FFFFFF | `color: #FFFFFF` |
| text-align | center | `text-align: center` |
| content | "Bản quyền thuộc về Sun* © 2025" | Dynamic year |

---

## Component Hierarchy with Styles

```
Screen (w: 1440, h: 1024, bg: #00101A, position: relative, overflow: hidden)
├── C_Keyvisual (absolute, w: 1441, h: 1022, z: 1)
│   └── image 1 (w: 1441, h: 1022, object-fit: cover)
│
├── Rectangle 57 - Left Gradient (absolute, w: 100%, h: 100%, z: 1)
│   └── gradient: 90deg, #00101A → #00101A 25.41% → transparent
│
├── Cover - Bottom Gradient (absolute, w: 100%, h: 100%, z: 1)
│   └── gradient: 0deg, #00101A 22.48% → transparent 51.74%
│
├── A_Header (fixed top, w: 100%, h: 80px, px: 144, py: 12, bg: rgba(11,15,18,0.8), z: 50)
│   ├── A.1_Logo (w: 52, h: 56)
│   │   └── LOGO instance (w: 52, h: 48, img cover)
│   └── A.2_Language (w: 108, h: 56, flex, items-center)
│       └── Button (px: 16, radius: 4px, flex, items-center, gap: 4px)
│           ├── Flag Icon (24x24)
│           ├── "VN" (Montserrat 16/24 Bold, #FFF, ls: 0.15px)
│           └── Chevron Icon (24x24)
│
├── B_Hero (absolute, w: 1440, h: 845, px: 144, py: 96, z: 1)
│   └── Frame 487 (w: 1152, h: 653, flex-col, gap: 80px, justify: center)
│       ├── B.1_Key Visual (w: 451, h: 200)
│       │   └── "ROOT FURTHER" image (cover, aspect-ratio: 451/200)
│       └── Frame 550 (w: 496, h: 164, flex-col, gap: 24px, pl: 16)
│           ├── B.2_Content (w: 480, h: 80)
│           │   └── Text (Montserrat 20/40 Bold, #FFF, ls: 0.5px)
│           └── B.3_Login (w: 305, h: 60)
│               └── Button (px: 24, py: 16, bg: #FFEA9E, radius: 8px, flex, gap: 8px)
│                   ├── "LOGIN With Google" (Montserrat 22/28 Bold, #00101A)
│                   └── Google Icon (24x24)
│
└── 7_Footer (absolute bottom, w: 100%, px: 90, py: 40, border-top: 1px #2E3940)
    └── Copyright (Montserrat Alternates 16/24 Bold, #FFF, text-center)
```

---

## Responsive Specifications

> **Note**: Per constitution Principle II (Responsive-First Design), implementation MUST use a **mobile-first** approach — base Tailwind classes target mobile, with `md:` and `lg:` prefixes for tablet and desktop enhancements. The values below are listed desktop-first for clarity (matching the Figma 1440px design), but developers must invert when writing CSS/Tailwind.

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 320px | 767px |
| Tablet | 768px | 1023px |
| Desktop | 1024px | infinity |

### Responsive Changes

#### Mobile (< 768px)

| Component | Changes |
|-----------|---------|
| Header | padding: 12px 16px; height: 60px |
| Logo | width: 40px; height: 36px |
| Language Selector | width: auto; padding: 8px |
| Hero Section | padding: 48px 16px |
| Key Visual | width: 100%; max-width: 300px; height: auto |
| Content Text | font-size: 16px; line-height: 28px; width: 100% |
| Login Button | width: 100%; max-width: 305px; height: 52px; font-size: 18px |
| Footer | padding: 24px 16px |
| Footer Text | font-size: 14px |
| Background Image | object-position: center; may crop sides |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Header | padding: 12px 48px |
| Hero Section | padding: 64px 48px |
| Key Visual | width: 380px; height: auto |
| Content Text | font-size: 18px; line-height: 36px |
| Login Button | width: auto; min-width: 280px |
| Footer | padding: 32px 48px |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| All | Use Figma values as specified above |
| Max container | 1440px, centered |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| logo-saa | 52x48 | Full color (image) | Header logo |
| flag-vn | 20x15 | Full color (image) | Language selector flag |
| icon-chevron-down | 24x24 | #FFFFFF | Language selector dropdown indicator |
| icon-google | 24x24 | Full color (Google brand) | Login button |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Login Button | background-color, box-shadow, transform | 200ms | ease-out | Hover |
| Login Button | opacity | 150ms | ease-in-out | Disabled/Loading |
| Language Selector | background-color | 150ms | ease-in-out | Hover |
| Language Dropdown | opacity, transform | 200ms | ease-out | Open/Close |
| Header | backdrop-filter | 300ms | ease | Scroll (if sticky) |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Page Container | `662:14387` | `relative w-full h-screen bg-[#00101A] overflow-hidden` | `<LoginPage />` |
| Background Image | `662:14388` | `absolute inset-0 w-full h-full object-cover` | `<Image />` (Next.js) |
| Left Gradient | `662:14392` | `absolute inset-0 bg-gradient-to-r from-[#00101A] via-[#00101A] to-transparent` | `<div>` |
| Bottom Gradient | `662:14390` | `absolute inset-0 bg-gradient-to-t from-[#00101A] to-transparent` | `<div>` |
| Header | `662:14391` | `fixed top-0 w-full h-20 px-36 py-3 bg-[#0B0F12]/80 flex items-center justify-between z-50` | `<Header />` |
| Logo | `I662:14391;186:2166` | `w-[52px] h-14` | `<Logo />` |
| Language Selector | `I662:14391;186:1601` | `flex items-center gap-1 px-4 py-4 rounded cursor-pointer hover:bg-white/10` | `<LanguageSelector />` |
| Hero Section | `662:14393` | `absolute top-[88px] w-full px-36 py-24` | `<HeroSection />` |
| Key Visual Image | `2939:9548` | `w-[451px] h-[200px] object-cover` | `<Image />` (Next.js) |
| Content Text | `662:14753` | `max-w-[480px] font-montserrat text-xl font-bold leading-[40px] tracking-[0.5px] text-white` | `<p>` |
| Login Button | `662:14426` | `flex items-center gap-2 px-6 py-4 bg-[#FFEA9E] rounded-lg hover:bg-[#FFE27A] transition-all` | `<LoginButton />` |
| Button Label | `I662:14426;186:1568` | `font-montserrat text-[22px] font-bold leading-7 text-[#00101A]` | `<span>` |
| Google Icon | `I662:14426;186:1766` | `w-6 h-6` | `<GoogleIcon />` |
| Footer | `662:14447` | `absolute bottom-0 w-full px-[90px] py-10 border-t border-[#2E3940] flex items-center justify-center` | `<Footer />` |
| Footer Text | `I662:14447;342:1413` | `font-['Montserrat_Alternates'] text-base font-bold leading-6 text-white text-center` | `<span>` |

---

## Notes

- All colors should use CSS variables for theming support
- Prefer Tailwind utility classes as the project uses TailwindCSS v4
- Icons should be in Icon Components instead of svg files or img tags
- Fonts: Load Montserrat and Montserrat Alternates via Google Fonts or `next/font`
- Ensure color contrast meets WCAG AA: white text (#FFFFFF) on dark background (#00101A) provides 19.4:1 ratio (passes AAA)
- The "ROOT FURTHER" key visual is a raster image asset — optimize with Next.js `<Image>` for WebP/AVIF delivery
- Background hero image should use `priority` loading in Next.js `<Image>` for LCP optimization
