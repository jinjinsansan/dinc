# 合同会社D（D LLC）公式サイト — 作業履歴・引き継ぎ書

最終更新: 2026-12-13 ／ 本番: https://www.d-llc.net（Vercel・Root Directory = `site`）

---

## 方針（2026-11-14 決定）

単なる会社案内ではなく、**AI個人開発者向けの情報メディア＋将来のスクール**へ拡張する。

- **記事**: 執筆はすべて Claude、ネタはオーナーが指示する。
  カテゴリは 5つ: ①競馬AI ②個人開発 ③オープンソース ④AIニュース ⑤セキュリティ
- **メルマガ登録で記事の続きを読める形にする**: 冒頭（2〜3割）は誰でも読める（SEO用）。続きは登録して確認メールのリンクを踏むと読める。
- **新しい記事を公開したら、登録者全員に記事URLを自動配信**する
- **導線**: 記事の最後とメールの末尾からお問い合わせへ誘導する
- 将来の追加: OSS集（`/oss`）、「目指す個人開発」診断（`/shindan`）、スクール導線

## LPの作り変え（2026-12-12・ブランチ `claude/festive-cerf-e3ccv6`・**mainへは未反映。仁さんのOK待ち**）

トップを「アーティファクト（小さなWebアプリ）＋解説のYouTube動画」を並べるLPに変更。旧6サービス（Dファミリー）の表示はサイトから外した。

- 並び: ヒーロー（最新1件を表示）→ ARTIFACTS → MISSION → FOR BUILDERS → COMPANY → NEWS → CONTACT
- 一覧 `/artifacts`（タグで絞り込み）、個別 `/artifacts/<slug>`（動画・できること・解説）
- **追加のしかた**: `site/lib/artifacts.ts` の配列の先頭に1ブロック足す（書き方はファイル冒頭のコメント）。トップ・一覧・個別ページ・件数は自動で変わる
  - `youtube` はURLでも動画IDでもよい。空なら「動画準備中」、`url` が空なら「公開準備中」と表示
- ヒーローのコピーは `site/lib/data.ts` の `hero`
- ⚠ いま入っている3件は【サンプル】の仮データ。**本番に出す前に実物と差し替える**
- 方針（2026-12-12）: 目的は **YouTube → d-llc.net の個別ページ → LINE登録**で開発初心者のリストを集めること。アーティファクト本体は claude.ai の公開リンクに置き、YouTubeの概要欄には必ず d-llc.net の個別ページのURLを貼る
- LINE登録ボタン（`components/LineCta.tsx`）をトップ・一覧・個別ページに設置。登録の見返りは「作り方（プロンプト全文と手順書）」
  - ⚠ **友だち追加URLが未設定**で「準備中」表示。`site/lib/data.ts` の `line.url` に入れると有効になる。アーティファクト別のURLは `artifacts.ts` の `line`
  - `/privacy` にLINEの取り扱いを追記（内容は仁さんの確認待ち）

## デザイン変更：案A「チャンネル型」（2026-12-12・ブランチ `claude/festive-cerf-e3ccv6`）

デザインキャンバス「合同会社D LP デザイン2案」の案Aを実装。元のソースはキャンバスの `project/Main.dc.html`。

- 色（`site/app/globals.css` の先頭）: 黄 `#FFE14A`／墨 `#171512`／紙 `#FFFBEE`／青 `#2340E8`／補助文字 `#57524A`
- フォント（`site/app/layout.tsx`）: 見出し Dela Gothic One、番号・ラベル DotGothic16、本文 Zen Kaku Gothic New
- 線は墨2px、ボタンは丸。ベタ影はヒーローのカードだけ。グラデーション・ぼかし影は使わない
- 並び: ヘッダー → ヒーロー → これまでのアプリ → LINE帯 → MISSION → 自分でもつくってみたい人へ → お知らせ／会社のこと → お問い合わせ → フッター
- 新しいスタイルは `da-` で始まるクラス。記事・OSS集・診断などの下層ページは、旧トークン（`--navy` など）を新しい色に読み替えて揃えている
- アプリのデータは `site/lib/artifacts.ts`。`no`（通し番号）・`category`（分野）・`thumb`（サムネイル画像、`site/public/thumbs/`）を追加。サムネイルが無いと番号に応じて 青→黄→墨→水色 の色地になる
- 見出しの文中の「|」は改行してよい位置（`components/Phrases.tsx`）。画面には出ない
- ヒーロー見出しはキャンバスでは最大92pxだが、1行目が左の列に収まらないため最大72pxにした

## アプリ一覧を実データに・データを1ファイルに（2026-12-13・ブランチ `claude/bold-curie-4v4mnk`・**mainへは未反映。仁さんのOK待ち**）

- 一覧 `/artifacts` の仮データ3件を外し、実物4件（千切りスワイプ／フェレダッシュ／LINEトークメイカー／はんこ1秒）にした
- **データは `site/data/artifacts.json` の1ファイル**。新しいアプリは先頭に1行足すだけ（項目の説明は `site/lib/artifacts.ts` の冒頭）
- カードのボタンは「すぐ遊ぶ」（分野がゲーム以外は「すぐ使う」）＝アーティファクトのURL、「動画を見る」＝YouTube
- `publishAt`（日本時間）までは「近日公開」表示と仮の画像（色地のタイル）。時刻を過ぎると、手を入れなくても YouTube のサムネイルと「動画を見る」に切り替わる。動画IDが空なら「動画は準備中」
- YouTube のサムネイルが出ないときは、自動で仮の画像に戻る（`components/YtThumb.tsx`）
- 一覧と個別ページの上に、複製して作り変えられる旨の一文を追加
- トップからの入口: 「サービス」の1行目（`site/lib/services.ts`）と「発信」のリンク（アプリ一覧）。フッターには以前からある
- 追加で使うサービスはなし（Vercel と YouTube の画像だけ）

## 公式LINEの友だち追加リンク（2026-12-13）

- 合同会社D 公式LINE（@918pdisp）の友だち追加URL `https://lin.ee/S74xWN0` を `site/lib/data.ts` の `line.url` に設定
- 出している場所: トップ「育成・コミュニティ」の墨の帯（朱のボタン）、アプリ一覧 `/artifacts` の下、各アプリの個別ページ
- 案内の方針: 「個人開発の仲間とつながる入口」。特典・料金・「無料」といった言葉は使わない（以前の「作り方を受け取る」の案内はやめた）

## ロードマップ

| 段階 | 内容 | 状態 |
|---|---|---|
| 0. 整理 | アプリの現状確認と表示修正、プライバシーポリシー作成 | ✅ 2026-11-14 |
| 1. 基盤 | 記事ページ・5カテゴリ・メルマガ（Resendのみ）・続きを読める仕組み・新着配信・配信停止 | ✅ 実装済み（2026-11-14）。**Vercel環境変数の設定待ち** |
| 2. 記事 | 指示されたネタで執筆・公開 | 進行中（1本目「毎日のセキュリティ点検ガイド」公開 2026-11-14） |
| 3. 拡張 | OSS集（`/oss`・35件）・タイプ診断（`/shindan`・5タイプ）・トップに FOR BUILDERS 欄 | ✅ 2026-11-14 |
| 4. スクール | 有料講座への導線 | 未着手 |

### 段階1 の仕組み（実装済み）
- **DBなし**。登録者は Resend の Contacts（Segment）に保存し、配信は Resend Broadcasts を使う（配信停止リンクは `{{{RESEND_UNSUBSCRIBE_URL}}}` で自動）
- 記事: `site/content/articles/<slug>.md`（frontmatter: title / category / date / summary / draft）。本文の `<!-- members -->` 以降が会員限定
  - カテゴリ key: `keiba-ai` / `indie-dev` / `oss` / `ai-news` / `security`（`lib/categories.ts`）
  - `draft: true` は本番には出ない（ローカルでのみ表示）。`sample-draft.md` は動作確認用
- 登録の流れ: 記事内のフォーム → `POST /api/subscribe` で確認メール送信 → `GET /api/subscribe/confirm` で Resend に連絡先を登録し、署名付きCookie `d_member`（1年）を発行 → 記事の続きが表示される
  - 会員限定パートはサーバー側で出し分ける（ロック中はHTMLに含まれない）。別のブラウザで読むときは、同じメールアドレスで再度確認する
- 新着配信: `cd site && npm run notify -- <slug>`（内容確認のみ）→ `npm run notify -- <slug> --send`（実際に配信）
- 必要な環境変数（Vercel と `site/.env.local`）: `RESEND_API_KEY` / `RESEND_SEGMENT_ID` / `MAIL_FROM`（例 `合同会社D <news@d-llc.net>`、Resendでドメイン認証済みであること）/ `SUBSCRIBE_SECRET`（32文字以上のランダム文字列）/ `SITE_URL`（任意）
- OSS集のデータは `site/lib/oss.ts`（追加時は GitHub でアーカイブされていないか確認）。診断の質問・タイプは `site/lib/shindan.ts`
- ⚠ **Vercel の環境変数が未設定** → 登録フォームは「受け付けられません」と表示中。オーナーが Vercel の dinc プロジェクトに4つ設定する（auto mode では Claude からの本番 env 追加が止められた）

## Dファミリー 稼働状況（2026-11-14 確認）

| プロダクト | URL | 状況 | 対応 |
|---|---|---|---|
| ゴリラ予想 | g-yoso.com | 稼働中。参加者0人のまま価格が動いている／コメントが1文字ずつ表示される、という気になる点あり | 要確認 |
| D-swipe | d-swipe.com | 稼働中。「7-DAY CHALLENGE」の重複、「AKMT+」の表記、ダミーらしき数値あり | **メンテナンス中**（トップは表示し、新規登録のみ停止） |
| Dlogic | dlogicai.in | 稼働中（JavaScriptで描画するサイト） | — |
| D-lab | academy.dlogicai.in | **ドメインが存在しない（DNS未設定）** | サイト上はリンクを外し「開講準備中」表示に変更済み |
| Togel | to-gel.com | 稼働中。リンク `/coaching/solvent-intellectual` の誤記の疑い | 軽微 |
| ガチャパ | gacha-pa.com | 自サイト上でプレリリース版と表示。当選表示が固定、存在しないカテゴリへのリンク、「受付終了」なのに在庫が大量に残る | **メンテナンス中**（トップは表示し、新規登録のみ停止） |

---

## これまでの経緯

1. デザイン納品物 `dinc.zip` を展開（`design_handoff_*` ほか。見本として置いているだけで、編集対象ではない）
2. `D Inc Corporate.dc.html` を Next.js 14 で忠実に再現（`site/`）。Vercel にデプロイ
3. 2026-08-03 社名を合同会社Dに変更。プロダクトを6件に（D-market→ゴリラ予想、ガチャパ追加）
4. 会社概要を実データに差し替え、metadataBase を `https://www.d-llc.net` に変更
5. お問い合わせフォームを Web3Forms に接続（送信先 dllcjin@proton.me）
6. 2026-11-14 段階0: D-lab のリンクを停止、ガチャパを「プレリリース」表示に、`/privacy` を新設、フッターの法務リンクを整理（利用規約と特定商取引法の表記は、販売を始めるまで外す）
7. 2026-12-12 Next.js 14.2.5 → 16.5.1、React 18 → 19 に更新（14系はサポート終了で、重大な脆弱性が残っていたため）。`params`・`searchParams`・`cookies()` を非同期の書き方に変更。`npm audit` は0件
8. `meishi/` 名刺の入稿データ（斉藤さん・諏訪部さんの表面＋共通の裏面）。`src/build_meishi.py` で生成する

## 構成（`site/`）
```
app/layout.tsx       フォント・メタデータ
app/page.tsx         トップページ（縦スクロール1ページ）
app/privacy/page.tsx プライバシーポリシー
components/          Header / Hero / Mission / Products / WhyD / Company / News / Recruit / Contact / Footer / Logo / Toast / SectionHead
lib/data.ts          文章・データを一か所で管理
```

## 開発コマンド
```bash
cd site
npm install
npm run dev      # http://localhost:3000
npm run build
```
