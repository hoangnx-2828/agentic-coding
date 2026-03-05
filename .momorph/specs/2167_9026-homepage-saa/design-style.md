# Design Style - Homepage SAA

> Figma Frame: `2167:9026` | ファイルキー: `9ypp4enmFmdK3YAFJLIu6C`
> フレームサイズ: 1512 x 4480px

---

## 1. デザイントークン

### 1.1 カラーパレット

| トークン名 | 値 | 用途 |
|---|---|---|
| `--Details-Background` | `#00101a` | ページ背景色 |
| `--Details-Text-Primary-1` | `#ffea9e` | ゴールドテキスト（見出し、選択状態、アクセント） |
| `--Details-Text-Primary-2` | `#00101a` | プライマリボタン上のダークテキスト |
| `--Details-Text-Secondary-1` | `#ffffff` | 白テキスト（本文、ナビリンク） |
| `--Details-Text-Secondary-2` | `#999999` | グレーテキスト（補助情報） |
| `--Details-Border` | `#998c5f` | ボーダーカラー（アウトラインボタン、アバター） |
| `--Details-Divider` | `#2e3940` | 区切り線 |
| `--Details-Container` | `#101417` | コンテナ背景 |
| `--Details-Container-2` | `#00070c` | セカンダリコンテナ背景 |
| `--Details-Error` | `#b3261e` | エラー色 |
| `--BG-Update` | `#1e2d39` | 更新背景色 |

### 1.2 ボタンカラー

| トークン名 | 値 | 用途 |
|---|---|---|
| `--Details-PrimaryButton-Hover` | `#fff8e1` | プライマリボタンホバー |
| `--Details-SecondaryButton-Normal` | `rgba(255, 234, 158, 0.10)` | セカンダリボタン通常 |
| `--Details-ButtonSecondary-Hover` | `rgba(255, 234, 158, 0.40)` | セカンダリボタンホバー |
| `--Details-TextButton-Normal` | `rgba(255, 234, 158, 0.10)` | テキストボタン通常 |
| Badge Red | `rgba(212, 39, 29, 1)` | 通知バッジ |
| Header BG | `rgba(16, 20, 23, 0.80)` | ヘッダー半透明背景 |

### 1.3 タイポグラフィ

| 用途 | フォント | サイズ | ウェイト | 行高 | 字間 | 色 |
|---|---|---|---|---|---|---|
| セクション見出し | Montserrat | 57px | 700 | 64px | -0.25px | `#ffea9e` |
| サブタイトル | Montserrat | 24px | 700 | 32px | 0px | `#ffffff` |
| 賞名タイトル | Montserrat | 24px | 400 | 32px | 0px | `#ffea9e` |
| CTAボタン | Montserrat | 22px | 700 | 28px | 0px | 状態による |
| 本文 | Montserrat | 16px | 700 | 24px | 0.5px | `#ffffff` |
| 説明文 | Montserrat | 16px | 400 | 24px | 0.5px | `#ffffff` |
| ナビリンク | Montserrat | 14px | 700 | 20px | 0.1px | `#ffffff` |
| ボタンラベル | Montserrat | 16px | 500 | 24px | 0.15px | `#ffffff` |
| 言語切替 | Montserrat | 16px | 700 | 24px | 0.15px | `#ffffff` |
| カウントダウン数字 | Digital Numbers | 49.15px | 400 | - | 0% | `#ffffff` |

### 1.4 スペーシング

| 用途 | 値 |
|---|---|
| ページ水平パディング | 144px |
| コンテンツ幅 | 1224px (1512 - 2×144) |
| セクション間ギャップ | 120px |
| ヘッダーパディング | 12px 144px |
| ナビリンク間ギャップ | 24px |
| ロゴとナビ間ギャップ | 64px |
| ヒーローコンテンツギャップ | 40px |
| カウントダウンタイル間ギャップ | 40px |
| カウントダウンタイル内ギャップ | 14px |
| CTAボタン間ギャップ | 40px |
| CTAボタン内パディング | 16px 24px |
| 賞セクションヘッダーギャップ | 16px |
| 賞リストとヘッダー間ギャップ | 80px |
| 賞カード間ギャップ（横） | 80px |
| 賞カード間ギャップ（行間） | 80px |
| 賞カード内ギャップ | 24px |
| 賞カード情報内ギャップ | 4px |
| Kudosセクション内ギャップ | 32px |
| Kudosコンテンツギャップ | 16px |
| Root Furtherセクションパディング | 120px 104px |

### 1.5 ボーダー・角丸

| 用途 | 値 |
|---|---|
| ナビボタン | border-radius: 4px |
| CTAプライマリ | border-radius: 8px |
| CTAセカンダリ | border-radius: 8px, border: 1px solid `#998c5f` |
| 賞カード画像 | border: 0.955px solid `#ffea9e` |
| 通知バッジ | border-radius: 100px |
| ウィジェットボタン | border-radius: 100px |
| アバターボタン | border: 1px solid `#998c5f` |
| Root Furtherコンテナ | border-radius: 8px |
| カウントダウン数字ボックス | border: 0.5px solid `#ffea9e`, opacity: 0.5 |

### 1.6 エフェクト

| 用途 | 値 |
|---|---|
| ヒーロー背景カバー | `linear-gradient(12deg, #00101A 23.7%, rgba(0, 18, 29, 0.46) 38.34%, rgba(0, 19, 32, 0.00) 48.92%)` |
| カウントダウンボックス背景 | `linear-gradient(180deg, #FFF 0%, rgba(255, 255, 255, 0.10) 100%)` |
| ヘッダー背景 | `rgba(16, 20, 23, 0.80)` (半透明) + `backdrop-filter: blur(10px)` |

---

## 2. コンポーネントスタイル詳細

### 2.1 ヘッダー (A1)

| プロパティ | 値 |
|---|---|
| Node ID | `2167:9091` |
| サイズ | 1512 × 80px |
| レイアウト | flex row, justify: space-between, align: center |
| パディング | 12px 144px |
| 背景 | `rgba(16, 20, 23, 0.80)` + `backdrop-filter: blur(10px)` |
| ポジション | fixed (上部固定) |

**ロゴ (A1.1)** - Node: `I2167:9091;178:1033`
- サイズ: 52 × 48px
- 画像アセット

**ナビリンク (A1.2〜A1.5):**

| 状態 | テキスト色 | 背景 | ボーダー | その他 |
|---|---|---|---|---|
| Normal | `#ffffff` | transparent | なし | font: 14px/20px w700 |
| Hover | `#ffffff` | `rgba(255, 255, 255, 0.08)` | なし | border-radius: 4px, padding: 16px |
| Active/Pressed | `#ffea9e` | `rgba(255, 255, 255, 0.12)` | なし | border-radius: 4px |
| Selected | `#ffea9e` | transparent | 下線 2px solid `#ffea9e` | ゴールド色テキスト |
| Selected + Hover | `#ffea9e` | `rgba(255, 234, 158, 0.08)` | 下線 2px solid `#ffea9e` | ゴールド色テキスト |
| Focus | `#ffffff` | transparent | outline: 2px solid `#ffea9e` | キーボードナビ時 |

**通知ベル (A1.6)** - Node: `I2167:9091;186:2101`
- サイズ: 40 × 40px
- バッジ: 8 × 8px, bg `#d4271d`, border-radius: 100px

**言語切替 (A1.7)** - Node: `I2167:9091;186:1696`
- サイズ: 108 × 56px
- パディング: 16px
- 国旗アイコン + テキスト + ドロップダウン矢印

**アバター (A1.8)** - Node: `I2167:9091;186:1597`
- サイズ: 40 × 40px
- パディング: 10px
- 背景: transparent
- ボーダー: 1px solid `#998c5f`

### 2.2 キービジュアル / ヒーロー

| プロパティ | 値 |
|---|---|
| Node ID | `2167:9027` |
| サイズ | 1512 × 1392px |
| 背景 | 画像 + グラデーションオーバーレイ |

**Root Furtherロゴ** - Node: `2788:12911`
- サイズ: 451 × 200px
- 画像アセット（テキストロゴ）

### 2.3 カウントダウン (B1)

| プロパティ | 値 |
|---|---|
| Node ID | `2167:9035` |
| サイズ | 1224 × 176px |
| レイアウト | flex column, gap: 16px |

**「Coming soon」テキスト (B1.2)** - Node: `2167:9036`
- font: Montserrat 24px/32px w700, color: `#ffffff`

**カウントダウンタイマー (B1.3)** - Node: `2167:9037`
- サイズ: 429 × 128px
- レイアウト: flex row, gap: 40px, align: center

**各タイル (Days/Hours/Minutes):**
- サイズ: 116 × 128px
- レイアウト: flex column, gap: 14px, align: flex-start

**数字ボックス:**
- サイズ: 51.2 × 81.92px
- 背景: `linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)`
- ボーダー: 0.5px solid `#ffea9e`
- 透明度: 0.5
- 2ボックス/タイル、gap: 14px

**数字テキスト:**
- font: Digital Numbers 49.15px, color: `#ffffff`

**ユニットラベル:**
- font: Montserrat 24px/32px w700, color: `#ffffff`

### 2.4 イベント情報 (B2)

| プロパティ | 値 |
|---|---|
| Node ID | `2167:9053` |
| サイズ | 637 × 64px |
| レイアウト | flex column, gap: 8px |

**ラベル（「Thời gian:」「Địa điểm:」）:**
- font: Montserrat 16px/24px w700 ls0.15px, color: `#ffffff`

**値（「26/12/2025」「Âu Cơ Art Center」）:**
- font: Montserrat 24px/32px w700, color: `#ffea9e`

**補足テキスト:**
- font: Montserrat 16px/24px w700 ls0.5px, color: `#ffffff`

### 2.5 CTAボタン (B3)

| プロパティ | 値 |
|---|---|
| Node ID | `2167:9062` |
| レイアウト | flex row, gap: 40px |

**ABOUT AWARDS (B3.1)** - Node: `2167:9063`

| 状態 | 背景 | テキスト色 | ボーダー |
|---|---|---|---|
| Normal | `rgba(255, 234, 158, 0.10)` | `#ffffff` | 1px solid `#998c5f` |
| Hover | `#ffea9e` | `#00101a` | なし |

- サイズ: 276 × 60px
- パディング: 16px 24px
- 角丸: 8px
- font: Montserrat 22px/28px w700
- アイコン: 24 × 24px (右矢印)

**ABOUT KUDOS (B3.2)** - Node: `2167:9064`
- B3.1と同一のスタイル体系（Figma上ではhover状態でデモ表示されているが、実装時のNormal/Hover状態はB3.1と同じ）
- サイズ: auto × 60px
- パディング: 16px 24px
- 角丸: 8px

**CTAボタン共通フォーカス状態:**
- outline: 2px solid `#ffea9e`, outline-offset: 2px

### 2.6 Root Further コンテンツ (B4)

| プロパティ | 値 |
|---|---|
| Node ID (コンテナ) | `3204:10152` |
| サイズ | 1152 × 1219px |
| パディング | 120px 104px（上下120px、左右104px） |
| 角丸 | 8px |
| 内部コンテンツ幅 | 944px（1152 - 104×2） |

**「Root」「Further」テキストロゴ:**
- Node: `3204:10155`, `3204:10154` - 画像アセット
- 合計サイズ: 290 × 134px

**本文 (B4)** - Node: `5001:14827`
- font: Montserrat 24px/32px w700, color: `#ffffff`
- text-align: justified

### 2.7 賞セクション (C)

**ヘッダー (C1)** - Node: `2167:9069`

| 要素 | スタイル |
|---|---|
| キャプション「Sun* annual awards 2025」 | Montserrat 24px/32px w700, `#ffffff` |
| 区切り線 | 1224 × 1px, bg: `#2e3940` |
| 見出し「Hệ thống giải thưởng」 | Montserrat 57px/64px w700 ls-0.25px, `#ffea9e` |
| 説明文「Các hạng mục sẽ được trao giải theo TOP những người xuất sắc nhất.」 | Montserrat 16px/24px w400 ls0.5px, `#ffffff` |

**賞カードグリッド (C2)** - Node: `5005:14974`

| プロパティ | 値 |
|---|---|
| レイアウト | 3列グリッド（2行） |
| 行内レイアウト | flex row, gap: 80px, justify: space-between |
| 行間ギャップ | 80px |

**各賞カード:**

| プロパティ | 値 |
|---|---|
| サイズ | 336 × 504〜536px |
| レイアウト | flex column, gap: 24px |

**カード画像部分:**
- サイズ: 336 × 336px
- ボーダー: 0.955px solid `#ffea9e`
- 背景: 賞アイコン付き画像

**カード情報部分:**
- レイアウト: flex column, gap: 4px
- 賞名: Montserrat 24px/32px w400, `#ffea9e`
- 説明: Montserrat 16px/24px w400 ls0.5px, `#ffffff`, 最大2行 + ellipsis (`-webkit-line-clamp: 2`)
- 「Chi tiết」ボタン: Montserrat 16px/24px w500 ls0.15px, `#ffffff` + 矢印アイコン24px, padding: 16px 0px

**「Chi tiết」ボタン状態:**

| 状態 | テキスト色 | 装飾 |
|---|---|---|
| Normal | `#ffffff` | なし |
| Hover | `#ffea9e` | 下線 |
| Focus | `#ffffff` | outline: 2px solid `#ffea9e` |

### 2.8 Sun* Kudos セクション (D)

| プロパティ | 値 |
|---|---|
| Node ID | `3390:10349` |
| 外側サイズ | 1224 × 500px |
| 内部コンテナ | 1120 × 500px |
| 内部レイアウト | 左側テキスト(457px) + 右側背景画像(残り幅) |
| パディング | 46px 52px（推定: (1224-1120)/2 = 52px水平、(500-408)/2 ≈ 46px垂直） |
| 背景 | 画像アセット (`#0F0F0F` フォールバック) |
| 配置 | コンテンツを左寄せ、画像は右側に配置 |

**コンテンツ (D2)** - Node: `I3390:10349;313:8419`
- サイズ: 457 × 408px
- レイアウト: flex column, gap: 32px, align: flex-start, justify: center
- ポジション: 左側

| 要素 | スタイル |
|---|---|
| 「Phong trào ghi nhận」 | Montserrat 24px/32px w700, `#ffffff` |
| 「Sun* Kudos」 | Montserrat 57px/64px w700 ls-0.25px, `#ffea9e` |
| 「ĐIỂM MỚI CỦA SAA 2025」 | Montserrat 16px/24px w700 ls0.5px, `#ffea9e`（バッジ/ラベルテキスト） |
| 説明文 | Montserrat 16px/24px w700 ls0.5px, `#ffffff`, text-align: justified |
| 「Chi tiết」ボタン | 賞カードの「Chi tiết」と同スタイル |

**右側画像** - Node: `I3390:10349;313:8416`
- 背景画像として内部コンテナ全体に配置
- `background: url(...) lightgray 50% / cover no-repeat`

### 2.9 ウィジェットボタン (6)

| プロパティ | 値 |
|---|---|
| Node ID | `5022:15169` |
| サイズ | 106 × 64px |
| 背景 | `#ffea9e` |
| 角丸 | 100px (pill形状) |
| パディング | 16px |
| ポジション | fixed (右下) |
| 右下オフセット | right: 40px, bottom: 40px（推定） |
| コンテンツ | ペンアイコン + 「/」 + SAAアイコン |

### 2.10 フッター (7)

| プロパティ | 値 |
|---|---|
| Node ID | `5001:14800` |
| レイアウト | flex row, justify: space-between, align: center |
| 背景 | ページ背景と同じ `#00101a`（またはセクション区切り表現） |
| パディング | ヘッダーと同様（12px 144px 推定） |

**ロゴ (7.1)** - Node: `I5001:14800;342:1408`
- サイズ: 69 × 64px
- クリック: ページ先頭へスクロール

**ナビリンク (7.2〜7.5):**
- 7.2「About SAA 2025」- Node: `I5001:14800;342:1410`
- 7.3「Awards Information」- Node: `I5001:14800;342:1411`
- 7.4「Sun* Kudos」- Node: `I5001:14800;342:1412`
- 7.5「Tiêu chuẩn chung」- Node: `I5001:14800;1161:9487`
- スタイル: ヘッダーナビリンクと同じ（Montserrat 14px/20px w700, `#ffffff`）
- ホバー/フォーカス状態: ヘッダーと同等

**著作権テキスト:**
- テキスト: 「Bản quyền thuộc về Sun* © 2025」
- font: Montserrat 14px/20px w400（推定）, color: `#999999`

---

## 3. レイアウト構造図

```
┌──────────────────────────────── 1512px ────────────────────────────────┐
│ ┌─── Header (fixed, h:80px, bg:rgba(16,20,23,0.8)) ──────────────┐   │
│ │  [Logo 52x48] [gap:64] [Nav Links gap:24]  ···  [🔔][VN▼][👤]  │   │
│ └─────────────────────────────────────────────────────────────────┘   │
│                                                                       │
│ ┌─── Keyvisual (h:1392px, bg-image + gradient overlay) ──────────┐   │
│ │                         ←── padding: 144px ──→                  │   │
│ │  ┌─── Content Area (1224px) ─────────────────────────────────┐  │   │
│ │  │  [ROOT FURTHER Logo 451x200]                              │  │   │
│ │  │                        gap: 40px                          │  │   │
│ │  │  [Coming soon - 24px/32px]                                │  │   │
│ │  │  ┌─ Countdown (gap:40px) ──────────────────────────────┐  │  │   │
│ │  │  │ [DD][DD] DAYS  [HH][HH] HOURS  [MM][MM] MINUTES    │  │  │   │
│ │  │  └─────────────────────────────────────────────────────┘  │  │   │
│ │  │  [Thời gian: 26/12/2025] [Địa điểm: Âu Cơ Art Center]    │  │   │
│ │  │  [Tường thuật trực tiếp qua sóng Livestream]              │  │   │
│ │  │                        gap: 40px                          │  │   │
│ │  │  ┌─ CTA Buttons (gap:40px) ─────────────┐                │  │   │
│ │  │  │ [ABOUT AWARDS →] [ABOUT KUDOS →]      │                │  │   │
│ │  │  └──────────────────────────────────────┘                │  │   │
│ │  └───────────────────────────────────────────────────────────┘  │   │
│ └─────────────────────────────────────────────────────────────────┘   │
│                                                                       │
│                            gap: 120px                                 │
│                                                                       │
│ ┌─── Root Further Description (1152px, padding:120px 104px, r:8px)─┐ │
│ │  [Root / Further テキストロゴ 290x134]                            │ │
│ │  [説明本文 - justified, 24px/32px]                                │ │
│ └──────────────────────────────────────────────────────────────────┘  │
│                                                                       │
│                            gap: 120px                                 │
│                                                                       │
│ ┌─── Awards Section (1224px) ────────────────────────────────────┐   │
│ │  [Sun* annual awards 2025 - 24px]                              │   │
│ │  [────────────── divider ──────────────]                       │   │
│ │  [Hệ thống giải thưởng - 57px gold]                           │   │
│ │                        gap: 80px                               │   │
│ │  ┌─── Row 1 (gap:80px) ───────────────────────────────────┐   │   │
│ │  │ [Card 336px]    [Card 336px]    [Card 336px]           │   │   │
│ │  │ Top Talent      Top Project     Top Project Leader     │   │   │
│ │  └────────────────────────────────────────────────────────┘   │   │
│ │                        gap: 80px                               │   │
│ │  ┌─── Row 2 (gap:80px) ───────────────────────────────────┐   │   │
│ │  │ [Card 336px]    [Card 336px]    [Card 336px]           │   │   │
│ │  │ Best Manager    Signature 2025  MVP                    │   │   │
│ │  └────────────────────────────────────────────────────────┘   │   │
│ └────────────────────────────────────────────────────────────────┘   │
│                                                                       │
│                            gap: 120px                                 │
│                                                                       │
│ ┌─── Sun* Kudos Section (1224px) ────────────────────────────────┐   │
│ │  ┌──── Container (1120x500, bg-image) ─────────────────────┐   │   │
│ │  │  [Phong trào ghi nhận]              [Image Right]       │   │   │
│ │  │  [Sun* Kudos - 57px gold]                               │   │   │
│ │  │  [Description text]                                     │   │   │
│ │  │  [Chi tiết →]                                           │   │   │
│ │  └─────────────────────────────────────────────────────────┘   │   │
│ └────────────────────────────────────────────────────────────────┘   │
│                                                                       │
│ ┌─── Footer ──────────────────────────────────────────────────────────┐ │
│ │ [Logo] [About SAA 2025] [Awards Info] [Sun* Kudos] [Tiêu chuẩn] [©2025] │ │
│ └─────────────────────────────────────────────────────────────────────┘ │
│                                                                       │
│                                              [Widget 106x64] (fixed) │
└───────────────────────────────────────────────────────────────────────┘
```

---

## 4. コンポーネント状態

### 4.1 ナビリンクボタン

| 状態 | テキスト色 | 背景 | 装飾 |
|---|---|---|---|
| Normal | `#ffffff` | transparent | なし |
| Hover | `#ffffff` | `rgba(255, 255, 255, 0.08)` | border-radius: 4px |
| Active/Pressed | `#ffea9e` | `rgba(255, 255, 255, 0.12)` | border-radius: 4px |
| Selected | `#ffea9e` | transparent | 下線 2px solid `#ffea9e` |
| Selected + Hover | `#ffea9e` | `rgba(255, 234, 158, 0.08)` | 下線 2px solid `#ffea9e` |
| Focus | `#ffffff` | transparent | outline: 2px solid `#ffea9e` |

### 4.2 CTAボタン (ABOUT AWARDS / ABOUT KUDOS)

| 状態 | 背景 | テキスト色 | ボーダー |
|---|---|---|---|
| Normal | `rgba(255, 234, 158, 0.10)` | `#ffffff` | 1px solid `#998c5f` |
| Hover | `#ffea9e` | `#00101a` | なし |
| Active | `#fff8e1` | `#00101a` | なし |
| Focus | Normal背景 | `#ffffff` | outline: 2px solid `#ffea9e`, outline-offset: 2px |

### 4.3 賞カード

| 状態 | エフェクト |
|---|---|
| Normal | 通常表示 |
| Hover | カード全体の軽い浮上 (`transform: translateY(-4px)`) + ボーダー/光のハイライト |
| Focus-within | カード外枠に outline: 2px solid `#ffea9e` |

### 4.4 ウィジェットボタン

| 状態 | 背景 | エフェクト |
|---|---|---|
| Normal | `#ffea9e` | なし |
| Hover | `#fff8e1` | 軽い拡大 (`transform: scale(1.05)`) |
| Focus | `#ffea9e` | outline: 2px solid `#ffffff`, outline-offset: 2px |
| Active | メニュー展開 | オプション一覧表示 |

---

## 5. 実装マッピング

| Figma Node ID | コンポーネント | 主なCSSプロパティ |
|---|---|---|
| `2167:9091` | Header | `position:fixed; backdrop-filter:blur(10px); bg:rgba(16,20,23,0.8)` |
| `2167:9027` | HeroSection | `background-image; position:relative` |
| `2167:9029` | HeroOverlay | `background:linear-gradient(12deg,...)` |
| `2167:9035` | CountdownTimer | `display:flex; gap:40px` |
| `2167:9038` | CountdownTile (Days) | `display:flex; flex-direction:column; gap:14px` |
| `2167:9053` | EventInfo | `display:flex; flex-direction:column; gap:8px` |
| `2167:9062` | CTAButtons | `display:flex; gap:40px` |
| `2167:9063` | PrimaryButton (ABOUT AWARDS) | `bg:rgba(255,234,158,0.1); border:1px solid #998c5f; border-radius:8px; padding:16px 24px` |
| `2167:9064` | SecondaryButton | `bg:rgba(255,234,158,0.1); border:1px solid #998c5f` |
| `3204:10152` | RootFurtherSection | `padding:120px 104px; border-radius:8px` |
| `2167:9069` | AwardsSectionHeader | `display:flex; flex-direction:column; gap:16px` |
| `5005:14974` | AwardGrid | `display:grid; grid-template-columns:repeat(3,336px); gap:80px` |
| `2167:9075` | AwardCard | `display:flex; flex-direction:column; gap:24px; width:336px` |
| `3390:10349` | KudosSection | `display:flex; width:1224px; height:500px` |
| `5022:15169` | WidgetButton | `position:fixed; border-radius:100px; bg:#ffea9e` |
| `5001:14800` | Footer | `display:flex; justify-content:space-between; padding:12px 144px` |
| `I5001:14800;342:1408` | FooterLogo | `width:69px; height:64px` |
| `I5001:14800;1161:9487` | FooterStandardsLink | ナビリンクと同スタイル |

---

## 6. インタラクション共通スタイル

### 6.1 トランジション

| 対象 | プロパティ | 値 |
|---|---|---|
| ナビリンク | `transition` | `background-color 0.2s ease, color 0.2s ease` |
| CTAボタン | `transition` | `background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease` |
| 賞カード | `transition` | `transform 0.2s ease, box-shadow 0.2s ease` |
| ウィジェットボタン | `transition` | `transform 0.15s ease, background-color 0.2s ease` |
| 「Chi tiết」ボタン | `transition` | `color 0.2s ease` |

### 6.2 z-indexレイヤリング

| 要素 | z-index | 備考 |
|---|---|---|
| Header | `1000` | 最上位固定ナビ |
| ドロップダウンメニュー（通知/言語/プロフィール） | `1010` | ヘッダーより上 |
| ウィジェットボタン | `900` | ヘッダーより下、コンテンツより上 |
| ウィジェットメニュー（展開時） | `910` | ウィジェットより上 |
| Viết Kudosモーダルオーバーレイ | `1100` | 全要素より上（背景暗転含む） |

### 6.3 cursor

| 対象 | cursor |
|---|---|
| ナビリンク、CTAボタン、賞カード、「Chi tiết」ボタン、ウィジェットボタン、フッターリンク、ロゴ、アバター、通知ベル、言語切替 | `pointer` |
| 説明テキスト、静的テキスト | `default` |

---

## 7. レスポンシブ対応メモ

| 要素 | Desktop (> 1024px) | Tablet (640px〜1024px) | Mobile (< 640px) |
|---|---|---|---|
| ページパディング | 144px | 64px（推定） | 24px（推定） |
| ヘッダー | 全ナビ表示 | 全ナビ表示（間隔縮小） | ハンバーガーメニュー化 |
| カウントダウン | 3タイル横並び | 3タイル横並び（縮小） | 3タイル横並び（さらに縮小） |
| CTAボタン | 横並び (gap:40px) | 横並び（gap縮小） | 縦積み |
| 賞カードグリッド | 3列 (gap:80px) | 2列 (gap縮小) | 2列 (gap縮小) |
| Kudosセクション | テキスト左+画像右 | テキスト左+画像右（縮小） | 縦積み |
| イベント情報 | 1行表示 | 折り返し | 折り返し |
| Root Furtherテキスト | パディング 120px 104px | パディング縮小 | パディング縮小 |
| フッター | 横並び | 横並び（縮小） | 縦積み |

※ブレークポイントはプロジェクトConstitutionに準拠（Tailwind CSS: `sm:640px`, `md:768px`, `lg:1024px`）
