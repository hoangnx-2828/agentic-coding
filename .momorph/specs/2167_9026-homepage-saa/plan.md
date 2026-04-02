# 実装計画: Homepage SAA

**Frame**: `2167:9026` - Homepage SAA
**Spec**: `spec.md` / `design-style.md` / `SCREENFLOW.md`
**作成日**: 2026-03-05
**レビュー日**: 2026-04-01

---

## 1. Constitution 準拠チェック

| 要件 | Constitution ルール | ステータス |
|---|---|---|
| TypeScript strict | `any` 禁止、strict モード | ✅ 準拠（tsconfig.json 設定済み） |
| Server Components | デフォルトで Server Component、クライアント状態が必要な場合のみ `"use client"` | ✅ 計画済み |
| テストファースト | TDD必須、80%カバレッジ | ✅ 基盤構築済み（vitest + @testing-library/react 設定済み） |
| セキュリティ | Supabase Auth + RLS、全エンドポイント認証チェック | ✅ middleware.ts で認証ガード実装済み |
| レスポンシブ | モバイルファースト、Tailwind CSS プレフィックス使用 | ✅ 準拠（breakpoints: sm/md/lg） |
| シンプリシティ | YAGNI原則、3回以上の重複で初めて抽象化 | ✅ 準拠 |
| ESLint | eslint-config-next 準拠 | ✅ 設定済み |
| インポート順序 | React/Next.js → 外部ライブラリ → 内部モジュール（`@/`）→ 型定義 | 📋 全ファイルで遵守 |
| コンポーネント export | named export 使用、default export はページのみ | 📋 全コンポーネントで遵守 |
| データフェッチ | Server Component で直接 Supabase クエリ、Client Component で hooks | ✅ 計画済み |
| エラーハンドリング | `error.tsx` + `not-found.tsx` 活用 | 📋 Phase 7 で対応 |
| Supabase 規約 | `createBrowserClient`/`createServerClient` 使用、RLS 設定 | ✅ `src/libs/supabase/` に設定済み |
| Cloudflare Workers | `getCloudflareContext()` 経由でバインディングアクセス | 📋 環境変数アクセス時に遵守 |
| パッケージマネージャ | Yarn 1.x | ✅ 設定済み（1.22.22） |

---

## 2. 既存資産の把握

### 2.1 既存コンポーネント（再利用・拡張対象）

| ファイル | 現状 | Homepage での扱い |
|---|---|---|
| `src/components/shared/header.tsx` | Client Component。ナビリンク3つ、言語ボタン、通知ベル、アバター実装済み。ただしドロップダウン機能なし、`sticky` 使用（spec は `fixed`）、design-style のスペーシングと差異あり | **拡張**: `fixed` に変更、ドロップダウン機能追加、デザイントークン適用、`header-client.tsx` 分離 |
| `src/components/shared/footer.tsx` | Client Component。ナビリンク4つ、ロゴ、著作権表示実装済み。フォントが `montserrat-alternates` 使用（spec は `montserrat`） | **修正**: フォント修正、デザイントークン適用、スペーシング微調整 |
| `src/components/icons/*.tsx` | arrow-right, notification, flag-vn, chevron-down, user-profile, target, diamond, license の8アイコン | **再利用**: 既存アイコンを優先使用。不足分のみ追加 |
| `src/components/awards/*.tsx` | award-image, award-menu, prize-value コンポーネント | **参考**: Awards Information ページ用。Homepage の award-card は別途新規作成 |
| `src/hooks/use-scroll-spy.ts` | スクロール位置追跡フック | **検討**: ナビリンク Selected 状態の判定に活用可能 |

### 2.2 既存データ・型定義

| ファイル | 内容 | Homepage での扱い |
|---|---|---|
| `src/data/award-categories.json` | 6つの賞カテゴリ（id, name, description, imageUrl, awardCount, prizeValues 等） | **再利用**: Homepage 賞カード表示のデータソースとして直接使用。`awards-data.ts` の新規作成は不要 |
| `src/data/kudos-promotion.json` | Kudos セクションデータ（title, subtitle, description, ctaLabel, ctaUrl, backgroundImageUrl） | **再利用**: Kudos セクションのデータソースとして直接使用 |
| `src/types/awards.ts` | `AwardCategory`, `KudosPromotion`, `PrizeValue` 型定義 | **拡張**: Homepage 固有の型（`Language`, `CountdownState`, `NavItem`）を `src/types/homepage.ts` に追加 |

### 2.3 既存基盤（変更不要）

| ファイル | 内容 |
|---|---|
| `src/middleware.ts` | 認証ミドルウェア（未認証→/login リダイレクト、認証済み→/login アクセス時 / リダイレクト）。**変更不要** — spec の認証要件を既に満たしている |
| `src/libs/supabase/` | client.ts, server.ts, middleware.ts — Supabase クライアント設定済み |
| `vitest.config.ts` | Vitest 設定済み（jsdom環境、@/ パスエイリアス、vitest.setup.ts） |
| `package.json` | vitest, @testing-library/react, @testing-library/jest-dom, jsdom 全てインストール済み |
| `src/app/layout.tsx` | Montserrat + Montserrat_Alternates フォント設定済み |
| `.env.development` / `.env.example` | Supabase + Google OAuth 設定済み |

---

## 3. アーキテクチャ決定

### 3.1 フロントエンド

**コンポーネント設計:**
- **Server Components（デフォルト）**: ページレイアウト、静的セクション（Root Further 説明、賞セクションヘッダー、フッター）
- **Client Components（必要時のみ）**: カウントダウンタイマー、ドロップダウンメニュー、ウィジェットボタン、通知パネル
- **共通レイアウト**: Header と Footer は `src/app/(dashboard)/layout.tsx` に配置（dashboard ルートグループ共通）

**状態管理:**
- ローカル状態: React `useState` / `useReducer`（ドロップダウン開閉、モーダル、カウントダウン）
- グローバル状態: URL クエリパラメータ（言語）、Supabase Auth（ユーザー情報）
- サーバー状態: Server Components での直接 Supabase クエリ（賞一覧、ユーザー情報）

**データフェッチ:**
- 賞カテゴリ一覧: Server Component で `src/data/award-categories.json` を直接 import（静的データ）
- ユーザー情報: Server Component で Supabase Auth セッション取得
- 通知状態: Client Component でポーリングまたは初回取得
- Kudos データ: Server Component で `src/data/kudos-promotion.json` を直接 import

**i18n 方式:**
- URL クエリパラメータ `?lang=vi|en` で管理
- 翻訳データは `src/utils/i18n/` に JSON 形式で格納
- Server Component で言語判定、翻訳テキストを props 経由で渡す
- デフォルト言語: `vi`（ベトナム語）

**フォント:**
- Montserrat: `next/font/google` で既に読み込み済み（`src/app/layout.tsx`）
- Digital Numbers: Google Fonts に無いため `next/font/local` で読み込み（`public/fonts/` に配置）

### 3.2 バックエンド（API）

**API設計:**
- Next.js Route Handlers（`src/app/api/`）を使用
- Supabase クエリを Server Component で直接実行するため、API ルートは最小限
- 通知関連のみ API Route Handler として実装（クライアントからのポーリング用）

**データベース:**
- 賞カテゴリは `src/data/award-categories.json` で静的管理（頻繁な更新なし）
- 通知テーブルは将来実装（Phase 1 ではモック対応）
- 初期段階では静的データで実装し、API 統合は後続フェーズで対応

### 3.3 認証フロー

```
ユーザーアクセス → middleware.ts（セッション確認）
  ├─ 認証済み → page.tsx（Homepage 表示）
  └─ 未認証 → /login にリダイレクト（redirectTo パラメータ付き）
```

- `src/middleware.ts` で全ルートの認証チェック **（実装済み・変更不要）**
- `/login` パスのみ認証不要として除外 **（実装済み）**
- Supabase `getUser()` でサーバーサイド認証確認 **（実装済み）**

---

## 4. プロジェクト構造

### 4.1 新規作成ファイル

| ファイル | 目的 |
|---|---|
| **型定義** | |
| `src/types/homepage.ts` | Homepage 固有型定義（Language, CountdownState, NavItem） |
| **i18n** | |
| `src/utils/i18n/vi.json` | ベトナム語翻訳データ |
| `src/utils/i18n/en.json` | 英語翻訳データ |
| `src/utils/i18n/index.ts` | i18n ヘルパー関数（getTranslations, getLanguageFromQuery） |
| **UIコンポーネント** | |
| `src/components/ui/button.tsx` | 汎用ボタン（Primary/Secondary/Text/Icon variants） |
| `src/components/ui/link-button.tsx` | ナビゲーションリンクボタン |
| `src/components/ui/dropdown.tsx` | 汎用ドロップダウンメニュー（Client Component） |
| **レイアウト** | |
| `src/components/layout/header-client.tsx` | ヘッダークライアント部分（ドロップダウン、通知） |
| `src/components/layout/nav-link.tsx` | ナビゲーションリンク（Normal/Hover/Selected状態） |
| `src/components/layout/profile-menu.tsx` | プロフィールドロップダウン（Client Component） |
| `src/components/layout/language-switcher.tsx` | 言語切替ドロップダウン（Client Component） |
| `src/components/layout/notification-bell.tsx` | 通知ベル + パネル（Client Component） |
| **ホームページ固有** | |
| `src/components/home/hero-section.tsx` | ヒーローセクション（Server Component シェル） |
| `src/components/home/countdown-timer.tsx` | カウントダウンタイマー（Client Component） |
| `src/components/home/event-info.tsx` | イベント情報（Server Component） |
| `src/components/home/cta-buttons.tsx` | CTAボタングループ（Server Component） |
| `src/components/home/root-further-section.tsx` | Root Further説明セクション（Server Component） |
| `src/components/home/awards-section.tsx` | 賞セクション全体（Server Component） |
| `src/components/home/award-card.tsx` | 賞カード単体（Server Component） |
| `src/components/home/kudos-section.tsx` | Sun* Kudosセクション（Server Component） |
| **共通ウィジェット** | |
| `src/components/widget/widget-button.tsx` | フローティングウィジェットボタン（Client Component） |
| `src/components/widget/kudo-modal.tsx` | Viết Kudosモーダル（Client Component、プレースホルダー） |
| **カスタムフック** | |
| `src/utils/countdown.ts` | カウントダウン計算ロジック |
| `src/hooks/use-countdown.ts` | カウントダウンタイマーフック |
| `src/hooks/use-dropdown.ts` | ドロップダウン開閉フック（ESC/外部クリック対応） |
| **エラーハンドリング** | |
| `src/app/(dashboard)/error.tsx` | ダッシュボードエリアのエラーページ |
| `src/app/(dashboard)/not-found.tsx` | 404ページ |
| `src/app/(dashboard)/loading.tsx` | スケルトンローダー |
| **アセット** | |
| `public/assets/home/images/` | ヒーロー背景画像、Kudos画像 |
| `public/assets/home/logos/` | ROOT FURTHERロゴ、SAAロゴ |
| `public/fonts/` | Digital Numbers フォントファイル |
| **テスト** | |
| `src/utils/__tests__/countdown.test.ts` | カウントダウン計算のユニットテスト |
| `src/hooks/__tests__/use-countdown.test.ts` | useCountdownフックのテスト |
| `src/hooks/__tests__/use-dropdown.test.ts` | useDropdownフックのテスト |
| `src/utils/i18n/__tests__/index.test.ts` | i18nヘルパーのユニットテスト |
| `src/components/home/__tests__/countdown-timer.test.tsx` | カウントダウンコンポーネントテスト |
| `src/components/home/__tests__/award-card.test.tsx` | 賞カードコンポーネントテスト |
| `src/components/layout/__tests__/nav-link.test.tsx` | ナビリンクコンポーネントテスト |

### 4.2 修正ファイル

| ファイル | 変更内容 |
|---|---|
| `src/app/globals.css` | SAA デザイントークン（CSS変数）追加、Digital Numbers フォント定義、Tailwind `@theme` ブロック拡張 |
| `src/app/layout.tsx` | Digital Numbers フォント設定追加、メタデータ更新（SEO対応）、`html lang` を動的化 |
| `src/app/(dashboard)/page.tsx` | Homepage SAA メインページ実装（既存テンプレート → 実装置換）※ 注: ルートグループ配置に合わせる |
| `src/components/shared/header.tsx` | `sticky` → `fixed` 変更、デザイントークン適用、`header-client.tsx` との分離統合 |
| `src/components/shared/footer.tsx` | フォントを `montserrat` に統一、デザイントークン適用、スペーシング微調整 |
| `.env.development` | `EVENT_START_DATE` 環境変数追加 |
| `.env.example` | `EVENT_START_DATE` 環境変数例追加 |

### 4.3 追加依存パッケージ

既存のテストライブラリ（vitest, @testing-library/react, @testing-library/jest-dom, jsdom）は**全てインストール済み**。追加パッケージは不要。

※ Digital Numbers フォントファイルは npm パッケージではなく、フォントファイルを `public/fonts/` に直接配置する。

---

## 5. デザイントークン実装

### 5.1 CSS変数（globals.css に追加）

現在の `globals.css` には `--background` と `--foreground` のみ定義されている。以下のトークンを追加する:

```css
:root {
  /* 既存 */
  --background: #00101a;
  --foreground: #ffffff;

  /* SAA Colors（追加） */
  --saa-gold: #ffea9e;
  --saa-text-dark: #00101a;
  --saa-text-gray: #999999;
  --saa-border: #998c5f;
  --saa-divider: #2e3940;
  --saa-container: #101417;
  --saa-container-2: #00070c;
  --saa-error: #b3261e;
  --saa-bg-update: #1e2d39;

  /* SAA Button Colors（追加） */
  --saa-btn-primary-hover: #fff8e1;
  --saa-btn-secondary: rgba(255, 234, 158, 0.10);
  --saa-btn-secondary-hover: rgba(255, 234, 158, 0.40);
  --saa-badge-red: rgba(212, 39, 29, 1);
  --saa-header-bg: rgba(16, 20, 23, 0.80);

  /* SAA Spacing（追加） */
  --saa-page-padding: 144px;
  --saa-content-width: 1224px;
  --saa-section-gap: 120px;
}
```

### 5.2 Tailwind ユーティリティマッピング

既存の `@theme inline` ブロックを拡張:

```css
@theme inline {
  /* 既存 */
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-montserrat);
  --font-montserrat: var(--font-montserrat);
  --font-montserrat-alternates: var(--font-montserrat-alternates);

  /* SAA Colors（追加） */
  --color-saa-gold: var(--saa-gold);
  --color-saa-text-dark: var(--saa-text-dark);
  --color-saa-text-gray: var(--saa-text-gray);
  --color-saa-border: var(--saa-border);
  --color-saa-divider: var(--saa-divider);
  --color-saa-container: var(--saa-container);
  --color-saa-container-2: var(--saa-container-2);
  --color-saa-error: var(--saa-error);
  --color-saa-badge-red: var(--saa-badge-red);
  --color-saa-header-bg: var(--saa-header-bg);

  /* Digital Numbers フォント（追加） */
  --font-digital: var(--font-digital-numbers);
}
```

これにより `bg-saa-gold`、`text-saa-gold`、`border-saa-border`、`font-digital` 等のユーティリティクラスが利用可能になる。

---

## 6. ナビゲーションマップ

### 6.1 直接ナビゲーション（SCREENFLOW.md準拠）

| トリガー要素 | 遷移先URL |
|---|---|
| Header LOGO | `/#top`（ページ先頭スクロール） |
| Nav「About SAA 2025」 | `/`（selected状態ならページ先頭スクロール） |
| Nav「Awards Information」 | `/awards` |
| Nav「Sun* Kudos」 | `/kudos` |
| CTA「ABOUT AWARDS」 | `/awards` |
| CTA「ABOUT KUDOS」 | `/kudos` |
| 賞カード (Top Talent) | `/awards#top-talent` |
| 賞カード (Top Project) | `/awards#top-project` |
| 賞カード (Top Project Leader) | `/awards#top-project-leader` |
| 賞カード (Best Manager) | `/awards#best-manager` |
| 賞カード (Signature 2025) | `/awards#signature-2025` |
| 賞カード (MVP) | `/awards#mvp` |
| Kudos「Chi tiết」 | `/kudos` |
| Footer LOGO | `/#top`（ページ先頭スクロール） |
| Footer「About SAA 2025」 | `/` |
| Footer「Awards Information」 | `/awards` |
| Footer「Sun* Kudos」 | `/kudos` |
| Footer「Tiêu chuẩn chung」 | `/standards`（※既存 footer.tsx で `/standards` 使用中） |

**注意**: 既存コンポーネント（`shared/header.tsx`, `shared/footer.tsx`）では `/awards` と `/kudos` パスが使用されている。spec.md では `/awards-information` と `/sun-kudos` と記載があるが、**既存ルーティング（`/awards`, `/kudos`）を優先**する。既に `src/app/(dashboard)/awards/page.tsx` が存在するため整合性が取れている。

### 6.2 ロジックナビゲーション

| トリガー | 条件 | 遷移先 |
|---|---|---|
| ページアクセス | 未認証 | `/login`（middleware.ts で処理済み） |
| プロフィールメニュー → Sign out | クリック | `/login`（Supabase signOut後） |
| プロフィールメニュー → Admin Dashboard | Admin権限 | `/admin`（※URLパス要確認） |
| 言語切替 | VN/EN選択 | 現在URL + `?lang=vi` or `?lang=en` |

---

## 7. 実装アプローチ

### Phase 0: アセット準備・基盤拡張

**目的**: 実装に必要なアセットとデザイントークンを整備する

1. **Figmaアセットダウンロード**
   - `get_media_files` ツールでフレーム内の画像・アイコンを取得
   - ヒーロー背景画像、ROOT FURTHERロゴ、賞カード画像、Kudos画像、SAAロゴ
   - 不足アイコン: ペンアイコン、EN国旗（既存 `src/components/icons/` にないもののみ）
   - `public/assets/` 配下に整理

2. **デザイントークン設定**
   - `src/app/globals.css` に CSS変数追加（§5.1参照）
   - Tailwind `@theme` ブロック拡張（§5.2参照）
   - Digital Numbers フォント設定（`next/font/local`）を `src/app/layout.tsx` に追加

3. **型定義作成**
   - `src/types/homepage.ts`: Language, CountdownState, NavItem 型
   - ※ `AwardCategory`, `KudosPromotion` 型は既存の `src/types/awards.ts` をそのまま使用

4. **環境変数追加**
   - `EVENT_START_DATE` を `.env.development` と `.env.example` に追加

### Phase 1: 共通レイアウト基盤 [US3: ナビゲーション + US8: フッター]

**目的**: 既存 Header/Footer を拡張し、デザイン仕様に準拠させる

**TDD順序:**
1. テスト作成: NavLink コンポーネントの状態テスト（Normal/Hover/Selected）
2. 実装: `nav-link.tsx`
3. テスト通過確認
4. 既存 `shared/header.tsx` を拡張・リファクタリング
5. 既存 `shared/footer.tsx` を修正

**既存コンポーネント修正:**
- `src/components/shared/header.tsx` — `sticky` → `fixed` に変更、パディング調整（`px-36` → `px-[144px]`）、ナビリンクを `nav-link.tsx` コンポーネントに置換、アイコン部分を `header-client.tsx` に分離
- `src/components/shared/footer.tsx` — フォントを `font-montserrat` に統一、パディング調整

**新規コンポーネント:**
- `src/components/ui/button.tsx` - 汎用ボタン（variants: primary, secondary, text, icon）
- `src/components/ui/link-button.tsx` - Next.js Link ラッパー
- `src/components/layout/nav-link.tsx` - ナビリンク（状態管理付き）
- `src/app/(dashboard)/layout.tsx` 更新 - Header/Footer 組み込み

**受入基準:**
- ヘッダーが全ページで固定表示（position: fixed, backdrop-blur）
- 現在ページのナビリンクがSelected状態（ゴールド色 + 下線 2px solid `#ffea9e`）
- フッターにナビリンクと著作権表示
- ロゴクリックでページ先頭スクロール
- キーボードナビゲーション対応（Tab順序、Enter、フォーカスインジケータ 2px solid `#ffea9e`）

### Phase 2: ヒーローセクション [US1: イベント概要 + US4: CTAボタン]

**目的**: ヒーロー/キービジュアルセクションの全機能を実装する

**TDD順序:**
1. テスト作成: カウントダウン計算ロジック（`countdown.ts`）
2. 実装: `countdown.ts`
3. テスト作成: `useCountdown` フック
4. 実装: `use-countdown.ts`
5. 実装: UI コンポーネント群

**コンポーネント:**
- `src/utils/countdown.ts` - カウントダウン計算（日/時/分、ゼロパディング）
- `src/hooks/use-countdown.ts` - カウントダウンフック（毎分更新、イベント後停止）
- `src/components/home/hero-section.tsx` - ヒーロー全体（背景画像+グラデーションオーバーレイ: `linear-gradient(12deg, #00101A 23.7%, rgba(0, 18, 29, 0.46) 38.34%, rgba(0, 19, 32, 0.00) 48.92%)`)
- `src/components/home/countdown-timer.tsx` - カウントダウンタイマー（Client Component）
- `src/components/home/event-info.tsx` - イベント情報（静的テキスト）
- `src/components/home/cta-buttons.tsx` - ABOUT AWARDS / ABOUT KUDOS ボタン

**受入基準:**
- カウントダウンが毎分更新（2桁ゼロパディング）
- イベント後: 「Coming soon」非表示、00:00:00固定
- 環境変数未設定時: カウントダウン非表示
- CTAボタンのホバー効果（背景 `#ffea9e`、テキスト `#00101a` へ切替）
- `aria-live="polite"` + `role="timer"` 設定
- Digital Numbers フォント適用（カウントダウン数字: 49.15px）

### Phase 3: 賞セクション [US2: 賞カテゴリ確認]

**目的**: 賞カテゴリ一覧の表示と詳細ページへの遷移を実装する

**コンポーネント:**
- `src/components/home/awards-section.tsx` - 賞セクション全体（ヘッダー+グリッド）
- `src/components/home/award-card.tsx` - 賞カード（画像+タイトル+説明+Chi tiếtリンク）

**データソース:**
- `src/data/award-categories.json` を Server Component で直接 import
- `src/types/awards.ts` の `AwardCategory` 型を使用
- slug（ハッシュタグ）は `AwardCategory.id` フィールドをそのまま使用

**受入基準:**
- 6つの賞カードが3列×2行グリッドで表示（`grid-template-columns: repeat(3, 336px)`, gap: 80px）
- カードクリック → `/awards#{id}` に遷移
- ホバー効果: `translateY(-4px)` + ボーダーハイライト
- 説明文は最大2行 + 省略記号（`-webkit-line-clamp: 2`）
- レスポンシブ: Tablet/Mobile で 2列グリッド
- 「Chi tiết」ボタン: Hover 時にテキスト色 `#ffea9e` + 下線

### Phase 4: Sun* Kudos + Root Further [US5: Kudosセクション]

**目的**: Kudos紹介セクションとRoot Further説明セクションを実装する

**コンポーネント:**
- `src/components/home/kudos-section.tsx` - Sun* Kudosセクション（左テキスト+右画像）
- `src/components/home/root-further-section.tsx` - Root Further説明（背景コンテナ+テキスト）

**データソース:**
- `src/data/kudos-promotion.json` を Server Component で直接 import
- `src/types/awards.ts` の `KudosPromotion` 型を使用

**受入基準:**
- Kudos「Chi tiết」ボタン → `/kudos` に遷移
- Root Further テキストが justify 配置、コンテナ（1152px, padding: 120px 104px, border-radius: 8px）
- Kudos セクション: 1224×500px、左テキスト(457px)+右背景画像
- レスポンシブ: Mobile で Kudos セクションが縦積み

### Phase 5: インタラクション [US6: ユーザーメニュー + US7: ウィジェット]

**目的**: ドロップダウンメニュー、通知、ウィジェットの Client Component を実装する

**TDD順序:**
1. テスト作成: `useDropdown` フック（開閉、ESC、外部クリック）
2. 実装: `use-dropdown.ts`
3. 実装: UI コンポーネント群

**コンポーネント:**
- `src/hooks/use-dropdown.ts` - ドロップダウン開閉フック（ESC/外部クリック対応）
- `src/components/ui/dropdown.tsx` - 汎用ドロップダウン
- `src/components/layout/header-client.tsx` - ヘッダーのクライアント部分
- `src/components/layout/profile-menu.tsx` - プロフィールドロップダウン（Profile/Sign out/Admin）
- `src/components/layout/language-switcher.tsx` - 言語切替メニュー（VN/EN）
- `src/components/layout/notification-bell.tsx` - 通知ベル（バッジ+パネル）
- `src/components/widget/widget-button.tsx` - フローティングウィジェット
- `src/components/widget/kudo-modal.tsx` - Viết Kudos モーダル（プレースホルダー）

**既存アイコンの再利用:**
- `src/components/icons/notification-icon.tsx` → 通知ベル
- `src/components/icons/flag-vn-icon.tsx` → 言語切替 VN
- `src/components/icons/chevron-down-icon.tsx` → ドロップダウン矢印
- `src/components/icons/user-profile-icon.tsx` → アバター
- 不足: EN国旗アイコン、ペンアイコン → 新規作成

**受入基準:**
- ドロップダウンがESCキーまたは外部クリックで閉じる
- 閉じた後トリガー要素にフォーカスが戻る
- プロフィールメニュー: Admin権限時のみ「Admin Dashboard」表示
- 通知バッジ: 未読時のみ赤ドット表示（8×8px, bg `#d4271d`）
- 言語切替: URLクエリパラメータ更新、全テキスト切替
- ウィジェットボタン: 右下固定（right: 40px, bottom: 40px）、bg `#ffea9e`、border-radius: 100px
- z-index レイヤリング: Header(1000) > ドロップダウン(1010) > ウィジェット(900) > モーダル(1100)

### Phase 6: i18n（国際化）

**目的**: ベトナム語/英語の全テキスト翻訳を適用する

**実装方式:**
- `src/utils/i18n/vi.json` / `en.json` に翻訳キー・値を格納
- `src/utils/i18n/index.ts` で `getTranslations(lang)` ヘルパー関数提供
- Server Component: searchParams から言語取得 → 翻訳テキストを props で渡す
- Client Component: useSearchParams() で言語取得

**受入基準:**
- 全テキストがVN/EN切替に対応
- URLクエリパラメータ `?lang=vi|en` で管理
- デフォルト言語は `vi`
- メタタグも言語に応じて切替（`generateMetadata` 使用）
- `html lang` 属性が言語に連動

### Phase 7: エラーハンドリング

**目的**: エラー状態とローディング状態を実装する

**コンポーネント:**
- `src/app/(dashboard)/error.tsx` - ダッシュボードエリアのエラーページ
- `src/app/(dashboard)/not-found.tsx` - 404ページ
- `src/app/(dashboard)/loading.tsx` - スケルトンローダー（カウントダウン数字ボックス、賞カードグリッド6枚、Kudosセクション、ヘッダーアバター・バッジ）

**受入基準:**
- 賞データ取得失敗時: エラーメッセージ+リトライボタン
- 通知取得失敗時: サイレント失敗（バッジ非表示）
- ネットワークエラー: トースト通知
- ローディング中: spec シナリオ4 準拠のスケルトン表示

**注意**: 認証ガード（未認証→/login リダイレクト）は `src/middleware.ts` で**既に実装済み**のため、Phase 7 の範囲外とする。

### Phase 8: レスポンシブ・アクセシビリティ・SEO仕上げ

**目的**: レスポンシブ対応の微調整、アクセシビリティ、SEO最適化

**作業内容:**
1. **レスポンシブ微調整**
   - Mobile: ハンバーガーメニュー実装
   - Tablet: 間隔縮小、2列グリッド
   - パディング調整（Desktop:144px → Tablet:64px → Mobile:24px）

2. **アクセシビリティ**
   - skip-to-content リンク
   - 全画像に alt 属性
   - 見出し階層: `h1` → `h2` → `h3`
   - `aria-current="page"` ナビゲーション
   - `prefers-reduced-motion` 対応
   - フォーカスインジケータ: 全インタラクティブ要素に 2px solid `#ffea9e`

3. **SEO**
   - Next.js `metadata` export（title, description, OG tags）— spec §9 準拠
   - 構造化マークアップ（JSON-LD）は必要に応じて

4. **パフォーマンス**
   - `next/image` で画像最適化
   - below-the-fold コンテンツの遅延読み込み
   - フォントの `display: swap` 設定

---

## 8. テスト戦略

| テスト種別 | 対象 | カバレッジ目標 |
|---|---|---|
| ユニットテスト | countdown.ts、i18n ヘルパー、型ガード | 90%+ |
| フックテスト | useCountdown、useDropdown | 80%+ |
| コンポーネントテスト | CountdownTimer、NavLink、AwardCard、DropdownMenu | 80%+ |
| 統合テスト | Homepage ページ全体のレンダリング | 70%+ |
| E2E テスト | 主要ユーザーフロー（後続フェーズ） | 主要パス |

**テストフレームワーク**: Vitest + @testing-library/react **（設定済み）**

**テスト優先度:**
1. カウントダウン計算ロジック（ビジネスロジック最重要）
2. ドロップダウン開閉ロジック（ESC/外部クリック）
3. ナビゲーション遷移先の正確性
4. レスポンシブブレークポイント
5. i18n テキスト切替

**テストファイル一覧:**

| Phase | テストファイル | テスト内容 |
|---|---|---|
| Phase 1 | `src/components/layout/__tests__/nav-link.test.tsx` | Normal/Hover/Selected 状態、キーボードナビ |
| Phase 2 | `src/utils/__tests__/countdown.test.ts` | 計算ロジック、ゼロパディング、イベント後、環境変数未設定 |
| Phase 2 | `src/hooks/__tests__/use-countdown.test.ts` | 毎分更新、イベント後停止 |
| Phase 2 | `src/components/home/__tests__/countdown-timer.test.tsx` | コンポーネントレンダリング、aria属性 |
| Phase 3 | `src/components/home/__tests__/award-card.test.tsx` | カード表示、リンク先、説明文省略 |
| Phase 5 | `src/hooks/__tests__/use-dropdown.test.ts` | 開閉、ESC、外部クリック、フォーカス戻し |
| Phase 6 | `src/utils/i18n/__tests__/index.test.ts` | 翻訳取得、デフォルト言語、未定義キー |

---

## 9. リスク評価

| リスク | 影響度 | 軽減策 |
|---|---|---|
| Digital Numbers フォントの入手性 | 中 | Google Fonts にない場合、類似フォント（Segment7等）で代替。ローカルフォントファイルとして `public/fonts/` に配置。`next/font/local` で読み込み |
| 既存 Header/Footer の大幅修正によるリグレッション | 中 | 修正前に既存コンポーネントのスナップショットテストを作成。段階的にリファクタリング |
| i18n の翻訳テキスト量 | 中 | Phase 6 で専用対応。翻訳キーの命名規則を早期に確定（例: `home.hero.countdown.days`） |
| 通知パネルの詳細仕様が未定 | 低 | Phase 5 でプレースホルダー実装。通知一覧の UI は別画面仕様として後続対応 |
| Kudo作成モーダルの詳細仕様が未定 | 低 | 別Figmaフレーム（520:11602）の仕様に依存。Phase 5 でプレースホルダーモーダルを実装 |
| spec.md の URL パス（`/awards-information`）と既存ルーティング（`/awards`）の不一致 | 中 | 既存ルーティング `/awards` を正とする（§6.1 注意参照）。spec.md のパスは Figma フレーム名由来の暫定値 |

---

## 10. 未解決事項

- [ ] Admin Dashboard のURLパス（プロフィールメニュー遷移先）
- [ ] 通知パネルの詳細UI仕様（別Figmaフレーム参照が必要か）
- [ ] Viết Kudos モーダルの詳細仕様（Figma Frame: 520:11602）
- [ ] Digital Numbers フォントファイルの入手先確認
- [ ] プロフィール画面のURLパス（プロフィールメニュー遷移先）
- [ ] EN国旗アイコンのアセット取得

**解決済み（レビューで判明）:**
- ~~「Tiêu chuẩn chung」ページのURLパス~~ → `/standards`（既存 footer.tsx で使用中）
- ~~賞カテゴリデータのソース確定~~ → `src/data/award-categories.json`（静的 JSON）
- ~~テスト基盤が未構築~~ → Vitest + @testing-library/react 設定済み
- ~~ナビゲーションURLパス~~ → `/awards`, `/kudos`（既存ルーティングを正とする）

---

## 11. 実装フェーズサマリー

| フェーズ | 内容 | 対応US | 依存関係 |
|---|---|---|---|
| Phase 0 | アセット準備・デザイントークン・型定義 | - | なし |
| Phase 1 | 共通レイアウト（Header/Footer 拡張） | US3, US8 | Phase 0 |
| Phase 2 | ヒーローセクション | US1, US4 | Phase 0 |
| Phase 3 | 賞セクション | US2 | Phase 0 |
| Phase 4 | Kudos + Root Further | US5 | Phase 0 |
| Phase 5 | インタラクション（メニュー、ウィジェット） | US6, US7 | Phase 1 |
| Phase 6 | i18n（国際化） | 全US | Phase 1〜5 |
| Phase 7 | エラーハンドリング・ローディング | US1 | Phase 1 |
| Phase 8 | レスポンシブ・a11y・SEO仕上げ | 全US | Phase 1〜7 |

**並列実行可能**: Phase 1〜4 はセクション単位で独立しており並列実装可能。Phase 5 は Phase 1（Header）に依存。
