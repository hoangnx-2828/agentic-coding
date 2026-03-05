# Design Style: Login

**Frame ID**: `662:14387`
**Frame Name**: `Login`
**Figma File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Extracted At**: 2026-03-05

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-primary | #00101A | 100% | ページ背景 |
| --color-header-bg | #0B0F12 | 80% | ヘッダー背景 |
| --color-btn-login | #FFEA9E | 100% | ログインボタン背景 |
| --color-btn-login-text | #00101A | 100% | ログインボタンテキスト |
| --color-text-white | #FFFFFF | 100% | 一般テキスト、ロゴ、言語テキスト |
| --color-footer-border | #2E3940 | 100% | フッター上部ボーダー |
| --color-error | #EF4444 | 100% | エラーメッセージテキスト |
| --color-gradient-start | #00101A | 100% | 左サイドグラデーション開始 |
| --color-gradient-bottom | #00101A | 100% | 下部グラデーション開始 |
| --color-gradient-bottom-mid | #001320 | 0% | 下部グラデーション終了 |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-lang | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-description | Montserrat | 20px | 700 | 40px | 0.5px |
| --text-button | Montserrat | 22px | 700 | 28px | 0px |
| --text-footer | Montserrat Alternates | 16px | 700 | 24px | 0% |
| --text-error | Montserrat | 14px | 500 | 20px | 0px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-header-px | 144px | ヘッダー左右パディング |
| --spacing-header-py | 12px | ヘッダー上下パディング |
| --spacing-hero-px | 144px | ヒーローセクション左右パディング |
| --spacing-hero-py | 96px | ヒーローセクション上下パディング |
| --spacing-hero-gap | 80px | キービジュアルとテキスト間のギャップ |
| --spacing-text-gap | 24px | テキストセクション内のギャップ |
| --spacing-text-indent | 16px | テキストセクション左パディング |
| --spacing-btn-px | 24px | ボタン左右パディング |
| --spacing-btn-py | 16px | ボタン上下パディング |
| --spacing-btn-inner-gap | 8px | ボタン内テキストとアイコンのギャップ |
| --spacing-footer-px | 90px | フッター左右パディング |
| --spacing-footer-py | 40px | フッター上下パディング |
| --spacing-lang-inner | 16px | 言語ボタン内パディング |
| --spacing-lang-gap | 2px | 言語ボタン内要素間ギャップ |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-btn | 8px | ログインボタン角丸 |
| --radius-lang | 4px | 言語セレクターボタン角丸 |
| --border-footer | 1px solid #2E3940 | フッター上部ボーダー |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| なし | - | この画面ではドロップシャドウは使用されていない |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 1440px | デスクトップデザイン幅 |
| height | 1024px | フルビューポート |
| background | #00101A | ダーク背景 |

### Layout Structure (ASCII)

```
+----------------------------------------------------------------------+
|  Page (1440 x 1024, bg: #00101A)                                     |
|                                                                      |
|  +------------------------------------------------------------------+|
|  | C_Keyvisual (1441 x 1022, position: absolute, z-index: 1)       ||
|  | 背景アートワーク画像 (cover)                                       ||
|  +------------------------------------------------------------------+|
|                                                                      |
|  +------------------------------------------------------------------+|
|  | 左グラデーション (1442 x 1024, position: absolute)                ||
|  | linear-gradient(90deg, #00101A 0%, #00101A 25.41%,               ||
|  |                        transparent 100%)                         ||
|  +------------------------------------------------------------------+|
|                                                                      |
|  +------------------------------------------------------------------+|
|  | 下グラデーション (1440 x 1093, position: absolute)                ||
|  | linear-gradient(0deg, #00101A 22.48%,                            ||
|  |                       transparent 51.74%)                        ||
|  +------------------------------------------------------------------+|
|                                                                      |
|  +------------------------------------------------------------------+|
|  | A_Header (1440 x 80, bg: #0B0F12/80%, padding: 12px 144px)      ||
|  | +----------+                                     +----------+    ||
|  | | A.1_Logo |                                     | A.2_Lang |    ||
|  | | 52x48    |                                     | 108x56   |    ||
|  | +----------+                                     +----------+    ||
|  +------------------------------------------------------------------+|
|                                                                      |
|  +------------------------------------------------------------------+|
|  | B_Bia (1440 x 845, padding: 96px 144px)                         ||
|  |                                                                  ||
|  |  +------------------------------------------------------------+  ||
|  |  | B.1_Key Visual (1152 x 200)                                |  ||
|  |  | "ROOT FURTHER" ロゴ画像 (451 x 200)                         |  ||
|  |  +------------------------------------------------------------+  ||
|  |                                                                  ||
|  |              gap: 80px                                           ||
|  |                                                                  ||
|  |  +------------------------------------------------------------+  ||
|  |  | Frame 550 (496 x 164, padding-left: 16px)                  |  ||
|  |  |                                                            |  ||
|  |  |  B.2_Content (480 x 80)                                   |  ||
|  |  |  "Bat dau hanh trinh cua ban cung SAA 2025."              |  ||
|  |  |  "Dang nhap de kham pha!"                                  |  ||
|  |  |  Montserrat 20px/40px, bold, white                        |  ||
|  |  |                                                            |  ||
|  |  |              gap: 24px                                     |  ||
|  |  |                                                            |  ||
|  |  |  B.3_Login (305 x 60)                                     |  ||
|  |  |  +-----------------------------------------------------+  |  ||
|  |  |  | "LOGIN With Google" [G] | bg: #FFEA9E, r: 8px       |  |  ||
|  |  |  | padding: 16px 24px, gap: 8px                        |  |  ||
|  |  |  | Montserrat 22px/28px, bold, #00101A                 |  |  ||
|  |  |  +-----------------------------------------------------+  |  ||
|  |  +------------------------------------------------------------+  ||
|  +------------------------------------------------------------------+|
|                                                                      |
|  +------------------------------------------------------------------+|
|  | D_Footer (1440 x auto, padding: 40px 90px)                      ||
|  | border-top: 1px solid #2E3940                                    ||
|  |        "Ban quyen thuoc ve Sun* (C) 2025"                        ||
|  |        Montserrat Alternates 16px/24px, bold, white              ||
|  +------------------------------------------------------------------+|
+----------------------------------------------------------------------+
```

---

## Component Style Details

### A_Header - ヘッダーナビゲーション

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
| position | absolute / fixed | `position: fixed; top: 0; z-index: 50` |

---

### A.1_Logo - SAA 2025 ロゴ

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I662:14391;186:2166` | - |
| width | 52px | `width: 52px` |
| height | 48px | `height: 48px` |
| **Media** | `MM_MEDIA_Logo` | SVG/PNG をメディアから取得 |

---

### A.2_Language - 言語セレクター

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I662:14391;186:1601` | - |
| width | 108px | `width: auto` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| border-radius | 4px | `border-radius: 4px` |
| gap | 2px (内部) | `gap: 2px` |
| cursor | pointer | `cursor: pointer` |

**内部要素:**

| Element | Node ID | Size | Description |
|---------|---------|------|-------------|
| 国旗アイコン (VN) | `I662:14391;186:1696;186:1821;186:1709` | 24x24px | MM_MEDIA_VN |
| テキスト "VN" | `I662:14391;186:1696;186:1821;186:1439` | auto | Montserrat 16px/24px, bold, white |
| ドロップダウン矢印 | `I662:14391;186:1696;186:1821;186:1441` | 24x24px | MM_MEDIA_Down |

**States:**

| State | Changes |
|-------|---------|
| Default | 背景なし、テキスト白 |
| Hover | background: rgba(255,255,255,0.1)、cursor: pointer |
| Focus | outline: 2px solid rgba(255,255,255,0.5)、outline-offset: 2px |
| Active (dropdown open) | 矢印アイコン回転180度、background: rgba(255,255,255,0.1) |

---

### B.1_Key Visual - ROOT FURTHER ロゴ

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14395` | - |
| container width | 1152px | `width: 100%` |
| container height | 200px | `height: auto` |
| image width | 451px | `width: 451px` |
| image height | 200px | `height: auto; aspect-ratio: 115/51` |
| **Media** | `MM_MEDIA_Root Further Logo` | SVG/PNG をメディアから取得 |

---

### B.2_Content - 説明テキスト

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14753` | - |
| width | 480px | `max-width: 480px` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 20px | `font-size: 20px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 40px | `line-height: 40px` |
| letter-spacing | 0.5px | `letter-spacing: 0.5px` |
| color | #FFFFFF | `color: white` |
| text-align | left | `text-align: left` |

**テキスト内容:**
```
Bắt đầu hành trình của bạn cùng SAA 2025.
Đăng nhập để khám phá!
```

---

### B.3_Login Button - Google ログインボタン

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14425` (container) / `662:14426` (button instance) | - |
| width | 305px | `width: auto; min-width: 305px` |
| height | 60px | `height: 60px` |
| padding | 16px 24px | `padding: 16px 24px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border | none | `border: none` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| cursor | pointer | `cursor: pointer` |

**テキストスタイル:**

| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #00101A | `color: #00101A` |
| text-align | center | `text-align: center` |

**Google アイコン:**

| Property | Value |
|----------|-------|
| Node ID | `I662:14426;186:1766` |
| Size | 24x24px |
| Media | `MM_MEDIA_Google` |

**States:**

| State | Changes |
|-------|---------|
| Default | background: #FFEA9E |
| Hover | background: #FFE070 (やや濃く)、軽い shadow 追加 |
| Active | background: #FFD740、transform: scale(0.98) |
| Disabled (loading) | opacity: 0.6、cursor: not-allowed、ローディングスピナー表示 |
| Focus | outline: 2px solid #FFEA9E、outline-offset: 2px |

---

### Error Message - エラーメッセージ（条件付き表示）

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | N/A（Figma に未定義、OAuth エラー時のみ表示） | - |
| width | auto | `width: auto; max-width: 480px` |
| margin-top | 12px | `margin-top: 12px` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 14px | `font-size: 14px` |
| font-weight | 500 | `font-weight: 500` |
| line-height | 20px | `line-height: 20px` |
| color | #EF4444 | `color: #EF4444` |
| role | alert | `role="alert"` |

**表示条件:** URL パラメータに `?error=...` が存在する場合のみレンダリング

---

### C_Keyvisual - 背景画像

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14388` | - |
| width | 1441px | `width: 100%` |
| height | 1022px | `height: 100%` |
| position | absolute | `position: absolute; inset: 0` |
| background | url(...) cover | `background: url(...) center / cover no-repeat` |
| z-index | 1 | `z-index: 0` |

**グラデーションオーバーレイ（左サイド）:**

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14392` | - |
| background | linear-gradient(90deg, #00101A 0%, #00101A 25.41%, transparent 100%) | 同左 |
| position | absolute | `position: absolute; inset: 0` |

**グラデーションオーバーレイ（下部）:**

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14390` | - |
| background | linear-gradient(0deg, #00101A 22.48%, transparent 51.74%) | 同左 |
| position | absolute | `position: absolute; inset: 0` |

---

### D_Footer - フッター

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14447` | - |
| width | 1440px | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| border-top | 1px solid #2E3940 | `border-top: 1px solid #2E3940` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |

**テキストスタイル:**

| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat Alternates | `font-family: 'Montserrat Alternates', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| color | #FFFFFF | `color: white` |
| text-align | center | `text-align: center` |

**テキスト内容:** `Bản quyền thuộc về Sun* © 2025`

---

## Component Hierarchy with Styles

```
Page (bg: #00101A, relative, overflow: hidden)
|
+-- C_Keyvisual (absolute, inset: 0, z-index: 0)
|   +-- Background Image (cover, no-repeat)
|
+-- Gradient Left (absolute, inset: 0, z-index: 1)
|   linear-gradient(90deg, #00101A 0%, #00101A 25.41%, transparent 100%)
|
+-- Gradient Bottom (absolute, inset: 0, z-index: 2)
|   linear-gradient(0deg, #00101A 22.48%, transparent 51.74%)
|
+-- A_Header (fixed, top: 0, w: 100%, h: 80px, z-index: 50)
|   | bg: rgba(11,15,18,0.8), px: 144px, py: 12px
|   | flex, items-center, justify-between
|   |
|   +-- A.1_Logo (52x48px)
|   |   +-- MM_MEDIA_Logo (cover)
|   |
|   +-- A.2_Language (108x56px, p: 16px, r: 4px)
|       +-- Flag Icon VN (24x24px)
|       +-- Text "VN" (Montserrat 16/24, bold, white)
|       +-- Arrow Down (24x24px)
|
+-- B_Bia (relative, z-index: 10, pt: 96+80=176px, px: 144px)
|   | flex, flex-col, gap: 80px
|   |
|   +-- B.1_Key Visual
|   |   +-- ROOT FURTHER Image (451x200px)
|   |
|   +-- Frame 550 (pl: 16px, flex-col, gap: 24px)
|       +-- B.2_Content (480px, Montserrat 20/40, bold, white)
|       +-- B.3_Login (305x60px, bg: #FFEA9E, r: 8px, p: 16px 24px)
|       |   +-- Text "LOGIN With Google" (Montserrat 22/28, bold, #00101A)
|       |   +-- Google Icon (24x24px)
|       |
|       +-- Error Message (conditional, mt: 12px, Montserrat 14/20, medium, #EF4444)
|
+-- D_Footer (relative, z-index: 10, w: 100%)
    | border-top: 1px solid #2E3940, p: 40px 90px
    | flex, items-center, justify-center
    +-- Text (Montserrat Alternates 16/24, bold, white, center)
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 639px |
| Tablet | 640px | 1023px |
| Desktop | 1024px | - |

### Responsive Changes

#### Mobile (< 640px)

| Component | Changes |
|-----------|---------|
| A_Header | padding: 12px 16px; height: auto |
| A.1_Logo | 40x36px |
| A.2_Language | padding: 8px |
| B_Bia | padding: 48px 16px |
| B.1_Key Visual | ROOT FURTHER 画像を幅100%に縮小（max-width: 280px） |
| B.2_Content | font-size: 16px; line-height: 28px; max-width: 100% |
| B.3_Login Button | width: 100%; font-size: 18px |
| D_Footer | padding: 24px 16px; font-size: 14px |
| グラデーション | 左グラデーションを強化（テキスト可読性確保） |

#### Tablet (640px - 1023px)

| Component | Changes |
|-----------|---------|
| A_Header | padding: 12px 48px |
| B_Bia | padding: 72px 48px |
| B.1_Key Visual | ROOT FURTHER 画像を幅100%に縮小（max-width: 360px） |
| B.2_Content | font-size: 18px; line-height: 36px |
| B.3_Login Button | width: auto; min-width: 280px |
| D_Footer | padding: 32px 48px |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| すべて | Figma デザイン通りの値を適用 |
| A_Header | max-width: 1440px; margin: 0 auto |
| B_Bia | max-width: 1440px |

---

## Media Files (Figma Assets)

| Name | Node ID | Component Set ID | Size | Usage |
|------|---------|-------------------|------|-------|
| MM_MEDIA_Logo | `I662:14391;178:1033;178:1030` | - | 52x48px | ヘッダーロゴ |
| MM_MEDIA_VN | `I662:14391;186:1696;186:1821;186:1709` | `178:1020` | 24x24px | ベトナム国旗アイコン |
| MM_MEDIA_Down | `I662:14391;186:1696;186:1821;186:1441` | `178:1020` | 24x24px | ドロップダウン矢印 |
| MM_MEDIA_Root Further Logo | `2939:9548` | - | 451x200px | ROOT FURTHER キービジュアル |
| MM_MEDIA_Google | `I662:14426;186:1766` | `178:1020` | 24x24px | Google アイコン |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Login Button | background-color, transform | 150ms | ease-in-out | Hover |
| Login Button | opacity | 200ms | ease-in-out | Disabled toggle |
| Language Selector | background-color | 150ms | ease-in-out | Hover |
| Language Dropdown Arrow | transform (rotate) | 150ms | ease-in-out | Dropdown toggle |
| Loading Spinner | rotate | 1000ms | linear | Infinite (loading) |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind Classes | React Component |
|----------------|---------------|-----------------|-----------------|
| Page Background | `662:14387` | `relative min-h-screen bg-[#00101A] overflow-hidden` | `<LoginPage />` |
| Background Image | `662:14388` | `absolute inset-0 z-0 bg-cover bg-center` | `<div>` (CSS background) |
| Gradient Left | `662:14392` | `absolute inset-0 z-[1]` + style gradient | `<div>` |
| Gradient Bottom | `662:14390` | `absolute inset-0 z-[2]` + style gradient | `<div>` |
| Header | `662:14391` | `fixed top-0 w-full h-20 z-50 flex items-center justify-between px-36 py-3 bg-[#0B0F12]/80` | `<Header />` |
| Logo | `I662:14391;186:2166` | `w-[52px] h-12` | `<Logo />` |
| Language Selector | `I662:14391;186:1601` | `flex items-center gap-0.5 p-4 rounded cursor-pointer` | `<LanguageSelector />` |
| Hero Section | `662:14393` | `relative z-10 flex flex-col px-36 pt-44` | `<section>` |
| Key Visual | `662:14395` | `w-[451px] h-[200px]` | `<Image />` |
| Description | `662:14753` | `font-montserrat text-xl font-bold leading-10 text-white tracking-wide` | `<p>` |
| Login Button | `662:14425` | `flex items-center gap-2 px-6 py-4 bg-[#FFEA9E] rounded-lg hover:bg-[#FFE070] transition` | `<LoginButton />` |
| Button Text | `I662:14426;186:1568` | `font-montserrat text-[22px] font-bold leading-7 text-[#00101A]` | `<span>` |
| Google Icon | `I662:14426;186:1766` | `w-6 h-6` | `<GoogleIcon />` |
| Footer | `662:14447` | `relative z-10 w-full border-t border-[#2E3940] px-[90px] py-10 flex items-center justify-center` | `<Footer />` |
| Footer Text | `I662:14447;342:1413` | `font-montserrat-alternates text-base font-bold text-white` | `<span>` |
| Error Message | N/A | `mt-3 font-montserrat text-sm font-medium text-red-500` | `<p role="alert">` |

---

## Notes

- フォント: Montserrat と Montserrat Alternates を Google Fonts から読み込む必要あり
- 背景画像は CSS background-image で実装（next/image ではなく、フルスクリーンカバー用途のため）
- アイコンは全て **Icon Component** として実装すること（SVG ファイルや img タグではなく）
- カラーコントラスト: 白テキスト (#FFFFFF) on ダーク背景 (#00101A) = 19.05:1 (WCAG AAA 準拠)
- ボタンテキスト (#00101A) on ボタン背景 (#FFEA9E) = 13.45:1 (WCAG AAA 準拠)
- Tailwind CSS v4 を使用しているため、カスタムカラーは `bg-[#hex]` 記法で直接指定可能
