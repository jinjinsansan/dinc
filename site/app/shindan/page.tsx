import type { Metadata } from 'next';
import { SubPage } from '@/components/SubPage';
import { ShindanQuiz } from '@/components/ShindanQuiz';

export const metadata: Metadata = {
  title: 'あなたが目指すAI個人開発は？ 6問でわかるタイプ診断 | 合同会社D',
  description: '副業・SaaS起業・業務自動化・データ予測AI・ものづくり。6つの質問に答えるだけで、あなたに合った個人開発のスタイルと、最初の一歩・おすすめOSSがわかります。',
};

export default function ShindanPage() {
  return (
    <SubPage>
      <section style={{ maxWidth: 720, margin: '0 auto', padding: '72px 24px 110px' }}>
        <div style={{ fontFamily: 'var(--inter)', fontSize: 12, fontWeight: 700, letterSpacing: '.18em', color: 'var(--cyan)', marginBottom: 12 }}>SHINDAN</div>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(26px,4.2vw,42px)', fontWeight: 700, margin: '0 0 14px', lineHeight: 1.35 }}>
          あなたが目指す
          <br />
          AI個人開発は？
        </h1>
        <p style={{ color: 'var(--sub)', margin: '0 0 40px' }}>6つの質問に答えるだけで、あなたに合った開発スタイルと、最初の一歩・おすすめのOSSがわかります（約1分）。</p>
        <ShindanQuiz />
      </section>
    </SubPage>
  );
}
