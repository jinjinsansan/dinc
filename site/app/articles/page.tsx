import type { Metadata } from 'next';
import { SubPage } from '@/components/SubPage';
import { SubscribeBox } from '@/components/SubscribeBox';
import { getAllArticles } from '@/lib/articles';
import { categories, getCategory } from '@/lib/categories';

export const metadata: Metadata = {
  title: '記事 — AI個人開発の実践知 | 合同会社D',
  description: '競馬AI・個人開発・オープンソース・AIニュース・セキュリティ。AIで個人開発をする人のための実践的な記事。',
};

export default async function ArticlesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const current = getCategory(category ?? '');
  const all = getAllArticles();
  const list = current ? all.filter((a) => a.category === current.key) : all;

  const chip = (active: boolean, color: string): React.CSSProperties => ({
    padding: '8px 16px',
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 700,
    textDecoration: 'none',
    border: `1px solid ${active ? color : 'var(--line)'}`,
    background: active ? color : 'var(--surface)',
    color: active ? '#fff' : 'var(--text)',
  });

  return (
    <SubPage>
      <section style={{ maxWidth: 1080, margin: '0 auto', padding: '72px 24px 110px' }}>
        <div style={{ fontFamily: 'var(--inter)', fontSize: 12, fontWeight: 700, letterSpacing: '.18em', color: 'var(--cyan)', marginBottom: 12 }}>
          ARTICLES
        </div>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4.4vw,46px)', fontWeight: 700, margin: '0 0 14px', lineHeight: 1.3 }}>
          AI個人開発の、実践知。
        </h1>
        <p style={{ color: 'var(--sub)', margin: '0 0 36px', maxWidth: '40em' }}>
          6つのプロダクトを一人ひとりの力で作り、運営してきた合同会社Dが、現場で得た知見をお届けします。
        </p>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 44 }}>
          <a href="/articles" style={chip(!current, 'var(--navy)')}>すべて</a>
          {categories.map((c) => (
            <a key={c.key} href={`/articles?category=${c.key}`} style={chip(current?.key === c.key, c.color)}>
              {c.label}
            </a>
          ))}
        </div>

        {current && <p style={{ color: 'var(--sub)', margin: '-24px 0 32px' }}>{current.desc}</p>}

        {list.length === 0 ? (
          <div style={{ border: '1px dashed var(--line)', borderRadius: 18, padding: '56px 24px', textAlign: 'center', color: 'var(--sub)', marginBottom: 56 }}>
            記事を準備中です。メルマガに登録すると、公開時にお知らせが届きます。
          </div>
        ) : (
          <div className="dc-article-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 18, marginBottom: 72 }}>
            {list.map((a) => {
              const c = getCategory(a.category);
              return (
                <a
                  key={a.slug}
                  href={`/articles/${a.slug}`}
                  className="dc-product-card"
                  style={{ display: 'flex', flexDirection: 'column', gap: 10, background: 'var(--surface)', border: '1px solid var(--line)', borderTop: `4px solid ${c?.color ?? 'var(--cyan)'}`, borderRadius: 16, padding: '24px 22px', textDecoration: 'none', color: 'inherit' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
                    <span style={{ fontWeight: 700, color: c?.color }}>{c?.label}</span>
                    <span style={{ fontFamily: 'var(--inter)', color: 'var(--dim)' }}>{a.date.replaceAll('-', '.')}</span>
                  </div>
                  <h2 style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.55, margin: 0, color: 'var(--text)' }}>
                    {a.draft && <span style={{ color: 'var(--pink)' }}>[下書き] </span>}
                    {a.title}
                  </h2>
                  <p style={{ fontSize: 14, color: 'var(--sub)', lineHeight: 1.75, margin: 0 }}>{a.summary}</p>
                  {a.gated && <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--gold)', marginTop: 'auto' }}>🔒 一部メルマガ会員限定</span>}
                </a>
              );
            })}
          </div>
        )}

        <SubscribeBox next="/articles" variant="inline" />
      </section>
    </SubPage>
  );
}
