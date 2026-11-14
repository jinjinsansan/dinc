import crypto from 'node:crypto';

/**
 * メルマガ登録者の署名付きトークン（DB不要）。
 * 形式: base64url(JSON{e,x,p}) + '.' + HMAC-SHA256
 *   e = email, x = 有効期限(unix秒), p = 用途 ('confirm' | 'member')
 */
export const MEMBER_COOKIE = 'd_member';
export const MEMBER_MAX_AGE = 60 * 60 * 24 * 365; // 1年
const CONFIRM_TTL = 60 * 60 * 24; // 確認リンクは24時間

type Purpose = 'confirm' | 'member';

function secret(): string {
  const s = process.env.SUBSCRIBE_SECRET;
  if (!s || s.length < 32) throw new Error('SUBSCRIBE_SECRET が未設定（32文字以上）');
  return s;
}

function hmac(body: string) {
  return crypto.createHmac('sha256', secret()).update(body).digest('base64url');
}

export function signToken(email: string, purpose: Purpose): string {
  const ttl = purpose === 'confirm' ? CONFIRM_TTL : MEMBER_MAX_AGE;
  const body = Buffer.from(JSON.stringify({ e: email, x: Math.floor(Date.now() / 1000) + ttl, p: purpose })).toString('base64url');
  return `${body}.${hmac(body)}`;
}

export function verifyToken(token: string | undefined, purpose: Purpose): string | null {
  if (!token) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  let expected: string;
  try {
    expected = hmac(body);
  } catch {
    return null;
  }
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const { e, x, p } = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (p !== purpose || typeof e !== 'string' || typeof x !== 'number' || x < Date.now() / 1000) return null;
    return e;
  } catch {
    return null;
  }
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** リダイレクト先はサイト内パスのみ許可（オープンリダイレクト防止） */
export function safeNext(next: unknown): string {
  return typeof next === 'string' && /^\/[a-z0-9/_-]*$/i.test(next) && !next.startsWith('//') ? next : '/articles';
}

export function siteUrl() {
  return (process.env.SITE_URL ?? 'https://www.d-llc.net').replace(/\/$/, '');
}

/** メール末尾の送信者表示（特定電子メール法） */
export const SENDER_FOOTER_HTML = `
<hr style="border:none;border-top:1px solid #e3e9f1;margin:32px 0 16px">
<p style="font-size:12px;color:#8a97a8;line-height:1.8;margin:0">
合同会社D（D LLC）<br>
東京都港区赤坂4丁目8番19号 赤坂フロントタウン3階<br>
お問い合わせ: <a href="https://www.d-llc.net/#contact" style="color:#8a97a8">https://www.d-llc.net/#contact</a>
</p>`;
