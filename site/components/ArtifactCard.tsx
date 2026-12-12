import { Logo } from './Logo';
import { type Artifact, formatDate, youtubeId, youtubeThumb } from '@/lib/artifacts';

/** 動画サムネイル。動画がまだ無いときはロゴ入りの仮タイルを出す */
export function ArtifactThumb({ a, radius = 0 }: { a: Artifact; radius?: number }) {
  const id = youtubeId(a.youtube);
  return (
    <div
      style={{
        position: 'relative',
        aspectRatio: '16 / 9',
        borderRadius: radius,
        overflow: 'hidden',
        background: 'linear-gradient(135deg,var(--navy2),var(--navy-deep))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {id ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={youtubeThumb(id)} alt="" loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <span className="dc-play" style={{ position: 'absolute', top: '50%', left: '50%', width: 56, height: 56, margin: '-28px 0 0 -28px' }} />
        </>
      ) : (
        <>
          <Logo size={54} bordered />
          <span style={{ position: 'absolute', left: 12, bottom: 12, fontSize: 11, fontWeight: 700, color: 'rgba(234,242,251,.75)', background: 'rgba(8,22,39,.6)', border: '1px solid rgba(255,255,255,.14)', borderRadius: 999, padding: '3px 10px' }}>
            動画準備中
          </span>
        </>
      )}
    </div>
  );
}

export function ArtifactCard({ a }: { a: Artifact }) {
  const href = `/artifacts/${a.slug}`;
  const hasVideo = !!youtubeId(a.youtube);
  return (
    <article className="dc-product-card" style={{ display: 'flex', flexDirection: 'column', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 18, overflow: 'hidden' }}>
      <a href={href} aria-label={a.title} style={{ display: 'block' }}>
        <ArtifactThumb a={a} />
      </a>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '20px 22px 22px', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <time dateTime={a.date} style={{ fontFamily: 'var(--inter)', fontSize: 12, fontWeight: 600, color: 'var(--dim)' }}>{formatDate(a.date)}</time>
          {a.tags.map((t) => (
            <span key={t} style={{ fontSize: 11, fontWeight: 700, color: '#1a86a8', background: 'rgba(34,184,230,.12)', borderRadius: 6, padding: '2px 8px' }}>{t}</span>
          ))}
        </div>
        <h3 style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.45, margin: 0 }}>
          <a href={href} style={{ textDecoration: 'none', color: 'var(--text)' }}>{a.title}</a>
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--sub)', margin: 0 }}>{a.summary}</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 'auto', paddingTop: 8 }}>
          {a.url ? (
            <a href={a.url} target="_blank" rel="noopener noreferrer" className="dc-btn" style={{ fontSize: 13, fontWeight: 700, padding: '9px 18px', borderRadius: 999, background: 'var(--navy)', color: '#fff', textDecoration: 'none' }}>
              使ってみる ↗
            </a>
          ) : (
            <span style={{ fontSize: 13, fontWeight: 700, padding: '9px 18px', borderRadius: 999, background: 'var(--paper2)', color: 'var(--dim)' }}>公開準備中</span>
          )}
          <a href={href} className="dc-btn" style={{ fontSize: 13, fontWeight: 700, padding: '9px 18px', borderRadius: 999, border: '1px solid var(--line)', color: 'var(--text)', textDecoration: 'none' }}>
            {hasVideo ? '動画と解説を見る →' : '解説を見る →'}
          </a>
        </div>
      </div>
    </article>
  );
}
