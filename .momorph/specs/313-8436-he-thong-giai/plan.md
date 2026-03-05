# Implementation Plan: SAA 2025 受賞システム（Hệ thống giải thưởng）

**Frame**: `313-8436-he-thong-giai`
**Date**: 2026-03-05
**Spec**: `specs/313-8436-he-thong-giai/spec.md`

---

## Summary

SAA 2025 の受賞システム紹介ページ（`/awards`）を実装する。6つの賞カテゴリを静的 JSON データから読み込み、左ナビゲーションメニュー + スクロールスパイで各セクションにスムーズスクロールする構成。ページ全体は Server Component で構築し、スクロールスパイとメニューインタラクションを含む `AwardMenu` のみ Client Component として切り出す。認証必須ページのため、ミドルウェアで未認証ユーザーをログインページにリダイレクトする。Header/Footer は Login 機能で作成された共通コンポーネントを活用・拡張する。

---

## Technical Context

**Language/Framework**: TypeScript 5.x (strict) / Next.js 15.x (App Router)
**Primary Dependencies**: React 19.x, Tailwind CSS 4.x, @supabase/ssr
**Database**: N/A（静的 JSON データ）
**Testing**: Vitest + @testing-library/react（Login 機能でセットアップ済み想定）
**State Management**: React useState / useRef（ローカル状態のみ: `activeCategory`, `isScrolling`）
**API Style**: N/A（静的データ、API エンドポイント不要）

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions（名前付き export、Server Component デフォルト、`@/` エイリアス）
- [x] Uses approved libraries and patterns（Tailwind CSS、App Router、next/image）
- [x] Adheres to folder structure guidelines（`(dashboard)/awards/`、`components/awards/`）
- [x] Meets security requirements（ミドルウェア認証チェック、サーバーサイドセッション検証）
- [x] Follows testing standards（TDD、ユニット + 統合テスト、80% カバレッジ目標）

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| SVN-Gotham ローカルフォント追加 | Figma デザイン指定の装飾フォント（「KUDOS」テキスト用）。Google Fonts に存在しないためローカルファイル必須 | Montserrat で代替（デザイン仕様に合致しない） |
| キービジュアルに CSS background 使用 | フルスクリーンカバー用途 + グラデーションオーバーレイ必須。Constitution IV の `next/image` 推奨に対する例外（Login 機能と同様の判断） | next/image（グラデーションオーバーレイとの併用が複雑） |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based（`src/components/awards/` 配下に機能コンポーネントを配置）
- **Styling Strategy**: Tailwind CSS v4 ユーティリティクラス直接指定、**モバイルファースト**（Constitution IV 準拠）。デザインスペックのデスクトップ値は `lg:` プレフィックスで適用
- **Data Fetching**: 静的 JSON ファイルを直接 import（`import awardCategories from '@/data/award-categories.json'`）。Server Component で JSON を読み込み、props として子コンポーネントに渡す
- **Server / Client 分離**:
  - `page.tsx`（Server Component）: 静的 JSON データ読み込み、レイアウト構築、全子コンポーネントにデータを props で渡す
  - `AwardMenu`（Client Component）: スクロールスパイ（Intersection Observer）、メニュークリック → スムーズスクロール、`activeCategory` 状態管理
  - `Header`, `Footer`（Server Component）: Login 機能で作成済みの共通コンポーネントを再利用。`activePath` props で現在ページを判定
  - その他全コンポーネント（`HeroBanner`, `SectionTitle`, `AwardCard`, `KudosPromo`）: Server Component

### スクロールスパイ設計

```
[AwardMenu - Client Component]
├── State: activeCategory (string), isScrolling (boolean)
├── Intersection Observer:
│   └── 各セクション要素を observe
│       → threshold: 0, rootMargin: "-100px 0px -80% 0px"
│       → isScrolling === false の時のみ activeCategory を更新
├── メニュークリック時:
│   1. isScrolling = true（Observer によるアクティブ切替を一時停止）
│   2. element.scrollIntoView({ behavior: 'smooth' })
│   3. IntersectionObserver の callback で対象セクションが visible になったら isScrolling = false
└── prefers-reduced-motion 対応:
    └── behavior: 'instant' に切替
```

### Backend Approach

- **API Design**: N/A（静的 JSON データのため API エンドポイント不要）
- **Middleware**: 既存の `src/middleware.ts`（Login 機能で作成済み）の `config.matcher` に `/awards` パスが含まれるよう確認。追加変更は不要（全保護ルートを対象としたパターンマッチ想定）

### SVG アイコン戦略

SVG メディアファイルは `<img>` タグや `next/image` ではなく、**インライン React コンポーネント**として実装する。これにより `className` 経由で `drop-shadow`、`fill`、`color` 等の CSS プロパティを直接制御できる。

- **パターン**: 各 SVG を React FC として `src/components/icons/` に配置
- **fill**: `fill="currentColor"` を使用し、親要素の `text-[color]` Tailwind クラスで色を継承
- **drop-shadow**: `className="drop-shadow-[0_0_6px_#FAE287]"` でホバー/アクティブ時のグロー効果を適用
- **サイズ**: props で `width` / `height` を受け取るか、`className="w-4 h-4"` で制御

```tsx
// 使用例
<TargetIcon className="text-white group-hover:text-[#FFEA9E] group-hover:drop-shadow-[0_0_6px_#FAE287] transition-all duration-200" />
```

**対象 SVG → React コンポーネント変換:**

| SVG ファイル | コンポーネント名 | 配置先 | 用途 |
|-------------|----------------|--------|------|
| `target.svg` | `<TargetIcon />` | `src/components/icons/target-icon.tsx` | メニューマーカー + カードタイトルアイコン |
| `diamond.svg` | `<DiamondIcon />` | `src/components/icons/diamond-icon.tsx` | カード受賞数セクションアイコン |
| `license.svg` | `<LicenseIcon />` | `src/components/icons/license-icon.tsx` | カード賞金額セクションアイコン |
| `arrow-right.svg` | `<ArrowRightIcon />` | `src/components/icons/arrow-right-icon.tsx` | Chi tiết ボタン矢印 |
| `notification.svg` | `<NotificationIcon />` | `src/components/icons/notification-icon.tsx` | ヘッダー通知ベル |
| `user-profile.svg` | `<UserProfileIcon />` | `src/components/icons/user-profile-icon.tsx` | ヘッダーユーザーアバター |
| `chevron-down.svg` | `<ChevronDownIcon />` | `src/components/icons/chevron-down-icon.tsx` | 言語ドロップダウン矢印 |
| `flag-vn.svg` | `<FlagVnIcon />` | `src/components/icons/flag-vn-icon.tsx` | ベトナム国旗 |

> **注**: PNG 形式のファイル（logo.png, logo-footer.png, root-further-logo.png）は `next/image` で扱う（インライン化不可）。

### Integration Points

- **Existing Services**: `src/middleware.ts`（認証チェック）、`src/libs/supabase/`（セッション管理）
- **Shared Components**: `<Header />` と `<Footer />`（Login 機能で作成済み）を再利用。props で画面ごとのカスタマイズを受け付ける:
    - `activePath`: 現在ページのナビリンクをアクティブ状態にする
    - `bgColor`: 背景色をページごとに指定（Awards: `#101417/80%`、Login: `#0B0F12/80%`）
- **API Contracts**: なし

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/313-8436-he-thong-giai/
├── spec.md              # Feature specification
├── design-style.md      # Design style document
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### Source Code (affected areas)

```text
src/
├── app/
│   ├── (dashboard)/
│   │   └── awards/
│   │       └── page.tsx                # 受賞システムページ（Server Component）
│   └── layout.tsx                      # ルートレイアウト（SVN-Gotham フォント追加）
├── components/
│   ├── icons/
│   │   ├── target-icon.tsx             # TargetIcon（メニューマーカー + カードタイトル）
│   │   ├── diamond-icon.tsx            # DiamondIcon（カード受賞数）
│   │   ├── license-icon.tsx            # LicenseIcon（カード賞金額）
│   │   ├── arrow-right-icon.tsx        # ArrowRightIcon（Chi tiết 矢印）
│   │   ├── notification-icon.tsx       # NotificationIcon（ヘッダー通知）
│   │   ├── user-profile-icon.tsx       # UserProfileIcon（ヘッダーユーザー）
│   │   ├── chevron-down-icon.tsx       # ChevronDownIcon（ドロップダウン）
│   │   └── flag-vn-icon.tsx            # FlagVnIcon（ベトナム国旗）
│   ├── shared/
│   │   ├── header.tsx                  # 共通ヘッダー（Login で作成済み → 拡張）
│   │   └── footer.tsx                  # 共通フッター（Login で作成済み → 拡張）
│   └── awards/
│       ├── hero-banner.tsx             # キービジュアル（Server Component）
│       ├── section-title.tsx           # タイトルセクション（Server Component）
│       ├── award-menu.tsx              # 左ナビメニュー + スクロールスパイ（Client Component）
│       ├── award-menu-item.tsx         # メニュー項目（Client Component, award-menu の子）
│       ├── award-card.tsx              # 賞カード（Server Component）
│       ├── award-image.tsx             # 賞画像（Server Component）
│       ├── prize-value.tsx             # 賞金額表示（Server Component）
│       └── kudos-promo.tsx             # Sun* Kudos セクション（Server Component）
├── data/
│   ├── award-categories.json           # 賞カテゴリ静的データ
│   └── kudos-promotion.json            # Kudos プロモーション静的データ
├── types/
│   └── awards.ts                       # AwardCategory, KudosPromotion 型定義
└── hooks/
    └── use-scroll-spy.ts               # スクロールスパイカスタムフック

# テスト（テストファイルは対象ファイルと同階層に co-locate）
src/
├── app/
│   └── (dashboard)/
│       └── awards/
│           └── page.test.tsx           # ページコンポーネントテスト
├── components/
│   └── awards/
│       ├── award-menu.test.tsx         # AwardMenu テスト（スクロールスパイ）
│       ├── award-card.test.tsx         # AwardCard テスト
│       └── kudos-promo.test.tsx        # KudosPromo テスト
├── hooks/
│   └── use-scroll-spy.test.ts         # useScrollSpy テスト
└── types/
    └── awards.test.ts                  # 型定義バリデーションテスト（スキーマ確認）

public/
├── images/
│   ├── root-further-logo.png           # ROOT FURTHER ロゴ PNG（Login と共有）
│   └── awards/
│       ├── keyvisual-awards.webp       # キービジュアル背景（get_figma_image: 313:8437）
│       ├── top-talent.png              # Top Talent Picture-Award（get_figma_image: I313:8467;214:2525）
│       ├── top-project.png             # Top Project Picture-Award（get_figma_image: I313:8468;214:2617）
│       ├── top-project-leader.png      # Top PJ Leader Picture-Award（get_figma_image: I313:8469;214:2525）
│       ├── best-manager.png            # Best Manager Picture-Award（get_figma_image: I313:8470;214:2617）
│       ├── signature-2025.png          # Signature 2025 Picture-Award（get_figma_image: 313:8473）
│       ├── mvp.png                     # MVP Picture-Award（get_figma_image: I313:8510;214:2617）
│       ├── kudos-bg.webp               # Kudos 背景（get_figma_image: I335:12023;313:8416）
│       └── kudos-decoration.png        # Kudos 装飾グラフィック（get_figma_image: I335:12023;329:2948）
├── icons/
│   ├── logo.png                        # SAA 2025 ヘッダーロゴ PNG（get_media_files）
│   ├── logo-footer.png                 # SAA 2025 フッターロゴ PNG（get_media_files）
│   ├── target.svg                      # メニューマーカー + カードタイトルアイコン（get_media_files）
│   ├── diamond.svg                     # カード受賞数セクションアイコン（get_media_files）
│   ├── license.svg                     # カード賞金額セクションアイコン（get_media_files）
│   ├── arrow-right.svg                 # Chi tiết ボタン矢印（get_figma_image）
│   ├── flag-vn.svg                     # ベトナム国旗（get_media_files）
│   ├── chevron-down.svg                # ドロップダウン矢印（get_media_files）
│   ├── notification.svg                # 通知ベル（get_media_files）
│   └── user-profile.svg               # ユーザーアバター（get_media_files）
└── fonts/
    └── SVN-Gotham.woff2                # 装飾フォント（KUDOS テキスト用）
```

### Modified Files

| File | Changes |
|------|---------|
| `src/app/layout.tsx` | SVN-Gotham ローカルフォントの追加（`next/font/local`）、CSS 変数 `--font-svn-gotham` 定義 |
| `src/app/globals.css` | Tailwind v4 `@theme inline` に `--font-svn-gotham` 登録 |
| `src/components/shared/header.tsx` | `activePath` props 追加、ナビリンクのアクティブ状態対応（Active: 黄色 + 下線 + glow） |
| `src/components/shared/footer.tsx` | `activePath` props 追加、フッターリンクのアクティブ状態対応 |
| `src/middleware.ts` | 変更なし（既存の保護ルートパターンマッチで `/awards` をカバー済み想定） |

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| なし | - | 新規パッケージ追加不要（Vitest は Login 機能でセットアップ済み） |

> **Note**: SVN-Gotham フォントファイルは手動取得が必要。プロジェクトにライセンスが含まれていることを確認すること。

---

## Implementation Strategy

### Phase 0: Asset Preparation

#### Step 1: `get_media_files` でダウンロード（10件）

MoMorph の `get_media_files` ツールで以下のメディアアイテムを取得し、リネームして配置する。

| Figma Node ID | メディア名 | 形式 | 保存先 |
|---------------|-----------|------|--------|
| `I313:8440;178:1033;178:1030` | MM_MEDIA_Logo（Header） | PNG | `public/icons/logo.png` |
| `I354:4323;342:1408;178:1030` | MM_MEDIA_Logo（Footer） | PNG | `public/icons/logo-footer.png` |
| `2789:12915` | MM_MEDIA_Root Further Logo | PNG | `public/images/root-further-logo.png` |
| `I313:8460;186:1745` | MM_MEDIA_Target | SVG | `public/icons/target.svg` |
| `I313:8467;214:2535` | MM_MEDIA_Diamond | SVG | `public/icons/diamond.svg` |
| `I313:8467;214:2543` | MM_MEDIA_License | SVG | `public/icons/license.svg` |
| `I313:8440;186:1696;186:1821;186:1709` | MM_MEDIA_VN | SVG | `public/icons/flag-vn.svg` |
| `I313:8440;186:1696;186:1821;186:1441` | MM_MEDIA_Down | SVG | `public/icons/chevron-down.svg` |
| `I313:8440;186:2101;186:2020;186:1420` | MM_MEDIA_Noti?=True | SVG | `public/icons/notification.svg` |
| `I313:8440;186:1597;186:1420` | MM_MEDIA_User Profile | SVG | `public/icons/user-profile.svg` |

> **注**: 同一ハッシュのファイル（Target/Diamond/License）はメニューとカードで共有。1ファイルのみダウンロード。

#### Step 2: `get_figma_image` で個別エクスポート（10件）

メディアアイテムに含まれない画像を `get_figma_image` で Node ID 指定エクスポートする。

| Figma Node ID | 要素名 | エクスポート形式 | 保存先 |
|---------------|--------|----------------|--------|
| `313:8437` | キービジュアル背景画像 | PNG → WebP 変換 | `public/images/awards/keyvisual-awards.webp` |
| `I313:8467;214:2525` | Top Talent Picture-Award | PNG | `public/images/awards/top-talent.png` |
| `I313:8468;214:2617` | Top Project Picture-Award | PNG | `public/images/awards/top-project.png` |
| `I313:8469;214:2525` | Top Project Leader Picture-Award | PNG | `public/images/awards/top-project-leader.png` |
| `I313:8470;214:2617` | Best Manager Picture-Award | PNG | `public/images/awards/best-manager.png` |
| `313:8473` | Signature 2025 Picture-Award | PNG | `public/images/awards/signature-2025.png` |
| `I313:8510;214:2617` | MVP Picture-Award | PNG | `public/images/awards/mvp.png` |
| `I335:12023;313:8416` | Kudos 背景画像 | PNG → WebP 変換 | `public/images/awards/kudos-bg.webp` |
| `I335:12023;329:2948` | Kudos 装飾グラフィック | PNG | `public/images/awards/kudos-decoration.png` |
| `I335:12023;313:8426;186:1766` | Chi tiết 矢印アイコン | SVG | `public/icons/arrow-right.svg` |

> **注**: Picture-Award は複合 INSTANCE（ベースシェイプ + イラストオーバーレイ）のため、ノード全体を画像エクスポートする。scale: 2 でエクスポート推奨。

#### Step 3: SVG → React コンポーネント変換

Step 1 でダウンロードした SVG ファイルと Step 2 でエクスポートした `arrow-right.svg` を、インライン React コンポーネントに変換する。

- SVG の `fill` 属性を `currentColor` に置換
- `width` / `height` を props で受け取る（デフォルト値付き）
- `className` props でスタイル注入を可能にする
- `src/components/icons/` に8つのアイコンコンポーネントを作成（Architecture Decisions「SVG アイコン戦略」参照）

> **注**: 変換後、`public/icons/` の SVG ファイルは不要（PNG ファイルのみ残す）。ただし SVG 原本は開発参照用に残しても良い。

#### Step 4: フォントファイル配置

- SVN-Gotham フォントファイルを `public/fonts/SVN-Gotham.woff2` に配置（手動取得）

### Phase 1: Foundation（型定義・データ・共通コンポーネント拡張）

- **型定義**: `src/types/awards.ts`
  - `AwardCategory` 型（id, name, description, imageUrl, awardCount, awardUnit, prizeValues[], displayOrder）
  - `KudosPromotion` 型（title, subtitle, description, ctaLabel, ctaUrl, backgroundImageUrl）
  - TDD: 型のバリデーションテストを先に作成
- **静的データ**: `src/data/award-categories.json` + `src/data/kudos-promotion.json`
  - Figma デザインの賞カテゴリデータ（spec.md「賞カテゴリデータ」テーブル参照）を JSON 化
  - TypeScript の型安全 import を確認
- **共通コンポーネント拡張**（Login 機能で Header/Footer が作成済みの場合）:
  - `Header`: `activePath` props を追加し、`/awards` 時に「Award Information」をアクティブ表示（黄色 + 下線 + text-shadow + SVG icon glow）
  - `Footer`: `activePath` props を追加し、`/awards` 時に「Award Information」をアクティブ表示
  - テストを先に作成（TDD）
- **共通コンポーネント新規作成**（Login 機能が未完了の場合）:
  - Header/Footer を `src/components/shared/` に新規作成（Login spec の design-style.md 準拠）
  - Awards ページ用のアクティブ状態を含めて実装
- **SVN-Gotham フォント登録**:
  - `src/app/layout.tsx` に `next/font/local` で SVN-Gotham を追加
  - `globals.css` の `@theme inline` に `--font-svn-gotham` を登録

### Phase 2: User Story 1（P1）— 受賞カテゴリ表示

全コンポーネントをモバイルファーストで実装。ARIA 属性はコンポーネント実装と同時に含める。

- **AwardCard コンポーネント**（Server Component）
  - TDD: `award-card.test.tsx` を先に作成
  - Props: `AwardCategory` 型
  - 構成（Figma ノードツリー準拠）:
    ```
    AwardCard (flex-col, gap: 80px)
    ├── AwardImage (336x336px, next/image, Picture-Award INSTANCE)
    └── Content (flex-col)
        ├── Title行: <TargetIcon /> + タイトルテキスト（--text-award-title）
        ├── 説明文（--text-body）
        ├── 区切り線（1px, #2E3940）
        ├── 受賞数ブロック: <DiamondIcon /> + ラベル + 数値 + 単位
        ├── 区切り線（1px, #2E3940）
        └── 賞金額ブロック: <LicenseIcon /> + ラベル + 金額 + 補足テキスト
    ```
  - **カード内 SVG アイコン**（React コンポーネントとして使用）:
    - `<TargetIcon />` — タイトル行の先頭マーカー（メニュー項目と同じコンポーネント）
    - `<DiamondIcon />` — 受賞数セクションのアイコン
    - `<LicenseIcon />` — 賞金額セクションのアイコン
  - 全アイコンは `fill="currentColor"` で親テキストカラーを継承
  - タイポグラフィ: design-style.md のトークンに準拠（`--text-award-title`, `--text-body`, `--text-meta-label`, `--text-meta-number`, `--text-award-value` 等）
  - レスポンシブ: モバイル（縦並び、画像 100%）→ デスクトップ（856px 幅）
  - 画像の alt テキスト: `{賞名} 賞アイコン`
- **AwardImage コンポーネント**（Server Component）
  - next/image で最適化・遅延読み込み
  - 画像ソース: `public/images/awards/{category-id}.png`（Phase 0 で `get_figma_image` エクスポート済み）
  - blur プレースホルダー対応
  - 画像読み込み失敗時のフォールバック
- **PrizeValue コンポーネント**（Server Component）
  - 単一賞金額 / 複数賞金額（Signature 2025 のような個人+団体）に対応
  - **「Hoặc」（または）区切り**: Signature 2025 カードは2つの賞金額行の間に「Hoặc」テキスト + 区切り線を表示（Figma Node `313:8498`）。`prizeValues` 配列の長さが2以上の場合に区切りを挿入
  - 金額フォーマット: ベトナムドン表記（`7.000.000 VNĐ`）
- **AwardSystemPage**（Server Component）
  - `page.tsx` で JSON データを import し、6つの AwardCard を配列レンダリング
  - 各セクションに `id` 属性を設定（`id="award-{category.id}"`）
  - TDD: `page.test.tsx` を先に作成

### Phase 3: User Story 2（P1）— サイドナビゲーション + スクロールスパイ

- **useScrollSpy カスタムフック**
  - TDD: `use-scroll-spy.test.ts` を先に作成
  - Intersection Observer API を使用
  - 各セクション要素を observe、ビューポート上部から 100px 以内でアクティブ切替
  - `rootMargin: "-100px 0px -80% 0px"` でヘッダー高さとビューポート下部を考慮
  - `prefers-reduced-motion` 対応
  - `isScrolling` フラグでプログラムスクロール中の Observer 切替を防止
- **AwardMenu コンポーネント**（Client Component, `"use client"`）
  - TDD: `award-menu.test.tsx` を先に作成
  - `useScrollSpy` フックを使用
  - 6つの AwardMenuItem を描画
  - メニュークリック → `element.scrollIntoView({ behavior: 'smooth' })` でスムーズスクロール
  - `<nav aria-label="Award categories">` で囲む
  - sticky 配置: `position: sticky; top: 92px`（ヘッダー 80px + 12px 余白）
  - レスポンシブ: モバイル（非表示またはスクロール可能な水平タブバー）→ タブレット（横並び）→ デスクトップ（縦並び sticky）
- **AwardMenuItem コンポーネント**（Client Component, AwardMenu の子）
  - `<TargetIcon />` React コンポーネント + テキスト
  - `fill="currentColor"` により親の `text-[color]` を継承。状態変化は `className` のみで制御:
    - Default: `text-white`
    - Active: `text-[#FFEA9E] border-b border-[#FFEA9E] [text-shadow:0_0_6px_#FAE287] drop-shadow-[0_0_6px_#FAE287]`
    - Hover: `hover:text-[#FFEA9E] hover:[text-shadow:0_0_6px_#FAE287] hover:drop-shadow-[0_0_6px_#FAE287]`
    - Focus: `focus:outline-2 focus:outline-[#FFEA9E] focus:outline-offset-2`
  - `group` クラスで親要素のホバー時にアイコンとテキストを同時に変化させる
  - `aria-current="true"` でアクティブ項目を通知
  - キーボードナビゲーション: Tab / Enter / Space

### Phase 4: User Story 3 + 4（P2）— キービジュアル + Kudos

- **HeroBanner コンポーネント**（Server Component）
  - CSS background でフルスクリーン背景画像（`object-fit: cover`, `background-position: center`）
  - 背景画像ソース: `public/images/awards/keyvisual-awards.webp`（Phase 0 で `get_figma_image` Node `313:8437` エクスポート済み）
  - グラデーションオーバーレイ: `linear-gradient(0deg, #00101A -4.23%, rgba(0,19,32,0) 52.79%)`
  - ROOT FURTHER ロゴ（338x150px、next/image、**PNG 形式**: `public/images/root-further-logo.png`）
  - 「Sun* Annual Awards 2025」テキスト
  - alt テキスト: `Keyvisual Sun* Annual Award 2025`
  - レスポンシブ: モバイル（高さ auto / vh 調整）→ デスクトップ（547px）
- **SectionTitle コンポーネント**（Server Component）
  - サブタイトル + 区切り線 + メインタイトル（57px/700, #FFEA9E）
  - design-style.md の TitleSection スペックに準拠
- **KudosPromo コンポーネント**（Server Component）
  - TDD: `kudos-promo.test.tsx` を先に作成
  - 背景画像ソース: `public/images/awards/kudos-bg.webp`（Phase 0 で `get_figma_image` Node `I335:12023;313:8416` エクスポート済み）
  - コンテンツブロック（470x408px）
  - テキストカラー: タイトル（#FFFFFF）、説明文（#DBD1C1）、装飾テキスト「KUDOS」（#DBD1C1, opacity 0.3, SVN-Gotham 96px）
  - 装飾グラフィック（右側）: `public/images/awards/kudos-decoration.png`（Phase 0 で `get_figma_image` Node `I335:12023;329:2948` エクスポート。GROUP 要素: ベクターパス + 「KUDOS」テキスト の複合体）
  - 「Chi tiết」ボタン（テキストリンク + `public/icons/arrow-right.svg`, ホバー: translateX(4px)）
  - レスポンシブ: モバイル（height: auto, padding: 24px）→ デスクトップ（500px）
- **ページレイアウト統合**
  - Header → Keyvisual → ContentArea（Title + AwardSystem + Kudos）→ Footer の順で配置
  - ContentArea: `max-width: 1440px, padding: 96px 144px`（デスクトップ）

### Phase 5: User Story 5（P3）— ヘッダーナビゲーション

- **Header 共通コンポーネントの機能確認**
  - Login 機能で作成済みの Header に対し、Awards ページ固有の要件を統合テストで確認:
    - 「Award Information」リンクがアクティブ状態（黄色 + 下線 + glow）
    - 「About SAA 2025」「Sun* Kudos」リンクが正しいパスに遷移
  - 不足があれば追加実装

### Phase 6: Polish

- **アニメーション / トランジション**（design-style.md の Animation & Transitions テーブル参照）
  - ナビリンク: `transition: color, border-color, text-shadow, filter 200ms ease-in-out`
  - メニュー項目: `transition: 200ms ease-in-out`（color, border-color, text-shadow, filter）
  - スムーズスクロール: `500ms ease-out`
  - CTA ボタン: `transition: transform, opacity 150ms ease-in-out`
- **パフォーマンス最適化**
  - next/image で画像遅延読み込み + blur プレースホルダー
  - JSON データの静的 import でビルド時最適化
  - Lighthouse スコア 90 以上を確認
- **アクセシビリティ検証**
  - WCAG AA コントラスト比（#FFEA9E on #00101A = 約11:1 ✓）
  - キーボードナビゲーション: Tab → メニュー項目 → Enter/Space でスクロール
  - フォーカスリング: `outline: 2px solid #FFEA9E, outline-offset: 2px`
  - スクリーンリーダー: `aria-label`, `aria-current`
- **クロスブラウザ検証**
  - Chrome, Firefox, Safari, Edge
  - モバイル表示確認

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Login 機能の Header/Footer が未完了 | Medium | Medium | Phase 1 で共通コンポーネントを新規作成するフォールバックプランを用意。Login 機能のタスク進捗を確認してから着手 |
| SVN-Gotham フォントのライセンス/入手 | Medium | Low | フォント未入手の場合、Montserrat で仮実装し、後からフォント差し替え。KUDOS 装飾テキストは機能上は必須ではない |
| Intersection Observer のブラウザ互換性 | Low | Low | モダンブラウザでは全てサポート。IE11 はスコープ外 |
| 静的 JSON データの型安全性 | Low | Medium | TypeScript の `satisfies` 演算子でコンパイル時に型チェック |
| モバイルでのスクロールスパイの挙動 | Medium | Medium | モバイルでは sticky メニューを非表示にし、水平タブバーに切替。タブバー選択時のみスクロール、スクロールスパイはデスクトップのみ有効化 |

### Estimated Complexity

- **Frontend**: Medium（コンポーネント数が多いが、大半は Server Component の静的表示。スクロールスパイのみ複雑）
- **Backend**: Low（静的データのみ、API 不要）
- **Testing**: Medium（スクロールスパイ + Intersection Observer のモック、レスポンシブテスト）

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: AwardMenu → useScrollSpy → AwardCard セクション、Header/Footer のアクティブ状態
- [ ] **External dependencies**: N/A（静的データのため外部サービスなし）
- [ ] **Data layer**: N/A（JSON import のみ）
- [x] **User workflows**: ページ表示 → メニュークリック → スクロール → アクティブ状態切替

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | メニュークリック → スムーズスクロール、スクロールスパイ → アクティブ状態更新 |
| Service ↔ Service | No | - |
| App ↔ External API | No | - |
| App ↔ Data Layer | Yes | 静的 JSON データの正しい読み込みと型チェック |
| Cross-platform | Yes | レスポンシブ表示（モバイル / タブレット / デスクトップ） |

### Test Environment

- **Environment type**: Local（jsdom）
- **Test data strategy**: 静的 JSON ファイルを直接 import（モック不要）
- **Isolation approach**: 各テスト独立実行、Intersection Observer をモック

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Intersection Observer | Mock | jsdom には Intersection Observer が存在しないためモックが必須 |
| window.scrollTo / scrollIntoView | Mock | jsdom ではスクロール動作が不可のためモック |
| next/image | Mock | テスト環境での画像最適化は不要。シンプルな `<img>` タグにモック |
| next/navigation | Mock | `usePathname()` をモックして Header/Footer のアクティブ状態をテスト |

### Test Scenarios Outline

1. **Happy Path**
   - [x] ページ読み込み時に6つの賞カテゴリカードが表示される
   - [x] 各カードにタイトル、説明文、受賞数、賞金額が表示される
   - [x] メニュー項目クリックで `scrollIntoView` が呼び出される
   - [x] スクロール時にアクティブメニュー項目が切り替わる
   - [x] Kudos セクションの「Chi tiết」リンクが正しい href を持つ

2. **Error Handling**
   - [x] 画像読み込み失敗時にフォールバック画像が表示される
   - [x] 未認証ユーザーがアクセスした場合のリダイレクト（ミドルウェアテスト）

3. **Edge Cases**
   - [x] Signature 2025 カードの複数賞金額行が正しく表示される
   - [x] `prefers-reduced-motion` 時にスムーズスクロールが即時移動に切り替わる
   - [x] メニュークリック中（isScrolling=true）にスクロールスパイが発火しない
   - [x] 長い説明文がカードレイアウトを崩さない

### Tooling & Framework

- **Test framework**: Vitest（Login 機能でセットアップ済み）
- **Supporting tools**: @testing-library/react, jsdom, @testing-library/jest-dom
- **CI integration**: `vitest run` でテスト実行

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| useScrollSpy フック | 90%+ | High |
| AwardMenu コンポーネント | 80%+ | High |
| AwardCard コンポーネント | 80%+ | Medium |
| KudosPromo コンポーネント | 80%+ | Medium |
| ページコンポーネント（page.tsx） | 70%+ | Medium |
| 型定義（awards.ts） | 100% | Low |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved（3回のレビュー完了）
- [x] `design-style.md` reviewed（3回のレビュー完了）
- [ ] Login 機能の Phase 1（Vitest セットアップ）完了 — テストフレームワーク必須
- [ ] Login 機能の Phase 2（Header/Footer 作成）完了 — 共通コンポーネント必須（未完了の場合は Phase 1 で新規作成）
- [ ] SVN-Gotham フォントファイル入手
- [ ] Figma メディアファイルダウンロード（Phase 0）

### External Dependencies

- Google Fonts — Montserrat、Montserrat Alternates（Login 機能でセットアップ済み想定）
- SVN-Gotham フォントファイル — ローカルで管理
- Figma メディアアセット — MoMorph ツールでダウンロード

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order

---

## Notes

- **Server/Client 分離の方針**: スクロールスパイを必要とする `AwardMenu` のみ Client Component。ページの大半（AwardCard 6枚、HeroBanner、SectionTitle、KudosPromo、Header、Footer）は Server Component で実装し、初回ロードパフォーマンスを最大化する。
- **静的 JSON データの管理**: `src/data/award-categories.json` に6つの賞カテゴリデータを格納。TypeScript の `satisfies AwardCategory[]` でコンパイル時型チェックを行う。将来 API 化する場合は、データ取得ロジックのみ差し替えればよい設計にする。
- **モバイルファースト**: Constitution IV に従い、全コンポーネントをモバイルサイズから実装し、`sm:` / `lg:` プレフィックスで拡張。Figma のデスクトップデザイン（1440px 基準）の値は `lg:` 以上のブレークポイントに適用。
- **Header/Footer 共有戦略**: Login 機能のコンポーネントが `src/components/login/` に配置されている場合、`src/components/shared/` に移動してリファクタリングする必要がある。移動時に既存の Login ページの import パスも更新すること。
- **スクロールスパイのパフォーマンス**: Intersection Observer はブラウザネイティブ API であり、`scroll` イベントリスナー + throttle よりもパフォーマンスが優れている。Constitution V（シンプリシティ）に準拠し、外部ライブラリ（react-intersection-observer 等）は使用せず、ネイティブ API を直接使用する。
- **アセット取得戦略**: メディアアイテムとして `get_media_files` で取得可能なもの（SVG アイコン、ロゴ PNG）と、複合ノードとして `get_figma_image` で個別エクスポートが必要なもの（Picture-Award 画像、キービジュアル背景、Kudos 背景・装飾）の2種類がある。Phase 0 で両方のツールを使い分けて全アセットを取得すること。
- **カード内 SVG アイコン**: Figma の各 AwardCard には3種類の SVG アイコンが使用されている — `target.svg`（タイトルマーカー、メニューと共通）、`diamond.svg`（受賞数アイコン）、`license.svg`（賞金額アイコン）。これらは `get_media_files` で取得可能な共通アイコン。
- **ROOT FURTHER ロゴ**: Figma から PNG 形式でエクスポートされる（SVG ではない）。Login 機能でも使用するため `public/images/root-further-logo.png` に共通配置する。
- **SVG アイコンの React コンポーネント化**: 全 SVG メディアファイルをインライン React コンポーネント（`fill="currentColor"`）として実装する。これにより `className` で `drop-shadow`、`text-shadow`、色変化を直接制御でき、ホバー/アクティブ状態に別ファイルの SVG は不要。`<TargetIcon className="text-white group-hover:text-[#FFEA9E] group-hover:drop-shadow-[0_0_6px_#FAE287]" />` のように使用する。
- **未解決の質問**:
  - Q1: Header の背景色が Awards spec（#101417）と Login spec（#0B0F12）で異なる。共通化の際にどちらを採用するか要確認。
