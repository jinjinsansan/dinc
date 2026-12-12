// 自社サービスの一覧（トップページの「サービス」）。
// 配列に1件足すだけでトップページに並ぶ。
// href が空のあいだは、その行をリンクにせず、丸ボタンも出さない。
// 「（要確認）」の説明文とURLは、仁さんの確認が取れたら差し替える。

export type Service = { name: string; kind: string; desc: string; href: string };

export const services: Service[] = [
  { name: '競馬AIアプリ', kind: 'アプリ', desc: '（要確認）', href: '' },
  { name: '馬物語', kind: 'Webサービス', desc: '（要確認）', href: '' },
  { name: 'サラブライド', kind: 'ゲーム', desc: 'サラブレッドを育てて、レースに送り出す育成競馬ゲーム。', href: '' },
];
