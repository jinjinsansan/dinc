import { type Artifact, episodeNo, statusLabel, tileColors, youtubeId, youtubeThumb } from '@/lib/artifacts';

function PlayMark({ size }: { size: number }) {
  return (
    <span className="da-play" aria-hidden="true">
      <svg width={size} height={size * 1.1} viewBox="0 0 18 20">
        <path d="M2 2 L16 10 L2 18 Z" fill="#171512" />
      </svg>
    </span>
  );
}

/**
 * サムネイル。優先順は ① thumb の画像 ② YouTube のサムネイル ③ 色地のタイル。
 * 画像に文字が描いてあるとき（thumbHasTitle / YouTube）は、番号と名前を重ねない。
 */
export function ArtifactThumb({ a, hero = false, href }: { a: Artifact; hero?: boolean; href?: string }) {
  const id = youtubeId(a.youtube);
  const img = a.thumb || (id ? youtubeThumb(id) : '');
  const overlay = a.thumb ? !a.thumbHasTitle : !id;
  const tile = tileColors(a);
  const fg = img ? '#FFFFFF' : tile.fg;
  const cls = `da-thumb${hero ? ' da-thumb-hero' : ''}`;
  const inner = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {img && <img src={img} alt="" loading={hero ? 'eager' : 'lazy'} />}
      {overlay && (
        <>
          <span className="da-pix da-thumb-no" style={{ color: img ? 'var(--yellow)' : fg }}>{episodeNo(a)}</span>
          <span className={`da-disp da-thumb-name ${img ? 'da-thumb-name-top' : 'da-thumb-name-bottom'}`} style={{ color: fg }}>{a.title}</span>
        </>
      )}
      <PlayMark size={hero ? 18 : 12} />
    </>
  );
  const style = { background: tile.bg };
  return href ? (
    <a href={href} className={cls} style={style} aria-label={`${episodeNo(a)} ${a.title}`}>{inner}</a>
  ) : (
    <div className={cls} style={style}>{inner}</div>
  );
}

export function ArtifactCard({ a }: { a: Artifact }) {
  const href = `/artifacts/${a.slug}`;
  const hasVideo = !!youtubeId(a.youtube);
  return (
    <article className="da-card">
      <ArtifactThumb a={a} href={href} />
      <div className="da-chips">
        <span className="da-chip">{a.category}</span>
        <span className="da-chip da-chip-ink">{statusLabel(a)}</span>
      </div>
      <h3 className="da-card-title">
        <a href={href}>{a.title}</a>
      </h3>
      <p className="da-card-desc">{a.summary}</p>
      <div className="da-row-sm">
        {a.url ? (
          <a href={a.url} target="_blank" rel="noopener noreferrer" className="da-btn da-btn-sm da-btn-ink">使ってみる</a>
        ) : (
          <span className="da-btn da-btn-sm da-btn-muted da-btn-off">公開準備中</span>
        )}
        <a href={href} className="da-btn da-btn-sm da-btn-line">{hasVideo ? '動画で見る' : 'くわしく見る'}</a>
      </div>
    </article>
  );
}
