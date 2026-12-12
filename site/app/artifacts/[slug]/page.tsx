import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SubPage } from '@/components/SubPage';
import { ArtifactCard, ArtifactThumb } from '@/components/ArtifactCard';
import { LineCta } from '@/components/LineCta';
import { VideoEmbed } from '@/components/VideoEmbed';
import { artifacts, episodeNo, formatDate, getArtifact, getArtifacts, statusLabel, youtubeId } from '@/lib/artifacts';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return artifacts.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArtifact((await params).slug);
  if (!a) return {};
  return {
    title: `${a.title} | 合同会社D`,
    description: a.summary,
    openGraph: { title: a.title, description: a.summary, type: 'article', publishedTime: a.date },
  };
}

export default async function ArtifactPage({ params }: Props) {
  const a = getArtifact((await params).slug);
  if (!a) notFound();
  const id = youtubeId(a.youtube);
  const others = getArtifacts().filter((o) => o.slug !== a.slug).slice(0, 3);

  return (
    <SubPage>
      <article className="da-page">
        <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <a href="/artifacts" className="da-link" style={{ alignSelf: 'flex-start', minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>← アプリ一覧</a>
          <div className="da-chips" style={{ alignItems: 'center' }}>
            <span className="da-pix" style={{ fontSize: 15, marginRight: 6 }}>{episodeNo(a)}　{formatDate(a.date)}</span>
            <span className="da-chip">{a.category}</span>
            <span className="da-chip da-chip-ink">{statusLabel(a)}</span>
          </div>
          <h1 className="da-disp da-h1">{a.title}</h1>
          <p style={{ margin: 0, fontSize: 17, fontWeight: 500 }}>{a.summary}</p>

          {id ? <VideoEmbed id={id} title={a.title} /> : <ArtifactThumb a={a} />}

          <div className="da-row">
            {a.url ? (
              <a href={a.url} target="_blank" rel="noopener noreferrer" className="da-btn da-btn-ink">このアプリを使ってみる</a>
            ) : (
              <span className="da-btn da-btn-muted da-btn-off">アプリは公開準備中です</span>
            )}
            {id && (
              <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer" className="da-btn da-btn-line">YouTubeで見る</a>
            )}
          </div>

          {a.points && a.points.length > 0 && (
            <section className="da-box">
              <h2 className="da-pix" style={{ margin: '0 0 10px', fontSize: 16, color: 'var(--sub)' }}>できること</h2>
              <ul style={{ margin: 0, paddingLeft: '1.3em', fontSize: 16, fontWeight: 500, lineHeight: 2 }}>
                {a.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          )}

          <LineCta url={a.line} title="このアプリの作り方を、|LINEで受け取る。" />

          {a.body && a.body.length > 0 && (
            <section>
              {a.body.map((p, i) => (
                <p key={i} style={{ fontSize: 16, lineHeight: 2, margin: '0 0 1.2em' }}>{p}</p>
              ))}
            </section>
          )}
        </div>
      </article>

      {others.length > 0 && (
        <section className="da-sec da-rule-t">
          <div className="da-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            <h2 className="da-disp da-h3">ほかのアプリ</h2>
            <div className="da-grid">
              {others.map((o) => (
                <ArtifactCard key={o.slug} a={o} />
              ))}
            </div>
          </div>
        </section>
      )}
    </SubPage>
  );
}
