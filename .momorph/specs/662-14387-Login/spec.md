# Feature Specification: Login

**Frame ID**: `662:14387`
**Frame Name**: `Login`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-05
**Status**: Draft

---

## Overview

Sun Annual Awards 2025 (SAA 2025) の認証画面。ユーザーは Google アカウントを使用してワンクリックでログインする。画面はフルスクリーンのヒーロービジュアル（"ROOT FURTHER" キービジュアル）と Google ログインボタンで構成される。ヘッダーにはロゴと言語切替（VN）、フッターには著作権表示を配置する。

ログイン成功後、ユーザーはログイン前にアクセスしようとしていたページにリダイレクトされる。

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Google アカウントでログイン (Priority: P1)

ユーザーとして、Google アカウントを使って SAA 2025 にログインしたい。そうすることで、イベントのコンテンツを閲覧・参加できるようになる。

**Why this priority**: アプリケーションの全機能にアクセスするための唯一の認証手段であり、他の全機能の前提条件となるため最優先。

**Independent Test**: ログインページにアクセスし、「LOGIN With Google」ボタンをクリックして Google OAuth フローを完了し、アプリケーションにリダイレクトされることを確認する。

**Acceptance Scenarios**:

1. **Given** 未認証ユーザーがログインページにアクセスしている, **When** 「LOGIN With Google」ボタンをクリックする, **Then** Google OAuth 認証画面にリダイレクトされる
2. **Given** Google OAuth 認証が成功した, **When** コールバックが処理される, **Then** ユーザーセッションが作成され、アプリケーションのホームページ `/` にリダイレクトされる
3. **Given** ユーザーが特定のページにアクセスしようとして認証が必要だった, **When** Google OAuth 認証が成功した, **Then** 元のアクセス先ページにリダイレクトされる（リダイレクトバック機能）
4. **Given** Google OAuth 認証が失敗した（ユーザーがキャンセルまたはエラー）, **When** コールバックが処理される, **Then** ログインページに戻り、エラーメッセージが表示される

---

### User Story 2 - 言語切替 (Priority: P2)

ユーザーとして、表示言語を切り替えたい。そうすることで、自分の理解しやすい言語でコンテンツを閲覧できる。

**Why this priority**: ユーザビリティ向上に寄与するが、ログイン機能自体には影響しないため P2。

**Independent Test**: ヘッダーの言語セレクター（VN）をクリックし、ドロップダウンが表示され、言語を切り替えられることを確認する。

**Acceptance Scenarios**:

1. **Given** ログインページが表示されている, **When** 「VN」ボタンをクリックする, **Then** 言語選択ドロップダウンが表示され、矢印アイコンが180度回転する
2. **Given** ドロップダウンが表示されている, **When** 別の言語を選択する, **Then** ページの表示言語が切り替わり、ドロップダウンが閉じる
3. **Given** ドロップダウンが表示されている, **When** ドロップダウン外側をクリックまたは Escape キーを押す, **Then** ドロップダウンが閉じる

---

### User Story 3 - 認証済みユーザーのリダイレクト (Priority: P3)

認証済みユーザーとして、ログインページにアクセスした場合、自動的にホームページ `/` にリダイレクトされたい。再度ログインする必要がないようにするため。

**Why this priority**: UX 改善だが、基本機能には影響しないため P3。

**Independent Test**: 認証済み状態でログインページの URL に直接アクセスし、ホームページ `/` にリダイレクトされることを確認する。

**Acceptance Scenarios**:

1. **Given** 認証済みユーザーである, **When** ログインページの URL にアクセスする, **Then** ホームページ `/` に自動リダイレクトされる

---

### Edge Cases

- Google OAuth サービスがダウンしている場合、ログインボタン下部にエラーメッセージを赤文字で表示する
- ネットワークが不安定な場合、ボタンが二重クリックされても認証フローが重複しない（isLoading で制御）
- セッショントークンが無効な場合、ログインページに戻る
- リダイレクトバック URL が外部サイトの場合、オープンリダイレクト攻撃を防止する（内部パスのみ許可、`/` で始まるパスのみバリデーション）
- ブラウザのポップアップブロッカーが Google OAuth をブロックした場合の対応（Supabase はリダイレクト方式のため影響なし）
- 認証フロー中にユーザーがブラウザバックした場合、ログインページに正しく戻る
- 複数タブで同時にログインを試みた場合、セッションの競合が発生しない

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| A_Header | `662:14391` | ヘッダーバー。ロゴと言語セレクターを含む | - |
| A.1_Logo | `I662:14391;186:2166` | Sun Annual Awards 2025 ロゴ（左上） | インタラクションなし |
| A.2_Language | `I662:14391;186:1601` | 言語セレクター（VN + 国旗アイコン + ドロップダウン矢印） | クリックでドロップダウン表示 |
| B_Bia (Hero) | `662:14393` | ヒーローセクション。キービジュアル、説明テキスト、ログインボタン | - |
| B.1_Key Visual | `662:14395` | "ROOT FURTHER" ロゴ画像 | インタラクションなし |
| B.2_Content | `662:14753` | 説明テキスト2行 | インタラクションなし |
| B.3_Login Button | `662:14425` | 「LOGIN With Google」ボタン（Google アイコン付き） | クリックで Google OAuth 開始、ホバーでハイライト |
| C_Keyvisual | `662:14388` | フルスクリーン背景画像（アートワーク） | インタラクションなし |
| D_Footer | `662:14447` | フッター。著作権テキスト | インタラクションなし |

### Navigation Flow

- **From**: 任意の保護されたページ（未認証時にリダイレクト） / 直接アクセス
- **To**: ログイン前にアクセスしようとしていたページ（`redirectTo` パラメータ） / ホームページ `/`（デフォルト）
- **Triggers**:
  - 「LOGIN With Google」ボタンクリック → Google OAuth フロー → 成功時にリダイレクト
  - 言語セレクタークリック → ドロップダウン表示（linkedFrameId: `721:4942`）

### Visual Requirements

- レスポンシブ対応: モバイル（< 640px）、タブレット（640px - 1023px）、デスクトップ（≥ 1024px）
- 背景: フルスクリーンのキービジュアル画像 + ダークグラデーションオーバーレイ
- アニメーション: ボタンホバー時のハイライト効果
- 詳細なビジュアル仕様は `design-style.md` を参照

### エラー表示

- エラーメッセージはログインボタンの下部に表示する
- テキスト色: 赤系（例: #EF4444）、フォント: Montserrat 14px/20px
- 表示タイミング: OAuth コールバックでエラーが発生した場合（URL パラメータ `?error=...` で受け取り）
- 自動消去: 次のログイン試行時にクリア

### Accessibility Requirements

- **WCAG AA 準拠**: コントラスト比 4.5:1 以上（現在 AAA レベル達成済み）
- **キーボードナビゲーション**: Tab キーで Language Selector → Login Button の順にフォーカス移動
- **フォーカスインジケーター**: 全てのインタラクティブ要素に可視的なフォーカスリングを表示（`outline: 2px solid` + `outline-offset: 2px`）
- **スクリーンリーダー**: ログインボタンに `aria-label="Google アカウントでログイン"` を設定
- **ローディング状態**: ボタン disabled 時に `aria-busy="true"` と `aria-disabled="true"` を設定
- **言語セレクター**: `aria-expanded` 属性でドロップダウンの開閉状態を通知
- **フォーカス管理**: OAuth リダイレクト後のエラー時、エラーメッセージに `role="alert"` を設定し自動通知

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: システムは Supabase Auth の Google OAuth プロバイダーを使用してユーザーを認証しなければならない
- **FR-002**: 認証成功後、システムはユーザーセッションを作成し、サーバーサイドで管理しなければならない
- **FR-003**: ログイン前にアクセスしようとしていた URL をクエリパラメータ（例: `?redirectTo=/target-page`）で保持し、認証成功後にリダイレクトしなければならない
- **FR-004**: リダイレクト先 URL はアプリケーション内部のパスのみ許可し、外部 URL へのオープンリダイレクトを防止しなければならない
- **FR-005**: 認証処理中はボタンを disabled 状態にし、ローディングインジケーターを表示しなければならない
- **FR-006**: 認証エラー時はログインページに戻り、ユーザーにエラーメッセージを表示しなければならない
- **FR-007**: 認証済みユーザーがログインページにアクセスした場合、ホームページ `/` にリダイレクトしなければならない
- **FR-008**: ヘッダーの言語セレクターをクリックすると、言語選択ドロップダウンが表示されなければならない

### Technical Requirements

- **TR-001**: Google OAuth のコールバック処理は 3 秒以内に完了すること
- **TR-002**: 認証トークンは HttpOnly Cookie に格納し、XSS 攻撃から保護すること（Supabase SSR の `createServerClient` を使用）
- **TR-003**: PKCE (Proof Key for Code Exchange) フローを使用すること（Supabase Auth のデフォルト）
- **TR-004**: Cloudflare Workers 環境で動作すること（`getCloudflareContext()` 対応）
- **TR-005**: リダイレクトバック URL のバリデーションはサーバーサイドで行うこと

### Key Entities *(if feature involves data)*

- **User**: Supabase Auth が管理するユーザー情報（id, email, display_name, avatar_url, provider）
- **Session**: Supabase Auth が管理するセッション情報（access_token, refresh_token, expires_at）

---

## Data Requirements

### URL パラメータ

| Parameter | Type | Required | Validation | Purpose |
|-----------|------|----------|------------|---------|
| `redirectTo` | string | No | `/` で始まる内部パスのみ許可。外部 URL・プロトコル付き URL は拒否。最大255文字。デフォルト: `/` | ログイン後のリダイレクト先 |
| `error` | string | No | Supabase Auth エラーコードのみ受け入れ | OAuth エラーメッセージ表示用 |
| `error_description` | string | No | テキストのみ（HTML タグ不可） | エラーの詳細説明 |

### 表示フィールド

| Field | Source | Content |
|-------|--------|---------|
| ロゴ | 静的アセット | Sun Annual Awards 2025 ロゴ画像 |
| キービジュアル | 静的アセット | ROOT FURTHER ロゴ画像 |
| 説明テキスト | 静的 / i18n | "Bắt đầu hành trình của bạn cùng SAA 2025.\nĐăng nhập để khám phá!" |
| ボタンテキスト | 静的 / i18n | "LOGIN With Google" |
| 著作権 | 静的 / i18n | "Bản quyền thuộc về Sun* © 2025" |
| エラーメッセージ | URL パラメータ | OAuth エラー時のみ表示 |

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/auth/callback` | GET | Google OAuth コールバック処理。Supabase `exchangeCodeForSession` で認証コードをセッションに交換し、`redirectTo` パラメータの URL にリダイレクトする | New |

**Note**: OAuth フローの開始は Supabase クライアントの `signInWithOAuth({ provider: 'google' })` をクライアントサイドで呼び出す（サーバーエンドポイント不要）。Supabase が Google に直接リダイレクトし、コールバック URL に戻る。

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: ユーザーが「LOGIN With Google」ボタンクリックから認証完了・リダイレクトまで 5 秒以内に完了すること
- **SC-002**: 認証成功率が 95% 以上であること（Google サービス障害を除く）
- **SC-003**: リダイレクトバック機能が正しく動作し、ユーザーが元のアクセス先に到達できること

---

## Out of Scope

- メール・パスワードによるログイン（Google OAuth のみ）
- ユーザー登録フォーム（Google OAuth で自動作成）
- パスワードリセット機能
- 多要素認証（MFA）
- ユーザープロフィール編集
- 言語切替の完全実装（UI のみ、i18n インフラは別機能で対応）

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/API.yml`)
- [ ] Database design completed (`.momorph/database.sql`)
- [ ] Screen flow documented (`.momorph/SCREENFLOW.md`)

---

## State Management

### Local Component State

- `isLoading`: boolean - 認証処理中のローディング状態
- `error`: string | null - 認証エラーメッセージ
- `redirectTo`: string - ログイン後のリダイレクト先 URL（URL パラメータから取得）
- `isLanguageDropdownOpen`: boolean - 言語セレクタードロップダウンの開閉状態

### Global State Needs

- 認証状態（セッション情報）は Supabase Auth がサーバーサイドで管理
- クライアントサイドではミドルウェアで認証状態を検証

### Cache Requirements

- なし（ログインページは常に最新の状態を表示）

---

## Notes

- Supabase Auth の Google OAuth プロバイダーは既にプロジェクトで有効化済み（`package.json` に `@supabase/ssr` が含まれている）
- Cloudflare Workers 環境では Cookie ベースのセッション管理が必要（`@supabase/ssr` の `createServerClient` を使用）
- リダイレクトバック機能はミドルウェアで未認証ユーザーを検出した際に、元の URL をクエリパラメータとして付与する形で実装する
- 背景画像は next/image ではなく CSS background で実装する（フルスクリーンカバー用途のため）
- メディアファイル（ロゴ、アイコン等）は Figma から取得して `public/` に配置する
