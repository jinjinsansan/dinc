import { navLinks } from '@/lib/data';

export function Header() {
  return (
    <header className="da-yellow da-rule-b">
      <div className="da-wrap da-header-in">
        <a href="/" className="da-brand">
          <span className="da-disp da-brand-mark" aria-hidden="true">D</span>
          合同会社D
        </a>
        <nav aria-label="メイン" className="da-nav">
          {navLinks.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
