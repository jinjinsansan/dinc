'use client';

import { useState } from 'react';
import { contactTopics } from '@/lib/data';
import { useToast } from './Toast';

// Web3Forms（送信先 dllcjin@proton.me に紐づくアクセスキー。公開前提のキー）
const WEB3FORMS_KEY = 'b7f388e1-36b1-42b3-884d-71e2137ebb06';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { flash } = useToast();
  const [topic, setTopic] = useState(contactTopics[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [website, setWebsite] = useState(''); // ハニーポット
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!name.trim() || !email.trim() || !msg.trim()) {
      flash('お名前・メール・内容をご入力ください');
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      flash('メールアドレスをご確認ください');
      return;
    }
    // ハニーポットに入力があればボットとみなし、送信せずに成功表示
    if (website) {
      flash('送信しました。内容を確認のうえ、ご連絡いたします');
      return;
    }
    setSending(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `【お問い合わせ/${topic}】${name.trim()} 様`,
          from_name: '合同会社D コーポレートサイト',
          種別: topic,
          name: name.trim(),
          email: email.trim(),
          message: msg.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        flash('送信に失敗しました。時間をおいて再度お試しください');
        return;
      }
      flash('送信しました。内容を確認のうえ、ご連絡いたします');
      setName('');
      setEmail('');
      setMsg('');
    } catch {
      flash('通信エラーが発生しました。時間をおいて再度お試しください');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="da-sec da-yellow da-rule-t">
      <div className="da-wrap da-contact-in">
        <div style={{ flex: '1 1 340px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 className="da-disp" style={{ margin: 0, fontSize: 'clamp(26px, 3.2vw, 42px)', lineHeight: 1.3 }}>お問い合わせ</h2>
          <p style={{ margin: 0, fontWeight: 500 }}>
            取材・協業・採用・アプリに関するお問い合わせは、すべて下記フォームにて承っております。
          </p>
        </div>
        <form onSubmit={submit} noValidate className="da-form">
          <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />
          <label>
            お名前
            <input className="da-input" name="name" autoComplete="name" maxLength={100} value={name} onChange={(e) => setName(e.target.value)} placeholder="山田 太郎" />
          </label>
          <label>
            メール
            <input className="da-input" name="email" autoComplete="email" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" />
          </label>
          <fieldset className="da-full">
            <legend>種別</legend>
            <div className="da-row-sm">
              {contactTopics.map((t) => (
                <button key={t} type="button" className="da-topic" aria-pressed={topic === t} onClick={() => setTopic(t)}>
                  {t}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="da-full">
            内容
            <textarea className="da-input" name="message" maxLength={5000} value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} placeholder="お問い合わせ内容をご記入ください" style={{ resize: 'vertical' }} />
          </label>
          <div className="da-full">
            <button type="submit" className="da-btn da-btn-ink" disabled={sending} style={{ cursor: sending ? 'wait' : 'pointer', opacity: sending ? 0.6 : 1 }}>
              {sending ? '送信中…' : '送信する'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
