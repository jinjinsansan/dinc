# 合同会社D（D LLC）コーポレートサイト

`D Inc Corporate.dc.html`（デザインハンドオフ）を Next.js（App Router）で実装したコーポレートサイト。現状・運用手順はリポジトリ直下の `PROGRESS.md` を参照。

## 構成
- Next.js 16 (App Router) / React 19 / TypeScript
- スタイリング: デザイントークンを CSS 変数化（`app/globals.css`）＋インラインstyle（ハンドオフ忠実再現）
- フォント: `next/font/google`（Dela Gothic One / DotGothic16 / Zen Kaku Gothic New）

## 開発
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 本番ビルド
```

## ディレクトリ
- `app/` — layout（フォント/メタ）, page（セクション組み立て）, globals.css
- `components/` — Header / Hero / Artifacts / ArtifactCard / VideoEmbed / LineCta / Mission / Builders / News（お知らせ＋会社のこと）/ Contact / Footer / Phrases / Toast
- `lib/artifacts.ts` — アーティファクトと解説動画の一覧（追加はここに1ブロック足すだけ）
- `lib/data.ts` — コンテンツ（ナビ・ヒーローのコピー・会社概要・ニュース等）
- `content/articles/` — 記事（Markdown）。`lib/articles.ts` で読み込み
- `app/api/subscribe/` — メルマガ登録（Resend）

## デプロイ（Vercel）
リポジトリ直下ではなく `site/` がプロジェクトルート。Vercel の **Root Directory** を `site` に設定。
