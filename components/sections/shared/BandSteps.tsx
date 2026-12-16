import type { CSSProperties } from "react";

const STEPS = 5;

/* A band's stepped foot (band.css): strips of the band's colour hanging into the gap above the next section, which slide away
   to the right, bottom strip first, as that section comes up (PageMotion). Decoration only. */
export function BandSteps() {
  return (
    <div className="band__steps" aria-hidden="true">
      {Array.from({ length: STEPS }, (_, i) => (
        <span key={i} className="band__step" style={{ "--i": i } as CSSProperties} />
      ))}
    </div>
  );
}
