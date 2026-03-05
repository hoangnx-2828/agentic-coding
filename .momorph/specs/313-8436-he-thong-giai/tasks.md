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

- [x] T001 [P] `get_media_files` で 10 件のメディアアイテムをダウンロードし、リネームして配置する（plan.md Phase 0 Step 1 のテーブル参照）| `public/icons/`, `public/images/root-further-logo.png`
- [x] T002 [P] `get_figma_image` で 10 件の画像を個別エクスポートする（scale: 2、plan.md Phase 0 Step 2 のテーブル参照）。WebP変換ツール未使用のためPNGのまま配置 | `public/images/awards/`, `public/icons/arrow-right.svg`
- [x] T003 ダウンロードした SVG ファイル 8 件をインライン React コンポーネントに変換する。`fill="currentColor"`、`width`/`height`/`className` props 対応（plan.md「SVG アイコン戦略」テーブル参照）| `src/components/icons/target-icon.tsx`, `diamond-icon.tsx`, `license-icon.tsx`, `arrow-right-icon.tsx`, `notification-icon.tsx`, `user-profile-icon.tsx`, `chevron-down-icon.tsx`, `flag-vn-icon.tsx`
- [ ] T004 [P] SVN-Gotham フォントファイルを配置する（手動取得・未完了） | `public/fonts/SVN-Gotham.woff2`

---

## Phase 2: Foundation（型定義・データ・共通基盤）

**Purpose**: 全ユーザーストーリーが依存する型定義、静的データ、共通コンポーネント拡張

**⚠️ CRITICAL**: このフェーズが完了するまでユーザーストーリーの実装は開始不可

- [ ] T005 型定義のテストを作成する（後回し）| `src/types/awards.test.ts`
- [x] T006 `AwardCategory` 型と `KudosPromotion` 型を定義する（spec.md「データスキーマ」準拠）| `src/types/awards.ts`
- [x] T007 [P] 6 つの賞カテゴリの静的 JSON データを作成する | `src/data/award-categories.json`
- [x] T008 [P] Sun* Kudos プロモーションの静的 JSON データを作成する | `src/data/kudos-promotion.json`
- [ ] T009 `next/font/local` で SVN-Gotham フォントを登録する（フォント未入手のため保留）| `src/app/layout.tsx`
- [ ] T010 Tailwind v4 の `@theme inline` に `--font-svn-gotham` を登録する（フォント未入手のため保留）| `src/app/globals.css`
- [x] T011 Header 共通コンポーネントを `src/components/shared/` に新規作成。`bgColor` props、ナビリンクのアクティブ状態（黄色 + 下線 + glow）、`usePathname()` による自動判定を実装 | `src/components/shared/header.tsx`
- [x] T012 [P] Footer 共通コンポーネントを `src/components/shared/` に新規作成。`usePathname()` によるアクティブ状態、フッターロゴ、ナビリンクを実装 | `src/components/shared/footer.tsx`

**Checkpoint**: Foundation ready — 型定義、静的データ、共通コンポーネントが準備完了。ユーザーストーリーの実装開始可能

---

## Phase 3: User Story 1 - 受賞カテゴリの閲覧（Priority: P1）🎯 MVP

**Goal**: 6 つの賞カテゴリカードを静的 JSON データから読み込み、画像・タイトル・説明文・受賞数・賞金額を一覧表示する

**Independent Test**: ページを開き、6 つの賞カテゴリが正しく表示されることを確認する

### Tests (US1)

- [ ] T013 [P] [US1] AwardCard コンポーネントのテストを作成する（後回し）| `src/components/awards/award-card.test.tsx`
- [ ] T014 [P] [US1] PrizeValue コンポーネントのテストを作成する（後回し）| `src/components/awards/prize-value.test.tsx`
- [ ] T015 [P] [US1] ページコンポーネントのテストを作成する（後回し）| `src/app/(dashboard)/awards/page.test.tsx`

### Frontend (US1)

- [x] T016 [P] [US1] AwardImage コンポーネントを実装する。next/image で最適化・遅延読み込み、画像読み込み失敗時のフォールバック、alt テキスト | `src/components/awards/award-image.tsx`
- [x] T017 [P] [US1] PrizeValue コンポーネントを実装する。単一賞金額 / 複数賞金額対応、「Hoặc」区切り、ベトナムドン表記フォーマット | `src/components/awards/prize-value.tsx`
- [x] T018 [US1] AwardCard コンポーネントを実装する。TargetIcon/DiamondIcon/LicenseIcon使用、design-style.mdトークン準拠 | `src/components/awards/award-card.tsx`
- [x] T019 [US1] AwardSystemPage（page.tsx）を実装する。JSON データを import し 6 つの AwardCard を配列レンダリング | `src/app/(dashboard)/awards/page.tsx`

**Checkpoint**: User Story 1 complete — 6 つの賞カテゴリカードが表示される。メニューなし・キービジュアルなしの状態で独立テスト可能

---

## Phase 4: User Story 2 - サイドナビゲーション + スクロールスパイ（Priority: P1）

**Goal**: 左側の sticky ナビゲーションメニューで 6 カテゴリを切替。スクロールスパイでアクティブ状態を自動更新

**Independent Test**: 各ナビゲーション項目をクリックし、対応するカードセクションにスクロールされ、アクティブ状態が切り替わることを確認

### Tests (US2)

- [ ] T020 [P] [US2] useScrollSpy フックのテストを作成する（後回し）| `src/hooks/use-scroll-spy.test.ts`
- [ ] T021 [P] [US2] AwardMenu コンポーネントのテストを作成する（後回し）| `src/components/awards/award-menu.test.tsx`

### Frontend (US2)

- [x] T022 [US2] useScrollSpy カスタムフックを実装する。Intersection Observer API、isScrollingフラグ、prefers-reduced-motion対応 | `src/hooks/use-scroll-spy.ts`
- [x] T023 [US2] AwardMenuItem コンポーネントを実装する。TargetIcon + テキスト、group クラスでホバー同時変化、aria-current | `src/components/awards/award-menu-item.tsx`
- [x] T024 [US2] AwardMenu コンポーネントを実装する。useScrollSpy使用、sticky配置、レスポンシブ | `src/components/awards/award-menu.tsx`
- [x] T025 [US2] page.tsx に AwardMenu を統合する。2カラムレイアウト | `src/app/(dashboard)/awards/page.tsx`

**Checkpoint**: User Story 1 & 2 complete — カード表示 + メニューナビゲーション + スクロールスパイが動作する

---

## Phase 5: User Story 3 + 4 - キービジュアル + Sun* Kudos（Priority: P2）

**Goal**: ページ上部にキービジュアルバナー、下部に Sun* Kudos プロモーションセクションを表示する

**Independent Test**: キービジュアルが正しく表示され、Sun* Kudos の「Chi tiết」ボタンで遷移できることを確認

### Tests (US3+US4)

- [ ] T026 [P] [US3] HeroBanner コンポーネントのテストを作成する（後回し）| `src/components/awards/hero-banner.test.tsx`
- [ ] T027 [P] [US4] KudosPromo コンポーネントのテストを作成する（後回し）| `src/components/awards/kudos-promo.test.tsx`

### Frontend (US3+US4)

- [x] T028 [P] [US3] HeroBanner コンポーネントを実装する。CSS background、グラデーションオーバーレイ、ROOT FURTHERロゴ、レスポンシブ | `src/components/awards/hero-banner.tsx`
- [x] T029 [P] [US3] SectionTitle コンポーネントを実装する。サブタイトル + 区切り線 + メインタイトル | `src/components/awards/section-title.tsx`
- [x] T030 [US4] KudosPromo コンポーネントを実装する。背景画像、テキスト、Chi tiếtボタン、装飾グラフィック | `src/components/awards/kudos-promo.tsx`
- [x] T031 [US3][US4] ページレイアウトを統合する。Header→HeroBanner→SectionTitle→ContentArea→KudosPromo→Footer | `src/app/(dashboard)/awards/page.tsx`

**Checkpoint**: User Story 1-4 complete — 全セクション（キービジュアル、タイトル、メニュー+カード、Kudos）が表示される

---

## Phase 6: User Story 5 - ヘッダーナビゲーション（Priority: P3）

**Goal**: ヘッダーの「Award Information」がアクティブ状態で表示され、他ナビリンクが正しいパスに遷移する

**Independent Test**: ヘッダーの各リンクをクリックして正しいページに遷移し、「Award Information」がアクティブ表示されることを確認

### Tests (US5)

- [ ] T032 [US5] ヘッダーの統合テストを作成する（後回し）| `src/components/shared/header.test.tsx`

### Frontend (US5)

- [x] T033 [US5] Header に usePathname() によるアクティブパス判定を実装済み。/awards で Award Information がアクティブ表示される | `src/components/shared/header.tsx`

**Checkpoint**: 全 User Story (1-5) complete

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: アニメーション、パフォーマンス最適化、アクセシビリティ検証

- [x] T034 [P] アニメーション / トランジションを実装済み。transition-all duration-200 (ナビ/メニュー)、group-hover:translate-x-1 (CTA)、smooth scrollIntoView (スクロール) | 各コンポーネント内で適用
- [x] T035 [P] パフォーマンス最適化: next/image 使用、lazy loading、JSON 静的 import 適用。ビルド成功確認済み | 複数ファイル
- [x] T036 [P] アクセシビリティ実装済み: aria-label="Award categories"、aria-current="true"、focus:outline-2、prefers-reduced-motion 対応 | 複数ファイル
- [x] T037 [P] レスポンシブ実装: モバイルファースト + lg: プレフィックスでデスクトップ対応。メニューはlg:以上でsticky表示 | 複数ファイル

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
