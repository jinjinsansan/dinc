const items = [
  { title: 'AI個人開発の記事', desc: '競馬AI・個人開発・OSS・AIニュース・セキュリティ。アプリを作って運営する中で得た実践知を公開しています。', href: '/articles' },
  { title: '使えるOSSまとめ', desc: 'AI・Web・DB・自動化・データ分析・セキュリティまで。個人開発で本当に使えるオープンソースを、使いどころと注意点つきで厳選。', href: '/oss' },
  { title: '個人開発タイプ診断', desc: '6つの質問で、あなたに合った開発スタイル・最初の一歩・おすすめのOSSがわかるタイプ診断（約1分）。', href: '/shindan' },
];

export function Builders() {
  return (
    <section id="builders" className="da-sec da-yellow da-rule-b">
      <div className="da-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <h2 className="da-disp" style={{ margin: 0, fontSize: 'clamp(26px, 3.2vw, 42px)', lineHeight: 1.3 }}>自分でもつくってみたい人へ</h2>
        <div className="da-grid-3">
          {items.map((it) => (
            <a key={it.href} href={it.href} className="da-paper-card">
              <strong>{it.title} →</strong>
              <span>{it.desc}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
