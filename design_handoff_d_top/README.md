# Handoff: 合同会社D トップページ「D は、つくる側に立つ。」

## Overview
合同会社D（D LLC）コーポレートサイトのトップページを新デザインに置き換える。対象は `jinjinsansan/dinc` の `site/`（Next.js 16 App Router / React 19 / TypeScript）。本番 https://www.d-llc.net 。

現行（黄色・Dela Gothic・ドット文字・アーティファクト中心）から、落ち着いた信頼感のある企業サイトへ変更する。中心となるモチーフは、社名「D」を **縦の線＝人（育成・コミュニティ）** と **曲線＝プロダクト（自社サービス）** の2パーツに分けた図形。

## About the Design Files
同梱の `.dc.html` は **HTMLで作ったデザインリファレンス** で、そのまま本番に使うコードではない。`site/` の既存構成（App Router、`components/`、`lib/`）に合わせて React コンポーネントとして作り直すこと。
- `Top-Stand.dc.html` … トップページ本体。`compact` プロパティで PC／スマホのヘッダーを切り替えている。それ以外の部分は container query 単位（`cqi`）で流動的に組んでいる。
- `D Top.dc.html` … PC 1440 とスマホ 390 を並べたプレビュー用キャンバス（実装対象外）。
- `support.js` … プレビュー用のランタイム（実装対象外）。

実装では `cqi` を `vw`、または `.wrap` に `container-type:inline-size` を付けたうえでの `cqi` に置き換えてよい。ヘッダーの PC／スマホ切り替えはメディアクエリ（`max-width: 860px` 目安）で行う。

## Fidelity
**High-fidelity。** 色・書体・サイズ・余白・角丸・ホバーは最終値。数値はこの README と HTML の両方に書いてある。

## 守ること
- 会社情報（会社名・設立・代表者・事業内容・所在地・連絡先）は `site/lib/data.ts` の `company` をそのまま使う。値を変えない。
- 実在しない実績・利用者数・お客様の声・受賞歴・取引先ロゴを追加しない。
- 「参加者数」は **空欄の点線枠** のまま出す（数値が決まるまで）。
- 人物写真・ストック写真は使わない。画像は使わず、図形と文字だけで構成する。

---

## Design Tokens

### Colors
| token | hex | 用途 |
|---|---|---|
| `--paper` | `#F4F3EF` | 基本背景 |
| `--ink` | `#0E0E0E` | 文字・黒面・縦の線 |
| `--signal` | `#F0501E` | 朱。曲線・面・丸ボタン。**小さい文字色には使わない**（紙地とのコントラストは 3.2:1 なので大見出しのみ可）。朱の面の上の文字は必ず ink（5.3:1） |
| `--sub` | `#56544F` | 補足文字（紙地上 7:1） |
| `--body2` | `#3A3935` | リード文 |
| `--line` | `#D8D5CE` | 細い区切り線 |
| `--surface` | `#E9E7E1` | 参加ステップの面 |
| `--on-ink-sub` | `#BDBAB2` | 黒地上の補足文字（9:1） |
| `--ink-line` | `#2E2D2B` | 黒地上の区切り線 |
| `--dash` | `#6E6C66` | 黒地上の空欄枠の点線 |

使う色はこれだけ。グラデーション、ぼかし影、透明度で薄めた文字（例外：サービス行の説明文 `opacity:.8`）は使わない。

### Typography
- 書体は1つだけ：**Zen Kaku Gothic New**（400 / 500 / 700 / 900）。`next/font/google` で読み込み、現在の Dela Gothic One と DotGothic16 は外す。
- 全体に `font-feature-settings:'palt' 1`。日付は `font-variant-numeric: tabular-nums`。
- 見出しは `word-break: keep-all; overflow-wrap: anywhere;` にし、`<wbr>` を文節の区切りに入れる（既存の `Phrases` コンポーネントと「|」区切りで代用できる）。

| 役割 | size（390 → 1440） | weight | line-height | letter-spacing |
|---|---|---|---|---|
| H1 ヒーロー | `clamp(60px, 8.4cqi, 128px)` | 900 | 1.12 | -0.035em |
| H2 セクション | `clamp(36px, 5cqi, 76px)` | 900 | 1.2 | -0.03em |
| H2 お問い合わせ | `clamp(40px, 6.4cqi, 96px)` | 900 | 1.15 | -0.035em |
| サービス名 | `clamp(34px, 4.6cqi, 68px)` | 900 | 1.15 | -0.035em |
| H3 柱見出し | `clamp(24px, 2.4cqi, 34px)` | 900 | 1.35 | -0.02em |
| 結びの文（事業） | `clamp(24px, 2.6cqi, 38px)` | 700 | 1.45 | -0.02em |
| 学べること行 | `clamp(20px, 2cqi, 28px)` | 700 | 1.45 | -0.01em |
| リード | `clamp(16px, 1.25cqi, 18px)` | 400 | 1.85 | — |
| 本文 | 16px | 400 | 1.85 | — |
| セクションラベル | 14px | 700 | — | — |
| 補足・日付 | 13px | 400–700 | — | — |

### Spacing / Layout
- コンテンツ幅 `max-width: 1312px; margin: 0 auto;`
- 左右余白 `clamp(20px, 4cqi, 64px)`
- セクション上下 `clamp(80px, 10cqi, 160px)`（ヒーローは上 `clamp(40px,6cqi,96px)`、下 `clamp(72px,9cqi,144px)`）
- 見出しブロック内の間隔 24px。セクション内の大きなまとまり同士の間隔は `clamp(40px,5cqi,72px)`〜`clamp(56px,6cqi,96px)`
- 2カラムは `display:flex; flex-wrap:wrap; gap` と `flex: 1 1 <basis>` で組む（basis はおおむね 320〜440px）。画面幅が足りなくなれば自然に1列に落ちる。
- 紙地のセクション同士は `border-top: 1.5px solid #0E0E0E` で区切る（サービス → コミュニティ → 発信 → お知らせ/会社概要）。

### Radius
- ボタン・チップ：`999px`（ピル型）
- 参加ステップの面：16px
- 黒の帯・YouTubeのブロック：24px
- 空欄枠：10px
- 図形「D」の曲線：`border-radius: 0 999px 999px 0`

### Shadows
なし。輪郭線のあるボタンは `box-shadow: inset 0 0 0 1.5px #0E0E0E`（線で高さがずれないようにするため）。

### 押せるもの
すべて高さ 44px 以上。主ボタン 56px、お問い合わせのボタン 64px、ナビのリンク 44px、スマホメニューの行 60px。

---

## 部品

### ロゴマーク（ヘッダー・フッター）
縦棒と曲線を並べた D。ヘッダー：高さ 26px、棒 6px（ink）、間隔 3px、曲線は幅 16px・線幅 6px の朱（`border:6px solid; border-left:0; border-radius:0 99px 99px 0`）。フッター：高さ 20px、線幅 5px、棒は paper。後ろに「合同会社D」（15px / 700 / letter-spacing .04em）。

### 図形「D」（ヒーロー右側）
- 高さ `clamp(240px, 40cqi, 560px)`
- 縦の線：幅 `clamp(48px, 8cqi, 112px)`、塗り ink
- 間隔：`clamp(12px, 2cqi, 28px)`
- 曲線：幅 `clamp(149px, 24.8cqi, 347px)`、`box-sizing:border-box; border: clamp(48px,8cqi,112px) solid #F0501E; border-left:0; border-radius:0 999px 999px 0;`
- 図形の下に、それぞれの幅に揃えて「人」「プロダクト」（13px / 700）。図形は `aria-hidden`。
- 比率は 縦の線：間隔：曲線 = 0.2H : 0.05H : 0.62H、線の太さは 0.2H。これを崩さない。

### ボタン
- 主：ink の地に paper の文字、ピル型、高さ 56、左右 28、700。矢印「→」との間隔 18px。ホバーで朱の地に ink の文字。
- 輪郭：透明の地に inset 1.5px の ink 線。ホバーで ink の地に paper の文字。
- 朱：朱の地に ink の文字。ホバーで paper の地。
- ホバーの変化は `background` と `color` だけ。

### セクションラベル
8×8px の朱の四角＋ラベル文字（14px / 700）、間隔 10px。

### サービス行（データ駆動）
- `ul` の上に 1.5px の ink 線、各行の下にも 1.5px の ink 線。
- 行は全体がリンク：`flex-wrap`。名前（basis 360）／種別＋説明（basis 320、種別は 13px / 700、説明は opacity .8）／丸ボタン（56px、朱、「↗」22px）。
- 行の内側余白：上下 `clamp(24px,3cqi,40px)`、左右 `clamp(0px,1.5cqi,24px)`。
- ホバーで行全体が反転（ink の地に paper の文字）、`transition: background .25s, color .25s`。
- **データは配列に1件足すだけで並ぶようにする。** `site/lib/services.ts` を新しく作る想定：
  ```ts
  export type Service = { name: string; kind: string; desc: string; href: string };
  export const services: Service[] = [
    { name: '競馬AIアプリ', kind: 'アプリ', desc: '（要確認）', href: '' },
    { name: '馬物語', kind: 'Webサービス', desc: '（要確認）', href: '' },
    { name: 'サラブライド', kind: 'ゲーム', desc: 'サラブレッドを育てて、レースに送り出す育成競馬ゲーム。', href: '' },
  ];
  ```
  デザイン内の一言説明は仮の文。本物の文言とURLは依頼者に確認する。`href` が空のときは行をリンクにせず、丸ボタンも出さない。

### 空欄の数値枠
ラベル（13px、黒地では `#BDBAB2`）＋ 高さ 44px の枠 `1.5px dashed #6E6C66; border-radius:10px`。`aria-label="参加者数（未記入）"` を付ける。

---

## Screens / Views — トップページ（上から順に）

1. **ヘッダー**（高さ 80、背景は paper、固定しない）
   - PC：左にロゴ。右にナビ「事業／サービス／育成・コミュニティ／発信／会社概要」（14px / 500、左右余白 10、ホバーで下線 2px・offset 6px）と、ピル型の黒ボタン「お問い合わせ」。
   - スマホ：右に黒のピル型ボタン「メニュー」（88×44）。押すとヘッダーの真下に ink のパネルが開き、各項目は 20px / 700・高さ 60・下線 `#2E2D2B`。最後に朱のピル型ボタン「お問い合わせ」。開いている間はボタンの文字が「閉じる」。リンクを押したら閉じる。`aria-expanded` を付ける。

2. **ヒーロー** `#top`
   - 左（basis 620）：小見出し「合同会社D　AIを使う、個人開発の会社」（14 / 500 / sub）→ H1「D は、／つくる側に／立つ。」（3行、`<br>`）→ リード「使うだけでは、終わらせない。AIで考え、つくり、届けるところまで、自分たちの手でやる会社です。つくれる人を育て、その仲間と一緒に、自社のアプリやSaaSを企画・開発・運営しています。」（最大幅 30em）→ ボタン「つくっているもの →」（主、#services へ）と「仲間になる」（輪郭、#community へ）。
   - 右：図形「D」。PC では下端揃えで右に置く。スマホでは本文の下に回り込む。

3. **事業** `#business`（ink の地、文字は paper）
   - ラベル「事業」、H2「縦の線は、人。／曲線は、プロダクト。」、補足「D のかたちには、私たちの2つの仕事が入っています。」（`#BDBAB2`）
   - 2つの柱を `gap:1px` と `background:#2E2D2B` で区切って並べる（basis 340）。左の柱は頭に幅 `clamp(14px,1.4cqi,20px)` の paper の縦棒を付ける。右の柱は頭に、幅 `clamp(40px,4cqi,56px)`・線の太さ同じの朱の曲線を付ける。
     - 「人を育てて、つなぐ」：AIでさまざまなものを形にできる個人開発者を育て、集め、つなげています。学べる場所と、コミュニティをつくっています。
     - 「自社サービスを、つくって届ける」：AIでつくるアプリやSaaSを、企画から開発、運営まで自分たちで手がけています。
   - 結び：「ふたつが合わさって、はじめて D になる。」＋「育てた開発者たちと一緒にサービスをつくる。そのサービスを使ってくれる人たちが、そのまま次の市場になる。2つの事業は、別々ではなく一本の線でつながっています。」

4. **サービス** `#services`
   - ラベル「サービス」、H2「自分たちで、使われるものを。」、右に「企画から運営まで、すべて社内でつくっています。」
   - サービス行のリスト（上の「部品」を参照）。

5. **育成・コミュニティ** `#community`
   - H2「ひとりで作る人を、ひとりにしない。」、右に「これからAIで何かをつくりたい人にも、もうつくっている個人開発者にも。学べる場所と、同じ温度で話せる仲間を用意しています。」
   - 左（flex 3）「学べること」：AIでつくるアプリ・SaaSの企画と設計／AIと組んで進める実装／公開してからの運営とセキュリティ／個人開発で頼れるOSSの選び方（大きな文字の行、下線は line 色）
   - 右（flex 2）「参加のしかた」：surface の面で3段。数字 28px / 900。1 読む・見る「無料の記事とYouTubeで、つくる流れにふれる。」／2 参加する「同じようにつくる人たちの輪に入る。」／3 一緒につくる「D のサービス開発に加わる。」
   - ink の帯（角丸 24）：「仲間と進捗や悩みを分けあえる場所です。力が合えば、D のサービスづくりに一緒に加わることもできます。」＋参加者数の空欄枠＋朱ボタン「参加について聞いてみる →」（#contact へ）。

6. **発信** `#media`
   - H2「つくった過程は、隠さない。」
   - 左（flex 3）「記事」：最新記事（`lib/articles.ts` から取得。日付は 13px、タイトルは `clamp(19px,1.7cqi,24px)` / 700）と、ピル型のリンク「記事一覧（/articles）」「OSS集（/oss）」「タイプ診断（/shindan）」。
   - 右（flex 2）：朱のブロック（角丸 24、最小高さ 240）全体を YouTube チャンネルへの1本のリンクにする。中身は「YouTube」「チャンネルを見る ↗」「AIでつくる過程と考え方を、動画で公開しています。」。ホバーで `translateY(-4px)`、.25s。**動画ごとの掲載はしない。** チャンネルURLは `lib/data.ts` に `youtubeChannel` として足す（URLは要確認）。

7. **お知らせ ／ 会社概要**（2カラム、`#news` と `#company`）
   - お知らせ：`data.ts` の `news`。日付とカテゴリを 13px の sub 色で並べ（cat の ARTICLE→「記事」、COMPANY→「会社」）、その下にタイトル（500）。現行の `catColor` / `catBg` は使わない。
   - 会社概要：`data.ts` の `company` の `kj`（14px sub、幅 96）と `v`（500）。`href` のある行はリンクにする。

8. **お問い合わせ** `#contact`（朱の地、文字は ink）
   - H2「一緒につくる話を、しませんか。」、`contactTopics` をピル型の輪郭チップで並べる、ink のボタン「お問い合わせフォームへ →」（64px）。既存の `Contact.tsx` のフォームは、このセクションの下に置くかボタンの遷移先にする。フォーム本体の見た目もこのトークンに合わせる（入力欄は 1.5px ink の線、角丸 12、高さ 52 以上）。

9. **フッター**（ink の地）：ロゴ、`footerLinks`（14px、`#BDBAB2`、ホバーで paper）、「© 2026 D LLC 合同会社D」（12px）。

## Interactions & Behavior
- 状態はスマホメニューの開閉（`menuOpen: boolean`）だけ。
- ホバー：ボタンは色の入れ替え、サービス行は反転（.25s）、YouTube ブロックは少し浮く（.25s）、テキストリンクは下線。
- フォーカス：ブラウザ標準を消さないこと。付けるなら `outline: 2px solid #F0501E; outline-offset: 3px`。
- アニメーション：上記以外は入れない。`prefers-reduced-motion` のときは transform を切る。
- レスポンシブ：PC 1440／スマホ 390 を基準に、flex-wrap と clamp で途中の幅もつなげる。ヘッダーだけ約 860px で切り替える。

## data.ts について
- `company` / `news` / `footerLinks` / `contactTopics` はそのまま使う。
- `hero` / `navLinks` / `line` / `values` は新しいトップページでは使わない（他のページで使っていれば残す）。新しいナビは「事業 #business／サービス #services／育成・コミュニティ #community／発信 #media／会社概要 #company」＋お問い合わせ。
- `company` の「事業内容」は現行の文言のまま表示している。新しい事業内容に合わせるかどうかは依頼者に確認する（勝手に書き換えない）。
- `layout.tsx` の metadata の title / description と `themeColor`（`#ffe14a` → `#F4F3EF`）も、新しいコピーに合わせて更新を相談する。

## Assets
画像なし。ロゴマーク・図形「D」・矢印はすべて CSS（div と border）とテキストで描いている。favicon は図形「D」を 32px 角で作り直すことを推奨。

## Files
- `Top-Stand.dc.html` — トップページ本体（デザインリファレンス）
- `D Top.dc.html` — PC／スマホを並べたプレビュー
- `support.js` — プレビュー用のランタイム
