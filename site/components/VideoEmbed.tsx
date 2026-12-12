'use client';

import { useState } from 'react';
import { youtubeThumb } from '@/lib/artifacts';

/** サムネイルを先に出し、押されてからYouTubeのプレーヤーを読み込む（ページを重くしないため） */
export function VideoEmbed({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="da-video" style={{ cursor: 'default' }}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`動画を再生：${title}`} className="da-video">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={youtubeThumb(id)} alt="" loading="lazy" />
      <span className="da-play" aria-hidden="true">
        <svg width="22" height="24" viewBox="0 0 18 20">
          <path d="M2 2 L16 10 L2 18 Z" fill="#171512" />
        </svg>
      </span>
    </button>
  );
}
