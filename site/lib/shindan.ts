import type { DevType } from './oss';
import type { CategoryKey } from './categories';

export type ResultType = {
  key: DevType;
  name: string;
  catch: string;
  color: string;
  desc: string;
  firstSteps: string[];
  pitfalls: string;
  articleCategory: CategoryKey;
};

export const resultTypes: Record<DevType, ResultType> = {
  side: {
    key: 'side',
    name: '副業・小さく稼ぐ型',
    catch: 'まずは月5万円。小さく作って、早く売る。',
    color: '#22b8e6',
    desc: '本業を続けながら、AIを使って小さなWebサービスやツールを作り、収益を得たいタイプ。完璧なものより「誰かの小さな困りごとを、今週中に解決するもの」を作るのが近道です。',
    firstSteps: [
      '自分や周りの人が「毎週めんどうだと思っている作業」を3つ書き出す',
      'その1つを解決するLP（説明ページ）を先に作り、反応を見る',
      'AIに画面とコードを書かせ、1〜2週間で最初の版を公開する',
    ],
    pitfalls: '機能を増やしすぎて公開が遅れること。最初の版は「1つのことだけができる」で十分です。',
    articleCategory: 'indie-dev',
  },
  saas: {
    key: 'saas',
    name: 'SaaS起業型',
    catch: '一人で始めて、事業にする。',
    color: '#2a6fdb',
    desc: '会員登録・課金・継続利用のあるサービスを作り、事業として育てたいタイプ。作る力だけでなく、認証・決済・セキュリティ・運用まで、一人で回せる仕組みが必要になります。',
    firstSteps: [
      'ターゲットを1つの業種・1つの職種まで絞る',
      '認証・DB・決済は既製のOSSやサービスを組み合わせ、自作しない',
      '公開前に、秘密情報の漏れと依存パッケージの脆弱性を検査する習慣をつける',
    ],
    pitfalls: 'セキュリティと運用を後回しにすること。ユーザーのデータを預かった瞬間から、責任はあなたにあります。',
    articleCategory: 'security',
  },
  auto: {
    key: 'auto',
    name: '業務自動化型',
    catch: '毎日の作業を、AIに任せる。',
    color: '#2fb67c',
    desc: '自分の仕事や会社の業務を、AIと自動化ツールで楽にしたいタイプ。作ったものがすぐ自分の時間として返ってくるので、成果を実感しやすく、続けやすいのが特長です。',
    firstSteps: [
      '1週間の作業を記録し、「繰り返している作業」を見つける',
      'n8nなどのノーコード自動化ツールで、まず1つ自動化する',
      '慣れてきたら、AIエージェントに判断を含む作業を任せる',
    ],
    pitfalls: 'AIに広すぎる権限を与えること。メールやドライブをつなぐなら、確認なしで重要な操作をさせない設計にしましょう。',
    articleCategory: 'ai-news',
  },
  data: {
    key: 'data',
    name: 'データ・予測AI型',
    catch: 'データから、当てにいく。',
    color: '#c9a84c',
    desc: '競馬・スポーツ・需要予測など、データを集めて分析し、予測するAIを作りたいタイプ。大切なのは精度の数字そのものより、「本当に役立つ精度か」を正直に検証することです。',
    firstSteps: [
      '予測したいものと、手に入るデータを決める',
      'pandasとscikit-learnで、まず単純なモデルを1本作る',
      '過去のデータで「未来を知らない状態」の検証（バックテスト）を行う',
    ],
    pitfalls: '過去のデータに合わせすぎて、実際には当たらないモデルを作ること（過学習）。検証は必ず、学習に使っていないデータで行いましょう。',
    articleCategory: 'keiba-ai',
  },
  maker: {
    key: 'maker',
    name: 'ものづくり・趣味型',
    catch: '作りたいから、作る。',
    color: '#e0518a',
    desc: '収益よりも、自分が欲しいもの・面白いものを作ること自体を楽しみたいタイプ。好奇心のまま新しい技術を試せるので、実は最も成長が速いタイプでもあります。',
    firstSteps: [
      '「自分が毎日使いたいもの」を1つ決める',
      'ローカルLLMや最新のOSSを試して、遊びながら仕組みを理解する',
      '作ったものをSNSやGitHubで公開し、反応をもらう',
    ],
    pitfalls: '作りかけのまま次へ移ること。小さくても「完成して公開した」経験が、次の作品を強くします。',
    articleCategory: 'oss',
  },
};

export type Question = { q: string; options: { label: string; score: Partial<Record<DevType, number>> }[] };

export const questions: Question[] = [
  {
    q: 'AIで個人開発をする、いちばんの目的は？',
    options: [
      { label: '副収入がほしい', score: { side: 3 } },
      { label: '事業として大きくしたい', score: { saas: 3 } },
      { label: '自分の仕事を楽にしたい', score: { auto: 3 } },
      { label: '作ること自体が楽しい', score: { maker: 3 } },
    ],
  },
  {
    q: '作ってみたいものに一番近いのは？',
    options: [
      { label: '便利なWebツール・LP', score: { side: 2, maker: 1 } },
      { label: '会員登録や課金のあるサービス', score: { saas: 3 } },
      { label: '作業を自動でこなす仕組み', score: { auto: 3 } },
      { label: '予測・分析をするAI', score: { data: 3 } },
    ],
  },
  {
    q: 'データや数字を扱うのは好きですか？',
    options: [
      { label: '大好き。分析していると時間を忘れる', score: { data: 3 } },
      { label: '必要なら扱う', score: { saas: 1, auto: 1 } },
      { label: 'あまり得意ではない', score: { side: 1, maker: 1 } },
    ],
  },
  {
    q: '開発に使える時間は？',
    options: [
      { label: '平日の夜と週末に少し', score: { side: 2, auto: 1 } },
      { label: '毎日まとまった時間を取れる', score: { saas: 2, data: 1 } },
      { label: '気が向いたときに', score: { maker: 2 } },
    ],
  },
  {
    q: '作ったものを、誰に使ってほしい？',
    options: [
      { label: 'お金を払ってくれる多くの人', score: { saas: 2, side: 1 } },
      { label: '自分や同僚・会社', score: { auto: 3 } },
      { label: '同じ趣味を持つ仲間', score: { maker: 2, data: 1 } },
      { label: 'まずは自分だけでいい', score: { maker: 2, data: 1 } },
    ],
  },
  {
    q: 'プログラミングの経験は？',
    options: [
      { label: 'ほぼない（AIに頼りたい）', score: { side: 1, auto: 1 } },
      { label: '少し書ける', score: { side: 1, maker: 1 } },
      { label: '仕事で書いている', score: { saas: 1, data: 1 } },
    ],
  },
];

export function judge(answers: number[]): DevType {
  const total: Record<DevType, number> = { side: 0, saas: 0, auto: 0, data: 0, maker: 0 };
  answers.forEach((a, i) => {
    const s = questions[i]?.options[a]?.score ?? {};
    (Object.keys(s) as DevType[]).forEach((k) => (total[k] += s[k] ?? 0));
  });
  // 同点なら最初の質問（目的）で選んだタイプを優先
  const order: DevType[] = ['side', 'saas', 'auto', 'data', 'maker'];
  const firstPick = (Object.keys(questions[0].options[answers[0]]?.score ?? {})[0] as DevType) ?? 'side';
  return order.reduce((best, k) => (total[k] > total[best] || (total[k] === total[best] && k === firstPick) ? k : best), order[0]);
}
