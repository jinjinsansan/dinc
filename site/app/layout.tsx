import type { Metadata, Viewport } from 'next';
import { Zen_Kaku_Gothic_New } from 'next/font/google';
import './globals.css';

// 書体はこれ1つ（下層ページの旧書体は components/legacyFonts.ts）
const zen = Zen_Kaku_Gothic_New({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--sans',
  display: 'swap',
});

// タイトルと説明は、トップページのヒーローの文言から取っている（要確認）
const TITLE = '合同会社D（D LLC）— D は、つくる側に立つ。';
const DESCRIPTION =
  '合同会社Dは、AIを使う個人開発の会社です。つくれる人を育て、その仲間と一緒に、自社のアプリやSaaSを企画・開発・運営しています。';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.d-llc.net'),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['合同会社D', 'D LLC', 'AI', '個人開発', '個人開発者', 'コミュニティ', 'アプリ', 'SaaS'],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    locale: 'ja_JP',
    siteName: 'D LLC',
  },
  twitter: {
    card: 'summary_large_image',
    title: '合同会社D（D LLC）',
    description: DESCRIPTION,
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#F4F3EF',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={zen.variable}>
      <body>{children}</body>
    </html>
  );
}
