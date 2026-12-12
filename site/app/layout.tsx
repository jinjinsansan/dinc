import type { Metadata, Viewport } from 'next';
import { Dela_Gothic_One, DotGothic16, Zen_Kaku_Gothic_New } from 'next/font/google';
import './globals.css';

// 本文
const zen = Zen_Kaku_Gothic_New({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--sans',
  display: 'swap',
});

// 見出し
const dela = Dela_Gothic_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--disp',
  display: 'swap',
});

// 番号・ラベル
const dot = DotGothic16({
  subsets: ['latin'],
  weight: '400',
  variable: '--pix',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.d-llc.net'),
  title: '合同会社D（D LLC）— 小さなAIアプリを、つくって、見せる。',
  description: '合同会社Dは、ブラウザでそのまま動く小さなWebアプリ「アーティファクト」を作り、ひとつずつ動画で解説しています。',
  keywords: ['合同会社D', 'D LLC', 'AI', 'AIアプリ', 'Webアプリ', 'アーティファクト', '解説動画'],
  openGraph: {
    title: '合同会社D（D LLC）— 小さなAIアプリを、つくって、見せる。',
    description: '合同会社Dは、ブラウザでそのまま動く小さなWebアプリ「アーティファクト」を作り、ひとつずつ動画で解説しています。',
    type: 'website',
    locale: 'ja_JP',
    siteName: 'D LLC',
  },
  twitter: {
    card: 'summary_large_image',
    title: '合同会社D（D LLC）',
    description: '小さなAIアプリ「アーティファクト」と、その解説動画。',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#ffe14a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${zen.variable} ${dela.variable} ${dot.variable}`}>
      <body>{children}</body>
    </html>
  );
}
