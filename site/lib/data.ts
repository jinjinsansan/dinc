// 合同会社D（D LLC）コーポレートサイト — コンテンツデータ

export type NavLink = { label: string; en: string; href: string };

export const navLinks: NavLink[] = [
  { label: '私たちについて', en: 'ABOUT', href: '#about' },
  { label: 'アーティファクト', en: 'ARTIFACTS', href: '#artifacts' },
  { label: '会社概要', en: 'COMPANY', href: '#company' },
  { label: 'ニュース', en: 'NEWS', href: '#news' },
  { label: '記事', en: 'ARTICLES', href: '/articles' },
];

// ヒーローの見出し。最後の行だけ水色になる。
// ほかの候補: ['触って、見て、', 'わかるAI。'] ／ ['AIで、個人の', '「できる」を増やす。']（以前のコピー）
export const hero = {
  titleLines: ['小さなAIアプリを、', 'つくって、見せる。'],
  lead: '合同会社Dは、ブラウザでそのまま動く小さなWebアプリ「アーティファクト」を作り、ひとつずつ動画で解説しています。触って、見て、自分でも作れるようになる場所です。',
};

// LINE公式アカウントへの誘導（components/LineCta.tsx）。
// url に友だち追加URL（https://lin.ee/… の形）を入れるとボタンが有効になる。空のあいだは「準備中」表示。
// アーティファクトごとに別のURLを使いたいときは、lib/artifacts.ts の各項目の line に入れる（そちらが優先）。
export const line = {
  url: '',
  title: '作り方を、LINEで受け取る。',
  body: '動画で紹介したアプリのプロンプト全文と手順書を、LINEでお送りします。開発がはじめての方でも、同じものを自分で作れます。',
  button: 'LINEで受け取る',
  note: '無料・いつでもブロックできます',
};

export type Value = { no: string; color: string; title: string; body: string };

export const values: Value[] = [
  {
    no: 'VALUE 01',
    color: 'var(--cyan)',
    title: '翻訳する',
    body: '難しい技術を、誰もが直感で使えるプロダクトへ。専門知識の壁を、私たちが引き受ける。',
  },
  {
    no: 'VALUE 02',
    color: 'var(--gold)',
    title: '正直である',
    body: '誇張も、過度な期待もあおらない。できること・できないことを、まっすぐ伝える。',
  },
  {
    no: 'VALUE 03',
    color: 'var(--pink)',
    title: '楽しくする',
    body: '学びも意思決定も、ワクワクする体験に。続けたくなる手触りを、何より大切に。',
  },
];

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

export type FooterCol = { title: string; links: { label: string; href: string }[] };

export const footerCols: FooterCol[] = [
  {
    title: 'CONTENTS',
    links: [
      { label: 'アーティファクト', href: '/artifacts' },
      { label: '記事', href: '/articles' },
      { label: 'OSS集', href: '/oss' },
      { label: '個人開発タイプ診断', href: '/shindan' },
    ],
  },
  {
    title: 'COMPANY',
    links: [
      { label: '私たちについて', href: '/#about' },
      { label: '会社概要', href: '/#company' },
      { label: 'ニュース', href: '/#news' },
      { label: 'お問い合わせ', href: '/#contact' },
    ],
  },
  {
    title: 'LEGAL',
    links: [
      { label: 'プライバシーポリシー', href: '/privacy' },
    ],
  },
];

export const contactTopics = ['協業・取材', '採用', 'アーティファクト', 'その他'];
