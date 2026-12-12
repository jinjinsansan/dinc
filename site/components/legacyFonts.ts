import { Dela_Gothic_One, DotGothic16 } from 'next/font/google';

// 下層ページ（記事・アプリ一覧・診断など）の見出しと番号が使っている旧書体。
// 新しいトップページは Zen Kaku Gothic New だけを使うため、layout からは外し、
// SubPage の外枠でだけ読み込む。
const dela = Dela_Gothic_One({ subsets: ['latin'], weight: '400', variable: '--disp', display: 'swap' });
const dot = DotGothic16({ subsets: ['latin'], weight: '400', variable: '--pix', display: 'swap' });

export const legacyFontVars = `${dela.variable} ${dot.variable}`;
