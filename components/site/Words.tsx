/* Wraps each word in a span so the statement can fade in word by word as the reader scrolls. */
export function Words({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\s+)/).filter(Boolean).map((part, i) =>
        /^\s+$/.test(part) ? part : <span className="sw" key={i}>{part}</span>,
      )}
    </>
  );
}
