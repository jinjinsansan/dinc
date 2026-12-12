// アプリ（アーティファクト）と、その解説動画の一覧。
//
// ■ 追加のしかた
//   下の `artifacts` 配列の先頭に 1 ブロック足すだけ。
//   トップページ・一覧（/artifacts）・個別ページ（/artifacts/<slug>）は自動で更新される。
//
//   {
//     no: 5,                          // 通し番号。#005 と表示される
//     slug: 'my-app',                 // URLになる英数字（重複不可）
//     title: 'アプリの名前',
//     summary: 'カードに出る一言説明（1〜2文）',
//     date: '2026-12-20',             // 公開日。新しい順に並ぶ
//     category: '仕事効率化',          // 分野。一覧ページの絞り込みにも使う
//     url: 'https://…',               // アプリのURL。未公開なら '' （「公開準備中」と表示）
//     youtube: 'https://youtu.be/…',  // YouTubeのURLか動画ID。未公開なら '' （「動画準備中」と表示）
//     thumb: '/thumbs/my-app.png',    // 省略可。サムネイル画像（site/public/thumbs/ に置く）。
//                                     //   無ければ YouTube のサムネイル、それも無ければ色地のタイルになる
//     thumbHasTitle: true,            // 省略可。画像に番号や名前が描いてあるとき true（上に文字を重ねない）
//     sample: true,                   // 省略可。仮データのしるし（「サンプル」と表示）
//     line: 'https://lin.ee/…',       // 省略可。このアプリ専用のLINE登録URL
//     points: ['できること1', 'できること2'],   // 省略可。個別ページの箇条書き
//     body: ['解説の段落1', '解説の段落2'],     // 省略可。個別ページの本文
//   },

export type Artifact = {
  no: number;
  slug: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  url: string;
  youtube: string;
  thumb?: string;
  thumbHasTitle?: boolean;
  sample?: boolean;
  line?: string;
  points?: string[];
  body?: string[];
};

export const artifacts: Artifact[] = [
  {
    no: 1,
    slug: 'fere-dash',
    title: 'フェレダッシュ',
    summary: 'フェレットが走って、障害物をよける。ブラウザですぐ遊べるゲームです。',
    date: '2026-12-12',
    category: 'ゲーム',
    url: '',
    youtube: '',
    thumb: '/thumbs/fere-dash.svg',
  },
  // ↓↓↓ ここから3件は形を確認するための仮データ。実物ができたら差し替える ↓↓↓
  {
    no: 2,
    slug: 'sample-meeting-notes',
    title: '議事録まとめメーカー',
    summary: '会議のメモを貼り付けると、決定事項・宿題・次回の予定に整理して返す小さなアプリ。',
    date: '2026-12-10',
    category: '仕事効率化',
    url: '',
    youtube: '',
    sample: true,
    points: ['メモを貼るだけで3つの見出しに整理', '担当者と期限を表にして出力', 'そのままコピーして共有できる'],
    body: ['これは表示確認用の仮データです。実際のアプリを公開するときに、この文章を解説に置き換えます。'],
  },
  {
    no: 3,
    slug: 'sample-estimate',
    title: '見積もりかんたん計算',
    summary: '項目と単価を入れると、小計・消費税・合計をその場で計算して見積書の形にする。',
    date: '2026-12-05',
    category: 'お金・計算',
    url: '',
    youtube: '',
    sample: true,
    points: ['行の追加・削除がワンタップ', '税率の切り替えに対応'],
    body: ['これは表示確認用の仮データです。'],
  },
  {
    no: 4,
    slug: 'sample-habit',
    title: '習慣チェックカレンダー',
    summary: '毎日の「やった／やってない」を記録して、続いた日数をカレンダーで見える化する。',
    date: '2026-12-01',
    category: '暮らし',
    url: '',
    youtube: '',
    sample: true,
    body: ['これは表示確認用の仮データです。'],
  },
  // ↑↑↑ 仮データここまで ↑↑↑
];

/** 新しい順に並べた一覧 */
export function getArtifacts(): Artifact[] {
  return [...artifacts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.no - a.no));
}

export function getArtifact(slug: string): Artifact | undefined {
  return artifacts.find((a) => a.slug === slug);
}

/** 使われている分野（登場順・重複なし） */
export function getCategories(): string[] {
  return [...new Set(getArtifacts().map((a) => a.category))];
}

/** YouTubeのURLまたは動画IDから、動画IDだけを取り出す。無ければ '' */
export function youtubeId(value: string): string {
  const v = value.trim();
  if (!v) return '';
  if (/^[\w-]{11}$/.test(v)) return v;
  const m = v.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
  return m ? m[1] : '';
}

export function youtubeThumb(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/** #001 の形の通し番号 */
export function episodeNo(a: Artifact): string {
  return `#${String(a.no).padStart(3, '0')}`;
}

/** カードに出す状態の一言 */
export function statusLabel(a: Artifact): string {
  if (a.sample) return 'サンプル';
  if (!a.url) return '公開準備中';
  return youtubeId(a.youtube) ? '動画あり' : '動画準備中';
}

/** 色地タイルの配色。番号ごとに 青 → 黄 → 墨 → 水色 と変わる */
const TILES = [
  { bg: '#2340E8', fg: '#FFFFFF' },
  { bg: '#FFE14A', fg: '#171512' },
  { bg: '#171512', fg: '#FFE14A' },
  { bg: '#9FD8FF', fg: '#171512' },
];
export function tileColors(a: Artifact) {
  return TILES[(a.no - 1 + TILES.length * 1000) % TILES.length];
}

export function counts() {
  return {
    artifacts: artifacts.length,
    videos: artifacts.filter((a) => youtubeId(a.youtube)).length,
  };
}

export function formatDate(date: string): string {
  return date.replaceAll('-', '.');
}
