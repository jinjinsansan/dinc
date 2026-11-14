const items = [
  { en: 'ARTICLES', title: 'AI個人開発の記事', desc: '競馬AI・個人開発・OSS・AIニュース・セキュリティ。6つのプロダクトを作って運営する中で得た実践知を公開しています。', href: '/articles', cta: '記事を読む', color: 'var(--cyan)' },
  { en: 'OPEN SOURCE', title: '使えるOSS集', desc: 'AI・Web・DB・自動化・データ分析・セキュリティまで。個人開発で本当に使えるオープンソースを、使いどころと注意点つきで厳選。', href: '/oss', cta: 'OSS集を見る', color: '#2fb67c' },
  { en: 'SHINDAN', title: 'あなたが目指す個人開発は？', desc: '6つの質問で、あなたに合った開発スタイル・最初の一歩・おすすめのOSSがわかるタイプ診断（約1分）。', href: '/shindan', cta: '診断してみる', color: 'var(--pink)' },
];

export function Builders() {
  return (
    <section id="builders" style={{ padding: '110px 30px', background: 'var(--paper)', borderBottom: '1px solid var(--line)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ fontFamily: 'var(--inter)', fontSize: 12, fontWeight: 700, letterSpacing: '.18em', color: 'var(--cyan)', marginBottom: 14 }}>FOR BUILDERS</div>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(26px,4vw,44px)', lineHeight: 1.3, fontWeight: 700, margin: '0 0 14px' }}>
          AIで作る、すべての個人開発者へ。
        </h2>
        <p style={{ fontSize: 16, color: 'var(--sub)', margin: '0 0 44px', maxWidth: '42em' }}>
          私たちがプロダクトづくりで得た知見を、これから作る人のために開いています。
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 18 }}>
          {items.map((it) => (
            <a
              key={it.href}
              href={it.href}
              className="dc-product-card"
              style={{ display: 'flex', flexDirection: 'column', gap: 12, background: 'var(--surface)', border: '1px solid var(--line)', borderTop: `4px solid ${it.color}`, borderRadius: 18, padding: '28px 26px', textDecoration: 'none', color: 'inherit' }}
            >
              <span style={{ fontFamily: 'var(--inter)', fontSize: 11, fontWeight: 700, letterSpacing: '.16em', color: it.color }}>{it.en}</span>
              <h3 style={{ fontSize: 21, fontWeight: 700, margin: 0, color: 'var(--text)' }}>{it.title}</h3>
              <p style={{ fontSize: 14.5, color: 'var(--sub)', lineHeight: 1.8, margin: 0 }}>{it.desc}</p>
              <span style={{ marginTop: 'auto', fontSize: 14, fontWeight: 700, color: it.color }}>{it.cta} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
