import { ToastProvider } from './Toast';
import { Header } from './Header';
import { Footer } from './Footer';

/** トップ以外のページ共通の外枠（ヘッダー＋フッター） */
export function SubPage({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <Header />
      <main style={{ background: 'var(--paper)', minHeight: '60vh' }}>{children}</main>
      <Footer />
    </ToastProvider>
  );
}
