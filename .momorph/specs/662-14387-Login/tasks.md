# Tasks: Login

**Frame**: `662-14387-Login`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3)
- **|**: File path affected by this task

---

## Phase 1: Setup

**Purpose**: プロジェクト初期設定。アセット取得とテストフレームワークのセットアップ

- [x] T001 Figma からメディアファイルをダウンロードし `public/` に配置。以下のファイルを取得すること: | public/images/, public/icons/
  - `get_media_files(fileKey: "9ypp4enmFmdK3YAFJLIu6C", frameId: "662:14387")` で5件のメディアを取得:
    - `MM_MEDIA_Logo` (nodeId: `I662:14391;178:1033;178:1030`, PNG) → `public/icons/logo.png`
    - `MM_MEDIA_VN` (nodeId: `I662:14391;186:1696;186:1821;186:1709`, SVG) → `public/icons/flag-vn.svg`
    - `MM_MEDIA_Down` (nodeId: `I662:14391;186:1696;186:1821;186:1441`, SVG) → `public/icons/chevron-down.svg`
    - `MM_MEDIA_Root Further Logo` (nodeId: `2939:9548`, PNG) → `public/images/root-further-logo.png`
    - `MM_MEDIA_Google` (nodeId: `I662:14426;186:1766`, SVG) → `public/icons/google.svg`
  - `get_figma_image(fileKey: "9ypp4enmFmdK3YAFJLIu6C", nodeIds: ["662:14388"], scale: 2)` で背景キービジュアル画像を取得 → `public/images/keyvisual.webp` に保存（WebP変換推奨）
  - ディレクトリ作成: `mkdir -p public/images public/icons`
- [x] T002 [P] Vitest + テストライブラリの devDependencies 追加（vitest, @testing-library/react, @testing-library/jest-dom, @vitejs/plugin-react, jsdom）。`test` / `test:watch` スクリプト追加 | package.json
- [x] T003 [P] Vitest 設定ファイル作成（@vitejs/plugin-react, jsdom 環境, `@/` パスエイリアス, setupFiles に jest-dom） | vitest.config.ts

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: 全ユーザーストーリーの前提となるインフラ。フォント変更、バリデーションユーティリティ、認証ミドルウェア

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 [P] ルートレイアウトのフォント変更: Geist → Montserrat / Montserrat Alternates（`next/font/google`）。CSS 変数 `--font-montserrat` / `--font-montserrat-alternates` を `<html>` className に設定。メタデータ title を "SAA 2025" に更新 | src/app/layout.tsx
- [x] T005 [P] Tailwind CSS v4 の `@theme inline` ブロックに `--font-montserrat` / `--font-montserrat-alternates` を登録。既存の `--font-sans` を Montserrat に更新 | src/app/globals.css
- [x] T006 [P] **TDD Red**: リダイレクト URL バリデーションのユニットテスト作成。テストケース: `/` 開始パス許可、外部 URL 拒否（`http://`, `//`, `javascript:`）、255 文字制限、空/undefined 時のデフォルト `/` | src/utils/validate-redirect.test.ts
- [x] T007 **TDD Green**: `validateRedirect()` 関数実装。`/` 開始内部パスのみ許可、プロトコル付き URL 拒否、最大 255 文字、デフォルト `/` 返却 | src/utils/validate-redirect.ts
- [x] T008 [P] **TDD Red**: ルートミドルウェアのテスト作成。テストケース: セッションリフレッシュ呼び出し、未認証→ `/login?redirectTo=...` リダイレクト、認証済み `/login` アクセス→ `/` リダイレクト、静的ファイル除外、`supabaseResponse` 返却 | src/middleware.test.ts
- [x] T009 **TDD Green**: ルートミドルウェア実装。`libs/supabase/middleware.ts` の `createClient(request)` を使用。`supabase.auth.getUser()` でセッションリフレッシュ。保護ルート未認証→ `/login?redirectTo=...`、認証済み `/login` → `/` リダイレクト。`config.matcher` で静的ファイル・callback 除外 | src/middleware.ts

**Checkpoint**: Foundation 完了 — フォント適用済み、バリデーション・ミドルウェア動作確認。ユーザーストーリー実装開始可能

---

## Phase 3: User Story 1 - Google アカウントでログイン (Priority: P1) 🎯 MVP

**Goal**: ユーザーが Google アカウントで SAA 2025 にログインし、認証成功後にリダイレクトされる

**Independent Test**: ログインページにアクセス → 「LOGIN With Google」ボタンクリック → Google OAuth フロー完了 → アプリケーションにリダイレクト

**全コンポーネントをモバイルファーストで実装**（Constitution IV 準拠）。ARIA 属性はコンポーネント実装と同時に含める。

### Backend (US1)

- [x] T010 [P] [US1] **TDD Red**: OAuth コールバック Route Handler のテスト作成。テストケース: `code` パラメータで `exchangeCodeForSession` 呼び出し、成功時 `next` パラメータへリダイレクト、`next` 未指定時 `/` リダイレクト、`code` なしエラー、交換失敗時 `/login?error=...` リダイレクト、`x-forwarded-host` での origin 解決 | src/app/auth/callback/route.test.ts
- [x] T011 [US1] **TDD Green**: OAuth コールバック Route Handler 実装。`searchParams` から `code` / `next` 取得、`createClient()` でサーバークライアント作成、`exchangeCodeForSession(code)` 実行、`validateRedirect(next)` で検証、成功→リダイレクト / 失敗→ `/login?error=auth_error&error_description=...` | src/app/auth/callback/route.ts

### Frontend (US1)

- [x] T012 [P] [US1] **TDD Red**: LoginButton コンポーネントのテスト作成。テストケース: ボタン表示・クリックで `signInWithOAuth` 呼び出し、`redirectTo` が callback URL に含まれる、クリック後 `isLoading` で disabled、`error` props でエラーメッセージ表示、次のクリックでエラークリア、ARIA 属性（`aria-label`, `aria-busy`, `aria-disabled`）、エラー `role="alert"` | src/components/login/login-button.test.tsx
- [x] T013 [P] [US1] Header コンポーネント作成（Server Component）。ロゴ（`/icons/logo.png` 52x48px）+ 静的 LanguageSelector（国旗 `/icons/flag-vn.svg` + "VN" テキスト + 矢印 `/icons/chevron-down.svg`、見た目のみ、クリックハンドラなし）。レスポンシブ: mobile `px-4` → tablet `sm:px-12` → desktop `lg:px-36`。`fixed top-0 w-full h-20 z-50 bg-[#0B0F12]/80` | src/components/login/header.tsx
- [x] T014 [P] [US1] Footer コンポーネント作成（Server Component）。著作権テキスト「Bản quyền thuộc về Sun* © 2025」。`border-t border-[#2E3940]`、Montserrat Alternates 16px/24px bold white center。レスポンシブパディング: mobile `px-4 py-6` → tablet `sm:px-12 sm:py-8` → desktop `lg:px-[90px] lg:py-10` | src/components/login/footer.tsx
- [x] T015 [US1] **TDD Green**: LoginButton Client Component 実装（`"use client"`）。`signInWithOAuth({ provider: 'google', options: { redirectTo: \`${origin}/auth/callback?next=${encodeURIComponent(redirectTo)}\` } })`。`isLoading` state で disabled + スピナー。props `error` / `errorDescription` でエラー表示。次のクリックでエラークリア。Google アイコン（`/icons/google.svg` 24x24px）+ テキスト + ARIA 属性 | src/components/login/login-button.tsx
- [x] T016 [US1] ログインページ作成（Server Component）。`await searchParams` で `redirectTo` / `error` / `error_description` 取得。`validateRedirect(redirectTo)` でサーバーサイドバリデーション。セッション確認→認証済みなら `redirect('/')`。背景画像（`/images/keyvisual.webp` を CSS `background: url(...) center/cover no-repeat`）+ 左グラデーション（`linear-gradient(90deg, #00101A 0%, #00101A 25.41%, transparent 100%)`）+ 下グラデーション（`linear-gradient(0deg, #00101A 22.48%, transparent 51.74%)`）+ Header + ヒーローセクション（ROOT FURTHER ロゴ `/images/root-further-logo.png` 451x200px + 説明テキスト + LoginButton）+ Footer。モバイルファースト responsive layout | src/app/(auth)/login/page.tsx

**Checkpoint**: US1 完了 — Google OAuth ログイン、セッション作成、リダイレクトバック、エラー表示が動作確認可能

---

## Phase 4: User Story 2 - 言語切替 (Priority: P2)

**Goal**: ヘッダーの言語セレクターをクリックしてドロップダウンが表示され、言語を切り替えられる（UI のみ、i18n インフラは Out of Scope）

**Independent Test**: ヘッダーの「VN」ボタンクリック → ドロップダウン表示 → 言語選択 → ドロップダウン閉じる / 外側クリック・Escape で閉じる

### Frontend (US2)

- [x] T017 [US2] **TDD Red**: LanguageSelector コンポーネントのテスト作成。テストケース: デフォルト閉じ状態、クリックでドロップダウン表示・矢印回転、言語選択でドロップダウン閉じる、外側クリックで閉じる、Escape キーで閉じる、ARIA（`aria-expanded`, `aria-haspopup="listbox"`）、フォーカスリング表示 | src/components/login/language-selector.test.tsx
- [x] T018 [US2] **TDD Green**: LanguageSelector Client Component 実装（`"use client"`）。`isOpen` state でドロップダウン開閉。`useEffect` + `document.addEventListener` で外側クリック検出。Escape キーハンドラ。矢印 `transition-transform duration-150` 回転。ARIA 属性。hover `bg-white/10`。フォーカスリング `focus:outline-2 focus:outline-white/50 focus:outline-offset-2` | src/components/login/language-selector.tsx
- [x] T019 [US2] Header コンポーネント更新: 静的 LanguageSelector プレースホルダーをインタラクティブな LanguageSelector Client Component に差し替え | src/components/login/header.tsx

**Checkpoint**: US1 + US2 完了 — ログイン機能 + 言語セレクター UI 動作確認可能

---

## Phase 5: User Story 3 - 認証済みユーザーのリダイレクト (Priority: P3)

**Goal**: 認証済みユーザーがログインページにアクセスした場合、自動的にホームページ `/` にリダイレクトされる

**Independent Test**: 認証済み状態でログインページ URL に直接アクセス → ホームページ `/` にリダイレクト確認

**Note**: US3 の実装は Phase 2 Foundation で完了済み:
- **T009** `src/middleware.ts`: 認証済みユーザーの `/login` → `/` リダイレクト（1次防御）
- **T016** `src/app/(auth)/login/page.tsx`: Server Component でセッション確認→ `redirect('/')`（2次防御、defense-in-depth）

追加実装タスクなし。Phase 2 の T008/T009 テストで US3 シナリオはカバー済み。

**Checkpoint**: 全ユーザーストーリー（US1 + US2 + US3）完了

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: アニメーション・トランジション追加、品質確認

- [x] T020 [P] design-style.md の Animation & Transitions テーブルに基づくアニメーション追加（Phase 3/4 実装時に同時対応済み）: ボタンホバー `transition-colors duration-150 ease-in-out`、ドロップダウン矢印回転 `transition-transform duration-150`、ローディングスピナー `animate-spin`、disabled toggle `transition-opacity duration-200` | src/components/login/login-button.tsx, src/components/login/language-selector.tsx
- [ ] T021 [P] クロスブラウザ検証（Chrome, Firefox, Safari）。レスポンシブ確認（mobile < 640px, tablet 640-1023px, desktop >= 1024px） | -
- [ ] T022 Lighthouse パフォーマンス監査。背景画像 WebP 最適化確認、フォント読み込み最適化確認 | -

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1: Setup ──────────────────────────┐
  T001 (assets)                           │
  T002 [P] (vitest install)               ├─→ Phase 2: Foundation
  T003 [P] (vitest config)                │
                                          │
Phase 2: Foundation ─────────────────────┐│
  T004 [P] (fonts) ──────────────┐       ││
  T005 [P] (globals.css) ────────┤       ││
  T006 [P] (validate test) ──→ T007     ├─→ Phase 3: US1 (P1 MVP)
  T008 [P] (middleware test) ──→ T009    │   Phase 4: US2 (P2)
                                          │   Phase 5: US3 (covered)
                                          │
Phase 3: US1 ────────────────────────────┐│
  T010 [P] (callback test) ──→ T011      ││
  T012 [P] (button test) ──────→ T015    ├─→ Phase 6: Polish
  T013 [P] (header) ─────────┐           ││
  T014 [P] (footer) ─────────┤           ││
                              └──→ T016   ││
                                          ││
Phase 4: US2 ────────────────────────────┤│
  T017 (selector test) ──→ T018 ──→ T019 ││
                                          ││
Phase 6: Polish ──────────────────────────┘│
  T020 [P], T021 [P], T022                 │
```

### Within Each User Story

- テスト（TDD Red）を先に作成し、**テストが失敗することを確認**してから実装（TDD Green）に入る
- Server Component（Header, Footer）はテストなしで並行作成可能
- ページコンポーネント（page.tsx）は全子コンポーネント完了後に作成
- ストーリー完了チェックポイントで動作確認後、次のストーリーに進む

### Parallel Opportunities

**Phase 2 内**:
- T004 (layout.tsx) と T005 (globals.css) と T006 (validate test) と T008 (middleware test) は全て並行実行可能

**Phase 3 内**:
- T010 (callback test) と T012 (button test) と T013 (header) と T014 (footer) は全て並行実行可能
- T011, T015 は各テストの Green フェーズとして直後に実行

**Phase 4 内**:
- T017 → T018 → T019 は順序依存（TDD サイクル + header 更新）

**Phase 6 内**:
- T020 (animations) と T021 (cross-browser) は並行実行可能

---

## Implementation Strategy

### MVP First (Recommended)

1. Phase 1 + Phase 2 完了（Setup + Foundation）
2. Phase 3 完了（US1: Google OAuth ログイン）
3. **STOP and VALIDATE**: ログインフロー全体を手動テスト
4. デプロイ可能状態

### Incremental Delivery

1. Setup + Foundation → テスト実行確認
2. US1（Google OAuth）→ テスト → デプロイ
3. US2（言語切替 UI）→ テスト → デプロイ
4. US3 は Phase 2 で実装済み（追加作業なし）
5. Polish → 最終確認 → デプロイ

---

## Notes

- **TDD 必須**（Constitution II）: 各テストファイルを実装ファイルより先に作成し、Red → Green → Refactor サイクルを厳守
- **モバイルファースト**（Constitution IV）: 全コンポーネントを mobile サイズから実装し、`sm:` / `lg:` で拡張
- **コミットタイミング**: 各タスク完了後または論理的なグループ単位でコミット
- **Supabase クライアント import**: LoginButton → `@/libs/supabase/client`、page.tsx / callback → `@/libs/supabase/server`、middleware → `@/libs/supabase/middleware`
- **US3 は独立フェーズ不要**: middleware（T009）と page.tsx（T016）で defense-in-depth 実装済み
- タスク完了時は `[x]` でチェック
