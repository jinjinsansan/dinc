import { footerLinks } from '@/lib/data';
import { LogoMark } from './Header';
import './chrome.css';

export function Footer() {
  return (
    <footer className="dx-footer">
      <div className="dx-footer-in">
        <span className="dx-footer-logo">
          <LogoMark small />
          合同会社D
        </span>
        <nav aria-label="フッター" className="dx-footer-nav">
          {footerLinks.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <span className="dx-copy">© 2026 D LLC 合同会社D</span>
      </div>
    </footer>
  );
}
