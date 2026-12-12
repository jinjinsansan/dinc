// アーティファクト（小さなWebアプリ）と、その解説動画の一覧。
//
// ■ 追加のしかた
//   下の `artifacts` 配列の先頭に 1 ブロック足すだけ。
//   トップページ・一覧（/artifacts）・個別ページ（/artifacts/<slug>）・件数表示は自動で更新される。
//
//   {
//     slug: 'my-app',                 // URLになる英数字（重複不可）
//     title: 'アプリの名前',
//     summary: 'カードに出る一言説明（1〜2文）',
//     date: '2026-12-20',             // 公開日。新しい順に並ぶ
//     tags: ['仕事効率化'],            // 一覧ページの絞り込みに使う
//     url: 'https://…',               // アーティファクトのURL。未公開なら '' （「公開準備中」と表示）
//     youtube: 'https://youtu.be/…',  // YouTubeのURLか動画ID。未公開なら '' （「動画準備中」と表示）
//     line: 'https://lin.ee/…',       // 省略可。このアプリ専用のLINE登録URL（どの動画から登録されたか測りたいとき）
//     points: ['できること1', 'できること2'],   // 省略可。個別ページの箇条書き
//     body: ['解説の段落1', '解説の段落2'],     // 省略可。個別ページの本文
//   },

export type Artifact = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  url: string;
  youtube: string;
  line?: string;
  points?: string[];
  body?: string[];
};

export const artifacts: Artifact[] = [
  // ↓↓↓ ここから3件は形を確認するための仮データ。本番公開の前に実物と差し替える ↓↓↓
  {
    slug: 'sample-meeting-notes',
    title: '【サンプル】議事録まとめメーカー',
    summary: '会議のメモを貼り付けると、決定事項・宿題・次回の予定に整理して返す小さなアプリ。',
    date: '2026-12-10',
    tags: ['仕事効率化', 'サンプル'],
    url: '',
    youtube: '',
    points: ['メモを貼るだけで3つの見出しに整理', '担当者と期限を表にして出力', 'そのままコピーして共有できる'],
    body: [
      'これは表示確認用の仮データです。実際のアーティファクトを公開するときに、この文章を解説に置き換えます。',
      '解説動画を公開したら、youtube の欄にURLを入れるとサムネイルとプレーヤーが自動で表示されます。',
    ],
  },
  {
    slug: 'sample-estimate',
    title: '【サンプル】見積もりかんたん計算',
    summary: '項目と単価を入れると、小計・消費税・合計をその場で計算して見積書の形にする。',
    date: '2026-12-05',
    tags: ['お金・計算', 'サンプル'],
    url: '',
    youtube: '',
    points: ['行の追加・削除がワンタップ', '税率の切り替えに対応'],
    body: ['これは表示確認用の仮データです。'],
  },
  {
    slug: 'sample-habit',
    title: '【サンプル】習慣チェックカレンダー',
    summary: '毎日の「やった／やってない」を記録して、続いた日数をカレンダーで見える化する。',
    date: '2026-12-01',
    tags: ['暮らし', 'サンプル'],
    url: '',
    youtube: '',
    body: ['これは表示確認用の仮データです。'],
  },
  // ↑↑↑ 仮データここまで ↑↑↑
];

/** 新しい順に並べた一覧 */
export function getArtifacts(): Artifact[] {
  return [...artifacts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getArtifact(slug: string): Artifact | undefined {
  return artifacts.find((a) => a.slug === slug);
}

/** 使われているタグ（登場順・重複なし） */
export function getTags(): string[] {
  return [...new Set(getArtifacts().flatMap((a) => a.tags))];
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

export function counts() {
  return {
    artifacts: artifacts.length,
    videos: artifacts.filter((a) => youtubeId(a.youtube)).length,
  };
}

export function formatDate(date: string): string {
  return date.replaceAll('-', '.');
}
