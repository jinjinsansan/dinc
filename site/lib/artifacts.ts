// アプリ（アーティファクト）と、その解説動画の一覧。
//
// ■ 追加のしかた
//   データは data/artifacts.json にまとめてある。新しいアプリは、その先頭に 1 行足すだけ。
//   一覧（/artifacts）・個別ページ（/artifacts/<slug>）・件数は自動で変わる。
//
//   { "no": 5, "slug": "my-app", "title": "アプリの名前", "summary": "ひとこと説明", "category": "ゲーム",
//     "url": "https://claude.ai/artifact/…", "youtube": "動画ID", "publishAt": "2026-12-20 20:00" },
//
//   no         通し番号（#005 と表示。色地タイルの色も番号で変わる）
//   slug       URLになる英数字（重複不可）
//   category   分野。一覧の絞り込みに使う。「ゲーム」はボタンが「すぐ遊ぶ」、それ以外は「すぐ使う」
//   url        アーティファクトのURL。未公開なら ""（「公開準備中」と表示）
//   youtube    YouTubeの動画IDかURL。動画が未定なら ""（「動画は準備中」と表示）
//   publishAt  動画の公開日時（日本時間 "YYYY-MM-DD HH:MM"）。この時刻までは「近日公開」と表示し、
//              過ぎると自動で YouTube のサムネイルと「動画を見る」ボタンに切り替わる。公開済みなら "" でもよい
//   thumb      省略可。動画の公開前に出す仮の画像（site/public/thumbs/ に置く）。無ければ色地のタイル
//   line / points / body  省略可。専用のLINE登録URL／個別ページの箇条書き／個別ページの本文

import data from '@/data/artifacts.json';

export type Artifact = {
  no: number;
  slug: string;
  title: string;
  summary: string;
  category: string;
  url: string;
  youtube: string;
  publishAt?: string;
  thumb?: string;
  line?: string;
  points?: string[];
  body?: string[];
};

export const artifacts: Artifact[] = data;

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

export function youtubeWatch(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

/** publishAt（日本時間）をミリ秒に。空・書き間違いは 0（＝公開済みとして扱う） */
function publishTime(a: Artifact): number {
  const m = (a.publishAt ?? '').match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?/);
  if (!m) return 0;
  return Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] ?? 0) - 9, +(m[5] ?? 0));
}

export type Video =
  | { state: 'public'; id: string }
  | { state: 'soon'; when: string } // 公開日時が決まっていて、まだ来ていない
  | { state: 'none' }; // 動画が未定

/** いまの時刻で見た動画の状態 */
export function videoOf(a: Artifact, now = Date.now()): Video {
  const id = youtubeId(a.youtube);
  if (!id) return { state: 'none' };
  const t = publishTime(a);
  if (t <= now) return { state: 'public', id };
  const m = a.publishAt!.match(/^\d{4}-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}:\d{2}))?/)!;
  return { state: 'soon', when: `${+m[1]}/${+m[2]}${m[3] ? ` ${m[3]}` : ''}` };
}

/** 並び順：動画を公開済み（新しい順）→ 近日公開（公開が近い順）→ 動画未定 */
export function getArtifacts(now = Date.now()): Artifact[] {
  const rank = { public: 0, soon: 1, none: 2 };
  return [...artifacts].sort((a, b) => {
    const [sa, sb] = [videoOf(a, now).state, videoOf(b, now).state];
    if (sa !== sb) return rank[sa] - rank[sb];
    if (sa === 'soon') return publishTime(a) - publishTime(b) || a.no - b.no;
    return b.no - a.no;
  });
}

export function getArtifact(slug: string): Artifact | undefined {
  return artifacts.find((a) => a.slug === slug);
}

/** 使われている分野（番号の若い順・重複なし） */
export function getCategories(): string[] {
  return [...new Set([...artifacts].sort((a, b) => a.no - b.no).map((a) => a.category))];
}

/** #001 の形の通し番号 */
export function episodeNo(a: Artifact): string {
  return `#${String(a.no).padStart(3, '0')}`;
}

/** カードに出す状態の一言 */
export function statusLabel(a: Artifact, now = Date.now()): string {
  const v = videoOf(a, now);
  return v.state === 'public' ? '動画あり' : v.state === 'soon' ? '動画は近日公開' : '動画は準備中';
}

/** アプリを開くボタンの文言 */
export function playLabel(a: Artifact): string {
  return a.category === 'ゲーム' ? 'すぐ遊ぶ' : 'すぐ使う';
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

export function counts(now = Date.now()) {
  return {
    artifacts: artifacts.length,
    videos: artifacts.filter((a) => videoOf(a, now).state === 'public').length,
  };
}
