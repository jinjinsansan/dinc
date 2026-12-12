import { Phrases } from './Phrases';
import { line } from '@/lib/data';

/** LINE登録ボタン。URLが空のあいだは「（準備中）」と付けて、押せない見た目にする */
export function LineButton({ url }: { url?: string }) {
  const href = url || line.url;
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="da-btn da-btn-yellow">{line.button}</a>
  ) : (
    <span className="da-btn da-btn-yellow da-btn-off" aria-disabled="true">{line.button}（準備中）</span>
  );
}

/** トップのLINE帯（墨の地・3ステップつき） */
export function LineBand() {
  return (
    <section id="line" className="da-inkbg da-sec">
      <div className="da-wrap da-line-in">
        <div className="da-line-copy">
          <p className="da-pix" style={{ margin: 0, fontSize: 16, color: 'var(--yellow)' }}>LINE</p>
          <h2 className="da-disp" style={{ margin: 0, fontSize: 'clamp(28px, 3.6vw, 48px)', lineHeight: 1.25 }}><Phrases text={line.title} /></h2>
          <p style={{ margin: 0, fontWeight: 500, maxWidth: '32em' }}>{line.body}</p>
          <div><LineButton /></div>
        </div>
        <ol className="da-steps">
          {line.steps.map((s, i) => (
            <li key={s}>
              <span className="da-disp" aria-hidden="true">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 一覧・個別ページ用の小さなLINE枠。url はそのアプリ専用の登録URL（無ければ共通のURL） */
export function LineCta({ url, title }: { url?: string; title?: string }) {
  return (
    <aside className="da-inkbg da-line-box">
      <p className="da-pix" style={{ margin: '0 0 8px', fontSize: 15, color: 'var(--yellow)' }}>LINE</p>
      <h2 className="da-disp" style={{ margin: '0 0 10px', fontSize: 'clamp(22px, 2.8vw, 30px)', lineHeight: 1.3 }}><Phrases text={title ?? line.title} /></h2>
      <p style={{ margin: '0 0 20px', fontWeight: 500, maxWidth: '34em' }}>{line.body}</p>
      <LineButton url={url} />
    </aside>
  );
}
