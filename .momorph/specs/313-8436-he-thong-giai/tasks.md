# Tasks: SAA 2025 受賞システム（Hệ thống giải thưởng）

**Frame**: `313-8436-he-thong-giai`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4, US5)
- **|**: File path affected by this task

---

## Phase 1: Setup（アセット準備）

**Purpose**: Figma からメディアファイルをダウンロードし、SVG を React コンポーネントに変換する

- [ ] T001 [P] `get_media_files` で 10 件のメディアアイテムをダウンロードし、リネームして配置する（plan.md Phase 0 Step 1 のテーブル参照）| `public/icons/`, `public/images/root-further-logo.png`
- [ ] T002 [P] `get_figma_image` で 10 件の画像を個別エクスポートする（scale: 2、plan.md Phase 0 Step 2 のテーブル参照）。キービジュアルと Kudos 背景は WebP に変換 | `public/images/awards/`, `public/icons/arrow-right.svg`
- [ ] T003 ダウンロードした SVG ファイル 8 件をインライン React コンポーネントに変換する。`fill="currentColor"`、`width`/`height`/`className` props 対応（plan.md「SVG アイコン戦略」テーブル参照）| `src/components/icons/target-icon.tsx`, `diamond-icon.tsx`, `license-icon.tsx`, `arrow-right-icon.tsx`, `notification-icon.tsx`, `user-profile-icon.tsx`, `chevron-down-icon.tsx`, `flag-vn-icon.tsx`
- [ ] T004 [P] SVN-Gotham フォントファイルを配置する（手動取得） | `public/fonts/SVN-Gotham.woff2`

---

## Phase 2: Foundation（型定義・データ・共通基盤）

**Purpose**: 全ユーザーストーリーが依存する型定義、静的データ、共通コンポーネント拡張

**⚠️ CRITICAL**: このフェーズが完了するまでユーザーストーリーの実装は開始不可

- [ ] T005 型定義のテストを作成する。`AwardCategory` と `KudosPromotion` 型の構造バリデーション（spec.md「データスキーマ」参照）| `src/types/awards.test.ts`
- [ ] T006 `AwardCategory` 型と `KudosPromotion` 型を定義する（spec.md「データスキーマ」準拠）| `src/types/awards.ts`
- [ ] T007 [P] 6 つの賞カテゴリの静的 JSON データを作成する（spec.md「賞カテゴリデータ」テーブルの値を使用、`imageUrl` は `public/images/awards/` 配下のファイルを参照）| `src/data/award-categories.json`
- [ ] T008 [P] Sun* Kudos プロモーションの静的 JSON データを作成する | `src/data/kudos-promotion.json`
- [ ] T009 `next/font/local` で SVN-Gotham フォントを登録し、CSS 変数 `--font-svn-gotham` を定義する | `src/app/layout.tsx`
- [ ] T010 Tailwind v4 の `@theme inline` に `--font-svn-gotham` を登録する | `src/app/globals.css`
- [ ] T011 Header 共通コンポーネントに `activePath` props と `bgColor` props を追加する。Awards ページでは `bgColor="#101417CC"` を使用。「Award Information」のアクティブ状態（黄色 + 下線 + text-shadow + SVG icon glow）を実装する。TDD: テストを先に作成 | `src/components/shared/header.tsx`, `src/components/shared/header.test.tsx`
- [ ] T012 [P] Footer 共通コンポーネントに `activePath` props を追加する。Awards ページでの「Award Information」アクティブ状態を実装する。TDD: テストを先に作成 | `src/components/shared/footer.tsx`, `src/components/shared/footer.test.tsx`

**Checkpoint**: Foundation ready — 型定義、静的データ、共通コンポーネントが準備完了。ユーザーストーリーの実装開始可能

---

## Phase 3: User Story 1 - 受賞カテゴリの閲覧（Priority: P1）🎯 MVP

**Goal**: 6 つの賞カテゴリカードを静的 JSON データから読み込み、画像・タイトル・説明文・受賞数・賞金額を一覧表示する

**Independent Test**: ページを開き、6 つの賞カテゴリが正しく表示されることを確認する

### Tests (US1)

- [ ] T013 [P] [US1] AwardCard コンポーネントのテストを作成する。Props に `AwardCategory` を受け取り、画像・タイトル・説明文・受賞数・賞金額が正しくレンダリングされることを検証。`<TargetIcon />`、`<DiamondIcon />`、`<LicenseIcon />` の存在確認を含む | `src/components/awards/award-card.test.tsx`
- [ ] T014 [P] [US1] PrizeValue コンポーネントのテストを作成する。単一賞金額表示、複数賞金額（Signature 2025 の個人+団体）表示、「Hoặc」区切り表示を検証 | `src/components/awards/prize-value.test.tsx`
- [ ] T015 [P] [US1] ページコンポーネントのテストを作成する。JSON データから 6 つの AwardCard がレンダリングされること、各セクションに `id="award-{category.id}"` が設定されることを検証 | `src/app/(dashboard)/awards/page.test.tsx`

### Frontend (US1)

- [ ] T016 [P] [US1] AwardImage コンポーネントを実装する。next/image で最適化・遅延読み込み、blur プレースホルダー、画像読み込み失敗時のフォールバック、alt テキスト `{賞名} 賞アイコン` | `src/components/awards/award-image.tsx`
- [ ] T017 [P] [US1] PrizeValue コンポーネントを実装する。単一賞金額 / 複数賞金額対応、`prizeValues` 配列の長さが 2 以上の場合に「Hoặc」テキスト + 区切り線を挿入（Figma Node `313:8498`）、ベトナムドン表記フォーマット | `src/components/awards/prize-value.tsx`
- [ ] T018 [US1] AwardCard コンポーネントを実装する。plan.md Phase 2 の Figma ノードツリー構成に従い、`<TargetIcon />`・`<DiamondIcon />`・`<LicenseIcon />` アイコン使用、design-style.md トークン準拠のタイポグラフィ、レスポンシブ（モバイル: 縦並び 100% → デスクトップ: 856px 幅） | `src/components/awards/award-card.tsx`
- [ ] T019 [US1] AwardSystemPage（page.tsx）を実装する。JSON データを import し 6 つの AwardCard を配列レンダリング、各セクションに `id="award-{category.id}"` を設定 | `src/app/(dashboard)/awards/page.tsx`

**Checkpoint**: User Story 1 complete — 6 つの賞カテゴリカードが表示される。メニューなし・キービジュアルなしの状態で独立テスト可能

---

## Phase 4: User Story 2 - サイドナビゲーション + スクロールスパイ（Priority: P1）

**Goal**: 左側の sticky ナビゲーションメニューで 6 カテゴリを切替。スクロールスパイでアクティブ状態を自動更新

**Independent Test**: 各ナビゲーション項目をクリックし、対応するカードセクションにスクロールされ、アクティブ状態が切り替わることを確認

### Tests (US2)

- [ ] T020 [P] [US2] useScrollSpy フックのテストを作成する。Intersection Observer のモック、`activeCategory` の更新、`isScrolling` フラグによる Observer 切替防止、`prefers-reduced-motion` 対応を検証 | `src/hooks/use-scroll-spy.test.ts`
- [ ] T021 [P] [US2] AwardMenu コンポーネントのテストを作成する。6 つのメニュー項目表示、クリック時の `scrollIntoView` 呼び出し、アクティブ状態切替、`aria-label="Award categories"` を検証 | `src/components/awards/award-menu.test.tsx`

### Frontend (US2)

- [ ] T022 [US2] useScrollSpy カスタムフックを実装する。Intersection Observer API、`rootMargin: "-100px 0px -80% 0px"`、`isScrolling` フラグでプログラムスクロール中の切替防止、`prefers-reduced-motion` 対応 | `src/hooks/use-scroll-spy.ts`
- [ ] T023 [US2] AwardMenuItem コンポーネントを実装する。`<TargetIcon />` + テキスト、`fill="currentColor"` で色継承、`group` クラスでホバー同時変化、状態（Default: `text-white`, Active: `text-[#FFEA9E]` + border + text-shadow + drop-shadow, Hover, Focus）、`aria-current="true"` | `src/components/awards/award-menu-item.tsx`
- [ ] T024 [US2] AwardMenu コンポーネントを実装する（`"use client"`）。`useScrollSpy` 使用、6 つの AwardMenuItem レンダリング、クリック → `scrollIntoView({ behavior: 'smooth' })`、`<nav aria-label="Award categories">`、sticky 配置 `top: 92px`、レスポンシブ（モバイル: 非表示/水平タブバー → デスクトップ: 縦並び sticky） | `src/components/awards/award-menu.tsx`
- [ ] T025 [US2] page.tsx に AwardMenu を統合する。コンテンツエリアを左メニュー + 右カード一覧の 2 カラムレイアウトに変更 | `src/app/(dashboard)/awards/page.tsx`

**Checkpoint**: User Story 1 & 2 complete — カード表示 + メニューナビゲーション + スクロールスパイが動作する

---

## Phase 5: User Story 3 + 4 - キービジュアル + Sun* Kudos（Priority: P2）

**Goal**: ページ上部にキービジュアルバナー、下部に Sun* Kudos プロモーションセクションを表示する

**Independent Test**: キービジュアルが正しく表示され、Sun* Kudos の「Chi tiết」ボタンで遷移できることを確認

### Tests (US3+US4)

- [ ] T026 [P] [US3] HeroBanner コンポーネントのテストを作成する（軽量: alt テキスト存在確認、テキスト表示確認）| `src/components/awards/hero-banner.test.tsx`
- [ ] T027 [P] [US4] KudosPromo コンポーネントのテストを作成する。タイトル・説明文・「Chi tiết」リンクの href・装飾テキスト「KUDOS」の存在を検証 | `src/components/awards/kudos-promo.test.tsx`

### Frontend (US3+US4)

- [ ] T028 [P] [US3] HeroBanner コンポーネントを実装する。CSS background でフルスクリーン背景画像（`keyvisual-awards.webp`）、グラデーションオーバーレイ `linear-gradient(0deg, #00101A -4.23%, rgba(0,19,32,0) 52.79%)`、ROOT FURTHER ロゴ（next/image、PNG、338x150px）、「Sun* Annual Awards 2025」テキスト、レスポンシブ（モバイル: auto → デスクトップ: 547px） | `src/components/awards/hero-banner.tsx`
- [ ] T029 [P] [US3] SectionTitle コンポーネントを実装する。サブタイトル + 区切り線 + メインタイトル（57px/700, #FFEA9E）、design-style.md TitleSection スペック準拠 | `src/components/awards/section-title.tsx`
- [ ] T030 [US4] KudosPromo コンポーネントを実装する。背景画像（`kudos-bg.webp`）、コンテンツブロック 470x408px、テキストカラー（タイトル #FFFFFF、説明文 #DBD1C1）、装飾テキスト「KUDOS」（SVN-Gotham 96px, opacity 0.3）、装飾グラフィック（`kudos-decoration.png`）、「Chi tiết」ボタン（`<ArrowRightIcon />`、ホバー: translateX(4px)）、レスポンシブ | `src/components/awards/kudos-promo.tsx`
- [ ] T031 [US3][US4] ページレイアウトを統合する。Header（bgColor="#101417CC"）→ HeroBanner → SectionTitle → ContentArea（AwardMenu + AwardCards）→ KudosPromo → Footer の順で配置。ContentArea: `max-width: 1440px, padding: 96px 144px`（デスクトップ） | `src/app/(dashboard)/awards/page.tsx`

**Checkpoint**: User Story 1-4 complete — 全セクション（キービジュアル、タイトル、メニュー+カード、Kudos）が表示される

---

## Phase 6: User Story 5 - ヘッダーナビゲーション（Priority: P3）

**Goal**: ヘッダーの「Award Information」がアクティブ状態で表示され、他ナビリンクが正しいパスに遷移する

**Independent Test**: ヘッダーの各リンクをクリックして正しいページに遷移し、「Award Information」がアクティブ表示されることを確認

### Tests (US5)

- [ ] T032 [US5] ヘッダーの統合テストを作成する。Awards ページで「Award Information」がアクティブ状態（黄色 + 下線 + glow）、「About SAA 2025」「Sun* Kudos」リンクが正しい href を持つことを検証 | `src/components/shared/header.test.tsx`（既存テストに追加）

### Frontend (US5)

- [ ] T033 [US5] Phase 2 の T011 で実装した Header のアクティブ状態を Awards ページで統合確認する。不足があれば追加実装（`usePathname()` によるアクティブパス判定が `/awards` で正しく動作すること） | `src/components/shared/header.tsx`

**Checkpoint**: 全 User Story (1-5) complete

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: アニメーション、パフォーマンス最適化、アクセシビリティ検証

- [ ] T034 [P] アニメーション / トランジションを追加する。ナビリンク: `transition: color, border-color, text-shadow, filter 200ms ease-in-out`、スムーズスクロール: `500ms ease-out`、CTA ボタン: `transition: transform, opacity 150ms ease-in-out`（design-style.md Animation & Transitions テーブル参照） | `src/components/awards/award-menu-item.tsx`, `src/components/awards/kudos-promo.tsx`
- [ ] T035 [P] パフォーマンス最適化を実施する。next/image の blur プレースホルダー確認、JSON 静的 import のビルド時最適化確認、Lighthouse スコア 90 以上を目標に測定・改善 | 複数ファイル
- [ ] T036 [P] アクセシビリティを検証する。WCAG AA コントラスト比（#FFEA9E on #00101A）、キーボードナビゲーション（Tab → メニュー → Enter/Space）、フォーカスリング（`outline: 2px solid #FFEA9E, outline-offset: 2px`）、スクリーンリーダー（`aria-label`, `aria-current`）、`prefers-reduced-motion` 対応 | 複数ファイル
- [ ] T037 [P] レスポンシブ表示を検証する。モバイル（< 640px）、タブレット（640px - 1024px）、デスクトップ（> 1024px）の各ブレークポイントで全コンポーネントのレイアウトを確認・修正 | 複数ファイル

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup)
  └──→ Phase 2 (Foundation)     ← T003 は T001+T002 に依存
         └──→ Phase 3 (US1: P1)  ← 型定義・データ・共通コンポーネント必須
               └──→ Phase 4 (US2: P1)  ← AwardCard + page.tsx が存在する必要あり
                     └──→ Phase 5 (US3+US4: P2)  ← ページレイアウト統合に既存コンポーネント必要
                           └──→ Phase 6 (US5: P3)  ← Header の統合確認
                                 └──→ Phase 7 (Polish)  ← 全 US 完了後
```

### Within Each User Story

- テストを先に作成し **FAIL** を確認してから実装する（TDD: Constitution 準拠）
- [P] マーク付きのテスト・コンポーネントは同一フェーズ内で並列実行可能
- 子コンポーネント（AwardImage, PrizeValue）→ 親コンポーネント（AwardCard）→ ページ（page.tsx）の順で実装

### Parallel Opportunities

**Phase 1 内:**
- T001 (`get_media_files`) と T002 (`get_figma_image`) と T004 (フォント) は並列
- T003 は T001+T002 完了後

**Phase 2 内:**
- T005+T006 (型定義) と T007+T008 (JSON データ) と T009+T010 (フォント登録) は並列
- T011 (Header) と T012 (Footer) は並列

**Phase 3 内:**
- T013+T014+T015 (テスト作成) は全て並列
- T016 (AwardImage) と T017 (PrizeValue) は並列
- T018 (AwardCard) は T016+T017 完了後
- T019 (page.tsx) は T018 完了後

**Phase 4 内:**
- T020 (useScrollSpy テスト) と T021 (AwardMenu テスト) は並列
- T022 (useScrollSpy 実装) → T023 (AwardMenuItem) → T024 (AwardMenu) は順次
- T025 (ページ統合) は T024 完了後

**Phase 5 内:**
- T026+T027 (テスト) は並列
- T028 (HeroBanner) と T029 (SectionTitle) と T030 (KudosPromo) は並列
- T031 (レイアウト統合) は T028+T029+T030 完了後

**Phase 7 内:**
- T034+T035+T036+T037 は全て並列

---

## Implementation Strategy

### MVP First (Recommended)

1. **Phase 1 + 2** を完了する（アセット準備 + 基盤）
2. **Phase 3** を完了する（US1: 6 つの賞カテゴリカード表示）
3. **STOP and VALIDATE**: ページを開き 6 カードが正しく表示されるか独立テスト
4. 問題なければ **Phase 4** へ（US2: メニュー + スクロールスパイ）

### Incremental Delivery

1. Setup + Foundation → テスト実行
2. US1（カード表示）→ テスト → 動作確認
3. US2（メニュー + スクロールスパイ）→ テスト → 動作確認
4. US3+US4（キービジュアル + Kudos）→ テスト → 動作確認
5. US5（ヘッダーナビ）→ テスト → 動作確認
6. Polish → 最終検証

---

## Summary

| Phase | タスク数 | User Story | 並列可能 |
|-------|---------|------------|---------|
| Phase 1: Setup | 4 | - | T001, T002, T004 |
| Phase 2: Foundation | 8 | - | T007/T008, T009/T010, T011/T012 |
| Phase 3: US1 | 7 | US1 (P1) | T013/T014/T015, T016/T017 |
| Phase 4: US2 | 6 | US2 (P1) | T020/T021 |
| Phase 5: US3+US4 | 6 | US3+US4 (P2) | T026/T027, T028/T029/T030 |
| Phase 6: US5 | 2 | US5 (P3) | - |
| Phase 7: Polish | 4 | - | T034/T035/T036/T037 |
| **合計** | **37** | | |

---

## Notes

- 各タスク完了後またはフェーズ完了後にコミットする
- テスト実行は各フェーズ完了時に `vitest run` で確認
- 実装中に要件変更が必要になった場合は spec.md を更新する
- タスク完了時に `[x]` でマークする
- Phase 2 の T011/T012（Header/Footer 拡張）は Login 機能の Header/Footer が存在する前提。未作成の場合は `src/components/shared/` に新規作成する（plan.md Notes「Header/Footer 共有戦略」参照）
- SVG アイコンは `public/icons/` に原本を残しつつ、実際のコードでは `src/components/icons/` の React コンポーネントを使用する
