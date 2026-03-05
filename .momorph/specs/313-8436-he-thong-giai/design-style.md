# デザインスタイル: SAA 2025 受賞システム（Hệ thống giải thưởng）

**Frame ID**: `313:8436`
**Frame Name**: `Hệ thống giải`
**Figma リンク**: Figma File Key `9ypp4enmFmdK3YAFJLIu6C`, Node `313:8436`
**抽出日**: 2026-03-05

---

## デザイントークン

### カラー

| トークン名 | 値 | 不透明度 | 用途 |
|-----------|-----|---------|------|
| --color-bg-primary | #00101A | 100% | ページ背景 |
| --color-bg-header | #101417 | 80% | ヘッダー背景（半透明） |
| --color-bg-card | #2E3940 | 100% | 賞カードセクションの区切り線・背景要素 |
| --color-text-primary | #FFFFFF | 100% | メインテキスト、フッター著作権 |
| --color-text-accent | #FFEA9E | 100% | アクティブメニュー、賞タイトル、CTAボタン、セクションタイトル |
| --color-text-accent-bg | #FFEA9E | 10% | アクティブナビボタン背景 |
| --color-accent-border | #FFEA9E | 100% | アクティブメニュー項目の下線ボーダー |
| --color-divider | #2E3940 | 100% | セクション区切り線 |
| --color-error | #D4271D | 100% | 通知バッジドット |
| --color-kudos-text | #DBD1C1 | 100% | KUDOS セクションテキスト |
| --color-gradient-cover | linear-gradient(0deg, #00101A -4.23%, rgba(0, 19, 32, 0) 52.79%) | - | キービジュアルオーバーレイ |

### タイポグラフィ

| トークン名 | フォントファミリー | サイズ | ウェイト | 行間 | 文字間隔 | 用途 |
|-----------|-----------------|-------|---------|------|---------|------|
| --text-nav | Montserrat | 16px | 700 | 24px | 0.15px | ヘッダーナビゲーションリンク |
| --text-nav-sm | Montserrat | 14px | 700 | 20px | - | 言語選択、小テキスト |
| --text-section-subtitle | Montserrat | 16px | 700 | 24px | 0.15px | セクションサブタイトル「Sun* Annual Awards 2025」 |
| --text-section-title | Montserrat | 57px | 700 | 64px | - | セクションメインタイトル「Hệ thống giải thưởng SAA 2025」 |
| --text-award-title | Montserrat | 24px | 700 | 32px | - | 賞カテゴリタイトル（例: 「Top Talent」） |
| --text-award-value | Montserrat | 36px | 700 | 44px | - | 賞金額表示（例: 「7,000,000 VNĐ」） |
| --text-kudos-title | Montserrat | 57px | 700 | 64px | - | 「Sun* Kudos」タイトル |
| --text-kudos-label | Montserrat | 24px | 700 | 32px | - | 「Phong trào ghi nhận」ラベル |
| --text-kudos-decorative | SVN-Gotham | 96px | 400 | 24px（※） | - | 「KUDOS」装飾テキスト（装飾用のためline-heightはFigmaデータのまま） |
| --text-body | Montserrat | 14px | 400 | 20px | - | 賞カード説明文の本文テキスト |
| --text-body-bold | Montserrat | 14px | 700 | 20px | - | メタデータラベル（「Số lượng giải thưởng:」等）、単位ラベル |
| --text-meta-label | Montserrat | 16px | 400 | 24px | - | 賞カードメタデータラベル行 |
| --text-meta-number | Montserrat | 36px | 700 | 44px | - | 受賞数の数値表示 |
| --text-footer | Montserrat Alternates | 16px | 700 | 24px | - | フッターテキスト・リンク |
| --text-copyright | Montserrat Alternates | 16px | 700 | 24px | - | 著作権表示 |

### スペーシング

| トークン名 | 値 | 用途 |
|-----------|-----|------|
| --spacing-page-x | 144px | ページ左右パディング |
| --spacing-page-y | 96px | ページ上下パディング |
| --spacing-section-gap | 120px | セクション間ギャップ |
| --spacing-card-gap | 80px | 賞カード間ギャップ |
| --spacing-menu-gap | 16px | メニュー項目間ギャップ |
| --spacing-content-gap | 32px | コンテンツ内ギャップ |
| --spacing-nav-gap | 24px | ナビゲーションリンク間ギャップ |
| --spacing-nav-item-pad | 16px | ナビゲーション項目パディング |
| --spacing-header-x | 144px | ヘッダー左右パディング |
| --spacing-header-y | 12px | ヘッダー上下パディング |
| --spacing-footer-x | 90px | フッター左右パディング |
| --spacing-footer-y | 40px | フッター上下パディング |
| --spacing-title-gap | 16px | タイトルセクション内ギャップ |
| --spacing-menu-content-gap | 80px | メニューとコンテンツ間ギャップ |

### ボーダー & 半径

| トークン名 | 値 | 用途 |
|-----------|-----|------|
| --radius-sm | 4px | ナビゲーションボタン |
| --radius-md | 16px | カード、コンテナ |
| --radius-full | 100px | ピル型ボタン |
| --border-active | 1px solid #FFEA9E | アクティブメニュー項目の下線 |
| --border-divider | 1px solid #2E3940 | セクション区切り線 |

### シャドウ

| トークン名 | 値 | 用途 |
|-----------|-----|------|
| --shadow-text-glow | 0 4px 4px rgba(0, 0, 0, 0.25), 0 0 6px #FAE287 | アクティブナビテキストの光彩効果 |
| --shadow-icon-glow | drop-shadow(0 0 6px #FAE287) | アクティブ/ホバー時のSVGアイコン光彩効果 |

---

## レイアウト仕様

### コンテナ

| プロパティ | 値 | 備考 |
|----------|-----|------|
| width | 1440px | デスクトップ基準幅 |
| height | 6410px | 全体の高さ |
| background | #00101A | ダークテーマ背景 |

### メインコンテンツエリア

| プロパティ | 値 | 備考 |
|----------|-----|------|
| width | 1152px | 1440 - 144*2 |
| padding | 96px 144px | 上下96px、左右144px |
| display | flex |  |
| flex-direction | column |  |
| gap | 120px | セクション間 |

### レイアウト構造 (ASCII)

```
┌──────────────────────────────────────────────────────────────┐
│  Page (1440 x 6410px, bg: #00101A)                            │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Header (1440x80px, sticky, bg: #101417/80%)             │  │
│  │  ┌─────┐  ┌─About─┐ ┌─Award*─┐ ┌─Kudos─┐  🌐 🔔 👤    │  │
│  │  │LOGO │  │       │ │(active)│ │       │                │  │
│  │  └─────┘  └───────┘ └────────┘ └───────┘                │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Keyvisual (1440x547px)                                  │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │  背景画像 + gradient overlay                         │  │  │
│  │  │  "ROOT FURTHER" ロゴ                                │  │  │
│  │  │  "Sun* Annual Awards 2025"                          │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                │
│  ┌─── Content Area (1152px, pad: 96px 144px) ───────────────┐  │
│  │                                                           │  │
│  │  ┌─ Title Section (1152x129px) ────────────────────────┐  │  │
│  │  │ "Sun* Annual Awards 2025" (白, 16px)                │  │  │
│  │  │ ─────────── divider (#2E3940) ───────────           │  │  │
│  │  │ "Hệ thống giải thưởng SAA 2025" (黄, 大)            │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  │                            gap: 120px                     │  │
│  │  ┌─ Award System (1152x4833px, flex-row, gap:80px) ───┐  │  │
│  │  │                                                     │  │  │
│  │  │  ┌─ Menu (178px) ──┐  ┌─ Cards (853px) ──────────┐ │  │  │
│  │  │  │ • Top Talent*   │  │                           │ │  │  │
│  │  │  │ • Top Project   │  │ ┌─ Top Talent Card ─────┐ │ │  │  │
│  │  │  │ • Top Project   │  │ │ [画像]  タイトル       │ │ │  │  │
│  │  │  │   Leader        │  │ │        説明文          │ │ │  │  │
│  │  │  │ • Best Manager  │  │ │        受賞数: 10      │ │ │  │  │
│  │  │  │ • Signature     │  │ │        7,000,000 VNĐ   │ │ │  │  │
│  │  │  │   2025          │  │ └────────────────────────┘ │ │  │  │
│  │  │  │ • MVP           │  │        gap: 80px           │ │  │  │
│  │  │  └─────────────────┘  │ ┌─ Top Project Card ────┐ │ │  │  │
│  │  │  (sticky配置推奨)      │ │ ...                    │ │ │  │  │
│  │  │                       │ └────────────────────────┘ │ │  │  │
│  │  │                       │        ...                 │ │  │  │
│  │  │                       │ ┌─ MVP Card ────────────┐ │ │  │  │
│  │  │                       │ │ ...                    │ │ │  │  │
│  │  │                       │ └────────────────────────┘ │ │  │  │
│  │  │                       └────────────────────────────┘ │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  │                            gap: 120px                     │  │
│  │  ┌─ Sun* Kudos (1152x500px) ──────────────────────────┐  │  │
│  │  │  [背景画像]                                         │  │  │
│  │  │  "Phong trào ghi nhận" + "Sun* Kudos"               │  │  │
│  │  │  説明文 + [Chi tiết →] ボタン     [KUDOS ロゴ]      │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Footer (1440px, pad: 40px 90px)                         │  │
│  │  ┌─────┐ [About] [Award Info*] [Kudos] [Tiêu chuẩn]      │  │
│  │  │LOGO │                                                 │  │
│  │  └─────┘        "Bản quyền thuộc về Sun* © 2025"         │  │
│  └──────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

---

## コンポーネントスタイル詳細

### Header（ヘッダー）

| プロパティ | 値 | CSS |
|----------|-----|-----|
| **Node ID** | 313:8440 | - |
| width | 1440px | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| background | rgba(16, 20, 23, 0.8) | `background-color: rgba(16, 20, 23, 0.8)` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| gap | 238px | `gap: 238px` |
| position | absolute (sticky推奨) | `position: sticky; top: 0` |
| z-index | - | `z-index: 50` |
| backdrop-filter | - | `backdrop-filter: blur(8px)` (推奨) |

**ナビゲーションリンク状態:**
| 状態 | 変更 |
|------|------|
| Default | color: #FFFFFF, font: Montserrat 16px/700, background: transparent |
| Active | color: #FFEA9E, border-bottom: 1px solid #FFEA9E, text-shadow: 0 0 6px #FAE287, SVGアイコン: filter: drop-shadow(0 0 6px #FAE287), background: rgba(255,234,158,0.1) |
| Hover | color: #FFEA9E, text-shadow: 0 0 6px #FAE287, SVGアイコン: filter: drop-shadow(0 0 6px #FAE287), background: rgba(255,234,158,0.05), transition: 200ms ease-in-out |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Keyvisual（キービジュアル）

| プロパティ | 値 | CSS |
|----------|-----|-----|
| **Node ID** | 313:8437 | - |
| width | 1440px | `width: 100%` |
| height | 547px | `height: 547px` |
| background | 画像 (cover) | `background: url(...) center/cover no-repeat` |
| overlay | linear-gradient(0deg, #00101A -4.23%, rgba(0,19,32,0) 52.79%) | グラデーションオーバーレイ（下部フェード） |

**KV ロゴ「ROOT FURTHER」:**
| プロパティ | 値 |
|----------|-----|
| width | 338px |
| height | 150px |
| type | 画像（SVG またはロゴ画像） |
| position | キービジュアル領域内、左寄せ |

---

### Title Section（タイトルセクション）

| プロパティ | 値 | CSS |
|----------|-----|-----|
| **Node ID** | 313:8453 | - |
| width | 1152px | `width: 100%` |
| height | 129px | `height: auto` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 16px | `gap: 16px` |

**サブタイトル "Sun* Annual Awards 2025":**
| プロパティ | 値 |
|----------|-----|
| **Node ID** | 313:8454 |
| font | Montserrat 16px/700, line-height: 24px |
| color | #FFFFFF |

**区切り線:**
| プロパティ | 値 |
|----------|-----|
| **Node ID** | 313:8455 |
| width | 1152px |
| height | 1px |
| background | #2E3940 |

**メインタイトル "Hệ thống giải thưởng SAA 2025":**
| プロパティ | 値 |
|----------|-----|
| **Node ID** | 313:8457 |
| font | Montserrat 57px/700, line-height: 64px |
| color | #FFEA9E |
| height | 64px |

---

### Menu List（左ナビゲーションメニュー）

| プロパティ | 値 | CSS |
|----------|-----|-----|
| **Node ID** | 313:8459 | - |
| width | 178px | `width: 178px` |
| height | 448px | `height: auto` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 16px | `gap: 16px` |
| position | - | `position: sticky; top: 92px` (ヘッダー80px + 12px余白) |

**メニュー項目:**

各メニュー項目は SVG アイコン（丸マーカー）+ テキストで構成される。

| 項目 | Node ID | 幅 | 高さ | 構造 |
|------|---------|-----|------|------|
| Top Talent | 313:8460 | auto | auto | [SVGアイコン] + テキスト |
| Top Project | 313:8461 | 146px | 56px | [SVGアイコン] + テキスト |
| Top Project Leader | 313:8462 | 146px | 72px | [SVGアイコン] + テキスト |
| Best Manager | 313:8463 | 165px | 56px | [SVGアイコン] + テキスト |
| Signature 2025 - Creator | 313:8464 | 178px | 72px | [SVGアイコン] + テキスト（2行折返し） |
| MVP | 313:8465 | 95px | 56px | [SVGアイコン] + テキスト |

**メニュー項目状態:**
| 状態 | 変更 |
|------|------|
| Default | color: #FFFFFF, padding: 16px, font: Montserrat 16px/700, background: transparent, cursor: pointer |
| Active | color: #FFEA9E, border-bottom: 1px solid #FFEA9E, text-shadow: 0 0 6px #FAE287, SVGアイコン: filter: drop-shadow(0 0 6px #FAE287) |
| Hover | color: #FFEA9E, text-shadow: 0 0 6px #FAE287, SVGアイコン: filter: drop-shadow(0 0 6px #FAE287), transition: 200ms ease-in-out |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Award Card（賞カード）

| プロパティ | 値 | CSS |
|----------|-----|-----|
| **Node IDs** | 313:8467 ~ 313:8510 | - |
| width | 856px | `width: 100%` |
| height | 631px ~ 1047px (可変) | `height: auto` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 80px | `gap: 80px` |

**カード内構造（タイポグラフィトークン付き）:**

```
Award Card (856px, flex-column, gap: 80px)
├── Picture-Award (336x336px)
│   └── 賞画像/アイコン (next/image, alt: "{賞名} 賞アイコン")
└── Content (flex-column)
    ├── タイトル (例: "Top Talent")          → --text-award-title (24px/700), color: #FFEA9E
    ├── 説明文                              → --text-body (14px/400), color: #FFFFFF
    ├── 受賞数ブロック
    │   ├── ラベル "Số lượng giải thưởng:"  → --text-meta-label (16px/400), color: #FFFFFF
    │   ├── 数値 (例: "10")                → --text-meta-number (36px/700), color: #FFFFFF
    │   └── 単位 (例: "Đơn vị")            → --text-body-bold (14px/700), color: #FFFFFF
    └── 賞金額ブロック
        ├── ラベル "Giá trị giải thưởng:"   → --text-meta-label (16px/400), color: #FFFFFF
        └── 金額 (例: "7.000.000 VNĐ")     → --text-award-value (36px/700), color: #FFEA9E
```

**各カードデータ:**

| カード | Node ID | 高さ | 受賞数 | 賞金額 |
|--------|---------|------|--------|--------|
| Top Talent | 313:8467 | 631px | 10 個人 | 7,000,000 VNĐ |
| Top Project | 313:8468 | 679px | 02 団体 | 15,000,000 VNĐ |
| Top Project Leader | 313:8469 | 679px | 03 個人 | 7,000,000 VNĐ |
| Best Manager | 313:8470 | 667px | 01 個人 | 10,000,000 VNĐ |
| Signature 2025 | 313:8471 | 1047px | 01 個人+団体 | 5,000,000 / 8,000,000 VNĐ |
| MVP | 313:8510 | 730px | 01 個人 | 15,000,000 VNĐ |

---

### Sun* Kudos セクション

| プロパティ | 値 | CSS |
|----------|-----|-----|
| **Node ID** | 335:12023 | - |
| width | 1152px | `width: 100%` |
| height | 500px | `height: 500px` |
| background | 画像背景 | `background: url(...) center/cover` |
| border-radius | 16px | `border-radius: 16px` (推奨) |

**コンテンツブロック:**
| プロパティ | 値 |
|----------|-----|
| **Node ID** | I335:12023;313:8419 |
| width | 470px |
| height | 408px |
| display | flex |
| flex-direction | column |
| gap | 32px |

**テキストカラー:**
| 要素 | フォント | カラー |
|------|---------|--------|
| ラベル「Phong trào ghi nhận」 | --text-kudos-label (24px/700) | #FFFFFF |
| タイトル「Sun* Kudos」 | --text-kudos-title (57px/700) | #FFFFFF |
| 説明文 | --text-body (14px/400) | #DBD1C1 (--color-kudos-text) |
| 装飾テキスト「KUDOS」 | --text-kudos-decorative (96px/400) | #DBD1C1 (--color-kudos-text), opacity: 0.3（推定） |

**「Chi tiết」ボタン:**
| プロパティ | 値 |
|----------|-----|
| **Node ID** | I335:12023;313:8426 |
| タイプ | text_link |
| テキスト | "Chi tiết" + icon-arrow-right |
| font | Montserrat 16px/700 |
| color | #FFEA9E |
| gap | 8px |
| cursor | pointer |

**「Chi tiết」ボタン状態:**
| 状態 | 変更 |
|------|------|
| Default | color: #FFEA9E, font: Montserrat 16px/700 |
| Hover | transform: translateX(4px), opacity: 0.8, transition: 150ms ease-in-out |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### Footer（フッター）

| プロパティ | 値 | CSS |
|----------|-----|-----|
| **Node ID** | 354:4323 | - |
| width | 1440px | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| background | transparent（ページ背景 #00101A と同じ） | `background: transparent` |

**フッターナビ:**
| プロパティ | 値 |
|----------|-----|
| **Node ID** | I354:4323;342:1407 |
| display | flex |
| gap | 80px |
| align-items | center |
| リンク項目 | About SAA 2025, Award Information, Sun* Kudos, Tiêu chuẩn chung |

**フッターリンク状態:**
| 状態 | 変更 |
|------|------|
| Default | color: #FFFFFF, font: Montserrat Alternates 16px/700 |
| Active | color: #FFEA9E（現在のページに対応するリンク） |
| Hover | color: #FFEA9E, transition: 200ms ease-in-out |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

## コンポーネント階層とスタイル

```
Page (bg: #00101A, 1440x6410)
├── Header (h:80, sticky, bg: rgba(16,20,23,0.8), flex-row, pad: 12px 144px)
│   ├── LogoArea (flex-row, gap: 64px)
│   │   ├── Logo (52x48)
│   │   └── NavLinks (flex-row, gap: 24px)
│   │       ├── NavItem "About SAA 2025" (Montserrat 16px/700, #FFF)
│   │       ├── NavItem "Award Information" (active: #FFEA9E, border-bottom, glow)
│   │       └── NavItem "Sun* Kudos" (Montserrat 16px/700, #FFF)
│   └── RightArea (flex-row, gap: 16px)
│       ├── LanguageSelector (108px)
│       ├── NotificationBell (40x40, badge: #D4271D)
│       └── UserAvatar (40x40)
│
├── Keyvisual (1440x547, bg-image: cover)
│   └── GradientOverlay (linear-gradient, bottom fade to #00101A)
│
├── ContentArea (1152px, pad: 96px 144px, flex-col, gap: 120px)
│   ├── KVLogo ("ROOT FURTHER" 338x150)
│   │
│   ├── TitleSection (flex-col, gap: 16px)
│   │   ├── Subtitle "Sun* Annual Awards 2025" (Montserrat 16px/700, #FFF)
│   │   ├── Divider (h:1px, bg: #2E3940)
│   │   └── Title "Hệ thống giải thưởng SAA 2025" (Montserrat 57px/700, #FFEA9E)
│   │
│   ├── AwardSystem (flex-row, gap: 80px)
│   │   ├── MenuList (w:178, flex-col, gap:16, sticky top:92px)
│   │   │   ├── MenuItem "Top Talent" (SVGアイコン + テキスト, active: #FFEA9E + glow)
│   │   │   ├── MenuItem "Top Project" (SVGアイコン + テキスト)
│   │   │   ├── MenuItem "Top Project Leader" (SVGアイコン + テキスト)
│   │   │   ├── MenuItem "Best Manager" (SVGアイコン + テキスト)
│   │   │   ├── MenuItem "Signature 2025 - Creator" (SVGアイコン + テキスト)
│   │   │   └── MenuItem "MVP" (SVGアイコン + テキスト)
│   │   │
│   │   └── CardList (w:853, flex-col, gap:80)
│   │       ├── AwardCard "Top Talent" (856x631, flex-col, gap:80)
│   │       │   ├── AwardImage (336x336)
│   │       │   └── AwardContent
│   │       │       ├── Title (Montserrat 24px/700)
│   │       │       ├── Description
│   │       │       ├── Count: "10" + "Đơn vị"
│   │       │       └── Value: "7.000.000 VNĐ" (Montserrat 36px/700)
│   │       ├── AwardCard "Top Project" (856x679)
│   │       ├── AwardCard "Top Project Leader" (856x679)
│   │       ├── AwardCard "Best Manager" (856x667)
│   │       ├── AwardCard "Signature 2025" (856x1047)
│   │       └── AwardCard "MVP" (856x730)
│   │
│   └── KudosSection (1152x500, bg-image)
│       ├── Content (470x408, flex-col, gap:32)
│       │   ├── Label "Phong trào ghi nhận" (24px/700)
│       │   ├── Title "Sun* Kudos" (57px/700)
│       │   ├── Description
│       │   └── CTAButton "Chi tiết →" (#FFEA9E)
│       └── KudosLogo (272x219)
│
└── Footer (pad: 40px 90px)
    ├── NavRow (flex-row, gap: 80px)
    │   ├── Logo (69x64)
    │   └── Links (flex-row, gap: 48px)
    │       ├── "About SAA 2025"
    │       ├── "Award Information" (active: #FFEA9E)
    │       ├── "Sun* Kudos"
    │       └── "Tiêu chuẩn chung"
    └── Copyright "Bản quyền thuộc về Sun* © 2025" (Montserrat Alternates 16px/700)
```

---

## レスポンシブ仕様

### ブレークポイント

| 名前 | 最小幅 | 最大幅 |
|------|-------|-------|
| モバイル | 0 | 639px |
| タブレット | 640px | 1023px |
| デスクトップ | 1024px | ∞ |

### レスポンシブ変更

#### モバイル (< 640px)

| コンポーネント | 変更 |
|--------------|------|
| Header | padding: 12px 16px, ハンバーガーメニュー |
| ContentArea | padding: 24px 16px |
| AwardSystem | flex-direction: column, メニュー非表示またはスクロール可能なタブに変更 |
| MenuList | 横スクロール可能なタブバーに変更 |
| AwardCard | width: 100%, flex-direction: column |
| AwardImage | width: 100%, max-width: 280px, margin: 0 auto |
| KudosSection | height: auto, padding: 24px |
| Footer | flex-direction: column, gap: 16px |

#### タブレット (640px - 1023px)

| コンポーネント | 変更 |
|--------------|------|
| ContentArea | padding: 48px 40px |
| AwardSystem | flex-direction: column, メニューを上部水平配置 |
| MenuList | flex-direction: row, 横並び |
| AwardCard | width: 100% |

#### デスクトップ (≥ 1024px)

| コンポーネント | 変更 |
|--------------|------|
| ContentArea | max-width: 1440px, padding: 96px 144px |
| AwardSystem | flex-direction: row, gap: 80px |
| MenuList | width: 178px, sticky |

---

## アイコン仕様

| アイコン名 | サイズ | カラー | 用途 |
|-----------|-------|--------|------|
| icon-notification | 24x24 | #FFFFFF | 通知ベル（ヘッダー） |
| icon-user | 24x24 | #FFFFFF | ユーザープロフィール（ヘッダー） |
| icon-chevron-down | - | #FFFFFF | 言語ドロップダウン |
| icon-arrow-right | - | #FFEA9E | 「Chi tiết」ボタンの矢印 |
| badge-dot | 8x8 | #D4271D | 通知バッジドット |

---

## アニメーション & トランジション

| 要素 | プロパティ | 時間 | イージング | トリガー |
|------|----------|------|---------|---------|
| ナビリンク | color, border-color, text-shadow, filter | 200ms | ease-in-out | ホバー/アクティブ |
| メニュー項目 | color, border-color, text-shadow, filter | 200ms | ease-in-out | クリック/スクロール/ホバー |
| スムーズスクロール | scroll-position | 500ms | ease-out | メニュークリック |
| CTAボタン | transform, opacity | 150ms | ease-in-out | ホバー |
| ヘッダー | background-opacity | 200ms | ease | スクロール |

---

## 実装マッピング

| デザイン要素 | Figma Node ID | Tailwind / CSS クラス | React コンポーネント |
|------------|---------------|---------------------|-------------------|
| ページ背景 | 313:8436 | `bg-[#00101A] min-h-screen` | `<AwardSystemPage />` |
| ヘッダー | 313:8440 | `sticky top-0 z-50 bg-[#101417]/80 backdrop-blur-sm` | `<Header />` |
| キービジュアル | 313:8437 | `relative h-[547px] bg-cover bg-center` | `<HeroBanner />` |
| タイトルセクション | 313:8453 | `flex flex-col gap-4` | `<SectionTitle />` |
| メニューリスト | 313:8459 | `sticky top-[92px] flex flex-col gap-4 w-[178px]` | `<AwardMenu />` |
| メニュー項目 | 313:8460-8465 | `px-4 py-4 text-white hover:text-[#FFEA9E]` | `<AwardMenuItem />` |
| 賞カード | 313:8467-8510 | `flex flex-col gap-20` | `<AwardCard />` |
| 賞画像 | I313:8467;214:2525 | `w-[336px] h-[336px] object-cover` | `<AwardImage />` |
| 賞金額 | - | `text-4xl font-bold text-[#FFEA9E]` (Montserrat 36px/700) | `<PrizeValue />` |
| Kudosセクション | 335:12023 | `relative h-[500px] bg-cover rounded-2xl` | `<KudosPromo />` |
| フッター | 354:4323 | `px-[90px] py-10` | `<Footer />` |

---

## 備考

- 全てのカラーは CSS 変数（Tailwind の `theme.extend.colors`）で管理し、テーマ対応を可能にする
- Tailwind CSS 4.x のユーティリティクラスを優先使用する
- アイコンは SVG ベースの Icon コンポーネントとして実装する（img タグや直接 SVG は使用しない）
- フォント "Montserrat" と "Montserrat Alternates" は Google Fonts または next/font でロード
- "SVN-Gotham" は装飾用フォントのため、ローカルフォントファイルとして管理
- テキストの色コントラスト比は WCAG AA 基準（4.5:1）を満たすこと（#FFEA9E on #00101A = 約11:1 ✓）
- ヘッダーの半透明背景には `backdrop-filter: blur()` を追加することを推奨
