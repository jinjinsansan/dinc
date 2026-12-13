import { type Artifact, episodeNo, playLabel, statusLabel, tileColors, videoOf, youtubeThumb, youtubeWatch } from '@/lib/artifacts';
import { YtThumb } from './YtThumb';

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
 * サムネイル。動画が公開済みなら YouTube のサムネイル。
 * 公開前（または画像が出ないとき）は仮の画像：thumb の絵、無ければ番号と名前を書いた色地のタイル。
 */
export function ArtifactThumb({ a, hero = false, href }: { a: Artifact; hero?: boolean; href?: string }) {
  const v = videoOf(a);
  const tile = tileColors(a);
  const cls = `da-thumb${hero ? ' da-thumb-hero' : ''}`;
  const placeholder = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {a.thumb && <img src={a.thumb} alt="" loading={hero ? 'eager' : 'lazy'} />}
      <span className="da-pix da-thumb-no" style={{ color: a.thumb ? 'var(--yellow)' : tile.fg }}>{episodeNo(a)}</span>
      <span className={`da-disp da-thumb-name ${a.thumb ? 'da-thumb-name-top' : 'da-thumb-name-bottom'}`} style={{ color: a.thumb ? '#FFFFFF' : tile.fg }}>{a.title}</span>
    </>
  );
  const inner = (
    <>
      {v.state === 'public' ? <YtThumb src={youtubeThumb(v.id)} eager={hero}>{placeholder}</YtThumb> : placeholder}
      {v.state === 'public' ? <PlayMark size={hero ? 18 : 12} /> : v.state === 'soon' && <span className="da-thumb-soon">近日公開</span>}
    </>
  );
  const style = { background: tile.bg };
  return href ? (
    <a href={href} className={cls} style={style} aria-label={`${episodeNo(a)} ${a.title}`}>{inner}</a>
  ) : (
    <div className={cls} style={style}>{inner}</div>
  );
}

/** 「すぐ遊ぶ」（アーティファクト）と「動画を見る」（YouTube）の2つのボタン */
export function ArtifactButtons({ a, small = false }: { a: Artifact; small?: boolean }) {
  const v = videoOf(a);
  const sz = small ? ' da-btn-sm' : '';
  return (
    <div className="da-acts">
      {a.url ? (
        <a href={a.url} target="_blank" rel="noopener noreferrer" className={`da-btn${sz} da-btn-ink`}>{playLabel(a)}</a>
      ) : (
        <span className={`da-btn${sz} da-btn-muted da-btn-off`}>公開準備中</span>
      )}
      {v.state === 'public' ? (
        <a href={youtubeWatch(v.id)} target="_blank" rel="noopener noreferrer" className={`da-btn${sz} da-btn-line`}>動画を見る</a>
      ) : (
        <span className={`da-btn${sz} da-btn-muted da-btn-off`}>{v.state === 'soon' ? `動画は ${v.when} 公開` : '動画は準備中'}</span>
      )}
    </div>
  );
}

export function ArtifactCard({ a }: { a: Artifact }) {
  const href = `/artifacts/${a.slug}`;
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
      <ArtifactButtons a={a} small />
    </article>
  );
}
