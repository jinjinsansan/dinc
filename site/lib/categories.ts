export type CategoryKey = 'keiba-ai' | 'indie-dev' | 'oss' | 'ai-news' | 'security';

export type Category = { key: CategoryKey; label: string; en: string; color: string; desc: string };

export const categories: Category[] = [
  { key: 'keiba-ai', label: '競馬AI', en: 'KEIBA AI', color: '#c9a84c', desc: '競馬予想AIの作り方・データ分析・検証の実践知。' },
  { key: 'indie-dev', label: '個人開発', en: 'INDIE DEV', color: '#22b8e6', desc: 'AIで一人でもプロダクトを作り、届け、育てる方法。' },
  { key: 'oss', label: 'オープンソース', en: 'OPEN SOURCE', color: '#2fb67c', desc: '個人開発で本当に使えるOSSの紹介と使いこなし。' },
  { key: 'ai-news', label: 'AIニュース', en: 'AI NEWS', color: '#8f5cf0', desc: '個人開発者が押さえるべきAIの最新動向を解説。' },
  { key: 'security', label: 'セキュリティ', en: 'SECURITY', color: '#e0518a', desc: '個人開発のサービスを守るためのセキュリティ実践。' },
];

export function getCategory(key: string): Category | undefined {
  return categories.find((c) => c.key === key);
}
