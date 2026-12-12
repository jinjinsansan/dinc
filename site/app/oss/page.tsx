import type { Metadata } from 'next';
import { SubPage } from '@/components/SubPage';
import { SubscribeBox } from '@/components/SubscribeBox';
import { ossCategories, ossList, type OssCategoryKey } from '@/lib/oss';

export const metadata: Metadata = {
  title: '個人開発で使えるOSS集 | 合同会社D',
  description: 'AI・Web・DB・自動化・データ分析・セキュリティ・運用まで、個人開発で本当に使えるオープンソースを、使いどころと注意点つきで厳選。',
};

const levelColor: Record<string, string> = { 入門: '#2fb67c', 中級: '#22b8e6', 上級: '#e0518a' };

export default async function OssPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const current = ossCategories.find((c) => c.key === category)?.key as OssCategoryKey | undefined;
  const list = current ? ossList.filter((o) => o.category === current) : ossList;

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
      <section style={{ maxWidth: 1080, margin: '0 auto', padding: '72px 24px 110px' }}>
        <div style={{ fontFamily: 'var(--inter)', fontSize: 12, fontWeight: 700, letterSpacing: '.18em', color: 'var(--cyan)', marginBottom: 12 }}>OPEN SOURCE</div>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4.4vw,46px)', fontWeight: 700, margin: '0 0 14px', lineHeight: 1.3 }}>個人開発で使えるOSS集</h1>
        <p style={{ color: 'var(--sub)', margin: '0 0 12px', maxWidth: '42em' }}>
          私たちが実際の開発で使っている、または検証したオープンソースを、「個人開発での使いどころ」と注意点つきで紹介します。
        </p>
        <p style={{ color: 'var(--dim)', fontSize: 13, margin: '0 0 36px' }}>
          掲載数 {ossList.length}件 ・ 2026年11月時点で更新が続いていることを確認済み ・{' '}
          <a href="/shindan" style={{ color: '#1a9cc4', fontWeight: 700 }}>
            あなたに合うOSSを診断で探す →
          </a>
        </p>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 36 }}>
          <a href="/oss" style={chip(!current)}>すべて</a>
          {ossCategories.map((c) => (
            <a key={c.key} href={`/oss?category=${c.key}`} style={chip(current === c.key)}>
              {c.label}
            </a>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(310px,1fr))', gap: 16, marginBottom: 72 }}>
          {list.map((o) => (
            <a
              key={o.repo}
              href={`https://github.com/${o.repo}`}
              target="_blank"
              rel="noopener noreferrer"
              className="dc-product-card"
              style={{ display: 'flex', flexDirection: 'column', gap: 10, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 16, padding: '22px 22px', textDecoration: 'none', color: 'inherit' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                <h2 style={{ fontFamily: 'var(--inter)', fontSize: 19, fontWeight: 800, margin: 0, color: 'var(--text)' }}>{o.name}</h2>
                <span style={{ fontSize: 11, fontWeight: 700, color: levelColor[o.level], background: `${levelColor[o.level]}1a`, borderRadius: 6, padding: '3px 8px', whiteSpace: 'nowrap' }}>{o.level}</span>
              </div>
              <div style={{ fontFamily: 'var(--inter)', fontSize: 12, color: 'var(--dim)' }}>github.com/{o.repo} ↗</div>
              <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.75, margin: 0 }}>{o.desc}</p>
              <p style={{ fontSize: 13.5, color: 'var(--sub)', lineHeight: 1.7, margin: 0 }}>
                <b style={{ color: 'var(--text)' }}>使いどころ：</b>
                {o.use}
              </p>
              {o.note && (
                <p style={{ fontSize: 12.5, color: '#b5651d', background: 'rgba(201,168,76,.12)', borderRadius: 8, padding: '8px 10px', lineHeight: 1.6, margin: 'auto 0 0' }}>⚠ {o.note}</p>
              )}
            </a>
          ))}
        </div>

        <SubscribeBox next="/oss" variant="inline" />
      </section>
    </SubPage>
  );
}
