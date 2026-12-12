'use client';

import { useState } from 'react';
import { youtubeThumb } from '@/lib/artifacts';

/** サムネイルを先に出し、押されてからYouTubeのプレーヤーを読み込む（ページを重くしないため） */
export function VideoEmbed({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  const frame: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    aspectRatio: '16 / 9',
    borderRadius: 18,
    overflow: 'hidden',
    background: 'var(--navy-deep)',
    border: '1px solid var(--line)',
  };

  if (playing) {
    return (
      <div style={frame}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`動画を再生：${title}`}
      className="dc-video-btn"
      style={{ ...frame, display: 'block', padding: 0, cursor: 'pointer' }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={youtubeThumb(id)} alt="" loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <span className="dc-play" style={{ position: 'absolute', top: '50%', left: '50%', width: 76, height: 76, margin: '-38px 0 0 -38px' }} />
    </button>
  );
}
