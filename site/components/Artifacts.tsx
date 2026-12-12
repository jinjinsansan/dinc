import { SectionHead } from './SectionHead';
import { ArtifactCard } from './ArtifactCard';
import { getArtifacts } from '@/lib/artifacts';

const TOP_LIMIT = 6;

export function Artifacts() {
  const all = getArtifacts();
  const list = all.slice(0, TOP_LIMIT);

  return (
    <section id="artifacts" style={{ padding: '120px 30px', background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <SectionHead no="01" en="ARTIFACTS" mb={24} />
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4.4vw,50px)', lineHeight: 1.25, fontWeight: 700, margin: '0 0 16px' }}>
          触って、動画で確かめる。
        </h2>
        <p style={{ fontSize: 16, color: 'var(--sub)', margin: '0 0 48px', maxWidth: '42em' }}>
          アーティファクトは、ブラウザでそのまま動く小さなWebアプリです。ひとつずつ、使い方と作り方を動画で解説しています。
        </p>
        <div className="dc-artifact-grid">
          {list.map((a) => (
            <ArtifactCard key={a.slug} a={a} />
          ))}
        </div>
        <div style={{ marginTop: 44, textAlign: 'center' }}>
          <a href="/artifacts" className="dc-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 15, fontWeight: 700, padding: '15px 30px', borderRadius: 999, background: 'var(--navy)', color: '#fff', textDecoration: 'none' }}>
            すべてのアーティファクトを見る（{all.length}件） <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
