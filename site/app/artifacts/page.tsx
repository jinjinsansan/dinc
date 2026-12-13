import type { Metadata } from 'next';
import { SubPage } from '@/components/SubPage';
import { ArtifactCard } from '@/components/ArtifactCard';
import { LineCta } from '@/components/LineCta';
import { counts, getArtifacts, getCategories } from '@/lib/artifacts';

export const metadata: Metadata = {
  title: 'アプリ一覧 | 合同会社D',
  description: '合同会社Dが作った、リンクを開けばそのまま使える小さなWebアプリ（アーティファクト）の一覧。ひとつずつ動画で解説しています。',
};

export default async function ArtifactsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const cats = getCategories();
  const current = category && cats.includes(category) ? category : undefined;
  const all = getArtifacts();
  const list = current ? all.filter((a) => a.category === current) : all;
  const c = counts();

  return (
    <SubPage>
      <section className="da-page">
        <div className="da-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div>
            <p className="da-pix da-label">EPISODES</p>
            <h1 className="da-disp da-h1">アプリ一覧</h1>
          </div>
          <p style={{ margin: 0, maxWidth: '40em', fontWeight: 500 }}>
            リンクを開けばそのまま使えます。Claudeのアカウントがあれば、ログインして「複製」を押すと自分用にコピーでき、チャットで好きに作り変えられます。
            <span className="da-pix" style={{ display: 'block', marginTop: 6, color: 'var(--sub)' }}>アプリ {c.artifacts}件 ・ 解説動画 {c.videos}本</span>
          </p>
          <nav aria-label="分野で絞り込む" className="da-filter">
            <a href="/artifacts" aria-current={!current}>すべて</a>
            {cats.map((t) => (
              <a key={t} href={`/artifacts?category=${encodeURIComponent(t)}`} aria-current={current === t}>{t}</a>
            ))}
          </nav>
          <div className="da-grid" style={{ marginTop: 12 }}>
            {list.map((a) => (
              <ArtifactCard key={a.slug} a={a} />
            ))}
          </div>
          <div style={{ marginTop: 36 }}>
            <LineCta />
          </div>
        </div>
      </section>
    </SubPage>
  );
}
