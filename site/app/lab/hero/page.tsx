import type { Metadata } from 'next';
import s from './hero.module.css';

// デザイン検証用の試作ページ（emil-design-eng のルール適用テスト）。本番の導線からはリンクしない。
export const metadata: Metadata = {
  title: 'ヒーロー試作 | 合同会社D',
  robots: { index: false, follow: false },
};

export default function HeroLab() {
  return (
    <section className={s.hero}>
      <nav className={s.nav}>
        <a href="/" className={s.brand}>D LLC</a>
        <div className={s.navLinks}>
          <a href="/artifacts">アーティファクト</a>
          <a href="/articles">記事</a>
          <a href="/#contact">お問い合わせ</a>
        </div>
      </nav>
      <div className={s.inner}>
        <div className={`${s.enter} ${s.beat0}`}>
          <div className={s.eyebrow}>D LLC — ARTIFACTS &amp; VIDEOS</div>
          <h1 className={s.title}>
            小さなAIアプリを、
            <br />
            <span>つくって、見せる。</span>
          </h1>
        </div>
        <p className={`${s.lead} ${s.enter} ${s.beat1}`}>
          ブラウザでそのまま動く小さなWebアプリを作り、ひとつずつ動画で解説しています。触って、見て、自分でも作れるようになる場所です。
        </p>
        <div className={`${s.actions} ${s.enter} ${s.beat2}`}>
          <a href="/artifacts" className={s.cta}>
            アーティファクトを見る <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
