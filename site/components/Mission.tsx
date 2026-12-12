import { Phrases } from './Phrases';
import { values } from '@/lib/data';

export function Mission() {
  return (
    <section id="about" className="da-sec da-rule-b">
      <div className="da-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
        <div>
          <p className="da-pix da-label">MISSION</p>
          <h2 className="da-disp" style={{ margin: 0, fontSize: 'clamp(28px, 4.2vw, 58px)', lineHeight: 1.3, maxWidth: '18em' }}>
            <Phrases text="むずかしい技術を、|さわれる|小さなアプリにする。" />
          </h2>
        </div>
        <div className="da-values">
          {values.map((v) => (
            <div key={v.title}>
              <h3 className="da-disp" style={{ margin: 0 }}>{v.title}</h3>
              <p>{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
