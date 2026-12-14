import type { CSSProperties } from "react";

/* Splits text into characters (.ch) inside unbreakable words (.cw), for colour scrubbed letter by letter. Render it inside
   an aria-hidden copy and give screen readers the plain sentence, or they read it one letter at a time. Each letter gets
   a fixed tilt (--r, -3deg to 3deg) for the moment it is active; fixed, not random, so server and browser render alike. */
export function Chars({ children }: { children: string }) {
  let n = 0;
  return (
    <>
      {children.split(/(\s+)/).filter(Boolean).map((part, i) =>
        /^\s+$/.test(part) ? part : (
          <span className="cw" key={i}>
            {[...part].map((c, j) => (
              <span className="ch" key={j} style={{ "--r": `${((n++ * 37) % 7) - 3}deg` } as CSSProperties}>{c}</span>
            ))}
          </span>
        ),
      )}
    </>
  );
}
