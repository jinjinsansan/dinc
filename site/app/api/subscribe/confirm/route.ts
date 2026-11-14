import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { MEMBER_COOKIE, MEMBER_MAX_AGE, safeNext, signToken, siteUrl, verifyToken } from '@/lib/member';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token') ?? undefined;
  const next = safeNext(req.nextUrl.searchParams.get('next'));
  const email = verifyToken(token, 'confirm');
  if (!email) {
    return NextResponse.redirect(`${siteUrl()}${next}?subscribe=expired`);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const segmentId = process.env.RESEND_SEGMENT_ID;
  if (apiKey && segmentId) {
    const resend = new Resend(apiKey);
    const created = await resend.contacts.create({ email, unsubscribed: false, segments: [{ id: segmentId }] });
    if (created.error) {
      // 既存の連絡先（再登録・別ブラウザからの再認証）: 配信再開＋セグメント追加
      await resend.contacts.update({ email, unsubscribed: false });
      const added = await resend.contacts.segments.add({ email, segmentId });
      if (added.error && !/already/i.test(added.error.message)) {
        console.error('[confirm] segment add failed', created.error, added.error);
      }
    }
  } else {
    console.error('[confirm] RESEND_API_KEY / RESEND_SEGMENT_ID が未設定 — 連絡先を保存できません');
  }

  const res = NextResponse.redirect(`${siteUrl()}${next}?subscribe=done`);
  res.cookies.set(MEMBER_COOKIE, signToken(email, 'member'), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: MEMBER_MAX_AGE,
  });
  return res;
}
