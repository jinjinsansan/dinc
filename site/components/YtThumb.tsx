'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * YouTubeのサムネイル。画像が出ないとき（動画が非公開のあいだは、灰色の小さな仮画像が返る）は
 * 自分を消して、下に敷いてある仮の画像（children）を見せる。
 */
export function YtThumb({ src, eager = false, children }: { src: string; eager?: boolean; children?: React.ReactNode }) {
  const [ok, setOk] = useState(true);
  const ref = useRef<HTMLImageElement>(null);
  const check = (img: HTMLImageElement) => {
    if (img.naturalWidth <= 120) setOk(false);
  };
  // 読み込みが、画面の準備より先に終わっていた場合の確認
  useEffect(() => {
    const img = ref.current;
    if (img?.complete) check(img);
  }, []);
  if (!ok) return <>{children}</>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={src} alt="" loading={eager ? 'eager' : 'lazy'} onLoad={(e) => check(e.currentTarget)} onError={() => setOk(false)} />
  );
}
