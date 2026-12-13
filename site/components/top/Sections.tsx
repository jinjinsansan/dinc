// トップページ「D は、つくる側に立つ。」の各セクション。
// 仕様は design_handoff_d_top/README.md。スタイルは app/top.css（dt- で始まるクラス）。

import { company, contactTopics, line, news, youtubeChannel } from '@/lib/data';
import { services } from '@/lib/services';
import { getAllArticles } from '@/lib/articles';

function Label({ children, as: Tag = 'p' }: { children: React.ReactNode; as?: 'p' | 'h2' }) {
  return <Tag className="dt-label">{children}</Tag>;
}

const isExternal = (href: string) => /^https?:\/\//.test(href);
const ext = (href: string) =>
  isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};

/* 2. ヒーロー */
export function Hero() {
  return (
    <section id="top" className="dt-hero">
      <div className="dt-in dt-hero-in">
        <div className="dt-hero-copy">
          <p className="dt-hero-eyebrow">合同会社D　AIを使う、個人開発の会社</p>
          <h1 className="dt-h1 dt-kw">
            D は、<br />
            つくる側に<br />
            立つ。
          </h1>
          <p className="dt-lead dt-hero-lead">
            使うだけでは、終わらせない。AIで考え、つくり、届けるところまで、自分たちの手でやる会社です。つくれる人を育て、その仲間と一緒に、自社のアプリやSaaSを企画・開発・運営しています。
          </p>
          <div className="dt-btns">
            <a href="#services" className="dt-btn dt-btn-ink">
              <span>つくっているもの</span>
              <span aria-hidden="true">→</span>
            </a>
            <a href="#community" className="dt-btn dt-btn-line">仲間になる</a>
          </div>
        </div>
        <div className="dt-figure" aria-hidden="true">
          <div className="dt-figure-shape">
            <span className="dt-figure-bar" />
            <span className="dt-figure-curve" />
          </div>
          <div className="dt-figure-caption">
            <span>人</span>
            <span>プロダクト</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 3. 事業 */
export function Business() {
  return (
    <section id="business" className="dt-sec dt-ink">
      <div className="dt-in dt-col dt-business-in">
        <div className="dt-head">
          <Label>事業</Label>
          <h2 className="dt-h2 dt-kw">
            縦の線は、人。<br />
            曲線は、プロダクト。
          </h2>
          <p className="dt-lead dt-onink-sub" style={{ maxWidth: '32em' }}>
            D のかたちには、私たちの2つの仕事が入っています。
          </p>
        </div>
        <div className="dt-pillars">
          <div className="dt-pillar">
            <span aria-hidden="true" className="dt-pillar-bar" />
            <div className="dt-pillar-body">
              <h3 className="dt-h3">人を育てて、つなぐ</h3>
              <p className="dt-onink-sub">
                AIでさまざまなものを形にできる個人開発者を育て、集め、つなげています。学べる場所と、コミュニティをつくっています。
              </p>
            </div>
          </div>
          <div className="dt-pillar">
            <span aria-hidden="true" className="dt-pillar-curve" />
            <div className="dt-pillar-body">
              <h3 className="dt-h3">自社サービスを、つくって届ける</h3>
              <p className="dt-onink-sub">AIでつくるアプリやSaaSを、企画から開発、運営まで自分たちで手がけています。</p>
            </div>
          </div>
        </div>
        <div className="dt-closing">
          <p className="dt-closing-big dt-kw">
            ふたつが合わさって、<wbr />はじめて D になる。
          </p>
          <p className="dt-closing-text dt-onink-sub">
            育てた開発者たちと一緒にサービスをつくる。そのサービスを使ってくれる人たちが、そのまま次の市場になる。2つの事業は、別々ではなく一本の線でつながっています。
          </p>
        </div>
      </div>
    </section>
  );
}

/* 4. サービス（lib/services.ts に1件足すだけで並ぶ） */
export function Services() {
  return (
    <section id="services" className="dt-sec">
      <div className="dt-in dt-col dt-services-in">
        <div className="dt-split dt-services-head">
          <div className="dt-head">
            <Label>サービス</Label>
            <h2 className="dt-h2 dt-kw">
              自分たちで、<wbr />使われるものを。
            </h2>
          </div>
          <p className="dt-sub">企画から運営まで、すべて社内でつくっています。</p>
        </div>
        <ul className="dt-services">
          {services.map((s) => {
            const body = (
              <>
                <span className="dt-service-name">{s.name}</span>
                <span className="dt-service-about">
                  <span className="dt-service-kind">{s.kind}</span>
                  {s.desc && <span className="dt-service-desc">{s.desc}</span>}
                </span>
                {s.href && (
                  <span aria-hidden="true" className="dt-service-go">{isExternal(s.href) ? '↗' : '→'}</span>
                )}
              </>
            );
            return (
              <li key={s.name}>
                {s.href ? (
                  <a href={s.href} className="dt-service" {...ext(s.href)}>{body}</a>
                ) : (
                  <div className="dt-service">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* 5. 育成・コミュニティ */
const learn = [
  'AIでつくるアプリ・SaaSの企画と設計',
  'AIと組んで進める実装',
  '公開してからの運営とセキュリティ',
  '個人開発で頼れるOSSの選び方',
];
const steps = [
  { no: '1', t: '読む・見る', d: '無料の記事とYouTubeで、つくる流れにふれる。' },
  { no: '2', t: '参加する', d: '公式LINEから、同じようにつくる人たちの輪に入る。' },
  { no: '3', t: '一緒につくる', d: 'D のサービス開発に加わる。' },
];

export function Community() {
  return (
    <section id="community" className="dt-sec-cont">
      <div className="dt-in dt-col dt-community-in">
        <div className="dt-split dt-community-head dt-ruled">
          <div className="dt-head dt-community-title">
            <Label>育成・コミュニティ</Label>
            <h2 className="dt-h2 dt-kw">
              ひとりで作る人を、<wbr />ひとりにしない。
            </h2>
          </div>
          <p className="dt-community-note">
            これからAIで何かをつくりたい人にも、もうつくっている個人開発者にも。学べる場所と、同じ温度で話せる仲間を用意しています。
          </p>
        </div>
        <div className="dt-community-body">
          <div className="dt-col dt-learn">
            <h3 className="dt-minihead">学べること</h3>
            <ul>
              {learn.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="dt-col dt-steps">
            <h3 className="dt-minihead">参加のしかた</h3>
            <ol>
              {steps.map((st) => (
                <li key={st.no}>
                  <span className="dt-step-no">{st.no}</span>
                  <span className="dt-col">
                    <strong className="dt-step-t">{st.t}</strong>
                    <span className="dt-step-d">{st.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="dt-band dt-ink">
          <p className="dt-band-text">
            仲間と進捗や悩みを分けあえる場所です。力が合えば、D のサービスづくりに一緒に加わることもできます。入口は、合同会社Dの公式LINEです。
          </p>
          <div className="dt-count">
            <span className="dt-count-label">参加者数</span>
            {/* 数値が決まるまで空欄のまま */}
            <span className="dt-count-box" role="img" aria-label="参加者数（未記入）" />
          </div>
          <div className="dt-band-actions">
            {line.url && (
              <a href={line.url} target="_blank" rel="noopener noreferrer" className="dt-btn dt-btn-signal">
                <span>{line.button}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <a href="#contact" className={line.url ? 'dt-band-sub' : 'dt-btn dt-btn-signal'}>
              <span>参加について聞いてみる</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 6. 発信（YouTubeはチャンネルへのリンク1本だけ） */
const mediaLinks = [
  { label: 'アプリ一覧', href: '/artifacts' },
  { label: '記事一覧', href: '/articles' },
  { label: 'OSS集', href: '/oss' },
  { label: 'タイプ診断', href: '/shindan' },
];

export function Media() {
  const latest = getAllArticles()[0];
  const ytBody = (
    <>
      <span className="dt-yt-label">YouTube</span>
      <span className="dt-yt-body">
        <span className="dt-yt-title">チャンネルを見る{youtubeChannel ? ' ↗' : ''}</span>
        <span className="dt-yt-text">AIでつくる過程と考え方を、動画で公開しています。</span>
      </span>
    </>
  );

  return (
    <section id="media" className="dt-sec-cont">
      <div className="dt-in dt-col dt-media-in dt-ruled">
        <div className="dt-head">
          <Label>発信</Label>
          <h2 className="dt-h2 dt-kw">
            つくった過程は、<wbr />隠さない。
          </h2>
        </div>
        <div className="dt-media-body">
          <div className="dt-col dt-articles">
            <h3 className="dt-minihead">記事</h3>
            {latest && (
              <a href={`/articles/${latest.slug}`} className="dt-article">
                <span className="dt-article-date dt-date">{latest.date.replace(/-/g, '.')}</span>
                <span className="dt-article-title">{latest.title}</span>
              </a>
            )}
            <div className="dt-chips">
              {mediaLinks.map((m) => (
                <a key={m.href} href={m.href} className="dt-chip-link">{m.label}</a>
              ))}
            </div>
          </div>
          {youtubeChannel ? (
            <a href={youtubeChannel} target="_blank" rel="noopener noreferrer" className="dt-yt">{ytBody}</a>
          ) : (
            <div className="dt-yt">{ytBody}</div>
          )}
        </div>
      </div>
    </section>
  );
}

/* 7. お知らせ ／ 会社概要 */
const catLabel: Record<string, string> = { ARTICLE: '記事', COMPANY: '会社' };

export function NewsAndCompany() {
  return (
    <section className="dt-sec-cont">
      <div className="dt-in dt-info dt-ruled">
        <div id="news" className="dt-col">
          <Label as="h2">お知らせ</Label>
          <ul className="dt-news">
            {news.map((n) => {
              const body = (
                <>
                  <span className="dt-news-meta dt-date">
                    <span>{n.date}</span>
                    <span>{catLabel[n.cat] ?? n.cat}</span>
                  </span>
                  <span className="dt-news-title">{n.title}</span>
                </>
              );
              return (
                <li key={n.date + n.title}>
                  {n.href ? (
                    <a href={n.href} className="dt-news-item" {...ext(n.href)}>{body}</a>
                  ) : (
                    <div className="dt-news-item">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div id="company" className="dt-col">
          <Label as="h2">会社概要</Label>
          <dl className="dt-company">
            {company.map((c) => (
              <div key={c.k}>
                <dt>{c.kj}</dt>
                <dd>{c.href ? <a href={c.href}>{c.v}</a> : c.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* 8. お問い合わせ（朱の帯）。フォームは components/Contact.tsx */
export function ContactBand() {
  return (
    <section id="contact" className="dt-sec dt-contact">
      <div className="dt-in dt-split dt-contact-in">
        <div className="dt-col dt-contact-copy">
          <h2 className="dt-contact-h2 dt-kw">
            一緒につくる話を、<wbr />しませんか。
          </h2>
          <ul className="dt-topics">
            {contactTopics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <a href="#contact-form" className="dt-btn dt-btn-ink">
          <span>お問い合わせフォームへ</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
