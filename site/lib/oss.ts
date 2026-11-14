// 個人開発で使えるOSS集。リポジトリの実在・更新状況は 2026-11-14 に GitHub API で確認済み
// （アーカイブ済みの PocketBase、更新が鈍った Auth.js は除外）

export type DevType = 'side' | 'saas' | 'auto' | 'data' | 'maker';

export type OssCategoryKey = 'ai' | 'web' | 'backend' | 'automation' | 'data' | 'security' | 'ops';

export const ossCategories: { key: OssCategoryKey; label: string }[] = [
  { key: 'ai', label: 'AI・LLM' },
  { key: 'web', label: 'Webフロント' },
  { key: 'backend', label: 'DB・バックエンド' },
  { key: 'automation', label: '自動化' },
  { key: 'data', label: 'データ分析・機械学習' },
  { key: 'security', label: 'セキュリティ' },
  { key: 'ops', label: '運用・分析' },
];

export type Level = '入門' | '中級' | '上級';

export type Oss = {
  name: string;
  repo: string; // owner/name
  category: OssCategoryKey;
  level: Level;
  desc: string;
  use: string; // 個人開発での使いどころ
  types: DevType[];
  note?: string; // ライセンス等の注意
};

export const ossList: Oss[] = [
  // ── AI・LLM
  { name: 'Ollama', repo: 'ollama/ollama', category: 'ai', level: '入門', desc: '手元のPCでLLMを動かせるツール。コマンド1つでモデルを取得・実行できる。', use: 'APIの費用をかけずにAI機能を試作する／外に出せないデータをローカルで処理する', types: ['maker', 'data', 'auto'] },
  { name: 'llama.cpp', repo: 'ggml-org/llama.cpp', category: 'ai', level: '上級', desc: 'LLMを軽量に動かすためのC/C++実装。多くのローカルAIツールの土台。', use: 'GPUのないPCや小さなサーバーでモデルを動かす', types: ['maker', 'data'] },
  { name: 'Open WebUI', repo: 'open-webui/open-webui', category: 'ai', level: '入門', desc: 'ChatGPTのような画面を自分の環境に立てられるWeb UI。Ollamaや各種APIにつながる。', use: '社内・チーム用のAIチャットを自前で用意する', types: ['auto', 'maker'], note: '独自ライセンス（ロゴ表記などの条件あり）。商用利用前に要確認' },
  { name: 'Dify', repo: 'langgenius/dify', category: 'ai', level: '入門', desc: 'AIアプリやワークフローを画面上で組み立てられるプラットフォーム。', use: 'ノーコードでRAG（資料検索AI）やAIワークフローを作る', types: ['auto', 'side', 'saas'], note: 'Apache 2.0ベースの独自ライセンス（マルチテナントSaaS提供などに制限）。商用利用前に要確認' },
  { name: 'AI SDK', repo: 'vercel/ai', category: 'ai', level: '中級', desc: 'TypeScriptで複数のAIモデルを同じ書き方で扱えるSDK。ストリーミングやツール呼び出しに対応。', use: 'Next.jsのサービスにAIチャットや生成機能を組み込む', types: ['saas', 'side'] },
  { name: 'LiteLLM', repo: 'BerriAI/litellm', category: 'ai', level: '中級', desc: '100以上のAIモデルのAPIを、OpenAI互換の1つの形で呼べるようにするプロキシ。', use: 'モデルの切り替え・費用管理・フォールバックを1か所にまとめる', types: ['saas', 'auto'] },
  { name: 'LangChain', repo: 'langchain-ai/langchain', category: 'ai', level: '中級', desc: 'LLMアプリ（エージェント、RAGなど）を組み立てるためのフレームワーク。', use: '複数の手順やツールを組み合わせるAI機能を作る', types: ['saas', 'data'] },
  { name: 'MCP Servers', repo: 'modelcontextprotocol/servers', category: 'ai', level: '中級', desc: 'AIにファイル・DB・外部サービスを操作させる「MCP」の公式サーバー集。', use: 'Claudeなどのエージェントに自分のツールやデータをつなぐ', types: ['auto', 'maker'], note: 'つなぐほどAIが操られる入口も増える。必要なものだけを使う' },

  // ── Webフロント
  { name: 'Next.js', repo: 'vercel/next.js', category: 'web', level: '中級', desc: 'Reactでフロントとバックエンドをまとめて作れるフレームワーク。', use: 'LP・Webサービス・管理画面まで1つで作る（このサイトも Next.js）', types: ['saas', 'side', 'maker'] },
  { name: 'Astro', repo: 'withastro/astro', category: 'web', level: '入門', desc: 'コンテンツ中心のサイトを高速に作れるフレームワーク。', use: 'ブログ・メディア・LPを軽く速く作る', types: ['side', 'maker'] },
  { name: 'Hono', repo: 'honojs/hono', category: 'web', level: '中級', desc: '小さく速いWebフレームワーク。Cloudflare Workers・Node・Bunなどどこでも動く。', use: 'APIサーバーを軽量に立てる', types: ['saas', 'auto'] },
  { name: 'shadcn/ui', repo: 'shadcn-ui/ui', category: 'web', level: '入門', desc: 'コピーして使うReactのUI部品集。見た目を自由に変えられる。', use: '管理画面やSaaSの画面を短時間で整える', types: ['saas', 'side'] },
  { name: 'Tailwind CSS', repo: 'tailwindlabs/tailwindcss', category: 'web', level: '入門', desc: 'クラス名を並べてデザインするCSSフレームワーク。AIとの相性が良い。', use: 'AIにUIを書かせるときの共通言語にする', types: ['side', 'saas', 'maker'] },

  // ── DB・バックエンド
  { name: 'Supabase', repo: 'supabase/supabase', category: 'backend', level: '入門', desc: 'PostgreSQL・認証・ストレージ・リアルタイムをまとめて提供するバックエンド。', use: 'ログイン付きのサービスのバックエンドを最短で用意する', types: ['saas', 'side'] },
  { name: 'Prisma ORM', repo: 'prisma/orm', category: 'backend', level: '中級', desc: 'TypeScriptから型安全にDBを操作できるORM。', use: 'DBの設計・移行（マイグレーション）を安全に行う', types: ['saas'] },
  { name: 'Drizzle ORM', repo: 'drizzle-team/drizzle-orm', category: 'backend', level: '中級', desc: 'SQLに近い書き方で型安全にDBを扱える軽量ORM。', use: 'サーバーレス環境で軽くDBを扱う', types: ['saas'] },
  { name: 'Better Auth', repo: 'better-auth/better-auth', category: 'backend', level: '中級', desc: 'TypeScript向けの認証ライブラリ。メール・SNSログイン・2段階認証などに対応。', use: 'ログイン機能を自分のDBで持つ', types: ['saas'] },
  { name: 'DuckDB', repo: 'duckdb/duckdb', category: 'backend', level: '中級', desc: 'サーバー不要で動く分析用のDB。CSVやParquetを直接SQLで集計できる。', use: '大量のデータを手元のPCで高速に集計する', types: ['data', 'auto'] },

  // ── 自動化
  { name: 'n8n', repo: 'n8n-io/n8n', category: 'automation', level: '入門', desc: 'サービス同士をつなぐワークフローを画面上で組める自動化ツール。AIノードも豊富。', use: 'フォーム→スプレッドシート→Slack通知のような業務を自動化する', types: ['auto', 'side'], note: 'Sustainable Use License（フェアコード）。社内利用は可、他社向けに提供する場合は要確認' },
  { name: 'Activepieces', repo: 'activepieces/activepieces', category: 'automation', level: '入門', desc: 'Zapierのようなノーコード自動化ツールのOSS版。', use: '定型作業をノーコードで自動化する', types: ['auto'] },
  { name: 'Playwright', repo: 'microsoft/playwright', category: 'automation', level: '中級', desc: 'ブラウザを自動操作できるライブラリ。テストにもスクレイピングにも使える。', use: 'Webサービスの自動テスト／ブラウザ作業の自動化', types: ['auto', 'saas', 'data'], note: '他社サイトの自動取得は利用規約を必ず確認' },

  // ── データ分析・機械学習
  { name: 'pandas', repo: 'pandas-dev/pandas', category: 'data', level: '入門', desc: 'Pythonで表データを扱う定番ライブラリ。', use: 'CSVの集計・加工・分析の基本', types: ['data'] },
  { name: 'Polars', repo: 'pola-rs/polars', category: 'data', level: '中級', desc: 'pandasより高速な表データ処理ライブラリ。大きなデータに強い。', use: '数百万行のデータを高速に処理する', types: ['data'] },
  { name: 'scikit-learn', repo: 'scikit-learn/scikit-learn', category: 'data', level: '中級', desc: '機械学習の定番ライブラリ。分類・回帰・前処理・評価がそろう。', use: '予測モデルの最初の1本を作る', types: ['data'] },
  { name: 'LightGBM', repo: 'lightgbm-org/LightGBM', category: 'data', level: '上級', desc: '表データの予測に強い勾配ブースティングのライブラリ。', use: '競馬予想・需要予測など、表データの予測精度を上げる', types: ['data'] },
  { name: 'Streamlit', repo: 'streamlit/streamlit', category: 'data', level: '入門', desc: 'Pythonだけで分析結果をWebアプリにできるフレームワーク。', use: '分析や予測モデルを、すぐ触れる画面にして見せる', types: ['data', 'maker'] },

  // ── セキュリティ
  { name: 'gitleaks', repo: 'gitleaks/gitleaks', category: 'security', level: '入門', desc: 'Gitの履歴やファイルから、APIキーやパスワードの混入を見つけるツール。', use: 'コミット前・公開前に秘密情報の漏れを検査する', types: ['saas', 'side', 'auto', 'data', 'maker'] },
  { name: 'Trivy', repo: 'aquasecurity/trivy', category: 'security', level: '中級', desc: '依存パッケージ・コンテナ・設定ファイルの脆弱性をまとめて検査するスキャナー。', use: '使っているライブラリに既知の脆弱性がないか定期的に調べる', types: ['saas', 'auto'] },
  { name: 'CrowdSec', repo: 'crowdsecurity/crowdsec', category: 'security', level: '上級', desc: 'サーバーへの攻撃を検知し、世界中の利用者と攻撃元の情報を共有して遮断するツール。', use: 'VPSへの総当たり攻撃などを自動で防ぐ', types: ['saas'] },
  { name: 'Tailscale', repo: 'tailscale/tailscale', category: 'security', level: '入門', desc: '自分の端末同士を安全につなぐVPN。サーバーのポートを外に開けずに済む。', use: 'SSHや管理画面をインターネットに公開せずに使う', types: ['saas', 'auto', 'maker'] },

  // ── 運用・分析
  { name: 'Coolify', repo: 'coollabsio/coolify', category: 'ops', level: '中級', desc: '自分のサーバーをVercelやHerokuのように使えるセルフホストのデプロイ基盤。', use: 'VPS1台に複数のサービスをまとめて載せて費用を抑える', types: ['saas', 'side'] },
  { name: 'Uptime Kuma', repo: 'louislam/uptime-kuma', category: 'ops', level: '入門', desc: 'サイトやAPIの死活監視ツール。止まったら各種チャットに通知。', use: '自分のサービスが落ちたらすぐ気づく', types: ['saas', 'side', 'auto'] },
  { name: 'Umami', repo: 'umami-software/umami', category: 'ops', level: '入門', desc: 'Cookieを使わない、プライバシーに配慮したアクセス解析。', use: 'Google アナリティクスの代わりに軽いアクセス解析を入れる', types: ['side', 'saas'] },
  { name: 'PostHog', repo: 'PostHog/posthog', category: 'ops', level: '中級', desc: 'プロダクト分析・セッション録画・A/Bテスト・機能フラグをまとめたツール。', use: 'ユーザーがどこで離脱しているかを調べて改善する', types: ['saas'] },
  { name: 'React Email', repo: 'resend/react-email', category: 'ops', level: '中級', desc: 'Reactのコンポーネントでメールのデザインを作れるライブラリ。', use: '登録確認・通知メールをきれいに作る', types: ['saas', 'side'] },
];
