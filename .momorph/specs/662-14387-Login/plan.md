# Implementation Plan: Login

**Frame**: `662-14387-Login`
**Date**: 2026-03-05
**Spec**: `specs/662-14387-Login/spec.md`

---

## Summary

SAA 2025 の Google OAuth ログイン画面を実装する。Supabase Auth の PKCE フローを使用し、クライアントサイドで `signInWithOAuth` を呼び出して Google にリダイレクト、`/auth/callback` Route Handler でセッション交換を行う。ログインページは Server Component をベースとし、ボタンのインタラクション部分のみ Client Component として切り出す。ミドルウェアでセッションリフレッシュと未認証リダイレクトを処理する。

---

## Technical Context

**Language/Framework**: TypeScript 5.x (strict) / Next.js 15.x (App Router)
**Primary Dependencies**: React 19.x, Tailwind CSS 4.x, @supabase/ssr, @supabase/supabase-js
**Database**: N/A（Supabase Auth が管理）
**Testing**: Vitest + @testing-library/react（新規セットアップ）
**State Management**: React useState（ローカル状態のみ）
**API Style**: Next.js Route Handlers

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions（名前付き export、Server Component デフォルト、`@/` エイリアス）
- [x] Uses approved libraries and patterns（Supabase Auth、Tailwind CSS、App Router）
- [x] Adheres to folder structure guidelines（`(auth)` ルートグループ、`components/login/`）
- [x] Meets security requirements（PKCE フロー、HttpOnly Cookie、オープンリダイレクト防止）
- [x] Follows testing standards（TDD、ユニット + 統合テスト、80% カバレッジ目標）

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| Vitest 新規追加 | テストフレームワークが未セットアップのため必須。Constitution II 原則「テストファースト」遵守に必要 | Jest（Next.js 15 + React 19 との互換性で Vitest が優位） |
| Montserrat フォント追加 | Figma デザイン指定のフォント。既存の Geist フォントでは代替不可 | Geist（デザイン仕様に合致しない） |
| 背景画像に CSS background 使用 | フルスクリーンカバー用途。Constitution IV の `next/image` 推奨に対する例外 | next/image（object-fit: cover でフルスクリーン背景には不適切） |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based（`src/components/login/` 配下に機能コンポーネントを配置）
- **Styling Strategy**: Tailwind CSS v4 ユーティリティクラス直接指定（`bg-[#hex]` 記法）、**モバイルファースト**（Constitution IV 準拠）
- **Data Fetching**: Server Component でセッション確認 → 認証済みなら `redirect('/')`
- **Server / Client 分離**:
  - `page.tsx`（Server Component）: セッション確認、URL パラメータ取得（`searchParams` は Next.js 15 で Promise のため `await` が必要）、レイアウト構築
  - `LoginButton`（Client Component）: `signInWithOAuth` 呼び出し、ローディング状態管理。props として `redirectTo` と `error` を受け取る
  - `LanguageSelector`（Client Component）: ドロップダウン開閉状態管理
  - `Header`, `Footer`（Server Component）: 静的表示のみ
- **ARIA 属性**: Phase 2/3 のコンポーネント実装時に同時実装（Phase 4 に先送りしない）

### Backend Approach

- **API Design**: `/auth/callback` Route Handler（GET）— Supabase `exchangeCodeForSession` でコード交換
- **Validation**: `redirectTo` パラメータのサーバーサイドバリデーション（`/` で始まる内部パスのみ許可）
- **Session Management**: Supabase SSR の `createServerClient` で HttpOnly Cookie 管理
- **本番環境対応**: Cloudflare Workers のリバースプロキシ環境を考慮し、`x-forwarded-host` ヘッダーでリダイレクト先 origin を解決する

### `redirectTo` データフロー（End-to-End）

```
1. [Middleware] 未認証ユーザーが保護ページ `/some-page` にアクセス
   → `/login?redirectTo=%2Fsome-page` にリダイレクト

2. [Login Page - Server Component] `searchParams` から `redirectTo` を取得
   → `validateRedirect(redirectTo)` でバリデーション
   → `<LoginButton redirectTo={validatedRedirectTo} />` に props として渡す

3. [LoginButton - Client Component] ボタンクリック時:
   → `supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`
        }
      })`
   → Google OAuth 画面にリダイレクト

4. [Google] 認証成功 → Supabase Auth にコールバック
   → Supabase が `/auth/callback?code=xxx&next=%2Fsome-page` にリダイレクト

5. [Callback Route Handler] `code` と `next` を取得
   → `exchangeCodeForSession(code)` でセッション作成
   → `validateRedirect(next)` でバリデーション
   → 成功: `next` にリダイレクト（デフォルト: `/`）
   → 失敗: `/login?error=...&error_description=...` にリダイレクト
```

### Integration Points

- **Existing Services**: `src/libs/supabase/` のクライアント（client.ts, server.ts, middleware.ts）を活用
- **Shared Components**: なし（最初の画面のため、今後の共有コンポーネントの基盤を構築）
- **API Contracts**: Supabase Auth API（外部サービス）

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/662-14387-Login/
├── spec.md              # Feature specification
├── design-style.md      # Design style document
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### Source Code (affected areas)

```text
src/
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx                # ログインページ（Server Component）
│   ├── auth/
│   │   └── callback/
│   │       └── route.ts                # OAuth コールバック Route Handler
│   ├── layout.tsx                      # ルートレイアウト（フォント変更）
│   └── globals.css                     # Tailwind CSS カスタムテーマ更新
├── components/
│   └── login/
│       ├── login-button.tsx            # Google ログインボタン（Client Component）
│       ├── language-selector.tsx       # 言語セレクター（Client Component）
│       ├── header.tsx                  # ヘッダー（Server Component）
│       └── footer.tsx                  # フッター（Server Component）
├── libs/
│   └── supabase/
│       ├── client.ts                   # 既存（変更なし）
│       ├── server.ts                   # 既存（変更なし）
│       └── middleware.ts               # 既存（変更なし）
├── middleware.ts                       # ルートミドルウェア（新規）
└── utils/
    └── validate-redirect.ts            # リダイレクト URL バリデーション

# テスト（テストファイルは対象ファイルと同階層に co-locate）
src/
├── app/
│   └── auth/
│       └── callback/
│           └── route.test.ts           # Callback Route Handler テスト
├── components/
│   └── login/
│       ├── login-button.test.tsx       # LoginButton テスト
│       └── language-selector.test.tsx  # LanguageSelector テスト
├── middleware.test.ts                  # ルートミドルウェアテスト（認証リダイレクト・セッションリフレッシュ）
└── utils/
    └── validate-redirect.test.ts       # バリデーションユーティリティテスト

# 設定
vitest.config.ts                        # Vitest 設定ファイル

public/
├── images/
│   ├── keyvisual.webp                  # 背景アートワーク
│   └── root-further-logo.svg          # ROOT FURTHER ロゴ
├── icons/
│   ├── logo.svg                        # SAA 2025 ロゴ
│   ├── google.svg                      # Google アイコン
│   ├── flag-vn.svg                     # ベトナム国旗
│   └── chevron-down.svg               # ドロップダウン矢印
```

### Modified Files

| File | Changes |
|------|---------|
| `src/app/layout.tsx` | Geist → Montserrat / Montserrat Alternates フォント（`next/font/google` の `Montserrat` / `Montserrat_Alternates`）、CSS 変数 `--font-montserrat` / `--font-montserrat-alternates` 定義、メタデータ更新（title: "SAA 2025 - Login"） |
| `src/app/globals.css` | Tailwind v4 `@theme inline` ブロックに `--font-montserrat` / `--font-montserrat-alternates` を登録。既存のダークモード CSS 変数は維持 |
| `package.json` | devDependencies に Vitest 関連パッケージ追加、`scripts.test` に `vitest run` 追加 |

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| vitest | latest | テストフレームワーク |
| @testing-library/react | latest | React コンポーネントテスト |
| @testing-library/jest-dom | latest | DOM マッチャー |
| @vitejs/plugin-react | latest | Vitest の React サポート |
| jsdom | latest | テスト環境の DOM |

---

## Implementation Strategy

### Phase 0: Asset Preparation

- Figma から `get_media_files` ツールでメディアファイルをダウンロード
- `public/images/` と `public/icons/` にアセットを配置
- ファイル名を規約に従ってリネーム

### Phase 1: Setup & Foundation

- テストフレームワーク（Vitest）のセットアップ
  - `vitest.config.ts` 作成（`@vitejs/plugin-react`, `jsdom` 環境、`@/` パスエイリアス設定）
  - `package.json` に `test` / `test:watch` スクリプト追加
- ルートレイアウトのフォント変更（Geist → Montserrat / Montserrat Alternates）
  - `next/font/google` から `Montserrat` / `Montserrat_Alternates` をインポート
  - CSS 変数 `--font-montserrat` / `--font-montserrat-alternates` を定義
- `globals.css` の Tailwind v4 `@theme inline` ブロック更新
  - `--font-montserrat` / `--font-montserrat-alternates` をテーマに登録
  - 既存の `--font-sans` / `--font-mono` 定義を Montserrat に更新
- `src/utils/validate-redirect.ts` の作成（リダイレクト URL バリデーション）
  - `src/utils/validate-redirect.test.ts` テストを先に作成（TDD: Red → Green）
  - `/` で始まる内部パスのみ許可
  - プロトコル付き URL（`http://`, `//` 等）を拒否
  - 最大 255 文字制限
  - デフォルト値: `/`
- `src/middleware.ts` の作成（ルートミドルウェア）
  - `src/middleware.test.ts` テストを先に作成（TDD）
  - 既存の `src/libs/supabase/middleware.ts` の `createClient(request)` を使用
  - セッションリフレッシュ: `supabase.auth.getUser()` を呼び出してトークンを更新
  - 認証チェック: 保護ルートへの未認証アクセスを検出し `/login?redirectTo=...` にリダイレクト
  - 認証済みユーザーの `/login` アクセスを `/` にリダイレクト（FR-007 / US3）
  - `config.matcher`: `/((?!_next/static|_next/image|favicon.ico|auth/callback|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)` — 静的ファイルとコールバックルートを除外

### Phase 2: User Story 1 - Google OAuth ログイン（P1 MVP）

**全コンポーネントをモバイルファーストで実装**（Constitution IV 準拠）。ARIA 属性はコンポーネント実装と同時に含める。

- `/auth/callback` Route Handler 実装
  - `src/app/auth/callback/route.test.ts` テストを先に作成（TDD）
  - `searchParams` から `code` と `next` を取得
  - `createClient()` で Supabase サーバークライアント作成
  - `exchangeCodeForSession(code)` でセッション交換
  - 成功時: `validateRedirect(next)` で検証 → リダイレクト
  - 失敗時: `/login?error=auth_error&error_description=...` にリダイレクト
  - `x-forwarded-host` ヘッダーで本番環境の origin を解決
- ログインページ（`(auth)/login/page.tsx`）の Server Component 実装
  - `searchParams`（Next.js 15 では Promise）を `await` して `redirectTo`, `error`, `error_description` を取得
  - `validateRedirect(redirectTo)` でサーバーサイドバリデーション
  - `<LoginButton redirectTo={validatedRedirectTo} error={error} errorDescription={errorDescription} />` に props 渡し
- `LoginButton` Client Component 実装（`"use client"`）
  - `src/components/login/login-button.test.tsx` テストを先に作成（TDD）
  - `signInWithOAuth({ provider: 'google', options: { redirectTo: \`${origin}/auth/callback?next=${encodeURIComponent(redirectTo)}\` } })` 呼び出し
  - `isLoading` state でボタン disabled + スピナー表示（FR-005）
  - props の `error` / `errorDescription` をエラーメッセージとして表示（FR-006）
  - 次のログイン試行時にエラーをクリア
  - ARIA: `aria-label="Google アカウントでログイン"`, `aria-busy={isLoading}`, `aria-disabled={isLoading}`
  - エラーメッセージに `role="alert"`
- `Header` コンポーネント実装（Server Component）
  - ロゴ + LanguageSelector を children として描画
  - Phase 2 では LanguageSelector を**静的表示のみ**（VN ラベル + 国旗 + 矢印の見た目のみ、クリックハンドラなし）で実装。Phase 3 でドロップダウンインタラクションを追加
  - レスポンシブ: mobile `px-4` → tablet `sm:px-12` → desktop `lg:px-36`
- `Footer` コンポーネント実装（Server Component）
  - 著作権テキスト、レスポンシブパディング
- 背景画像 + グラデーションオーバーレイ実装（CSS background、レスポンシブ対応）

### Phase 3: User Story 2 - 言語切替（P2）

- `src/components/login/language-selector.test.tsx` テストを先に作成（TDD）
- `LanguageSelector` Client Component 実装（`"use client"`）
  - ドロップダウン開閉（FR-008）
  - キーボードナビゲーション（Escape で閉じる）
  - 外側クリックで閉じる（`useEffect` + `document.addEventListener`）
  - ARIA: `aria-expanded={isOpen}`, `aria-haspopup="listbox"`
  - フォーカスリング: `focus:outline-2 focus:outline-white/50 focus:outline-offset-2`
- UI のみ実装（i18n インフラは Out of Scope）

### Phase 4: Polish

- アニメーション / トランジション（design-style.md の Animation & Transitions テーブル参照）
  - ボタンホバー: `transition-colors duration-150 ease-in-out`
  - ドロップダウン矢印回転: `transition-transform duration-150`
  - ローディングスピナー: `animate-spin`
- クロスブラウザ検証
- パフォーマンス確認（Lighthouse）

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Cloudflare Workers で `cookies()` API の制約 | Medium | High | Supabase SSR の既存 middleware.ts パターンを踏襲。`createServerClient` が Cloudflare 対応済み |
| Vitest と Next.js 15 の互換性 | Low | Medium | `@vitejs/plugin-react` + `jsdom` 環境で安定動作確認済み。RSC のテストは統合テストで対応 |
| Google OAuth のローカル開発設定 | Low | Low | `supabase/config.toml` で Google OAuth 有効化済み。`.env.example` に設定テンプレートあり |

### Estimated Complexity

- **Frontend**: Medium（コンポーネント数は少ないが、レスポンシブ + アクセシビリティが必要）
- **Backend**: Low（Route Handler 1 つ + ミドルウェア更新のみ）
- **Testing**: Medium（テストフレームワーク新規セットアップ + TDD）

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: LoginButton → Supabase Auth、LanguageSelector のドロップダウン制御
- [x] **External dependencies**: Supabase Auth（モック）、Google OAuth（モック）
- [ ] **Data layer**: N/A（Supabase Auth が管理）
- [x] **User workflows**: ログインフロー全体（ボタンクリック → OAuth → コールバック → リダイレクト）

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | ログインボタンクリック → OAuth 開始、エラー表示、ローディング状態 |
| Service ↔ Service | Yes | Supabase Auth exchangeCodeForSession |
| App ↔ External API | Yes | Google OAuth リダイレクト（モック） |
| App ↔ Data Layer | No | - |
| Cross-platform | Yes | レスポンシブ表示（モバイル / タブレット / デスクトップ） |

### Test Environment

- **Environment type**: Local（jsdom）
- **Test data strategy**: モックデータ（Supabase クライアントをモック）
- **Isolation approach**: 各テスト独立実行、モックリセット

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase Auth Client | Mock | テストの独立性・速度確保。`signInWithOAuth`, `exchangeCodeForSession` をモック |
| Next.js Router | Mock | `redirect()`, `useRouter()`, `useSearchParams()` をモック |
| Cookie Store | Mock | サーバーサイドの `cookies()` をモック |

### Test Scenarios Outline

1. **Happy Path**
   - [x] ログインボタンクリックで `signInWithOAuth` が呼び出される
   - [x] コールバック成功時にセッション作成・リダイレクト
   - [x] `redirectTo` パラメータによるリダイレクトバック
   - [x] 認証済みユーザーがログインページアクセス時にリダイレクト

2. **Error Handling**
   - [x] OAuth エラー時にエラーメッセージ表示
   - [x] コールバックで `code` パラメータなしの場合のエラーハンドリング
   - [x] `exchangeCodeForSession` 失敗時のエラーリダイレクト

3. **Edge Cases**
   - [x] `redirectTo` に外部 URL 指定時の拒否（オープンリダイレクト防止）
   - [x] ローディング中の二重クリック防止
   - [x] `redirectTo` バリデーション（`/` 開始、最大255文字、プロトコルなし）

### Tooling & Framework

- **Test framework**: Vitest
- **Supporting tools**: @testing-library/react, jsdom
- **CI integration**: `vitest run` をスクリプトに追加

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| ユーティリティ関数（validate-redirect） | 100% | High |
| Client Components（LoginButton, LanguageSelector） | 80%+ | High |
| Route Handler（/auth/callback） | 90%+ | High |
| Middleware（認証リダイレクト・セッションリフレッシュ） | 90%+ | High |
| Server Components（page, Header, Footer） | 70%+ | Medium |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved by stakeholders
- [x] `design-style.md` reviewed（3 回のレビュー完了）
- [ ] API contracts defined — N/A（Supabase Auth 外部 API）
- [ ] Database migrations planned — N/A

### External Dependencies

- Supabase Auth（Google OAuth プロバイダー）— `supabase/config.toml` で有効化済み
- Google Cloud Console — OAuth クライアント ID/Secret（`.env.example` にテンプレートあり）
- Google Fonts — Montserrat、Montserrat Alternates

### Deployment Prerequisites

- 本番 Supabase ダッシュボードの Auth > URL Configuration で、本番ドメインの `/auth/callback` を Redirect URLs に追加すること（ローカルは `supabase/config.toml` の `additional_redirect_urls` で設定済み）

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order

---

## Notes

- **Server/Client 分離の方針**: ページ全体を `"use client"` にしない。Server Component（page.tsx）でセッション確認と URL パラメータ取得を行い、Client Component（LoginButton）にプロパティとして渡す。これにより初回ロードのパフォーマンスが向上し、セキュリティも強化される。
- **ミドルウェアの実装パターン**: 既存の `src/libs/supabase/middleware.ts` は `createClient(request)` を export し `{ supabase, supabaseResponse }` を返す。ルートの `src/middleware.ts` はこれを import して `supabase.auth.getUser()` を呼び出し、セッションリフレッシュと認証チェックを行う。最終的に `supabaseResponse` を返すことで Cookie が正しく更新される。
- **フォント管理**: `next/font/google` の `Montserrat` と `Montserrat_Alternates` を使用。CSS 変数として `--font-montserrat` と `--font-montserrat-alternates` を `<html>` タグの className に設定。Tailwind v4 の `@theme inline` ブロックで `--font-montserrat: var(--font-montserrat)` として登録し、`font-montserrat` / `font-montserrat-alternates` クラスで参照する。
- **アセット取得**: Figma の `get_media_files` ツールで SVG/PNG をダウンロードし、`public/` に配置。背景画像は WebP 形式に変換してファイルサイズを最適化する。
- **Next.js 15 の searchParams**: App Router の Server Component で `searchParams` は Promise として提供される。`const { redirectTo, error } = await searchParams` のように `await` が必要。
- **モバイルファースト**: Constitution IV に従い、全コンポーネントをモバイルサイズから実装し、`sm:` / `lg:` プレフィックスで拡張。Phase 2/3 でレスポンシブスタイルを同時に実装する（Phase 4 に先送りしない）。
- **Supabase クライアントの import 先**: `client.ts` と `server.ts` は共に `createClient` を export する。コンポーネント別の使い分け:
  - `LoginButton`（Client Component）: `import { createClient } from '@/libs/supabase/client'`
  - `page.tsx`（Server Component）: `import { createClient } from '@/libs/supabase/server'`
  - `/auth/callback` Route Handler: `import { createClient } from '@/libs/supabase/server'`
  - `middleware.ts`: `import { createClient } from '@/libs/supabase/middleware'`（既存パターン）
