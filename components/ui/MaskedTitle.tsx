import type { ReactNode } from "react";

/* A display heading whose lines each slide up from their own mask (.line > .inner). One array item per line. */
export function MaskedTitle({
  as: Tag = "h2",
  lines,
  className = `display ${Tag}`,
  id,
}: {
  as?: "h1" | "h2" | "p";
  lines: ReactNode[];
  className?: string;
  id?: string;
}) {
  return (
    <Tag className={className} id={id}>
      {lines.map((line, i) => (
        <span className="line" key={i}><span className="inner">{line}</span></span>
      ))}
    </Tag>
  );
}
