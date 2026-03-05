# 機能仕様書 - Homepage SAA

> Figma Frame: `2167:9026` | ファイルキー: `9ypp4enmFmdK3YAFJLIu6C`
> ステータス: spec | 最終更新: 2026-01-30

---

## 1. 概要

### 1.1 機能名
Homepage SAA（Sun* Annual Awards 2025 ホームページ）

### 1.2 目的
Sun* Annual Awards 2025 イベントのメインランディングページ。イベント情報の紹介、カウントダウン表示、賞カテゴリ一覧、Sun* Kudos（社員間の認定活動）の案内を提供する。

### 1.2.1 ページURL
- パス: `/`（ルートページ）
- ヘッダーナビでは「About SAA 2025」として表示される
- Constitution準拠: `src/app/page.tsx`

### 1.3 対象ユーザー
- Sun*社員（Sunner）全般
- イベント管理者（Admin権限）

### 1.4 ビジネスコンテキスト
「ROOT FURTHER」をテーマとしたSun* Annual Awards 2025の公式Webサイト。社員の参加促進・情報提供・賞への関心喚起を目的とする。

---

## 2. ユーザーストーリー

### US1: イベント概要の確認 [P1]

**As a** Sunner
**I want to** ホームページでSAA 2025イベントの基本情報を確認する
**So that** イベントの日時・場所・テーマを把握できる

#### 受入シナリオ

**シナリオ1: ページ初回アクセス**
- Given: ユーザーがログイン済みである
- When: ホームページにアクセスする
- Then: ヒーローセクションに「ROOT FURTHER」ロゴ、カウントダウンタイマー、イベント情報（日時: 26/12/2025、場所: Âu Cơ Art Center）が表示される

**シナリオ2: カウントダウン表示**
- Given: イベント開始日時が環境変数で設定されている（ISO-8601形式）
- When: ページを閲覧している
- Then: DAYS / HOURS / MINUTES がリアルタイムで更新される（毎分更新、2桁表示・ゼロパディング）

**シナリオ3: カウントダウン終了**
- Given: イベント開始時刻を過ぎた
- When: ページを閲覧している
- Then: 「Coming soon」テキストが非表示になり、カウントダウンは DAYS: 00 / HOURS: 00 / MINUTES: 00 で固定表示される

**シナリオ4: ページローディング中**
- Given: ユーザーがページにアクセスした直後
- When: コンテンツの読み込み中
- Then: 以下のセクションにスケルトンローダーが表示される:
  - カウントダウンタイマー（数字ボックス部分）
  - 賞カードグリッド（6枚のカードプレースホルダー）
  - Sun* Kudosセクション（テキスト＋画像部分）
  - ヘッダーのユーザーアバター・通知バッジ

**シナリオ5: 未認証アクセス**
- Given: ユーザーがログインしていない
- When: ホームページのURLにアクセスする
- Then: ログインページにリダイレクトされる。ログイン成功後、ホームページにリダイレクトされる

**シナリオ6: 環境変数未設定**
- Given: `EVENT_START_DATE` 環境変数が設定されていない、または無効なフォーマット
- When: ページにアクセスする
- Then: カウントダウンは非表示、「Coming soon」も非表示（イベント終了と同等の扱い）

---

### US2: 賞カテゴリの確認 [P1]

**As a** Sunner
**I want to** 各賞カテゴリの概要をホームページで確認する
**So that** 興味のある賞の詳細ページに素早くアクセスできる

#### 受入シナリオ

**シナリオ1: 賞一覧の表示**
- Given: ホームページにアクセスしている
- When: 「Hệ thống giải thưởng」セクションまでスクロールする
- Then: 6つの賞カード（Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP）が3列グリッドで表示される

**シナリオ2: 賞カードのクリック**
- Given: 賞カードが表示されている
- When: カードの画像、タイトル、または「Chi tiết」リンクをクリックする
- Then: Awards Information ページに遷移し、該当賞のハッシュタグ（slug）アンカーまで自動スクロールする

**シナリオ3: 賞カードのホバー**
- Given: 賞カードが表示されている
- When: カードにマウスをホバーする
- Then: カードが軽く浮上し、ボーダー/光のハイライトが適用される

---

### US3: ナビゲーション [P1]

**As a** Sunner
**I want to** ヘッダーのリンクから各ページに移動する
**So that** サイト内の情報に素早くアクセスできる

#### 受入シナリオ

**シナリオ1: ヘッダーナビゲーション**
- Given: ヘッダーが表示されている
- When: 「About SAA 2025」「Awards Information」「Sun* Kudos」リンクをクリックする
- Then: それぞれの対応ページに遷移する

**シナリオ2: 選択状態の表示**
- Given: ホームページを閲覧している
- When: ヘッダーを確認する
- Then: 「About SAA 2025」がゴールド色・下線付きの選択状態で表示される

**シナリオ3: ロゴクリック**
- Given: ヘッダーが表示されている
- When: ロゴをクリックする
- Then: ページ先頭にスクロールする

**シナリオ4: 選択中のリンクをクリック**
- Given: 現在「About SAA 2025」が選択状態
- When: 「About SAA 2025」をクリックする
- Then: ページ先頭にスクロールする

---

### US4: CTA（行動喚起）ボタン [P1]

**As a** Sunner
**I want to** ヒーローセクションのCTAボタンから詳細ページに移動する
**So that** 賞情報やKudos活動の詳細を確認できる

#### 受入シナリオ

**シナリオ1: ABOUT AWARDS ボタン**
- Given: ヒーローセクションが表示されている
- When: 「ABOUT AWARDS」ボタンをクリックする
- Then: Awards Information ページに遷移する

**シナリオ2: ABOUT KUDOS ボタン**
- Given: ヒーローセクションが表示されている
- When: 「ABOUT KUDOS」ボタンをクリックする
- Then: Sun* Kudos ページに遷移する

**シナリオ3: ボタンホバー効果**
- Given: CTAボタンが表示されている
- When: ボタンにマウスをホバーする
- Then: Normal状態からHover状態へ変化（背景色・テキスト色が切り替わる）

---

### US5: Sun* Kudos セクション [P2]

**As a** Sunner
**I want to** Sun* Kudos活動の概要をホームページで確認する
**So that** 同僚への感謝・認定活動に参加する動機づけを得る

#### 受入シナリオ

**シナリオ1: Kudosセクションの表示**
- Given: ホームページにアクセスしている
- When: Kudosセクションまでスクロールする
- Then: 「Phong trào ghi nhận」「Sun* Kudos」タイトル、説明文、「Chi tiết」ボタンが表示される

**シナリオ2: 詳細ボタンクリック**
- Given: Kudosセクションが表示されている
- When: 「Chi tiết」ボタンをクリックする
- Then: Sun* Kudos ページに遷移する

---

### US6: ユーザーメニュー [P2]

**As a** Sunner
**I want to** ヘッダーからプロフィールやアカウント設定にアクセスする
**So that** アカウント管理やサインアウトができる

#### 受入シナリオ

**シナリオ1: プロフィールドロップダウン**
- Given: ヘッダーが表示されている
- When: ユーザーアバターアイコンをクリックする
- Then: ドロップダウンメニューが表示される（Profile / Sign out / Admin Dashboard ※admin権限のみ）

**シナリオ2: 通知バッジ表示**
- Given: ヘッダーが表示されている
- When: 未読通知がある
- Then: ベルアイコンの右上に赤いバッジドット（8x8px）が常に表示される

**シナリオ3: 通知パネル開閉**
- Given: ヘッダーが表示されている
- When: ベルアイコンをクリックする
- Then: 通知パネルがオーバーレイで開く

**シナリオ4: ドロップダウン閉じ動作**
- Given: 通知パネル・プロフィールメニュー・言語メニューのいずれかが開いている
- When: メニュー外をクリックする、またはEscキーを押す
- Then: メニューが閉じ、トリガー要素にフォーカスが戻る

**シナリオ5: 言語切替**
- Given: ヘッダーが表示されている
- When: 言語ボタン（VN）をクリックする
- Then: 言語選択メニューが表示される（VN / EN）。選択後、URLクエリパラメータが更新され（`?lang=vi` または `?lang=en`）、全ページの全テキストが選択言語に切り替わる

---

### US7: ウィジェットボタン [P2]

**As a** Sunner
**I want to** 画面右下のフローティングボタンから素早くアクションにアクセスする
**So that** どの位置にいても主要機能にアクセスできる

#### 受入シナリオ

**シナリオ1: ウィジェットボタン表示**
- Given: ページのどの位置でも
- When: 画面を確認する
- Then: 右下にゴールドの丸いボタン（ペンアイコン / SAAアイコン）が固定表示される

**シナリオ2: クリック**
- Given: ウィジェットボタンが表示されている
- When: ボタンをクリックする
- Then: クイックアクションメニューが展開され、「Viết Kudos」オプションが表示される

**シナリオ3: Viết Kudos モーダル**
- Given: クイックアクションメニューが展開されている
- When: 「Viết Kudos」をクリックする
- Then: 現在のページ上にKudo作成モーダルが表示される（ページ遷移なし）

**シナリオ4: モーダル閉じ動作**
- Given: Viết Kudosモーダルが表示されている
- When: モーダル外をクリックする、またはEscキーを押す、または「閉じる」ボタンをクリックする
- Then: モーダルが閉じ、元のページに戻る

---

### US8: フッターナビゲーション [P3]

**As a** Sunner
**I want to** ページ下部からもサイトナビゲーションを利用する
**So that** スクロール後でもページ間移動が容易にできる

#### 受入シナリオ

**シナリオ1: フッターリンク**
- Given: フッターが表示されている
- When: 「About SAA 2025」「Awards Information」「Sun* Kudos」をクリックする
- Then: 対応するページに遷移する（ヘッダーのリンクと同じ動作）

**シナリオ2: Tiêu chuẩn chung リンク**
- Given: フッターが表示されている
- When: 「Tiêu chuẩn chung」リンクをクリックする
- Then: 共通基準ページ（Tiêu chuẩn chung）に遷移する（※遷移先のFrame ID・URLパスは別途確認が必要）

---

## 3. UI/UX要件

### 3.1 コンポーネント一覧

| No. | コンポーネント | Node ID | 説明 |
|---|---|---|---|
| **A: ヘッダー** | | | |
| A1 | Header | `2167:9091` | 固定ヘッダー（ロゴ、ナビ、通知、言語、ユーザー） |
| A1.1 | Logo | `I2167:9091;178:1033` | Sun* SAAロゴ（52x48px） |
| A1.2 | Nav Selected | `I2167:9091;186:1579` | 選択状態ナビリンク（About SAA 2025） |
| A1.3 | Nav Hover | `I2167:9091;186:1587` | ホバー状態ナビリンク（Awards Information） |
| ~~A1.4~~ | *(欠番)* | - | Figmaデザイン上で欠番。A1.5に続く |
| A1.5 | Nav Normal | `I2167:9091;186:1593` | 通常状態ナビリンク（Sun* Kudos） |
| A1.6 | Notification | `I2167:9091;186:2101` | 通知ベル（40x40px、未読時赤バッジ付き） |
| A1.7 | Language | `I2167:9091;186:1696` | 言語切替ボタン（108x56px、国旗+テキスト+矢印） |
| A1.8 | UserAvatar | `I2167:9091;186:1597` | ユーザープロフィールアイコン（40x40px） |
| **B: ヒーロー/キービジュアル** | | | |
| 3.5 | Keyvisual | `2167:9027` | ヒーロー全体（背景画像+グラデーションオーバーレイ、1512x1392px） |
| B1 | Countdown | `2167:9035` | カウントダウンタイマーセクション |
| B1.2 | ComingSoon | `2167:9036` | 「Coming soon」テキスト（イベント後非表示）※Figma上は「Comming soon」と表記されているがタイポの可能性。実装時は正しい英語「Coming soon」を使用 |
| B1.3 | Timer | `2167:9037` | DAYS/HOURS/MINUTESタイマー（429x128px） |
| B1.3.1 | Days | `2167:9038` | 日数カウントダウンタイル（116x128px） |
| B1.3.2 | Hours | `2167:9043` | 時間カウントダウンタイル |
| B1.3.3 | Minutes | `2167:9048` | 分カウントダウンタイル |
| B2 | EventInfo | `2167:9053` | イベント日時・場所・配信情報 |
| B3 | CTAButtons | `2167:9062` | CTAボタングループ（flex row, gap:40px） |
| B3.1 | AboutAwards | `2167:9063` | 「ABOUT AWARDS」ボタン（276x60px） |
| B3.2 | AboutKudos | `2167:9064` | 「ABOUT KUDOS」ボタン |
| B4 | Content | `5001:14827` | Root Further説明テキスト（justified） |
| **C: 賞セクション** | | | |
| C1 | AwardsHeader | `2167:9069` | 賞セクションヘッダー（キャプション+区切り線+見出し+説明文「Các hạng mục sẽ được trao giải theo TOP những người xuất sắc nhất.」） |
| C2 | AwardList | `5005:14974` | 賞カードグリッド（3列×2行） |
| C2.1 | TopTalent | `2167:9075` | Top Talent賞カード |
| C2.1.1 | PictureAward | `I2167:9075;214:1019` | 賞カード画像（336x336px、金縁） |
| C2.1.2 | AwardTitle | `I2167:9075;214:1021` | 賞名テキスト |
| C2.1.3 | AwardDesc | `I2167:9075;214:1022` | 賞説明テキスト（最大2行+ellipsis） |
| C2.1.4 | DetailButton | `I2167:9075;214:1023` | 「Chi tiết」リンクボタン（矢印アイコン付き） |
| C2.2 | TopProject | `2167:9076` | Top Project賞カード（C2.1と同構成） |
| C2.3 | TopProjectLeader | `2167:9077` | Top Project Leader賞カード |
| C2.4 | BestManager | `2167:9079` | Best Manager賞カード |
| C2.5 | Signature2025 | `2167:9080` | Signature 2025 - Creator賞カード |
| C2.6 | MVP | `2167:9081` | MVP (Most Valuable Person) 賞カード |
| **D: Sun* Kudos** | | | |
| D1 | KudosSection | `3390:10349` | Sun* Kudos紹介セクション（1224x500px） |
| D2 | KudosContent | `I3390:10349;313:8419` | Kudosコンテンツブロック（457x408px、左配置） |
| D2.1 | KudosDetailBtn | `I3390:10349;313:8426` | Kudos「Chi tiết」ボタン |
| **その他** | | | |
| 6 | WidgetButton | `5022:15169` | フローティングウィジェットボタン（106x64px、右下固定） |
| 7 | Footer | `5001:14800` | フッター |
| 7.1 | FooterLogo | `I5001:14800;342:1408` | フッターロゴ（69x64px） |
| 7.2 | FooterAboutSAA | `I5001:14800;342:1410` | フッター「About SAA 2025」リンク |
| 7.3 | FooterAwardsInfo | `I5001:14800;342:1411` | フッター「Awards Information」リンク |
| 7.4 | FooterKudos | `I5001:14800;342:1412` | フッター「Sun* Kudos」リンク |
| 7.5 | FooterStandards | `I5001:14800;1161:9487` | フッター「Tiêu chuẩn chung」リンク |

### 3.2 レイアウト仕様

**design-style.md参照** - レイアウト構造図、コンポーネントサイズ、スペーシング値の詳細

### 3.3 レスポンシブ対応

| ブレークポイント | 賞グリッド | ナビゲーション | カウントダウン |
|---|---|---|---|
| Desktop (> 1024px) | 3列 | 水平ナビ | フル表示 |
| Tablet (640px〜1024px) | 2列 | 水平ナビ（縮小） | 縮小 |
| Mobile (< 640px) | 2列 | ハンバーガーメニュー | 縮小 |

※ブレークポイントはプロジェクトConstitutionに準拠（Tailwind CSS: `sm:640px`, `md:768px`, `lg:1024px`）

### 3.4 アクセシビリティ要件

- **画像**: ロゴ・賞カード画像にalt属性を設定
- **ナビゲーション**: `aria-current="page"` で現在ページを示す。skip-to-contentリンクを提供
- **見出し階層**: `<h1>` ROOT FURTHER → `<h2>` セクション見出し（Hệ thống giải thưởng、Sun* Kudos）→ `<h3>` 賞名
- **カウントダウン**: `aria-live="polite"` + `role="timer"` で更新を通知
- **フォーカス管理**: 全インタラクティブ要素にvisibleなフォーカスインジケータ（2px solid `#ffea9e`）。ドロップダウン展開時はEscで閉じ、トリガーにフォーカス戻し
- **キーボード操作**: Tab順序が視覚的配置と一致。Enterでクリック動作。ドロップダウンは矢印キーで選択
- **カラーコントラスト**: WCAG 2.1 AA以上。ゴールドテキスト(`#ffea9e`)on ダーク背景(`#00101a`)は十分なコントラスト比を確保
- **モーション**: カウントダウンの更新以外に自動アニメーションなし。`prefers-reduced-motion` 対応推奨

---

## 4. データ要件

### 4.1 表示データ

| フィールド | 型 | 説明 | ソース |
|---|---|---|---|
| eventTargetDate | datetime (ISO-8601) | イベント開始日時 | 環境変数 |
| eventDate | string | イベント日付表示 | 静的「26/12/2025」 |
| eventVenue | string | イベント会場 | 静的「Âu Cơ Art Center」 |
| livestreamNote | string | 配信情報 | 静的「Tường thuật trực tiếp qua sóng Livestream」 |
| awards | Award[] | 賞カテゴリ一覧 | API/静的 |
| awards[].title | string | 賞名 | - |
| awards[].description | string | 賞の説明（1〜2行） | - |
| awards[].image | string | 賞サムネイル画像URL | - |
| awards[].slug | string | URLハッシュタグ用スラッグ（例: `top-talent`） | - |
| awards[].detailUrl | string | 遷移先URL（`/awards-information#{slug}`で構築） | 計算値 |
| kudosTitle | string | Kudosセクションタイトル | 静的「Sun* Kudos」 |
| kudosSubtitle | string | Kudosサブタイトル | 静的「Phong trào ghi nhận」 |
| kudosBadge | string | Kudos新機能バッジテキスト | 静的「ĐIỂM MỚI CỦA SAA 2025」 |
| kudosDescription | string | Kudos活動の説明文 | 静的 |
| kudosImage | string | Kudosセクション右側画像URL | 静的 |
| hasUnreadNotifications | boolean | 未読通知の有無 | API |
| currentLanguage | enum (vi\|en) | 現在の言語（URLクエリ `?lang=` から取得）。UI表示は VN/EN、URL値は vi/en | URLクエリパラメータ |
| currentUser | User | ログインユーザー情報 | 認証 |
| currentUser.role | enum | ユーザー権限（user\|admin） | 認証 |

### 4.2 バリデーション

| フィールド | ルール |
|---|---|
| eventTargetDate | ISO-8601形式、有効な日時 |
| カウントダウン値 | 0以上、2桁ゼロパディング表示 |
| 賞説明文 | 最大2行表示、超過分は省略記号（...） |

---

## 5. API要件（予測）

| エンドポイント | メソッド | 目的 |
|---|---|---|
| `/api/awards` | GET | 賞カテゴリ一覧の取得 |
| `/api/notifications/unread-count` | GET | 未読通知数の取得 |
| `/api/user/profile` | GET | ログインユーザー情報の取得 |
| `/api/user/language` | PUT | 言語設定の更新（※ URLクエリパラメータ `?lang=vi\|en` で管理。サーバー側永続化が必要な場合のみ使用） |
| `/api/notifications` | GET | 通知一覧の取得（パネル表示用） |

※ 上記はUI分析に基づく予測。実際のAPI設計は要確認。

### 5.1 APIエラーハンドリング（予測）

| エラーケース | UI挙動 |
|---|---|
| `/api/awards` 失敗 | 賞セクションにエラーメッセージ表示、リトライボタン |
| `/api/notifications/unread-count` 失敗 | バッジ非表示（サイレント失敗） |
| `/api/user/profile` 失敗 | ログインページへリダイレクト（認証切れ想定） |
| ネットワークエラー全般 | トースト通知でエラー表示 |

---

## 6. 状態管理

### 6.1 ローカルコンポーネント状態

| 状態 | 型 | 初期値 | 説明 |
|---|---|---|---|
| countdownDays | number | 計算値 | 残り日数 |
| countdownHours | number | 計算値 | 残り時間 |
| countdownMinutes | number | 計算値 | 残り分 |
| isEventStarted | boolean | false | イベント開始フラグ |
| isProfileMenuOpen | boolean | false | プロフィールメニュー開閉 |
| isLanguageMenuOpen | boolean | false | 言語メニュー開閉 |
| isNotificationPanelOpen | boolean | false | 通知パネル開閉 |
| isWidgetMenuOpen | boolean | false | ウィジェットメニュー開閉 |
| isKudoModalOpen | boolean | false | Viết Kudosモーダル開閉 |
| isPageLoading | boolean | true | ページ初回ローディング中 |
| awardsLoadError | boolean | false | 賞データ取得エラーフラグ |

### 6.2 グローバル状態

| 状態 | 型 | 説明 |
|---|---|---|
| currentUser | User | ログインユーザー情報 |
| currentLanguage | 'vi' \| 'en' | 選択言語（URLクエリパラメータ `?lang=` で管理） |
| hasUnreadNotifications | boolean | 未読通知フラグ |

### 6.3 キャッシュ要件

- 賞カテゴリ一覧: ページ遷移間でキャッシュ（内容が静的に近いため）
- ユーザー情報: セッション中キャッシュ
- 通知状態: リアルタイム更新またはポーリング

---

## 7. 画面遷移

| 遷移元 | アクション | 遷移先 |
|---|---|---|
| ロゴ (Header/Footer) | クリック | ページ先頭へスクロール |
| Nav「About SAA 2025」 | クリック | Homepage SAA（= About SAA 2025ページ。既にホームページ上の場合はページ先頭へスクロール） |
| Nav「Awards Information」 | クリック | Awards Informationページ |
| Nav「Sun* Kudos」 | クリック | Sun* Kudosページ |
| CTAボタン「ABOUT AWARDS」 | クリック | Awards Informationページ |
| CTAボタン「ABOUT KUDOS」 | クリック | Sun* Kudosページ |
| 賞カード | クリック | Awards Information#{award-slug} |
| Kudos「Chi tiết」 | クリック | Sun* Kudosページ |
| アバターアイコン | クリック | プロフィールドロップダウン表示 |
| ベルアイコン | クリック | 通知パネル表示 |
| 言語ボタン | クリック | 言語選択メニュー表示 |
| ウィジェットボタン | クリック | クイックアクションメニュー表示 |
| ウィジェット「Viết Kudos」 | クリック | Viết Kudosモーダル表示（同一ページ内） |
| フッター「Tiêu chuẩn chung」 | クリック | 共通基準ページ |

詳細なスクリーンフローは [SCREENFLOW.md](./SCREENFLOW.md) を参照。

---

## 8. 備考

- カウントダウンの目標日時は環境変数`EVENT_START_DATE`（ISO-8601形式）で管理する
- イベント情報（時間・場所・配信情報）は静的テキストとして実装可能
- 賞カテゴリのデータが静的か動的かはバックエンド設計による
- ヘッダーは全ページ共通コンポーネントとして実装推奨
- フッターも全ページ共通コンポーネントとして実装推奨
- 視覚仕様の詳細は [design-style.md](./design-style.md) を参照
- **i18n**: 全ページ・全テキストが対象。言語はURLクエリパラメータ `?lang=vi`（ベトナム語）/ `?lang=en`（英語）で管理。ヘッダー言語切替ボタンの表示は VN / EN。デフォルト言語は `vi`

---

## 9. SEO / メタタグ要件

| メタタグ | 値 |
|---|---|
| `<title>` | Sun* Annual Awards 2025 - ROOT FURTHER |
| `<meta name="description">` | Sun* Annual Awards 2025 公式サイト。イベント情報、賞カテゴリ、Sun* Kudos活動の詳細を確認できます。 |
| `<meta name="viewport">` | `width=device-width, initial-scale=1` |
| Open Graph `og:title` | Sun* Annual Awards 2025 |
| Open Graph `og:description` | ROOT FURTHER - Sun* Annual Awards 2025 |
| Open Graph `og:image` | ROOT FURTHERキービジュアル画像URL |
| Open Graph `og:type` | website |

※ Next.js App Routerの `metadata` export または `generateMetadata` を使用して設定する。言語切替時にメタタグも対応言語に切り替わること。
