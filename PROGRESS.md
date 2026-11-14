# 合同会社D（D LLC）公式サイト — 作業履歴・引き継ぎ書

最終更新: 2026-11-14 ／ 本番: https://www.d-llc.net（Vercel・Root Directory = `site`）

---

## 方針（2026-11-14 決定）

単なる会社案内ではなく、**AI個人開発者向けの情報メディア＋将来のスクール**へ拡張する。

- **記事**: 執筆はすべて Claude、ネタはオーナーが指示する。
  カテゴリは 5つ: ①競馬AI ②個人開発 ③オープンソース ④AIニュース ⑤セキュリティ
- **メルマガ登録で記事の続きを読める形にする**: 冒頭（2〜3割）は誰でも読める（SEO用）。続きは登録して確認メールのリンクを踏むと読める。
- **新しい記事を公開したら、登録者全員に記事URLを自動配信**する
- **導線**: 記事の最後とメールの末尾からお問い合わせへ誘導する
- 将来の追加: OSS集（`/oss`）、「目指す個人開発」診断（`/shindan`）、スクール導線

## ロードマップ

| 段階 | 内容 | 状態 |
|---|---|---|
| 0. 整理 | アプリの現状確認と表示修正、プライバシーポリシー作成 | ✅ 2026-11-14 |
| 1. 基盤 | 記事ページ（MDX）・5カテゴリ・メルマガ（Supabase＋Resend）・続きを読める仕組み・自動配信・配信停止 | 未着手（**各サービスのアカウント作成が必要**） |
| 2. 記事 | 指示されたネタで執筆・公開 | 未着手 |
| 3. 拡張 | OSS集・診断 | 未着手 |
| 4. スクール | 有料講座への導線 | 未着手 |

### 段階1 の設計メモ
- 登録者DB: Supabase（`subscribers`: email, status, token, created_at, confirmed_at）
- メール送信: Resend（確認メール／記事公開のお知らせ／配信停止リンク必須＝特定電子メール法）
- メールで送信者の名称・住所・連絡先を表示する（特定電子メール法）
- 続きを読める仕組み: 確認リンクを踏むと署名付きCookieが発行され、サーバー側で本文の後半を出す。後半をHTMLに含めて隠すだけの方式にはしない
- 記事: `site/content/articles/*.mdx`（frontmatter: title, category, date, summary）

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
7. `meishi/` 名刺の入稿データ（斉藤さん・諏訪部さんの表面＋共通の裏面）。`src/build_meishi.py` で生成する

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
