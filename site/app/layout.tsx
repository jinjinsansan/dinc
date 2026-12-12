import type { Metadata, Viewport } from 'next';
import { Noto_Sans_JP, Noto_Serif_JP, Inter } from 'next/font/google';
import './globals.css';

const notoSans = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--sans',
  display: 'swap',
});

const notoSerif = Noto_Serif_JP({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.d-llc.net'),
  title: '合同会社D（D LLC）— 小さなAIアプリを、つくって、見せる。',
  description: '合同会社Dは、ブラウザでそのまま動く小さなWebアプリ「アーティファクト」を作り、ひとつずつ動画で解説しています。',
  keywords: ['合同会社D', 'D LLC', 'AI', 'アーティファクト', 'Webアプリ', '解説動画'],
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
  themeColor: '#0b1f3a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${notoSans.variable} ${notoSerif.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
