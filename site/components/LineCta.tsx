import { line } from '@/lib/data';

const LINE_GREEN = '#06c755';

/**
 * LINE登録への誘導。
 * url を渡すとそのURL（アーティファクトごとの登録URL）、無ければ lib/data.ts の line.url を使う。
 * どちらも空のあいだは「準備中」と表示し、リンクにはしない。
 */
export function LineCta({ url, title, compact = false }: { url?: string; title?: string; compact?: boolean }) {
  const href = url || line.url;

  return (
    <aside
      className="dc-line-cta"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 28,
        flexWrap: 'wrap',
        borderRadius: 22,
        padding: compact ? '28px 30px' : '44px 48px',
        background: 'linear-gradient(135deg,var(--navy),var(--navy-deep))',
        color: '#eaf2fb',
      }}
    >
      <div style={{ flex: '1 1 320px', minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--inter)', fontSize: 12, fontWeight: 700, letterSpacing: '.2em', color: LINE_GREEN, marginBottom: 12 }}>LINE</div>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: compact ? 22 : 'clamp(23px,3vw,32px)', fontWeight: 700, lineHeight: 1.45, margin: '0 0 10px', color: '#fff' }}>
          {title ?? line.title}
        </h2>
        <p style={{ fontSize: 14.5, lineHeight: 1.9, color: 'rgba(234,242,251,.78)', margin: 0, maxWidth: '36em' }}>{line.body}</p>
      </div>
      <div style={{ flexShrink: 0 }}>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="dc-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 16, fontWeight: 700, padding: '17px 32px', borderRadius: 999, background: LINE_GREEN, color: '#fff', textDecoration: 'none' }}>
            {line.button} <span>→</span>
          </a>
        ) : (
          <span style={{ display: 'inline-flex', fontSize: 15, fontWeight: 700, padding: '17px 32px', borderRadius: 999, background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.18)', color: 'rgba(234,242,251,.6)' }}>
            LINE登録は準備中です
          </span>
        )}
        <div style={{ fontSize: 12, color: 'rgba(234,242,251,.5)', marginTop: 10, textAlign: 'center' }}>{line.note}</div>
      </div>
    </aside>
  );
}
