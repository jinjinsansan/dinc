import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { SubPage } from '@/components/SubPage';
import { SubscribeBox } from '@/components/SubscribeBox';
import { getArticle } from '@/lib/articles';
import { getCategory } from '@/lib/categories';
import { MEMBER_COOKIE, verifyToken } from '@/lib/member';

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ subscribe?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    title: `${a.title} | 合同会社D`,
    description: a.summary,
    openGraph: { title: a.title, description: a.summary, type: 'article', publishedTime: a.date },
  };
}

export default async function ArticlePage(props: Props) {
  const [params, searchParams, cookieStore] = await Promise.all([props.params, props.searchParams, cookies()]);
  const a = getArticle(params.slug);
  if (!a) notFound();
  const c = getCategory(a.category);
  const isMember = Boolean(verifyToken(cookieStore.get(MEMBER_COOKIE)?.value, 'member'));
  const locked = a.gated && !isMember;
  const path = `/articles/${a.slug}`;

  return (
    <SubPage>
      <article style={{ maxWidth: 760, margin: '0 auto', padding: '64px 24px 110px' }}>
        {searchParams.subscribe === 'done' && (
          <p style={{ background: 'rgba(47,182,124,.12)', color: '#1f8a5c', fontWeight: 700, borderRadius: 12, padding: '14px 18px', marginBottom: 32 }}>
            登録が完了しました。会員限定の記事をすべてお読みいただけます。
          </p>
        )}
        {searchParams.subscribe === 'expired' && (
          <p style={{ background: 'rgba(224,81,138,.1)', color: 'var(--pink)', fontWeight: 700, borderRadius: 12, padding: '14px 18px', marginBottom: 32 }}>
            確認リンクの有効期限が切れているか、無効です。お手数ですが、もう一度メールアドレスを入力してください。
          </p>
        )}

        <a href={`/articles?category=${a.category}`} style={{ fontSize: 13, fontWeight: 700, color: c?.color, textDecoration: 'none' }}>
          {c?.label}
        </a>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(26px,4vw,38px)', fontWeight: 700, lineHeight: 1.45, margin: '10px 0 14px' }}>{a.title}</h1>
        <div style={{ fontFamily: 'var(--inter)', fontSize: 13, color: 'var(--dim)', marginBottom: 40 }}>
          {a.date.replaceAll('-', '.')} ・ 合同会社D
        </div>

        <div className="dc-prose" dangerouslySetInnerHTML={{ __html: a.freeHtml }} />

        {locked ? (
          <div style={{ marginTop: 8 }}>
            <SubscribeBox next={path} />
          </div>
        ) : (
          a.membersHtml && <div className="dc-prose" dangerouslySetInnerHTML={{ __html: a.membersHtml }} />
        )}

        <aside style={{ marginTop: 64, border: '1px solid var(--line)', background: 'var(--surface)', borderRadius: 18, padding: '30px 28px' }}>
          <div style={{ fontFamily: 'var(--inter)', fontSize: 11, fontWeight: 700, letterSpacing: '.18em', color: 'var(--cyan)', marginBottom: 8 }}>CONTACT</div>
          <h2 style={{ fontSize: 19, fontWeight: 700, margin: '0 0 10px' }}>AI開発のご相談・お仕事のご依頼はこちら</h2>
          <p style={{ fontSize: 14, color: 'var(--sub)', lineHeight: 1.8, margin: '0 0 20px' }}>
            記事の内容に関するご質問、AIを使ったプロダクト開発のご相談、協業・取材のご依頼など、お気軽にお問い合わせください。
          </p>
          <a href="/#contact" style={{ display: 'inline-block', background: 'var(--navy)', color: '#fff', fontWeight: 700, fontSize: 14, padding: '13px 24px', borderRadius: 12, textDecoration: 'none' }}>
            お問い合わせフォームへ →
          </a>
        </aside>
      </article>
    </SubPage>
  );
}
