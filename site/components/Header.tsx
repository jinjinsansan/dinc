'use client';

import { useState } from 'react';
import { navLinks } from '@/lib/data';
import './chrome.css';

/** ロゴマーク（縦棒＝人、曲線＝プロダクトのD） */
export function LogoMark({ small = false }: { small?: boolean }) {
  return (
    <span aria-hidden="true" className={small ? 'dx-mark dx-mark-sm' : 'dx-mark'}>
      <span className="dx-mark-bar" />
      <span className="dx-mark-curve" />
    </span>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="dx-header">
      <div className="dx-header-in">
        <a href="/" aria-label="合同会社D トップ" className="dx-logo">
          <LogoMark />
          <span className="dx-logo-text">合同会社D</span>
        </a>
        <nav aria-label="メイン" className="dx-nav">
          {navLinks.map((n) => (
            <a key={n.href} href={n.href} className="dx-navlink">{n.label}</a>
          ))}
          <a href="/#contact" className="dx-cta">お問い合わせ</a>
        </nav>
        <button
          type="button"
          className="dx-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="dx-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? '閉じる' : 'メニュー'}
        </button>
      </div>
      {menuOpen && (
        <nav id="dx-menu" aria-label="メニュー" className="dx-panel">
          {navLinks.map((n) => (
            <a key={n.href} href={n.href} onClick={close} className="dx-panel-link">{n.label}</a>
          ))}
          <a href="/#contact" onClick={close} className="dx-panel-cta">お問い合わせ</a>
        </nav>
      )}
    </header>
  );
}
