'use client';

import { useState } from 'react';
import { judge, questions } from '@/lib/shindan';

export function ShindanQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const q = questions[step];

  function choose(i: number) {
    const next = [...answers, i];
    if (next.length === questions.length) {
      window.location.href = `/shindan/result/${judge(next)}`;
      return;
    }
    setAnswers(next);
  }

  if (!q) return <p style={{ color: 'var(--sub)' }}>結果を表示しています…</p>;

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 20, padding: '32px 28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <span style={{ fontFamily: 'var(--inter)', fontSize: 13, fontWeight: 700, color: 'var(--cyan)' }}>
          Q{step + 1} / {questions.length}
        </span>
        {step > 0 && (
          <button onClick={() => setAnswers(answers.slice(0, -1))} style={{ background: 'none', border: 'none', color: 'var(--sub)', fontSize: 13, cursor: 'pointer' }}>
            ← ひとつ戻る
          </button>
        )}
      </div>
      <div style={{ height: 4, background: 'var(--paper2)', borderRadius: 4, marginBottom: 26, overflow: 'hidden' }}>
        <div style={{ width: `${(step / questions.length) * 100}%`, height: '100%', background: 'var(--cyan)', transition: 'width .3s ease' }} />
      </div>
      <h2 style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.5, margin: '0 0 22px' }}>{q.q}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {q.options.map((o, i) => (
          <button
            key={o.label}
            onClick={() => choose(i)}
            className="dc-shindan-option"
            style={{ textAlign: 'left', padding: '16px 18px', borderRadius: 12, border: '1px solid var(--line)', background: 'var(--paper)', fontSize: 15, fontWeight: 600, color: 'var(--text)', cursor: 'pointer' }}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
