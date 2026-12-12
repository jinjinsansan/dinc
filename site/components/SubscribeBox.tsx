'use client';

import { useState } from 'react';

type Props = { next: string; variant?: 'gate' | 'inline' };

export function SubscribeBox({ next, variant = 'gate' }: Props) {
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, next, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? '送信に失敗しました');
      setState('sent');
    } catch (err) {
      setState('error');
      setMsg(err instanceof Error ? err.message : '送信に失敗しました');
    }
  }

  const gate = variant === 'gate';

  return (
    <div
      style={{
        background: 'var(--navy)',
        color: '#fff',
        borderRadius: 20,
        padding: gate ? '40px 32px' : '30px 28px',
        textAlign: 'center',
        boxShadow: gate ? '0 -60px 60px -20px var(--paper)' : undefined,
      }}
    >
      <div style={{ fontFamily: 'var(--inter)', fontSize: 11, fontWeight: 700, letterSpacing: '.18em', color: 'var(--yellow)', marginBottom: 10 }}>
        MEMBERS ONLY
      </div>
      <h3 style={{ fontFamily: 'var(--serif)', fontSize: gate ? 22 : 19, fontWeight: 700, margin: '0 0 10px', lineHeight: 1.5 }}>
        {gate ? 'この続きは、メルマガ登録（無料）で読めます' : 'メルマガ登録で、すべての記事が読めます'}
      </h3>
      <p style={{ fontSize: 14, color: 'rgba(234,242,251,.75)', margin: '0 auto 24px', maxWidth: '30em', lineHeight: 1.8 }}>
        登録すると会員限定の記事がすべて読めるようになり、新しい記事の公開時にURLをお届けします。配信はいつでも停止できます。
      </p>

      {state === 'sent' ? (
        <p style={{ fontSize: 15, fontWeight: 700, color: '#fff', background: 'rgba(34,184,230,.18)', borderRadius: 12, padding: '16px 18px', margin: 0 }}>
          確認メールを送信しました。メール内のボタンを押すと、続きが読めるようになります。
        </p>
      ) : (
        <form onSubmit={submit} style={{ display: 'flex', gap: 10, maxWidth: 460, margin: '0 auto', flexWrap: 'wrap' }}>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="メールアドレス"
            aria-label="メールアドレス"
            style={{ flex: '1 1 220px', minWidth: 0, padding: '14px 16px', borderRadius: 12, border: '1px solid rgba(255,255,255,.2)', background: 'rgba(255,255,255,.08)', color: '#fff', fontSize: 15 }}
          />
          {/* ハニーポット: 人間には見えない */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            aria-hidden="true"
            style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
          />
          <button
            type="submit"
            className="dc-btn"
            disabled={state === 'sending'}
            style={{ flex: '0 0 auto', padding: '14px 24px', borderRadius: 12, border: 'none', background: 'var(--yellow)', color: 'var(--navy-deep)', fontWeight: 800, fontSize: 15, cursor: 'pointer', opacity: state === 'sending' ? 0.6 : 1 }}
          >
            {state === 'sending' ? '送信中…' : '無料で登録する'}
          </button>
        </form>
      )}
      {state === 'error' && <p style={{ color: '#ff9ab8', fontSize: 13, margin: '12px 0 0' }}>{msg}</p>}
      <p style={{ fontSize: 12, color: 'rgba(234,242,251,.5)', margin: '18px 0 0' }}>
        登録済みの方も、同じメールアドレスを入力すると、このブラウザで読めるようになります。
        <br />
        <a href="/privacy" style={{ color: 'rgba(234,242,251,.6)' }}>プライバシーポリシー</a>
      </p>
    </div>
  );
}
