# 実装計画: Homepage SAA

**Frame**: `2167:9026` - Homepage SAA
**Spec**: `spec.md` / `design-style.md` / `SCREENFLOW.md`
**作成日**: 2026-03-05

---

## 1. Constitution 準拠チェック

| 要件 | Constitution ルール | ステータス |
|---|---|---|
| TypeScript strict | `any` 禁止、strict モード | ✅ 準拠（tsconfig.json 設定済み） |
| Server Components | デフォルトで Server Component | ✅ 計画済み（クライアント状態必要時のみ `"use client"`） |
| テストファースト | TDD必須、80%カバレッジ | 📋 計画済み（テスト基盤構築を Phase 1 に含む） |
| セキュリティ | Supabase Auth + RLS | 📋 計画済み（認証ガード実装） |
| レスポンシブ | モバイルファースト、Tailwind | ✅ 準拠（breakpoints: sm/md/lg） |
| シンプリシティ | YAGNI原則 | ✅ 準拠（必要最小限の実装） |
| ESLint | eslint-config-next 準拠 | ✅ 設定済み |
| 命名規則 | named export、App Router規約 | ✅ 準拠 |
| パッケージマネージャ | Yarn 1.x | ✅ 設定済み |

---

## 2. アーキテクチャ決定

### 2.1 フロントエンド

**コンポーネント設計:**
- **Server Components（デフォルト）**: ページレイアウト、静的セクション（Root Further説明、賞セクションヘッダー、フッター）
- **Client Components（必要時のみ）**: カウントダウンタイマー、ドロップダウンメニュー、ウィジェットボタン、通知パネル
- **共通レイアウト**: Header と Footer は `src/app/layout.tsx` に配置（全ページ共通）

**状態管理:**
- ローカル状態: React `useState` / `useReducer`（ドロップダウン開閉、モーダル、カウントダウン）
- グローバル状態: URL クエリパラメータ（言語）、Supabase Auth（ユーザー情報）
- サーバー状態: Server Components での直接 Supabase クエリ（賞一覧、ユーザー情報）

**データフェッチ:**
- 賞カテゴリ一覧: Server Component で直接 Supabase クエリ（SSR）
- ユーザー情報: Server Component で Supabase Auth セッション取得
- 通知状態: Client Component でポーリングまたは初回取得

**i18n 方式:**
- URL クエリパラメータ `?lang=vi|en` で管理
- 翻訳データは `src/utils/i18n/` に JSON 形式で格納
- Server Component で言語判定、翻訳テキストを props 経由で渡す
- デフォルト言語: `vi`（ベトナム語）

**フォント:**
- Montserrat: `next/font/google` で読み込み（プライマリフォント）
- Digital Numbers: Google Fonts に無いため `next/font/local` またはCDN import で読み込み

### 2.2 バックエンド（API）

**API設計:**
- Next.js Route Handlers（`src/app/api/`）を使用
- Supabase クエリを Server Component で直接実行するため、API ルートは最小限
- 通知関連のみ API Route Handler として実装（クライアントからのポーリング用）

**データベース:**
- 賞カテゴリはシード データとして Supabase に格納（頻繁な更新なし）
- 通知テーブルは将来実装（Phase 1 ではモック対応）
- 初期段階では静的データで実装し、API 統合は後続フェーズで対応

### 2.3 認証フロー

```
ユーザーアクセス → middleware.ts（セッション確認）
  ├─ 認証済み → page.tsx（Homepage 表示）
  └─ 未認証 → /login にリダイレクト
```

- `src/middleware.ts` で全ルートの認証チェック
- `/login` パスのみ認証不要として除外
- Supabase `getUser()` でサーバーサイド認証確認

---

## 3. プロジェクト構造

### 3.1 新規作成ファイル

| ファイル | 目的 |
|---|---|
| **基盤** | |
| `src/middleware.ts` | 認証ミドルウェア（未認証→ログインリダイレクト） |
| `src/types/index.ts` | 共通型定義（Award, User, Language, CountdownState） |
| `src/utils/i18n/vi.json` | ベトナム語翻訳データ |
| `src/utils/i18n/en.json` | 英語翻訳データ |
| `src/utils/i18n/index.ts` | i18n ヘルパー関数（getTranslations, getLanguageFromQuery） |
| `src/utils/countdown.ts` | カウントダウン計算ロジック |
| **UIコンポーネント** | |
| `src/components/ui/button.tsx` | 汎用ボタン（Primary/Secondary/Text/Icon variants） |
| `src/components/ui/link-button.tsx` | ナビゲーションリンクボタン |
| **レイアウト** | |
| `src/components/layout/header.tsx` | 共通ヘッダー（Server Component シェル） |
| `src/components/layout/header-client.tsx` | ヘッダークライアント部分（ドロップダウン、通知） |
| `src/components/layout/footer.tsx` | 共通フッター（Server Component） |
| `src/components/layout/nav-link.tsx` | ナビゲーションリンク（Normal/Hover/Selected状態） |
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
| **ドロップダウン** | |
| `src/components/ui/dropdown.tsx` | 汎用ドロップダウンメニュー（Client Component） |
| `src/components/layout/profile-menu.tsx` | プロフィールドロップダウン（Client Component） |
| `src/components/layout/language-switcher.tsx` | 言語切替ドロップダウン（Client Component） |
| `src/components/layout/notification-bell.tsx` | 通知ベル + パネル（Client Component） |
| **カスタムフック** | |
| `src/hooks/use-countdown.ts` | カウントダウンタイマーフック |
| `src/hooks/use-dropdown.ts` | ドロップダウン開閉フック（ESC/外部クリック対応） |
| **テスト** | |
| `vitest.config.ts` | Vitest設定ファイル |
| `src/utils/__tests__/countdown.test.ts` | カウントダウン計算のユニットテスト |
| `src/hooks/__tests__/use-countdown.test.ts` | useCountdownフックのテスト |
| `src/components/home/__tests__/countdown-timer.test.tsx` | カウントダウンコンポーネントテスト |
| **アセット** | |
| `public/assets/home/images/` | ヒーロー背景画像、Kudos画像 |
| `public/assets/home/logos/` | ROOT FURTHERロゴ、SAAロゴ |
| `public/assets/common/icons/` | 共通アイコン（ベル、矢印、ペン等） |
| `public/fonts/` | Digital Numbers フォントファイル |

### 3.2 修正ファイル

| ファイル | 変更内容 |
|---|---|
| `src/app/globals.css` | SAA デザイントークン（CSS変数）追加、フォント定義 |
| `src/app/layout.tsx` | Montserrat フォント設定、Header/Footer 組み込み、メタデータ更新 |
| `src/app/page.tsx` | Homepage SAA メインページ（既存テンプレート → 実装置換） |
| `.env.development` | `EVENT_START_DATE` 環境変数追加 |
| `.env.example` | `EVENT_START_DATE` 環境変数例追加 |
| `package.json` | Vitest 等テスト依存追加 |

### 3.3 追加依存パッケージ

| パッケージ | バージョン | 目的 |
|---|---|---|
| `vitest` | latest | ユニットテストフレームワーク |
| `@testing-library/react` | latest | Reactコンポーネントテスト |
| `@testing-library/jest-dom` | latest | DOM アサーション |
| `@vitejs/plugin-react` | latest | Vitest React サポート |
| `jsdom` | latest | テスト用DOM環境 |

---

## 4. デザイントークン実装

### 4.1 CSS変数（globals.css に追加）

```css
:root {
  /* SAA Colors */
  --saa-bg: #00101a;
  --saa-gold: #ffea9e;
  --saa-text-dark: #00101a;
  --saa-text-white: #ffffff;
  --saa-text-gray: #999999;
  --saa-border: #998c5f;
  --saa-divider: #2e3940;
  --saa-container: #101417;
  --saa-container-2: #00070c;
  --saa-error: #b3261e;
  --saa-bg-update: #1e2d39;

  /* SAA Button Colors */
  --saa-btn-primary-hover: #fff8e1;
  --saa-btn-secondary: rgba(255, 234, 158, 0.10);
  --saa-btn-secondary-hover: rgba(255, 234, 158, 0.40);
  --saa-badge-red: rgba(212, 39, 29, 1);
  --saa-header-bg: rgba(16, 20, 23, 0.80);

  /* SAA Spacing */
  --saa-page-padding: 144px;
  --saa-content-width: 1224px;
  --saa-section-gap: 120px;
}
```

### 4.2 Tailwind ユーティリティマッピング

CSS変数を定義後、Tailwind v4 の `@theme` ブロックでカスタムユーティリティを生成：

```css
@theme inline {
  --color-saa-bg: var(--saa-bg);
  --color-saa-gold: var(--saa-gold);
  --color-saa-border: var(--saa-border);
  /* ... */
}
```

これにより `bg-saa-bg`、`text-saa-gold`、`border-saa-border` 等のユーティリティクラスが利用可能になる。

---

## 5. ナビゲーションマップ

### 5.1 直接ナビゲーション（SCREENFLOW.md準拠）

| トリガー要素 | 遷移先URL |
|---|---|
| Header LOGO | `/#top`（ページ先頭スクロール） |
| Nav「About SAA 2025」 | `/`（selected状態ならページ先頭スクロール） |
| Nav「Awards Information」 | `/awards-information` |
| Nav「Sun* Kudos」 | `/sun-kudos` |
| CTA「ABOUT AWARDS」 | `/awards-information` |
| CTA「ABOUT KUDOS」 | `/sun-kudos` |
| 賞カード (Top Talent) | `/awards-information#top-talent` |
| 賞カード (Top Project) | `/awards-information#top-project` |
| 賞カード (Top Project Leader) | `/awards-information#top-project-leader` |
| 賞カード (Best Manager) | `/awards-information#best-manager` |
| 賞カード (Signature 2025) | `/awards-information#signature-2025-creator` |
| 賞カード (MVP) | `/awards-information#mvp` |
| Kudos「Chi tiết」 | `/sun-kudos` |
| Footer LOGO | `/#top`（ページ先頭スクロール） |
| Footer「About SAA 2025」 | `/` |
| Footer「Awards Information」 | `/awards-information` |
| Footer「Sun* Kudos」 | `/sun-kudos` |
| Footer「Tiêu chuẩn chung」 | `/tieu-chuan-chung`（※URLパス要確認） |

### 5.2 ロジックナビゲーション

| トリガー | 条件 | 遷移先 |
|---|---|---|
| ページアクセス | 未認証 | `/login` |
| プロフィールメニュー → Sign out | クリック | `/login`（Supabase signOut後） |
| プロフィールメニュー → Admin Dashboard | Admin権限 | `/admin`（※URLパス要確認） |
| 言語切替 | VN/EN選択 | 現在URL + `?lang=vi` or `?lang=en` |

---

## 6. 実装アプローチ

### Phase 0: アセット準備・基盤構築

**目的**: 実装に必要なアセットとプロジェクト基盤を整備する

1. **Figmaアセットダウンロード**
   - `get_media_files` ツールでフレーム内の画像・アイコンを取得
   - ヒーロー背景画像、ROOT FURTHERロゴ、賞カード画像、Kudos画像、SAAロゴ
   - アイコン: ベル、矢印、ペン、国旗（VN/EN）
   - `public/assets/` 配下に整理

2. **デザイントークン設定**
   - `src/app/globals.css` に CSS変数追加
   - Tailwind `@theme` ブロックでユーティリティ生成
   - Montserrat フォント設定（`next/font/google`）
   - Digital Numbers フォント設定（`next/font/local`）

3. **テスト基盤構築**
   - `vitest` + `@testing-library/react` インストール・設定
   - `vitest.config.ts` 作成

4. **型定義作成**
   - `src/types/index.ts`: Award, Language, CountdownState, NavItem, UserRole 型

5. **環境変数追加**
   - `EVENT_START_DATE` を `.env.development` と `.env.example` に追加

### Phase 1: 共通レイアウト基盤 [US3: ナビゲーション]

**目的**: 全ページ共通のHeader/Footerとナビゲーション基盤を構築する

**TDD順序:**
1. テスト作成: NavLink コンポーネントの状態テスト（Normal/Hover/Selected）
2. 実装: `nav-link.tsx` → `header.tsx` → `footer.tsx`
3. テスト通過確認

**コンポーネント:**
- `src/components/ui/button.tsx` - 汎用ボタン（variants: primary, secondary, text, icon）
- `src/components/ui/link-button.tsx` - Next.js Link ラッパー
- `src/components/layout/nav-link.tsx` - ナビリンク（状態管理付き）
- `src/components/layout/header.tsx` - ヘッダー（Server Component シェル）
- `src/components/layout/footer.tsx` - フッター（Server Component）
- `src/app/layout.tsx` 更新 - Header/Footer 組み込み、メタデータ更新

**受入基準:**
- ヘッダーが全ページで固定表示（position: fixed, backdrop-blur）
- 現在ページのナビリンクがSelected状態
- フッターにナビリンクと著作権表示
- ロゴクリックでページ先頭スクロール
- キーボードナビゲーション対応（Tab順序、Enter、フォーカスインジケータ）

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
- `src/components/home/hero-section.tsx` - ヒーロー全体（背景画像+グラデーション）
- `src/components/home/countdown-timer.tsx` - カウントダウンタイマー（Client Component）
- `src/components/home/event-info.tsx` - イベント情報（静的テキスト）
- `src/components/home/cta-buttons.tsx` - ABOUT AWARDS / ABOUT KUDOS ボタン

**受入基準:**
- カウントダウンが毎分更新（2桁ゼロパディング）
- イベント後: 「Coming soon」非表示、00:00:00固定
- 環境変数未設定時: カウントダウン非表示
- CTAボタンのホバー効果（背景色・テキスト色切替）
- `aria-live="polite"` + `role="timer"` 設定
- ローディング中のスケルトン表示

### Phase 3: 賞セクション [US2: 賞カテゴリ確認]

**目的**: 賞カテゴリ一覧の表示と詳細ページへの遷移を実装する

**コンポーネント:**
- `src/components/home/awards-section.tsx` - 賞セクション全体（ヘッダー+グリッド）
- `src/components/home/award-card.tsx` - 賞カード（画像+タイトル+説明+Chi tiếtリンク）

**データソース:**
- 初期実装: 静的データ（`src/utils/awards-data.ts`）として定義
- 将来: Supabase テーブルからの動的取得に移行可能な設計

**受入基準:**
- 6つの賞カードが3列×2行グリッドで表示
- カードクリック → `/awards-information#{slug}` に遷移
- ホバー効果: `translateY(-4px)` + ボーダーハイライト
- 説明文は最大2行 + 省略記号（`-webkit-line-clamp: 2`）
- レスポンシブ: Tablet/Mobile で 2列グリッド

### Phase 4: Sun* Kudos + Root Further [US5: Kudosセクション]

**目的**: Kudos紹介セクションとRoot Further説明セクションを実装する

**コンポーネント:**
- `src/components/home/kudos-section.tsx` - Sun* Kudosセクション（左テキスト+右画像）
- `src/components/home/root-further-section.tsx` - Root Further説明（背景コンテナ+テキスト）

**受入基準:**
- Kudos「Chi tiết」ボタン → `/sun-kudos` に遷移
- Root Further テキストが justify 配置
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

**受入基準:**
- ドロップダウンがESCキーまたは外部クリックで閉じる
- 閉じた後トリガー要素にフォーカスが戻る
- プロフィールメニュー: Admin権限時のみ「Admin Dashboard」表示
- 通知バッジ: 未読時のみ赤ドット表示
- 言語切替: URLクエリパラメータ更新、全テキスト切替
- ウィジェットボタン: 右下固定、クリックでメニュー展開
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
- メタタグも言語に応じて切替

### Phase 7: 認証ガード・エラーハンドリング

**目的**: 認証チェックとエラー状態を実装する

**コンポーネント:**
- `src/middleware.ts` - 認証ミドルウェア
- `src/app/error.tsx` - グローバルエラーページ
- `src/app/not-found.tsx` - 404ページ
- `src/app/loading.tsx` - スケルトンローダー

**受入基準:**
- 未認証ユーザーが `/login` にリダイレクト
- ログイン後、元のページにリダイレクト
- 賞データ取得失敗時: エラーメッセージ+リトライボタン
- 通知取得失敗時: サイレント失敗（バッジ非表示）
- ネットワークエラー: トースト通知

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

3. **SEO**
   - Next.js `metadata` export（title, description, OG tags）
   - 構造化マークアップ（JSON-LD）は必要に応じて

4. **パフォーマンス**
   - `next/image` で画像最適化
   - below-the-fold コンテンツの遅延読み込み
   - フォントの `display: swap` 設定

---

## 7. テスト戦略

| テスト種別 | 対象 | カバレッジ目標 |
|---|---|---|
| ユニットテスト | countdown.ts、i18n ヘルパー、型ガード | 90%+ |
| フックテスト | useCountdown、useDropdown | 80%+ |
| コンポーネントテスト | CountdownTimer、NavLink、AwardCard、DropdownMenu | 80%+ |
| 統合テスト | Homepage ページ全体のレンダリング | 70%+ |
| E2E テスト | 主要ユーザーフロー（後続フェーズ） | 主要パス |

**テストフレームワーク**: Vitest + @testing-library/react

**テスト優先度:**
1. カウントダウン計算ロジック（ビジネスロジック最重要）
2. ドロップダウン開閉ロジック（ESC/外部クリック）
3. ナビゲーション遷移先の正確性
4. レスポンシブブレークポイント
5. i18n テキスト切替

---

## 8. リスク評価

| リスク | 影響度 | 軽減策 |
|---|---|---|
| Digital Numbers フォントの入手性 | 中 | Google Fonts にない場合、類似フォント（Segment7等）で代替。ローカルフォントファイルとして `public/fonts/` に配置 |
| 賞データが静的か動的か未確定 | 低 | まず静的データで実装。インターフェースを抽象化し、Supabase クエリへの切替を容易にする |
| i18n の翻訳テキスト量 | 中 | Phase 6 で専用対応。翻訳キーの命名規則を早期に確定 |
| 通知パネルの詳細仕様が未定 | 低 | Phase 5 でプレースホルダー実装。通知一覧の UI は別画面仕様として後続対応 |
| Kudo作成モーダルの詳細仕様が未定 | 低 | 別Figmaフレーム（520:11602）の仕様に依存。Phase 5 でプレースホルダーモーダルを実装 |
| テスト基盤が未構築 | 高 | Phase 0 で最優先対応。Constitution の TDD 要件を遵守 |

---

## 9. 未解決事項

- [ ] 「Tiêu chuẩn chung」ページのURLパス（フッターリンク遷移先）
- [ ] Admin Dashboard のURLパス（プロフィールメニュー遷移先）
- [ ] 通知パネルの詳細UI仕様（別Figmaフレーム参照が必要か）
- [ ] Viết Kudos モーダルの詳細仕様（Figma Frame: 520:11602）
- [ ] 賞カテゴリデータのソース確定（静的 vs Supabase テーブル）
- [ ] Digital Numbers フォントファイルの入手先確認
- [ ] プロフィール画面のURLパス（プロフィールメニュー遷移先）

---

## 10. 実装フェーズサマリー

| フェーズ | 内容 | 対応US | 依存関係 |
|---|---|---|---|
| Phase 0 | アセット準備・基盤構築 | - | なし |
| Phase 1 | 共通レイアウト（Header/Footer） | US3, US8 | Phase 0 |
| Phase 2 | ヒーローセクション | US1, US4 | Phase 0 |
| Phase 3 | 賞セクション | US2 | Phase 0 |
| Phase 4 | Kudos + Root Further | US5 | Phase 0 |
| Phase 5 | インタラクション（メニュー、ウィジェット） | US6, US7 | Phase 1 |
| Phase 6 | i18n（国際化） | 全US | Phase 1〜5 |
| Phase 7 | 認証ガード・エラーハンドリング | US1 | Phase 1 |
| Phase 8 | レスポンシブ・a11y・SEO仕上げ | 全US | Phase 1〜7 |

**並列実行可能**: Phase 1〜4 はセクション単位で独立しており並列実装可能。Phase 5 は Phase 1（Header）に依存。
