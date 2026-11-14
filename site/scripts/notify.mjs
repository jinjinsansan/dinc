// 記事公開のお知らせを、メルマガ登録者全員に配信する。
// 使い方（site/ で）:  npm run notify -- <slug>          … 内容確認のみ（送信しない）
//                     npm run notify -- <slug> --send   … 実際に配信
// 必要な環境変数（.env.local）: RESEND_API_KEY / RESEND_SEGMENT_ID / MAIL_FROM / SITE_URL(任意)
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Resend } from 'resend';

const [slug, flag] = process.argv.slice(2);
if (!slug) {
  console.error('slug を指定してください: npm run notify -- <slug> [--send]');
  process.exit(1);
}

const file = path.join(process.cwd(), 'content', 'articles', `${slug}.md`);
if (!fs.existsSync(file)) {
  console.error(`記事が見つかりません: ${file}`);
  process.exit(1);
}
const { data } = matter(fs.readFileSync(file, 'utf8'));
if (data.draft) {
  console.error('下書き（draft: true）の記事は配信できません');
  process.exit(1);
}

const site = (process.env.SITE_URL ?? 'https://www.d-llc.net').replace(/\/$/, '');
const url = `${site}/articles/${slug}`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const subject = `【新着記事】${data.title}`;
const html = `
<div style="font-family:sans-serif;color:#15212f;line-height:1.8;max-width:560px">
<p style="font-size:13px;color:#5a6b80;margin:0 0 4px">合同会社D 新着記事のお知らせ</p>
<h1 style="font-size:20px;line-height:1.5;margin:0 0 14px">${esc(data.title)}</h1>
<p>${esc(data.summary ?? '')}</p>
<p style="margin:28px 0"><a href="${url}" style="background:#0b1f3a;color:#fff;padding:14px 28px;border-radius:10px;text-decoration:none;font-weight:bold">記事を読む</a></p>
<p style="font-size:13px;color:#5a6b80"><a href="${url}" style="color:#1a9cc4">${url}</a></p>
<hr style="border:none;border-top:1px solid #e3e9f1;margin:28px 0 16px">
<p style="font-size:14px">AIを使った開発のご相談・お仕事のご依頼は<a href="${site}/#contact" style="color:#1a9cc4">お問い合わせフォーム</a>からどうぞ。</p>
<hr style="border:none;border-top:1px solid #e3e9f1;margin:16px 0">
<p style="font-size:12px;color:#8a97a8;line-height:1.8;margin:0">
合同会社D（D LLC）<br>東京都港区赤坂4丁目8番19号 赤坂フロントタウン3階<br>
お問い合わせ: <a href="${site}/#contact" style="color:#8a97a8">${site}/#contact</a><br>
配信停止: <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:#8a97a8">こちらから配信を停止できます</a>
</p>
</div>`;

console.log(`件名: ${subject}\nURL : ${url}`);
if (flag !== '--send') {
  console.log('\n確認のみ（送信していません）。配信するには --send を付けてください。');
  process.exit(0);
}

const { RESEND_API_KEY, RESEND_SEGMENT_ID, MAIL_FROM } = process.env;
if (!RESEND_API_KEY || !RESEND_SEGMENT_ID || !MAIL_FROM) {
  console.error('RESEND_API_KEY / RESEND_SEGMENT_ID / MAIL_FROM を .env.local に設定してください');
  process.exit(1);
}

const resend = new Resend(RESEND_API_KEY);
const { data: res, error } = await resend.broadcasts.create({
  name: `article:${slug}`,
  segmentId: RESEND_SEGMENT_ID,
  from: MAIL_FROM,
  subject,
  previewText: String(data.summary ?? '').slice(0, 120),
  html,
  send: true,
});
if (error) {
  console.error('配信に失敗しました', error);
  process.exit(1);
}
console.log(`配信しました（broadcast id: ${res.id}）`);
