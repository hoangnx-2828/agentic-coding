# Homepage SAA - スクリーンフロー定義書

> **プロジェクト**: Sun* Annual Awards 2025
> **画面名**: Homepage SAA
> **Figma Frame ID**: `2167:9026`
> **Figma File Key**: `9ypp4enmFmdK3YAFJLIu6C`
> **ステータス**: spec
> **最終更新日**: 2026-01-30

---

## 1. スクリーン概要

Homepage SAA は Sun* Annual Awards 2025 のメインランディングページである。「ROOT FURTHER」をテーマとし、イベントまでのカウントダウン、6つの賞カテゴリの紹介、Sun* Kudos の告知を一画面に集約したページである。

ユーザーがログイン後に最初にアクセスする画面であり、各コンテンツセクションから関連画面への導線を提供する。ヘッダーナビゲーションによりサイト全体の主要ページへのアクセスが可能。

### 主要機能

- イベント情報の表示（日時・会場）
- カウントダウンタイマー（リアルタイム更新）
- 賞カテゴリ一覧の表示と詳細ページへの誘導
- Sun* Kudos セクションの告知
- 多言語切替（VN/EN）
- 通知パネルへのアクセス
- アカウント管理メニュー

---

## 2. セクション構成

ページは上部から下部へ以下のセクションで構成される。

| セクション | デザインアイテムNo. | セクション名 | 種別 | 概要 |
|---|---|---|---|---|
| A | A1 | Header | ナビゲーション | ロゴ、メニューリンク、通知、言語切替、アカウント |
| B (Hero) | 3.5 | Keyvisual | ヒーローセクション | ROOT FURTHER バナー、カウントダウン、CTAボタン |
| B1 | B1 | Countdown time | カウントダウン | DAYS / HOURS / MINUTES の3ブロック |
| B2 | B2 | イベント情報 | 情報ブロック | 時間: 18h30、会場: Nha hat nghe thuat quan doi |
| B3 | B3 | CTA ボタン | ボタングループ | ABOUT AWARDS / ABOUT KUDOS |
| B4 | B4 | Content | 情報ブロック | 「Root Further」の説明テキスト |
| C | C1, C2 | 賞セクション | カードグリッド | 6つの賞カテゴリのカード一覧 |
| D | D1, D2 | Sun* Kudos | プロモーション | Kudos の告知と詳細ボタン |
| Footer | 7 | Footer | ナビゲーション | ロゴ、リンク、著作権表示 |
| Floating | 6 | Widget Button | フローティングボタン | クイックアクションメニュー |

### セクション詳細

#### A1: Header（ヘッダー）

| No. | 要素名 | 種別 | 説明 |
|---|---|---|---|
| A1.1 | LOGO | ボタン | 52x48px。クリックでトップへスクロール |
| A1.2 | About SAA 2025 | テキストリンク | 選択状態（黄色/下線）。ホームページ上では常にselected |
| A1.3 | Awards Information | テキストリンク | ホバー状態のデモ。クリックで Awards Information ページへ |
| A1.5 | Sun* Kudos | テキストリンク | 通常状態。クリックで Sun* Kudos ページへ |
| A1.6 | Notification | アイコンボタン | 40x40px。ベルアイコン。未読時に赤バッジ表示 |
| A1.7 | Language | アイコンボタン | 現在の言語「VN」を表示。クリックで言語メニュー表示 |
| A1.8 | アカウント | アイコンボタン | 40x40px。クリックでプロフィールドロップダウン表示 |

#### B (Keyvisual): ヒーローセクション

| No. | 要素名 | 種別 | 説明 |
|---|---|---|---|
| 3.5 | Keyvisual | ヒーロー | 「ROOT FURTHER」大文字タイトル、装飾背景 |
| B1 | Countdown time | カウントダウン | 「Coming soon」ラベル + 3つの数字ブロック |
| B1.3.1 | Days | カウントダウンタイル | 残り日数（2桁ゼロパディング） |
| B1.3.2 | Hours | カウントダウンタイル | 残り時間（2桁ゼロパディング） |
| B1.3.3 | Minutes | カウントダウンタイル | 残り分数（2桁ゼロパディング） |
| B2 | イベント情報 | 情報ブロック | 時間: 18h30 / 会場: Nha hat nghe thuat quan doi / Facebook Live 配信情報 |
| B3.1 | ABOUT AWARDS | ボタン | 黄色背景（ホバー時）。Awards Information ページへ遷移 |
| B3.2 | ABOUT KUDOS | ボタン | 枠線スタイル（通常時）。Sun* Kudos ページへ遷移 |
| B4 | Content | テキスト | 「Root Further」説明段落。静的表示 |

#### C: 賞セクション（Hệ thống giải thưởng）

| No. | 要素名 | 種別 | 遷移先 |
|---|---|---|---|
| C1 | Header | 情報ブロック | なし（静的テキスト） |
| C2 | Award list | カードグリッド | 各カードから Awards Information ページへ |
| C2.1 | Top Talent | 賞カード | `/awards-information#top-talent` |
| C2.2 | Top Project | 賞カード | `/awards-information#top-project` |
| C2.3 | Top Project Leader | 賞カード | `/awards-information#top-project-leader` |
| C2.4 | Best Manager | 賞カード | `/awards-information#best-manager` |
| C2.5 | Signature 2025 - Creator | 賞カード | `/awards-information#signature-2025-creator` |
| C2.6 | MVP | 賞カード | `/awards-information#mvp` |

各カードの構成: サムネイル画像(C2.x.1) + タイトル(C2.x.2) + 説明(C2.x.3) + 「Chi tiết」ボタン(C2.x.4)

#### D: Sun* Kudos セクション

| No. | 要素名 | 種別 | 説明 |
|---|---|---|---|
| D1 | Sunkudos | カード | 「Phong trao ghi nhan」ラベル + タイトル + 説明 + 画像 |
| D2 | Content | 情報ブロック | Sun* Kudos の説明テキスト |
| D2.1 | Chi tiết ボタン | ボタン | Sun* Kudos ページへ遷移 |

#### Footer（フッター）

| No. | 要素名 | 種別 | 説明 |
|---|---|---|---|
| 7.1 | LOGO | ロゴ | クリックでトップへ（A1.1 と同等動作） |
| 7.2 | About SAA 2025 | テキストリンク | A1.2 と同等動作 |
| 7.3 | Awards Information | テキストリンク | A1.3 と同等動作 |
| 7.4 | Sun* Kudos | テキストリンク | A1.5 と同等動作 |
| 7.5 | Tieu chuan chung | テキストリンク | 「Tieu chuan chung」ページへ |

#### Widget Button（フローティング）

| No. | 要素名 | 種別 | 説明 |
|---|---|---|---|
| 6 | Widget Button | フローティングボタン | 106x64px、黄色背景、右下固定。ペンアイコン + SAA アイコン。クリックでクイックアクションメニュー表示 |

---

## 3. ナビゲーションフロー（画面遷移図）

### 3.1 全体画面遷移図

```
                                    +---------------------+
                                    |    Login 画面       |
                                    |   (662:14387)       |
                                    +----------+----------+
                                               |
                                          ログイン成功
                                               |
                                               v
+------------------------------------------------------------------+
|                                                                  |
|                     ★ Homepage SAA (2167:9026)                   |
|                     （現在の画面）                                |
|                                                                  |
|  +------------+  +------------------+  +-------------+           |
|  | Header (A) |  | Keyvisual (B)    |  | Widget (6)  |           |
|  +------+-----+  +--------+---------+  +------+------+           |
|         |                 |                    |                  |
|  +------+-----+  +--------+---------+  クイックアクション        |
|  | Awards (C) |  | Sun*Kudos (D)    |    メニュー表示            |
|  +------+-----+  +--------+---------+                            |
|         |                 |                                      |
|  +------+-----+  +--------+---------+                            |
|  | Footer     |                                                  |
|  +------------+                                                  |
+------------------------------------------------------------------+
       |              |              |             |           |
       v              v              v             v           v
+-------------+ +----------+ +-----------+ +----------+ +----------+
| Awards      | | Sun*     | | Dropdown  | | Dropdown | | 通知     |
| Information | | Kudos    | | Profile   | | 言語     | | パネル   |
| (313:8436)  | | Live     | | (721:5223)| | (721:4942| |          |
|             | | Board    | |           | |          | |          |
+-------------+ | (2940:   | +-----------+ +----------+ +----------+
                | 13431)   |
                +----------+
```

### 3.2 Header からの遷移

```
+---------------------------+
|        Header (A1)        |
+---------------------------+
|                           |
| [LOGO]─────────────────> トップへスクロール（同一画面内）
|                           |
| [About SAA 2025]────────> Homepage SAA（selected状態 / 既にselectedならトップへスクロール）
|                           |
| [Awards Information]────> Awards Information ページ（Hệ thống giải: 313:8436）
|                           |
| [Sun* Kudos]────────────> Sun* Kudos ページ（Sun* Kudos - Live board: 2940:13431）
|                           |
| [通知ベル]──────────────> 通知パネル（オーバーレイ表示）
|                           |
| [VN]────────────────────> 言語選択ドロップダウン（Dropdown-ngôn ngữ: 721:4942）
|                           |    ├─ VN: ベトナム語に切替
|                           |    └─ EN: 英語に切替
|                           |
| [アバター]──────────────> プロフィールドロップダウン（Dropdown-profile: 721:5223）
|                           |    ├─ Profile: プロフィール画面へ
|                           |    ├─ Sign out: ログアウト → Login 画面へ
|                           |    └─ Admin Dashboard: 管理画面へ（admin権限のみ）
+---------------------------+
```

### 3.3 Keyvisual (Hero) からの遷移

```
+---------------------------+
|     Keyvisual (B)         |
+---------------------------+
|                           |
| [ABOUT AWARDS]──────────> Awards Information ページ
|                           |
| [ABOUT KUDOS]───────────> Sun* Kudos ページ
|                           |
| [Countdown]              （遷移なし / リアルタイム自動更新）
|                           |
| [イベント情報]           （遷移なし / 静的表示）
|                           |
| [Root Further テキスト]  （遷移なし / 静的表示）
+---------------------------+
```

### 3.4 賞セクション (C) からの遷移

```
+---------------------------+
|   賞セクション (C)        |
+---------------------------+
|                           |
| [Top Talent カード]─────> /awards-information#top-talent
|                           |
| [Top Project カード]────> /awards-information#top-project
|                           |
| [Top Project Leader]────> /awards-information#top-project-leader
|                           |
| [Best Manager カード]───> /awards-information#best-manager
|                           |
| [Signature 2025]────────> /awards-information#signature-2025-creator
|                           |
| [MVP カード]────────────> /awards-information#mvp
|                           |
+---------------------------+

※ 各カードは画像・タイトル・「Chi tiết」ボタンのいずれをクリックしても同一の遷移先
※ 遷移先ではハッシュタグ（アンカー）により該当の賞セクションへ自動スクロール
```

### 3.5 Sun* Kudos セクション (D) からの遷移

```
+---------------------------+
|   Sun* Kudos (D)          |
+---------------------------+
|                           |
| [Chi tiết ボタン]───────> Sun* Kudos ページ
|                           |
+---------------------------+
```

### 3.6 Widget Button からの遷移

```
+---------------------------+
|   Widget Button (6)       |
|   （右下固定）            |
+---------------------------+
|                           |
| [Widget]────────────────> クイックアクションメニュー（オーバーレイ表示）
|                           |    └─ [Viết Kudos] ──> Kudo作成モーダル（同一ページ内）
|                           |
+---------------------------+
```

---

## 4. ユーザーインタラクション一覧

### 4.1 クリック操作

| No. | 操作対象 | アクション | 遷移先/結果 | 備考 |
|---|---|---|---|---|
| INT-01 | A1.1 LOGO | クリック | ページトップへスクロール | 同一画面内遷移 |
| INT-02 | A1.2 About SAA 2025 | クリック | Homepage SAA（トップ） | selected状態の場合はトップへスクロール |
| INT-03 | A1.3 Awards Information | クリック | Awards Information ページ | ページ遷移 |
| INT-04 | A1.5 Sun* Kudos | クリック | Sun* Kudos ページ | ページ遷移 |
| INT-05 | A1.6 Notification | クリック | 通知パネル表示 | オーバーレイ |
| INT-06 | A1.7 Language | クリック | 言語選択メニュー表示 | ドロップダウン（VN/EN） |
| INT-07 | A1.8 アカウント | クリック | プロフィールメニュー表示 | ドロップダウン（Profile/Sign out/Admin Dashboard） |
| INT-08 | B3.1 ABOUT AWARDS | クリック | Awards Information ページ | ページ遷移 |
| INT-09 | B3.2 ABOUT KUDOS | クリック | Sun* Kudos ページ | ページ遷移 |
| INT-10 | C2.1 Top Talent カード | クリック | Awards Information #top-talent | アンカー付きページ遷移 |
| INT-11 | C2.2 Top Project カード | クリック | Awards Information #top-project | アンカー付きページ遷移 |
| INT-12 | C2.3 Top Project Leader カード | クリック | Awards Information #top-project-leader | アンカー付きページ遷移 |
| INT-13 | C2.4 Best Manager カード | クリック | Awards Information #best-manager | アンカー付きページ遷移 |
| INT-14 | C2.5 Signature 2025 カード | クリック | Awards Information #signature-2025-creator | アンカー付きページ遷移 |
| INT-15 | C2.6 MVP カード | クリック | Awards Information #mvp | アンカー付きページ遷移 |
| INT-16 | D2.1 Chi tiết ボタン | クリック | Sun* Kudos ページ | ページ遷移 |
| INT-17 | 6 Widget Button | クリック | クイックアクションメニュー表示 | フローティングオーバーレイ |
| INT-17b | Viết Kudos（ウィジェットメニュー内） | クリック | Viết Kudosモーダル表示 | 同一ページ内モーダル |
| INT-18 | 7.1 Footer LOGO | クリック | ページトップへスクロール | A1.1 と同等 |
| INT-19 | 7.2 Footer About SAA 2025 | クリック | Homepage SAA（トップ） | A1.2 と同等 |
| INT-20 | 7.3 Footer Awards Information | クリック | Awards Information ページ | A1.3 と同等 |
| INT-21 | 7.4 Footer Sun* Kudos | クリック | Sun* Kudos ページ | A1.5 と同等 |
| INT-22 | 7.5 Tieu chuan chung | クリック | Tieu chuan chung ページ | Footer限定リンク |

### 4.2 ホバー操作

| No. | 操作対象 | ホバー時の挙動 |
|---|---|---|
| HOV-01 | ヘッダーメニューリンク (A1.2-A1.5) | 背景がハイライト表示 |
| HOV-02 | B3.1 ABOUT AWARDS ボタン | 黄色背景に変化（ホバー状態） |
| HOV-03 | B3.2 ABOUT KUDOS ボタン | 黄色背景に変化（B3.1 のホバー状態と同一表示） |
| HOV-04 | 賞カード (C2.1-C2.6) | カードが軽く浮き上がり、枠線/光彩が強調 |
| HOV-05 | 各「Chi tiết」ボタン | ボタンのハイライト |
| HOV-06 | フッターリンク (7.2-7.5) | ヘッダーリンクと同等のホバー効果 |

### 4.3 自動更新

| No. | 対象 | 挙動 | 更新間隔 |
|---|---|---|---|
| AUTO-01 | B1.3 カウントダウン | 残り時間のリアルタイム減算表示 | 毎分 |
| AUTO-02 | A1.6 通知バッジ | 未読通知がある場合に赤バッジ表示 | サーバー通知時 |

---

## 5. 状態管理

### 5.1 カウントダウンタイマー

| 状態 | 条件 | 表示 |
|---|---|---|
| カウントダウン中 | 現在時刻 < イベント開始時刻 | DAYS/HOURS/MINUTES の数値をリアルタイム更新。「Coming soon」ラベル表示 |
| カウントダウン終了 | 現在時刻 >= イベント開始時刻 | 全ブロックが「00」表示。「Coming soon」ラベルを非表示 |

**技術仕様:**
- イベント開始時刻は環境変数で設定（ISO-8601 フォーマットの datetime）
- 更新間隔: 毎分（1分ごと）
- 数値表示: 常に2桁のゼロパディング（例: 03, 09, 00）

### 5.2 ヘッダーナビゲーションのボタン状態

| 状態 | 表示 | 適用条件 |
|---|---|---|
| Selected（選択中） | テキスト黄色 + 下線 | 現在のページに対応するメニュー項目（Homepage では「About SAA 2025」） |
| Hover（ホバー） | 背景ハイライト | マウスオーバー時 |
| Normal（通常） | 通常テキスト表示 | デフォルト状態 |

**状態遷移:**
```
Normal ──(マウスオーバー)──> Hover ──(マウスアウト)──> Normal
Normal ──(ページ遷移)────> Selected
Selected ──(クリック)────> ページトップへスクロール（同一ページの場合）
Selected ──(別ページへ)──> Normal（元のページの項目）
```

### 5.3 CTA ボタン状態（B3.1 / B3.2）

| 状態 | ABOUT AWARDS (B3.1) | ABOUT KUDOS (B3.2) |
|---|---|---|
| Normal | 枠線スタイル（透過背景） | 枠線スタイル（透過背景） |
| Hover | 黄色背景（塗りつぶし） | 黄色背景（塗りつぶし） |

両ボタンは同一のホバーエフェクトを共有する。

### 5.4 賞カードの状態（C2.1-C2.6）

| 状態 | 表示 |
|---|---|
| Normal | 通常表示 |
| Hover | カードが軽く浮き上がり、枠線/光彩が強調される |

### 5.5 通知ベル（A1.6）

| 状態 | 表示 |
|---|---|
| 未読通知なし | ベルアイコンのみ |
| 未読通知あり | ベルアイコン + 赤バッジ |

### 5.6 言語状態（A1.7）

| 状態 | 表示 |
|---|---|
| ベトナム語選択中 | 「VN」表示 |
| 英語選択中 | 「EN」表示 |

言語を切り替えると、URLクエリパラメータ（`?lang=vi` または `?lang=en`）が更新され、全ページの全テキストが選択された言語に切り替わる。

### 5.7 プロフィールドロップダウン（A1.8）

| ユーザーロール | 表示メニュー項目 |
|---|---|
| 一般ユーザー | Profile / Sign out |
| 管理者（Admin） | Profile / Sign out / Admin Dashboard |

---

## 6. レスポンシブ対応

| セクション | デスクトップ | タブレット | モバイル |
|---|---|---|---|
| 賞カードグリッド (C2) | 3列グリッド | 2列グリッド | 2列グリッド |
| Keyvisual (B) | フル幅表示 | 縮小・折り返し | 縮小・折り返し |
| イベント情報 (B2) | 1行表示 | 折り返し | 折り返し |
| Root Further テキスト (B4) | 標準幅 | 自動折り返し | 自動折り返し |

---

## 7. 関連画面一覧

| 画面名 | Frame ID | 遷移元セクション | 遷移方式 |
|---|---|---|---|
| Login | 662:14387 | -- | Homepage への入口（認証後リダイレクト） |
| Awards Information (Hệ thống giải) | 313:8436 | Header, CTA, 賞カード | ページ遷移（アンカー付き可） |
| Sun* Kudos - Live board | 2940:13431 | Header, CTA, Kudos セクション | ページ遷移 |
| Dropdown-profile | 721:5223 | Header アカウントボタン | ドロップダウンオーバーレイ |
| Dropdown-profile Admin | 721:5277 | Header アカウントボタン（Admin権限時） | ドロップダウンオーバーレイ |
| Dropdown-ngôn ngữ | 721:4942 | Header 言語ボタン | ドロップダウンオーバーレイ |
| Countdown - Prelaunch page | 2268:35127 | -- | 不使用（イベント前もHomepage SAAを表示。カウントダウンが自動的に動作） |
| Viết Kudo | 520:11602 | Widget Button → Viết Kudos | モーダル表示（同一ページ内） |
