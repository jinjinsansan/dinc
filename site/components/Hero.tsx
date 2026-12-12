import { ArtifactThumb } from './ArtifactCard';
import { Phrases } from './Phrases';
import { hero } from '@/lib/data';
import { getArtifacts } from '@/lib/artifacts';

export function Hero() {
  const latest = getArtifacts()[0];

  return (
    <section id="top" className="da-yellow da-rule-b da-hero">
      <div className="da-wrap da-hero-in">
        <div className="da-hero-copy">
          <div className="dc-enter dc-beat-0" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            <p className="da-pix" style={{ margin: 0, fontSize: 'clamp(14px, 4vw, 17px)' }}>{hero.label}</p>
            <h1 className="da-disp da-hero-title"><Phrases text={hero.title} /></h1>
          </div>
          <p className="da-hero-lead dc-enter dc-beat-1">{hero.lead}</p>
          <div className="da-row dc-enter dc-beat-2">
            <a className="da-btn da-btn-ink" href="#apps">アプリを見てみる</a>
            <a className="da-btn da-btn-line" href="#line">作り方を受け取る</a>
          </div>
        </div>

        {latest && (
          <div className="da-hero-card-wrap">
            <div className="da-hero-card dc-enter dc-beat-3">
              <ArtifactThumb a={latest} hero />
              <div className="da-hero-card-foot">
                <div>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: 'var(--sub)' }}>最新のアプリ　{latest.category}</p>
                  <p style={{ margin: 0, fontWeight: 900, fontSize: 19 }}>{latest.title}</p>
                </div>
                {latest.url ? (
                  <a className="da-btn da-btn-ink" href={latest.url} target="_blank" rel="noopener noreferrer">遊んでみる</a>
                ) : (
                  <a className="da-btn da-btn-ink" href={`/artifacts/${latest.slug}`}>くわしく見る</a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
