/** 見出しを「|」で区切った文節ごとにまとめ、文節の途中では改行させない */
export function Phrases({ text }: { text: string }) {
  return (
    <>
      {text.split('|').map((t, i) => (
        <span key={i} className="da-ph">{t}</span>
      ))}
    </>
  );
}
