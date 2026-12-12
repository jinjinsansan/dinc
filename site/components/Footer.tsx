import { footerLinks } from '@/lib/data';

export function Footer() {
  return (
    <footer className="da-inkbg da-footer">
      <div className="da-wrap da-footer-in">
        <span className="da-disp" style={{ fontSize: 18, color: 'var(--yellow)' }}>合同会社D</span>
        <nav aria-label="フッター">
          {footerLinks.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <span>© 2026 D LLC 合同会社D</span>
      </div>
    </footer>
  );
}
