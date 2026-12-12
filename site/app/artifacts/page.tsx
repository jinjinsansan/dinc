import type { Metadata } from 'next';
import { SubPage } from '@/components/SubPage';
import { ArtifactCard } from '@/components/ArtifactCard';
import { LineCta } from '@/components/LineCta';
import { counts, getArtifacts, getTags } from '@/lib/artifacts';

export const metadata: Metadata = {
  title: 'アーティファクト一覧 | 合同会社D',
  description: '合同会社Dが作った、ブラウザでそのまま動く小さなWebアプリ（アーティファクト）の一覧。ひとつずつ動画で解説しています。',
};

export default async function ArtifactsPage({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
  const { tag } = await searchParams;
  const tags = getTags();
  const current = tag && tags.includes(tag) ? tag : undefined;
  const all = getArtifacts();
  const list = current ? all.filter((a) => a.tags.includes(current)) : all;
  const c = counts();

  const chip = (active: boolean): React.CSSProperties => ({
    padding: '8px 16px',
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 700,
    textDecoration: 'none',
    border: `1px solid ${active ? 'var(--navy)' : 'var(--line)'}`,
    background: active ? 'var(--navy)' : 'var(--surface)',
    color: active ? '#fff' : 'var(--text)',
  });

  return (
    <SubPage>
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '72px 24px 110px' }}>
        <div style={{ fontFamily: 'var(--inter)', fontSize: 12, fontWeight: 700, letterSpacing: '.18em', color: 'var(--cyan)', marginBottom: 12 }}>ARTIFACTS</div>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4.4vw,46px)', fontWeight: 700, margin: '0 0 14px', lineHeight: 1.3 }}>アーティファクト一覧</h1>
        <p style={{ color: 'var(--sub)', margin: '0 0 12px', maxWidth: '42em' }}>
          ブラウザでそのまま動く小さなWebアプリを、ひとつずつ動画で解説しています。
        </p>
        <p style={{ color: 'var(--dim)', fontSize: 13, margin: '0 0 36px' }}>
          アーティファクト {c.artifacts}件 ・ 解説動画 {c.videos}本
        </p>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 36 }}>
          <a href="/artifacts" style={chip(!current)}>すべて</a>
          {tags.map((t) => (
            <a key={t} href={`/artifacts?tag=${encodeURIComponent(t)}`} style={chip(current === t)}>
              {t}
            </a>
          ))}
        </div>

        <div className="dc-artifact-grid">
          {list.map((a) => (
            <ArtifactCard key={a.slug} a={a} />
          ))}
        </div>

        <div style={{ marginTop: 64 }}>
          <LineCta />
        </div>
      </section>
    </SubPage>
  );
}
