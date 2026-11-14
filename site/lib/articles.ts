import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import type { CategoryKey } from './categories';

/**
 * 記事は content/articles/<slug>.md に置く。
 * frontmatter: title / category / date(YYYY-MM-DD) / summary / draft(任意)
 * 本文中の `<!-- members -->` 以降がメルマガ登録者限定パート。
 */
const DIR = path.join(process.cwd(), 'content', 'articles');
const MEMBERS_MARKER = '<!-- members -->';

export type ArticleMeta = {
  slug: string;
  title: string;
  category: CategoryKey;
  date: string;
  summary: string;
  draft: boolean;
  gated: boolean;
};

export type Article = ArticleMeta & { freeHtml: string; membersHtml: string };

function readFile(slug: string) {
  const file = path.join(DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  return matter(fs.readFileSync(file, 'utf8'));
}

function toMeta(slug: string, data: Record<string, unknown>, content: string): ArticleMeta {
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? '');
  return {
    slug,
    title: String(data.title ?? slug),
    category: data.category as CategoryKey,
    date,
    summary: String(data.summary ?? ''),
    draft: Boolean(data.draft),
    gated: content.includes(MEMBERS_MARKER),
  };
}

const showDrafts = process.env.NODE_ENV !== 'production';

export function getAllArticles(): ArticleMeta[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const slug = f.replace(/\.md$/, '');
      const { data, content } = readFile(slug)!;
      return toMeta(slug, data, content);
    })
    .filter((a) => showDrafts || !a.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug: string): Article | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const parsed = readFile(slug);
  if (!parsed) return null;
  const meta = toMeta(slug, parsed.data, parsed.content);
  if (meta.draft && !showDrafts) return null;
  const [free, members = ''] = parsed.content.split(MEMBERS_MARKER);
  return {
    ...meta,
    freeHtml: marked.parse(free, { async: false }) as string,
    membersHtml: members ? (marked.parse(members, { async: false }) as string) : '',
  };
}
