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

### Integration Points

- **Existing Services**: `src/middleware.ts`（認証チェック）、`src/libs/supabase/`（セッション管理）
- **Shared Components**: `<Header />` と `<Footer />`（Login 機能で作成済み）を再利用。`activePath` props を受け取る設計にし、現在ページのナビリンクをアクティブ状態にする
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
│   ├── awards/
│   │   ├── keyvisual-awards.webp       # キービジュアル背景画像
│   │   ├── root-further-logo.svg       # ROOT FURTHER ロゴ（Login と共有 → シンボリックリンクまたは共通パス）
│   │   ├── top-talent.webp             # Top Talent 賞画像
│   │   ├── top-project.webp            # Top Project 賞画像
│   │   ├── top-project-leader.webp     # Top Project Leader 賞画像
│   │   ├── best-manager.webp           # Best Manager 賞画像
│   │   ├── signature-2025.webp         # Signature 2025 賞画像
│   │   ├── mvp.webp                    # MVP 賞画像
│   │   └── kudos-bg.webp              # Kudos セクション背景
│   └── kudos-logo.svg                  # KUDOS ロゴ
├── icons/
│   └── menu-marker.svg                 # メニュー項目の丸マーカーSVGアイコン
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

- Figma から `get_media_files` ツールで全メディアファイルをダウンロード
  - キービジュアル背景画像
  - 6つの賞カテゴリ画像
  - ROOT FURTHER ロゴ
  - Kudos セクション背景 + ロゴ
  - メニュー項目の丸マーカー SVG アイコン
- `public/images/awards/` と `public/icons/` にアセットを配置
- SVN-Gotham フォントファイルを `public/fonts/` に配置
- 画像を WebP 形式に最適化（ファイルサイズ削減）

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
  - 構成: AwardImage（336x336px、next/image）+ タイトル + 説明文 + 受賞数ブロック + 賞金額ブロック
  - タイポグラフィ: design-style.md のトークンに準拠（`--text-award-title`, `--text-body`, `--text-meta-number`, `--text-award-value` 等）
  - レスポンシブ: モバイル（縦並び、画像 100%）→ デスクトップ（856px 幅）
  - 画像の alt テキスト: `{賞名} 賞アイコン`
- **AwardImage コンポーネント**（Server Component）
  - next/image で最適化・遅延読み込み
  - blur プレースホルダー対応
  - 画像読み込み失敗時のフォールバック
- **PrizeValue コンポーネント**（Server Component）
  - 単一賞金額 / 複数賞金額（Signature 2025 のような個人+団体）に対応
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
  - SVG 丸マーカーアイコン + テキスト
  - 状態: Default（白）、Active（#FFEA9E + border-bottom + text-shadow + SVG drop-shadow）、Hover（#FFEA9E + text-shadow + SVG drop-shadow）、Focus（outline）
  - `aria-current="true"` でアクティブ項目を通知
  - キーボードナビゲーション: Tab / Enter / Space

### Phase 4: User Story 3 + 4（P2）— キービジュアル + Kudos

- **HeroBanner コンポーネント**（Server Component）
  - CSS background でフルスクリーン背景画像（`object-fit: cover`, `background-position: center`）
  - グラデーションオーバーレイ: `linear-gradient(0deg, #00101A -4.23%, rgba(0,19,32,0) 52.79%)`
  - ROOT FURTHER ロゴ（338x150px、next/image）
  - 「Sun* Annual Awards 2025」テキスト
  - alt テキスト: `Keyvisual Sun* Annual Award 2025`
  - レスポンシブ: モバイル（高さ auto / vh 調整）→ デスクトップ（547px）
- **SectionTitle コンポーネント**（Server Component）
  - サブタイトル + 区切り線 + メインタイトル（57px/700, #FFEA9E）
  - design-style.md の TitleSection スペックに準拠
- **KudosPromo コンポーネント**（Server Component）
  - TDD: `kudos-promo.test.tsx` を先に作成
  - 背景画像 + コンテンツブロック（470x408px）
  - テキストカラー: タイトル（#FFFFFF）、説明文（#DBD1C1）、装飾テキスト「KUDOS」（#DBD1C1, opacity 0.3, SVN-Gotham 96px）
  - 「Chi tiết」ボタン（テキストリンク + icon-arrow-right, ホバー: translateX(4px)）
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
- **未解決の質問**:
  - Q1: Header の背景色が Awards spec（#101417）と Login spec（#0B0F12）で異なる。共通化の際にどちらを採用するか要確認。
  - Q2: メニュー項目の SVG 丸マーカーアイコンの詳細仕様（形状・サイズ・カラー）が未確定。Figma のメディアファイルからダウンロードして確認する。
