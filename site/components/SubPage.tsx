import { GradientDefs, Logo } from './Logo';
import { ToastProvider } from './Toast';
import { Footer } from './Footer';

/** トップ以外のページ共通の外枠（ヘッダー＋フッター） */
export function SubPage({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <GradientDefs />
      <header style={{ background: 'var(--navy)', padding: '16px 30px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 11, textDecoration: 'none' }}>
            <Logo size={30} bordered />
            <span style={{ fontFamily: 'var(--inter)', fontWeight: 800, fontSize: 18, color: '#fff' }}>D LLC</span>
          </a>
          <nav style={{ display: 'flex', gap: 20, fontSize: 13, fontWeight: 700 }}>
            <a href="/articles" style={{ color: 'rgba(234,242,251,.85)', textDecoration: 'none' }}>記事</a>
            <a href="/#contact" style={{ color: 'rgba(234,242,251,.85)', textDecoration: 'none' }}>お問い合わせ</a>
          </nav>
        </div>
      </header>
      <main style={{ background: 'var(--paper)', minHeight: '60vh' }}>{children}</main>
      <Footer />
    </ToastProvider>
  );
}
