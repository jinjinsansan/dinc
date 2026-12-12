import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SubPage } from '@/components/SubPage';
import { SubscribeBox } from '@/components/SubscribeBox';
import { getCategory } from '@/lib/categories';
import { ossList, type DevType } from '@/lib/oss';
import { resultTypes } from '@/lib/shindan';

type Props = { params: Promise<{ type: string }> };

export function generateStaticParams() {
  return Object.keys(resultTypes).map((type) => ({ type }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = resultTypes[(await params).type as DevType];
  if (!r) return {};
  const title = `私は「${r.name}」でした ― AI個人開発タイプ診断 | 合同会社D`;
  return { title, description: r.catch, openGraph: { title, description: r.catch } };
}

export default async function ResultPage({ params }: Props) {
  const r = resultTypes[(await params).type as DevType];
  if (!r) notFound();
  const oss = ossList.filter((o) => o.types.includes(r.key)).slice(0, 6);
  const cat = getCategory(r.articleCategory);
  const shareText = `AI個人開発タイプ診断の結果、私は「${r.name}」でした！`;
  const shareUrl = `https://www.d-llc.net/shindan/result/${r.key}`;

  const h2: React.CSSProperties = { fontSize: 19, fontWeight: 700, margin: '0 0 14px' };
  const card: React.CSSProperties = { background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 18, padding: '28px 26px', marginBottom: 18 };

  return (
    <SubPage>
      <section style={{ maxWidth: 760, margin: '0 auto', padding: '64px 24px 110px' }}>
        <div style={{ fontFamily: 'var(--inter)', fontSize: 12, fontWeight: 700, letterSpacing: '.18em', color: 'var(--cyan)', marginBottom: 12 }}>YOUR TYPE</div>
        <p style={{ color: 'var(--sub)', margin: '0 0 6px' }}>あなたが目指すAI個人開発は…</p>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(30px,5vw,48px)', fontWeight: 700, margin: '0 0 10px', lineHeight: 1.3, color: r.color }}>{r.name}</h1>
        <p style={{ fontSize: 18, fontWeight: 700, margin: '0 0 28px' }}>{r.catch}</p>

        <div style={{ ...card, borderTop: `4px solid ${r.color}` }}>
          <p style={{ margin: 0, lineHeight: 1.95 }}>{r.desc}</p>
        </div>

        <div style={card}>
          <h2 style={h2}>最初の一歩</h2>
          <ol style={{ margin: 0, paddingLeft: '1.3em', lineHeight: 1.9 }}>
            {r.firstSteps.map((s) => (
              <li key={s} style={{ marginBottom: 6 }}>{s}</li>
            ))}
          </ol>
        </div>

        <div style={card}>
          <h2 style={h2}>気をつけたい落とし穴</h2>
          <p style={{ margin: 0, lineHeight: 1.9 }}>{r.pitfalls}</p>
        </div>

        <div style={card}>
          <h2 style={h2}>あなたにおすすめのOSS</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {oss.map((o) => (
              <a key={o.repo} href={`https://github.com/${o.repo}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit', borderBottom: '1px solid var(--line)', paddingBottom: 12 }}>
                <b style={{ fontFamily: 'var(--inter)' }}>{o.name}</b> <span style={{ fontSize: 12, color: 'var(--dim)' }}>↗</span>
                <div style={{ fontSize: 14, color: 'var(--sub)', lineHeight: 1.7 }}>{o.use}</div>
              </a>
            ))}
          </div>
          <a href="/oss" style={{ display: 'inline-block', marginTop: 16, fontSize: 14, fontWeight: 700, color: '#1a9cc4' }}>OSS集をすべて見る →</a>
        </div>

        {cat && (
          <div style={card}>
            <h2 style={h2}>おすすめの記事カテゴリ</h2>
            <p style={{ margin: '0 0 14px', color: 'var(--sub)' }}>{cat.desc}</p>
            <a href={`/articles?category=${cat.key}`} style={{ fontSize: 14, fontWeight: 700, color: cat.color }}>「{cat.label}」の記事を読む →</a>
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '28px 0 40px' }}>
          <a
            href={`https://x.com/intent/post?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: '#000', color: '#fff', fontWeight: 700, fontSize: 14, padding: '12px 20px', borderRadius: 999, textDecoration: 'none' }}
          >
            結果を X でシェア
          </a>
          <a href="/shindan" style={{ border: '1px solid var(--line)', background: 'var(--surface)', color: 'var(--text)', fontWeight: 700, fontSize: 14, padding: '12px 20px', borderRadius: 999, textDecoration: 'none' }}>
            もう一度診断する
          </a>
        </div>

        <SubscribeBox next={`/shindan/result/${r.key}`} variant="inline" />

        <aside style={{ marginTop: 18, ...card }}>
          <h2 style={h2}>あなたの開発を、私たちが手伝います</h2>
          <p style={{ margin: '0 0 18px', color: 'var(--sub)', lineHeight: 1.85 }}>
            「何から作ればいいかわからない」「作ったけれど公開や運用が不安」という方は、お気軽にご相談ください。AI個人開発のスクールも準備中です。開講のお知らせはメルマガでお届けします。
          </p>
          <a href="/#contact" style={{ display: 'inline-block', background: 'var(--navy)', color: '#fff', fontWeight: 700, fontSize: 14, padding: '13px 24px', borderRadius: 12, textDecoration: 'none' }}>
            お問い合わせフォームへ →
          </a>
        </aside>
      </section>
    </SubPage>
  );
}
