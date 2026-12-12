import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SubPage } from '@/components/SubPage';
import { ArtifactCard, ArtifactThumb } from '@/components/ArtifactCard';
import { LineCta } from '@/components/LineCta';
import { VideoEmbed } from '@/components/VideoEmbed';
import { artifacts, formatDate, getArtifact, getArtifacts, youtubeId } from '@/lib/artifacts';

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
      <article style={{ maxWidth: 860, margin: '0 auto', padding: '56px 24px 80px' }}>
        <a href="/artifacts" style={{ fontSize: 13, fontWeight: 700, color: '#1a86a8', textDecoration: 'none' }}>← アーティファクト一覧</a>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', margin: '22px 0 12px' }}>
          <time dateTime={a.date} style={{ fontFamily: 'var(--inter)', fontSize: 13, fontWeight: 600, color: 'var(--dim)' }}>{formatDate(a.date)}</time>
          {a.tags.map((t) => (
            <a key={t} href={`/artifacts?tag=${encodeURIComponent(t)}`} style={{ fontSize: 12, fontWeight: 700, color: '#1a86a8', background: 'rgba(34,184,230,.12)', borderRadius: 6, padding: '2px 9px', textDecoration: 'none' }}>
              {t}
            </a>
          ))}
        </div>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(26px,4.2vw,42px)', fontWeight: 700, lineHeight: 1.35, margin: '0 0 16px' }}>{a.title}</h1>
        <p style={{ fontSize: 16.5, lineHeight: 1.95, color: 'var(--sub)', margin: '0 0 30px' }}>{a.summary}</p>

        {id ? <VideoEmbed id={id} title={a.title} /> : <ArtifactThumb a={a} radius={18} />}

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', margin: '26px 0 0' }}>
          {a.url ? (
            <a href={a.url} target="_blank" rel="noopener noreferrer" className="dc-btn" style={{ fontSize: 15, fontWeight: 700, padding: '15px 30px', borderRadius: 999, background: 'var(--cyan)', color: 'var(--navy-deep)', textDecoration: 'none' }}>
              このアーティファクトを使ってみる ↗
            </a>
          ) : (
            <span style={{ fontSize: 15, fontWeight: 700, padding: '15px 30px', borderRadius: 999, background: 'var(--paper2)', color: 'var(--dim)' }}>アーティファクトは公開準備中です</span>
          )}
          {id && (
            <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer" className="dc-btn" style={{ fontSize: 15, fontWeight: 700, padding: '15px 30px', borderRadius: 999, border: '1px solid var(--line)', background: 'var(--surface)', color: 'var(--text)', textDecoration: 'none' }}>
              YouTubeで見る ↗
            </a>
          )}
        </div>

        {a.points && a.points.length > 0 && (
          <section style={{ marginTop: 48, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 18, padding: '26px 30px' }}>
            <h2 style={{ fontFamily: 'var(--inter)', fontSize: 12, fontWeight: 700, letterSpacing: '.16em', color: 'var(--dim)', margin: '0 0 14px' }}>できること</h2>
            <ul style={{ margin: 0, paddingLeft: '1.3em', fontSize: 15.5, lineHeight: 2.1 }}>
              {a.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        )}

        <div style={{ marginTop: 44 }}>
          <LineCta url={a.line} title="このアプリの作り方を、LINEで受け取る。" compact />
        </div>

        {a.body && a.body.length > 0 && (
          <section style={{ marginTop: 40 }}>
            {a.body.map((p, i) => (
              <p key={i} style={{ fontSize: 16, lineHeight: 2.1, margin: '0 0 1.4em' }}>{p}</p>
            ))}
          </section>
        )}
      </article>

      {others.length > 0 && (
        <section style={{ borderTop: '1px solid var(--line)', background: 'var(--surface)', padding: '64px 24px 90px' }}>
          <div style={{ maxWidth: 1180, margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 700, margin: '0 0 26px' }}>ほかのアーティファクト</h2>
            <div className="dc-artifact-grid">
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
