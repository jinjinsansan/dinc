import { ArtifactCard } from './ArtifactCard';
import { getArtifacts } from '@/lib/artifacts';

const TOP_LIMIT = 8;

export function Artifacts() {
  const all = getArtifacts();
  const list = all.slice(0, TOP_LIMIT);

  return (
    <section id="apps" className="da-sec">
      <div className="da-wrap">
        <div className="da-apps-head">
          <div>
            <p className="da-pix da-label">EPISODES</p>
            <h2 className="da-disp da-h2">これまでのアプリ</h2>
          </div>
          <p style={{ margin: 0, maxWidth: '30em', fontWeight: 500 }}>
            気になるものを、まず触ってみてください。仕組みが知りたくなったら、動画で作り方を見られます。
          </p>
        </div>
        <div className="da-grid">
          {list.map((a) => (
            <ArtifactCard key={a.slug} a={a} />
          ))}
        </div>
        {all.length > TOP_LIMIT && (
          <div style={{ marginTop: 40 }}>
            <a href="/artifacts" className="da-btn da-btn-line">すべてのアプリを見る（{all.length}件）</a>
          </div>
        )}
      </div>
    </section>
  );
}
