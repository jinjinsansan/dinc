import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { EMAIL_RE, SENDER_FOOTER_HTML, safeNext, signToken, siteUrl } from '@/lib/member';

export const runtime = 'nodejs';

// ベストエフォートのレート制限（インスタンス単位）。同一IPから10分に5回まで
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 5;
}

export async function POST(req: NextRequest) {
  let body: { email?: string; next?: string; website?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: '不正なリクエストです' }, { status: 400 });
  }

  // ハニーポット（botのみが埋める隠しフィールド）。成功を装って何もしない
  if (body.website) return NextResponse.json({ ok: true });

  const email = String(body.email ?? '').trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'メールアドレスの形式が正しくありません' }, { status: 400 });
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (limited(ip)) {
    return NextResponse.json({ error: '短時間に送信が集中しています。しばらくしてからお試しください' }, { status: 429 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!apiKey || !from) {
    console.error('[subscribe] RESEND_API_KEY / MAIL_FROM が未設定');
    return NextResponse.json({ error: '現在登録を受け付けられません。時間をおいてお試しください' }, { status: 503 });
  }

  const next = safeNext(body.next);
  const link = `${siteUrl()}/api/subscribe/confirm?token=${encodeURIComponent(signToken(email, 'confirm'))}&next=${encodeURIComponent(next)}`;

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: email,
    subject: '【合同会社D】メールアドレスの確認',
    html: `
<div style="font-family:sans-serif;color:#15212f;line-height:1.8;max-width:560px">
<p>合同会社Dのメールマガジンにご登録いただき、ありがとうございます。</p>
<p>下のボタンを押すと登録が完了し、会員限定の記事をすべてお読みいただけます。<br>（リンクの有効期限は24時間です）</p>
<p style="margin:28px 0"><a href="${link}" style="background:#0b1f3a;color:#fff;padding:14px 28px;border-radius:10px;text-decoration:none;font-weight:bold">登録を完了して記事を読む</a></p>
<p style="font-size:13px;color:#5a6b80">ボタンが押せない場合は、こちらのURLを開いてください。<br><a href="${link}" style="color:#1a9cc4;word-break:break-all">${link}</a></p>
<p style="font-size:13px;color:#5a6b80">登録後は、新しい記事を公開するたびにURLをお届けします。配信はいつでも停止できます。<br>このメールにお心当たりがない場合は、破棄してください。登録は完了しません。</p>
${SENDER_FOOTER_HTML}
</div>`,
  });

  if (error) {
    console.error('[subscribe] send failed', error);
    return NextResponse.json({ error: 'メールの送信に失敗しました。時間をおいてお試しください' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
