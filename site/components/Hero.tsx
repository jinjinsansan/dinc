import { ArtifactThumb } from './ArtifactCard';
import { hero } from '@/lib/data';
import { counts, formatDate, getArtifacts } from '@/lib/artifacts';

export function Hero() {
  const latest = getArtifacts()[0];
  const c = counts();
  const stats = [
    { n: String(c.artifacts), l: '公開アーティファクト' },
    { n: String(c.videos), l: '解説動画' },
    { n: '2026', l: '設立' },
  ];

  return (
    <section
      id="top"
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg,var(--navy),var(--navy-deep))',
        color: '#eaf2fb',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: '14%', right: '6%', width: 11, height: 11, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 26px var(--cyan)', animation: 'dcFloat 7s ease-in-out infinite' }} />
      <div style={{ position: 'absolute', top: '34%', left: '4%', width: 8, height: 8, borderRadius: '50%', background: 'var(--pink)', boxShadow: '0 0 20px var(--pink)', animation: 'dcFloat 8s ease-in-out infinite .6s' }} />
      <div style={{ position: 'absolute', top: '-18%', left: '50%', transform: 'translateX(-50%)', width: 900, height: 900, maxWidth: '130vw', background: 'radial-gradient(circle,rgba(34,184,230,.14),transparent 62%)', pointerEvents: 'none' }} />

      <div className="dc-hero-grid" style={{ position: 'relative', zIndex: 2, maxWidth: 1280, margin: '0 auto', padding: '130px 30px 110px' }}>
        <div>
          <div style={{ fontFamily: 'var(--inter)', fontSize: 12, fontWeight: 700, letterSpacing: '.32em', color: 'var(--cyan)', marginBottom: 30 }}>
            D LLC — ARTIFACTS &amp; VIDEOS
          </div>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(36px,5.2vw,72px)', lineHeight: 1.2, fontWeight: 700, letterSpacing: '-.01em', margin: 0 }}>
            {hero.titleLines.map((line, i) => (
              <span key={line} style={{ display: 'block', color: i === hero.titleLines.length - 1 ? 'var(--cyan)' : undefined }}>
                {line}
              </span>
            ))}
          </h1>
          <p style={{ margin: '34px 0 0', fontSize: 'clamp(15px,1.6vw,18px)', lineHeight: 2, color: 'rgba(234,242,251,.82)', maxWidth: '34em' }}>{hero.lead}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 42 }}>
            <a href="#artifacts" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 15, fontWeight: 700, padding: '16px 30px', borderRadius: 999, background: 'var(--cyan)', color: 'var(--navy-deep)', textDecoration: 'none' }}>
              アーティファクトを見る <span>→</span>
            </a>
            <a href="#about" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 15, fontWeight: 700, padding: '16px 30px', borderRadius: 999, background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.2)', color: '#fff', textDecoration: 'none' }}>
              私たちについて
            </a>
          </div>
        </div>

        {latest && (
          <a href={`/artifacts/${latest.slug}`} className="dc-hero-feature" style={{ display: 'block', textDecoration: 'none', color: 'inherit', background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.14)', borderRadius: 22, padding: 14 }}>
            <ArtifactThumb a={latest} radius={12} />
            <div style={{ padding: '16px 8px 6px' }}>
              <div style={{ fontFamily: 'var(--inter)', fontSize: 11, fontWeight: 700, letterSpacing: '.16em', color: 'var(--cyan)', marginBottom: 8 }}>
                NEW ・ {formatDate(latest.date)}
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.5, color: '#fff' }}>{latest.title}</div>
              <div style={{ fontSize: 13.5, lineHeight: 1.8, color: 'rgba(234,242,251,.7)', marginTop: 6 }}>{latest.summary}</div>
            </div>
          </a>
        )}
      </div>

      <div style={{ position: 'relative', zIndex: 2, borderTop: '1px solid rgba(255,255,255,.1)', background: 'rgba(8,22,39,.5)' }}>
        <div className="dc-hero-stats" style={{ maxWidth: 1280, margin: '0 auto', padding: '26px 30px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {stats.map((s, i) => (
            <div key={s.l} style={{ borderLeft: i ? '1px solid rgba(255,255,255,.12)' : 'none', paddingLeft: i ? 20 : 0 }}>
              <div style={{ fontFamily: 'var(--inter)', fontSize: 34, fontWeight: 800, letterSpacing: '-.02em', color: '#fff', lineHeight: 1 }}>{s.n}</div>
              <div style={{ fontSize: 12, color: 'rgba(234,242,251,.6)', marginTop: 6 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
