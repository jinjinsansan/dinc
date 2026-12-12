import { company, news } from '@/lib/data';

/** お知らせ（左）と会社のこと（右）を並べる */
export function News() {
  return (
    <section id="news" className="da-sec">
      <div className="da-wrap da-two">
        <div style={{ flex: '1 1 440px' }}>
          <h2 className="da-disp da-h3">お知らせ</h2>
          <ul className="da-news">
            {news.map((n) => {
              const body = (
                <>
                  <span className="da-pix">{n.date}</span>
                  <span>{n.title}</span>
                </>
              );
              const external = n.href?.startsWith('http');
              return (
                <li key={n.date + n.title}>
                  {n.href ? (
                    <a href={n.href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>{body}</a>
                  ) : (
                    <div>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div id="company" style={{ flex: '1 1 380px' }}>
          <h2 className="da-disp da-h3">会社のこと</h2>
          <dl className="da-company">
            {company.map((c) => (
              <div key={c.k} style={{ display: 'contents' }}>
                <dt>{c.kj}</dt>
                <dd>{c.href ? <a href={c.href} className="da-link">{c.v}</a> : c.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
