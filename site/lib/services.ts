// 自社サービスの一覧（トップページの「サービス」）。
// 配列に1件足すだけでトップページに並ぶ。
// href が空のあいだは、その行をリンクにせず、丸ボタンも出さない。
// desc と href が空の項目は、説明文とURLが決まりしだい入れる（競馬AIアプリ・馬物語の説明、3件のURL）。

export type Service = { name: string; kind: string; desc: string; href: string };

export const services: Service[] = [
  { name: 'アーティファクト', kind: '小さなWebアプリ', desc: 'リンクを開けばすぐ遊べる・使えるアプリを、動画つきで公開しています。一覧はこちら。', href: '/artifacts' },
  { name: '競馬AIアプリ', kind: 'アプリ', desc: '', href: '' },
  { name: '馬物語', kind: 'Webサービス', desc: '', href: '' },
  { name: 'サラブライド', kind: 'ゲーム', desc: 'サラブレッドを育てて、レースに送り出す育成競馬ゲーム。', href: '' },
];
