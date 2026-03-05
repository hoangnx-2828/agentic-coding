<!--
Sync Impact Report
===================
Version change: N/A → 1.0.0 (初回作成)
Modified principles: N/A (新規)
Added sections:
  - Core Principles (5原則)
  - 技術スタック & 制約
  - 開発ワークフロー
  - Governance
Removed sections: N/A
Templates requiring updates:
  - .momorph/templates/plan-template.md ✅ 整合性確認済み
  - .momorph/templates/spec-template.md ✅ 整合性確認済み
  - .momorph/templates/tasks-template.md ✅ 整合性確認済み
Follow-up TODOs: なし
-->

# Agentic Coding Live Demo Constitution

## Core Principles

### I. クリーンコード

全てのソースコードは明確かつ簡潔に整理されなければならない。

- 関数は単一責任の原則 (SRP) に従い、1つの関数は1つの責務のみを持つこと
- コンポーネント・関数・変数名は、その目的を明確に表す命名規則を使用すること
- ファイルは機能単位で整理し、App Router のルーティング規約に従うこと
- 不要なコード、コメントアウトされたコード、未使用の import は残さないこと
- DRY 原則を適用し、重複コードは共通モジュールに抽出すること
- TypeScript の strict モードを有効にし、`any` 型の使用を禁止すること（`unknown` を使用）
- ESLint + eslint-config-next のルールに違反するコードはマージしないこと

### II. テストファースト（非交渉）

TDD（テスト駆動開発）を必須とする。実装前にテストを記述し、ユーザー承認後にテストが失敗する状態を確認してから実装に入ること。

- Red-Green-Refactor サイクルを厳格に遵守すること
- テストは独立して実行可能であり、外部状態に依存しないこと
- ユニットテスト：ビジネスロジック、ユーティリティ関数、カスタムフックを対象とすること
- 統合テスト：API ルート、Supabase との連携、コンポーネント間のインタラクションを対象とすること
- テストカバレッジ：新規コードは80%以上を目標とすること

### III. セキュリティファースト

OWASP セキュアコーディング標準に準拠し、セキュリティを設計段階から組み込むこと。

- 全てのユーザー入力を検証・サニタイズすること（インジェクション対策）
- 認証・認可は Supabase Auth を使用し、サーバーサイドで検証を行うこと
- 環境変数に機密情報を格納し、クライアントサイドに公開鍵以外を露出させないこと（`NEXT_PUBLIC_` プレフィックスの使用を最小限にすること）
- CSRF、XSS、SQL インジェクションの対策を全てのエンドポイントに適用すること
- Supabase の Row Level Security (RLS) ポリシーを適切に設定すること
- API ルートでは必ず認証状態を確認し、未認証リクエストを拒否すること
- 依存パッケージの脆弱性を定期的にチェックすること

### IV. レスポンシブデザイン

アプリケーションはモバイル、タブレット、デスクトップの全画面サイズに対応すること。

- モバイルファーストのアプローチで CSS を記述すること
- Tailwind CSS のレスポンシブプレフィックス（`sm:`, `md:`, `lg:`, `xl:`）を活用すること
- ブレークポイント: モバイル（< 640px）、タブレット（640px - 1024px）、デスクトップ（> 1024px）
- タッチデバイスでの操作性を考慮し、タップターゲットは最低44x44pxを確保すること
- 画像は next/image コンポーネントを使用し、最適化・遅延読み込みを適用すること
- レイアウトは Flexbox または CSS Grid を使用し、固定幅を避けること

### V. シンプリシティ

YAGNI（You Ain't Gonna Need It）原則を徹底し、必要最小限の実装に留めること。

- 現在の要件に必要な機能のみを実装すること
- 抽象化は3回以上の重複が確認された場合にのみ導入すること
- 外部ライブラリの追加は既存の依存関係で代替できないか検討した上で行うこと
- 設定ファイルや環境変数は必要なものだけを定義すること
- パフォーマンス最適化は計測結果に基づいて行い、推測で行わないこと

## 技術スタック & 制約

### 必須技術スタック

| カテゴリ | 技術 | バージョン |
|---------|------|-----------|
| フレームワーク | Next.js (App Router) | 15.x |
| UI ライブラリ | React | 19.x |
| 言語 | TypeScript (strict) | 5.x |
| スタイリング | Tailwind CSS | 4.x |
| 認証・DB | Supabase (supabase-js + SSR) | 2.x |
| デプロイ | Cloudflare Workers (OpenNext) | - |
| パッケージマネージャ | Yarn | 1.x |
| リンター | ESLint + eslint-config-next | 9.x |

### フォルダ構成規約

```text
src/
├── app/                    # Next.js App Router ページ・レイアウト
│   ├── (auth)/             # 認証関連ルートグループ
│   ├── (dashboard)/        # ダッシュボード関連ルートグループ
│   ├── api/                # API Route Handlers
│   ├── layout.tsx          # ルートレイアウト
│   └── page.tsx            # ホームページ
├── components/             # 再利用可能な UI コンポーネント
│   ├── ui/                 # 汎用 UI コンポーネント（ボタン、入力など）
│   └── [feature]/          # 機能別コンポーネント
├── hooks/                  # カスタム React フック
├── libs/                   # 外部サービス設定（Supabase など）
│   └── supabase/
│       ├── client.ts       # クライアントサイド Supabase クライアント
│       ├── server.ts       # サーバーサイド Supabase クライアント
│       └── middleware.ts   # Supabase ミドルウェア
├── types/                  # TypeScript 型定義
└── utils/                  # ユーティリティ関数
```

### コーディング規約

- **インポート順序**: 1) React/Next.js 2) 外部ライブラリ 3) 内部モジュール（`@/` エイリアス使用）4) 型定義
- **コンポーネント定義**: 名前付き export を使用し、default export はページコンポーネントのみ
- **Server Components**: デフォルトで Server Component を使用し、クライアント状態が必要な場合のみ `"use client"` を付与
- **データフェッチ**: Server Components では直接 Supabase クエリ、Client Components では React hooks を使用
- **エラーハンドリング**: Next.js の `error.tsx` と `not-found.tsx` を活用すること
- **環境変数**: Cloudflare Workers 環境では `getCloudflareContext()` 経由でバインディングにアクセスすること

### Cloudflare Workers 制約

- Node.js API の一部は使用不可。`nodejs_compat` フラグで対応範囲を確認すること
- ワーカーサイズ制限に注意し、バンドルサイズを最適化すること
- `wrangler.jsonc` で環境ごと（staging / production）の設定を管理すること
- Supabase 接続情報は Cloudflare Secrets で管理すること

### Supabase 規約

- データベーススキーマは Supabase Migration で管理すること
- RLS ポリシーを全てのテーブルに設定すること
- クライアントサイドでは `createBrowserClient`、サーバーサイドでは `createServerClient` を使用すること
- 型安全性のため、Supabase CLI で生成した型定義を使用すること

## 開発ワークフロー

### コードレビュー要件

- 全ての変更は Pull Request を通じてマージすること
- PR は最低1名のレビューを受けること
- ESLint エラーが0件であることを確認すること
- 新規機能には対応するテストが含まれていること

### ブランチ戦略

- `main`: 本番デプロイ対象ブランチ
- `feature/*`: 機能開発ブランチ
- `fix/*`: バグ修正ブランチ
- コミットメッセージは Conventional Commits 形式に従うこと

### テスト戦略

- ユニットテスト: ビジネスロジック、ユーティリティ、カスタムフック
- 統合テスト: API ルート、データベース連携
- E2E テスト: 主要ユーザーフロー（Playwright 使用を推奨）
- テストは CI パイプラインで自動実行すること

### デプロイフロー

- `main` ブランチへのマージで Cloudflare Workers に自動デプロイ
- staging 環境で検証後、production にデプロイ
- デプロイ前にビルドが成功することを確認すること（`opennextjs-cloudflare build`）

## Governance

本 Constitution はプロジェクトの全ての開発判断における最上位の指針とする。

- 全ての PR レビューにおいて、Constitution への準拠を確認すること
- Constitution の変更には、変更理由の文書化、チームメンバーの承認、既存コードへの移行計画が必要
- バージョニングはセマンティックバージョニングに従う:
  - MAJOR: 原則の削除・再定義などの後方互換性を破壊する変更
  - MINOR: 新規原則・セクションの追加
  - PATCH: 文言の修正、誤字修正
- 複雑さの導入には正当な理由が必要であり、レビューで説明できなければならない
- 運用時の開発ガイダンスは本 Constitution に従うこと

**Version**: 1.0.0 | **Ratified**: 2026-03-05 | **Last Amended**: 2026-03-05
