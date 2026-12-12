import type { Metadata } from 'next';
import { GradientDefs, Logo } from '@/components/Logo';
import { ToastProvider } from '@/components/Toast';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'プライバシーポリシー — 合同会社D（D LLC）',
  description: '合同会社D（D LLC）における個人情報の取り扱いについて。',
};

const ENACTED = '2026年11月14日';
const REVISED = '2026年12月12日';

type Sec = { h: string; body: React.ReactNode };

const sections: Sec[] = [
  {
    h: '1. 事業者情報',
    body: (
      <p>
        合同会社D（D LLC）
        <br />
        代表社員 斉藤 実
        <br />
        東京都港区赤坂4丁目8番19号 赤坂フロントタウン3階
      </p>
    ),
  },
  {
    h: '2. 取得する個人情報',
    body: (
      <ul>
        <li>お問い合わせフォーム：お名前、メールアドレス、お問い合わせ種別、お問い合わせ内容</li>
        <li>メールマガジン：メールアドレス、登録日時、配信・開封に関する情報</li>
        <li>LINE公式アカウント：友だち追加いただいた方のLINE上の表示名・プロフィール画像、メッセージの内容、友だち追加の経路</li>
        <li>サイト閲覧時：IPアドレス、ブラウザ情報、閲覧履歴等のアクセスログ、Cookie</li>
      </ul>
    ),
  },
  {
    h: '3. 利用目的',
    body: (
      <ul>
        <li>お問い合わせへの回答・ご連絡のため</li>
        <li>メールマガジン（記事更新のお知らせ、当社サービスのご案内等）の配信のため</li>
        <li>LINE公式アカウントでの資料（アプリの作り方・手順書等）の送付、動画・記事の更新や当社サービスのご案内のため</li>
        <li>会員限定記事の閲覧権限の確認のため</li>
        <li>サイトの運営・改善、不正利用の防止のため</li>
      </ul>
    ),
  },
  {
    h: '4. メールマガジンについて',
    body: (
      <p>
        メールマガジンは、ご本人が登録し、確認メールにより同意いただいた方にのみ配信します。各メールに記載の配信停止リンクから、いつでも配信を停止できます。
      </p>
    ),
  },
  {
    h: '5. LINE公式アカウントについて',
    body: (
      <p>
        LINE公式アカウントからのメッセージは、ご本人が友だち追加された場合にのみ配信します。LINEアプリでブロックすることで、いつでも配信を停止できます。当社がLINEの電話番号やメールアドレス、LINE IDを取得することはありません。
      </p>
    ),
  },
  {
    h: '6. Cookieの利用',
    body: (
      <p>
        当サイトでは、会員限定記事の閲覧状態の保持やサイト改善のためにCookieを使用する場合があります。ブラウザの設定でCookieを無効にできますが、一部機能がご利用いただけなくなる場合があります。
      </p>
    ),
  },
  {
    h: '7. 外部サービスへの委託',
    body: (
      <>
        <p>利用目的の達成に必要な範囲で、個人情報の取り扱いを以下の外部サービスに委託することがあります。</p>
        <ul>
          <li>Web3Forms（お問い合わせフォームの送信処理）</li>
          <li>Vercel（サイトのホスティング・アクセスログ）</li>
          <li>LINEヤフー株式会社（LINE公式アカウントによるメッセージ配信・友だち情報の管理）</li>
          <li>メール配信サービス・データベースサービス（メールマガジンの配信・登録情報の管理）</li>
        </ul>
        <p>これらのサービスは国外のサーバーで情報を処理する場合があります。</p>
      </>
    ),
  },
  {
    h: '8. 第三者提供',
    body: <p>法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供することはありません。</p>,
  },
  {
    h: '9. 安全管理',
    body: <p>個人情報の漏えい・滅失・毀損を防止するため、アクセス制限その他の必要かつ適切な安全管理措置を講じます。</p>,
  },
  {
    h: '10. 開示・訂正・削除等のご請求',
    body: (
      <p>
        ご本人から個人情報の開示・訂正・利用停止・削除等のご請求があった場合は、ご本人確認のうえ、法令に従い遅滞なく対応します。
        <a href="/#contact">お問い合わせフォーム</a>よりご連絡ください。
      </p>
    ),
  },
  {
    h: '11. 改定',
    body: <p>本ポリシーは、必要に応じて改定することがあります。改定後の内容は本ページに掲載した時点から効力を生じます。</p>,
  },
];

export default function PrivacyPage() {
  return (
    <ToastProvider>
      <GradientDefs />
      <header style={{ background: 'var(--navy)', padding: '20px 30px' }}>
        <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 11, textDecoration: 'none' }}>
          <Logo size={30} bordered />
          <span style={{ fontFamily: 'var(--inter)', fontWeight: 800, fontSize: 18, color: '#fff' }}>D LLC</span>
        </a>
      </header>
      <main style={{ background: 'var(--paper)', padding: '80px 30px 110px' }}>
        <article className="dc-legal" style={{ maxWidth: 760, margin: '0 auto' }}>
          <div style={{ fontFamily: 'var(--inter)', fontSize: 12, fontWeight: 700, letterSpacing: '.18em', color: 'var(--cyan)', marginBottom: 12 }}>
            PRIVACY POLICY
          </div>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(26px,4vw,40px)', fontWeight: 700, margin: '0 0 20px' }}>プライバシーポリシー</h1>
          <p style={{ color: 'var(--sub)', margin: '0 0 48px' }}>
            合同会社D（以下「当社」）は、当社が運営するWebサイトにおける個人情報を、個人情報の保護に関する法律その他の関係法令に従い、以下のとおり取り扱います。
          </p>
          {sections.map((s) => (
            <section key={s.h} style={{ marginBottom: 36 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 12px', paddingBottom: 10, borderBottom: '1px solid var(--line)' }}>{s.h}</h2>
              <div style={{ fontSize: 15, lineHeight: 1.9, color: 'var(--text)' }}>{s.body}</div>
            </section>
          ))}
          <p style={{ marginTop: 56, fontSize: 14, color: 'var(--sub)' }}>制定日：{ENACTED} ／ 最終改定日：{REVISED}</p>
        </article>
      </main>
      <Footer />
    </ToastProvider>
  );
}
