// 合同会社D（D LLC）コーポレートサイト — コンテンツデータ

export type NavLink = { label: string; href: string };

// ヘッダーのナビ（トップページの各セクションへ）。お問い合わせは別のボタンで出す
export const navLinks: NavLink[] = [
  { label: '事業', href: '/#business' },
  { label: 'サービス', href: '/#services' },
  { label: '育成・コミュニティ', href: '/#community' },
  { label: '発信', href: '/#media' },
  { label: '会社概要', href: '/#company' },
];

// YouTubeチャンネルのURL（トップページ「発信」の朱のブロック）。
// 空のあいだはリンクにしない。URLは要確認。
export const youtubeChannel = '';

// LINE公式アカウントへの誘導（components/LineCta.tsx）。
// url に友だち追加URL（https://lin.ee/… の形）を入れるとボタンが有効になる。空のあいだは「準備中」表示。
// アーティファクトごとに別のURLを使いたいときは、lib/artifacts.ts の各項目の line に入れる（そちらが優先）。
export const line = {
  url: '',
  title: '作り方は、|まるごと|持って帰れる。',
  body: '動画で紹介したアプリのプロンプトと手順書を、LINEで無料でお届けします。いつでもブロックできます。',
  button: 'LINEで受け取る',
  steps: ['アプリを触ってみる', '動画で、作り方の流れを見る', 'LINEのプロンプトで、自分でもつくる'],
};

export type CompanyRow = { k: string; kj: string; v: string; href?: string };

export const company: CompanyRow[] = [
  { k: 'COMPANY', kj: '会社名', v: '合同会社D（D LLC）' },
  { k: 'FOUNDED', kj: '設立', v: '2026年10月' },
  { k: 'CEO', kj: '代表者', v: '代表社員 斉藤 実' },
  { k: 'BUSINESS', kj: '事業内容', v: 'AIを使ったWebアプリ（アーティファクト）の企画・開発と、解説動画の制作' },
  { k: 'ADDRESS', kj: '所在地', v: '東京都港区赤坂4丁目8番19号 赤坂フロントタウン3階' },
  { k: 'CONTACT', kj: '連絡先', v: 'お問い合わせフォームよりご連絡ください', href: '#contact' },
];

export type NewsItem = {
  date: string;
  cat: string;
  title: string;
  catColor: string;
  catBg: string;
  href?: string;
};

export const news: NewsItem[] = [
  {
    date: '2026.11.14',
    cat: 'ARTICLE',
    title: '記事「個人開発者のための毎日のセキュリティ点検ガイド」を公開しました',
    catColor: 'var(--pink)',
    catBg: 'rgba(224,81,138,.12)',
    href: '/articles/daily-security-check',
  },
  {
    date: '2026.10.09',
    cat: 'COMPANY',
    title: 'お問い合わせ窓口をWebフォームに一本化しました',
    catColor: 'var(--cyan)',
    catBg: 'rgba(34,184,230,.12)',
    href: '#contact',
  },
  {
    date: '2026.10.01',
    cat: 'COMPANY',
    title: '合同会社D（D LLC）を設立しました',
    catColor: 'var(--cyan)',
    catBg: 'rgba(34,184,230,.12)',
    href: '#company',
  },
];

export const footerLinks: { label: string; href: string }[] = [
  { label: 'アプリ一覧', href: '/artifacts' },
  { label: '記事', href: '/articles' },
  { label: 'OSS集', href: '/oss' },
  { label: 'タイプ診断', href: '/shindan' },
  { label: 'プライバシーポリシー', href: '/privacy' },
];

export const contactTopics = ['協業・取材', '採用', 'アプリについて', 'その他'];
