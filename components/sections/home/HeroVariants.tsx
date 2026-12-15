/* TEMP hero exploration (branch design/hero-variants): Terrain (a live, interactive survey map) and two ways to combine
   the oversized "visible" band with the six labelled phase flags (Ruler, Banner), all in the committed world.
   Pick one with /?hero=<id>, then fold it into Hero.tsx and delete this file, its stylesheet and the switch in
   app/page.tsx. */
import { HeroBackdrop } from "@/components/effects/HeroBackdrop";
import { TopoField } from "@/components/effects/TopoField";
import { HeroActions, VISIBLE } from "@/components/sections/home/Hero";
import { MaskedTitle } from "@/components/ui/MaskedTitle";
import { PHASES } from "@/content/phases";

/* The six phases as survey flags along a smooth line (Catmull-Rom as cubic Béziers) drawn in a 1440×220 box. The line
   enters at `from` and leaves at `to`; ys are the stations' heights, left to right. A dotted plan line shows the whole
   way; the solid line keeps surveying along it, and each station pings as the line reaches it (--f: its share of the
   way, close enough since the line runs mostly level). Decorative: the labels repeat PHASES,
   which the phases section sets out in full. */
function RouteFigure({ ys, from, to }: { ys: number[]; from: number; to?: number }) {
  const stations = PHASES.map((p, i) => ({ n: p.n.slice(-2), title: p.title, x: 120 + i * 240, y: ys[i] }));
  // Without `to` the route ends at the goal flag; with it, it runs on to the right edge (Ruler and Banner's baseline).
  const pts = [{ x: -40, y: from }, ...stations, ...(to === undefined ? [] : [{ x: 1440, y: to }])];
  let d = `M${pts[0].x} ${pts[0].y}`;
  const lengths = [0]; // the path's length up to each point, to time each station's ping to the line reaching it
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += `C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p2.x} ${p2.y}`;
    let len = 0, prev = p1;
    for (let k = 1; k <= 24; k++) { // the cubic, sampled
      const t = k / 24, u = 1 - t;
      const q = {
        x: u * u * u * p1.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * p2.x,
        y: u * u * u * p1.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * p2.y,
      };
      len += Math.hypot(q.x - prev.x, q.y - prev.y);
      prev = q;
    }
    lengths.push(lengths[i] + len);
  }
  const total = lengths[lengths.length - 1];
  return (
    <figure className="hero__route" data-hero aria-hidden="true">
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none">
        <path className="hero__route-plan" d={d} />
        <path className="hero__route-line" d={d} pathLength={1} />
      </svg>
      <ol>
        {stations.map((s, i) => (
          <li key={s.title} style={{ left: `${(s.x / 1440) * 100}%`, top: `${(s.y / 220) * 100}%`, "--i": i, "--f": (lengths[i + 1] / total).toFixed(3) } as React.CSSProperties}>
            <span className="hero__flag" />
            <span className="hero__station"><b>{s.n}</b> {s.title}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

const STRAIGHT = Array(6).fill(64);

/* Ruler and Banner: line 1, "visible" on a full-width moss band, "path." right, with the route placed by the stylesheet.
   Ruler: a straight measured baseline into "path.", numbered ticks, names below, one moss flag at the goal.
   Banner: the route drawn on the moss band itself, under "visible", in the ground colour; "path." follows below. */
function PathHero({ id, route }: { id: string; route: { ys: number[]; from: number; to?: number } }) {
  return (
    <section className={`hero hero--path hero--${id}`} id="top" aria-labelledby="hero-title">
      <HeroBackdrop />
      <div className="wrap hero__inner">
        <div className="hero__headline">
          <MaskedTitle as="h1" className="display hero__title" id="hero-title" lines={["Your certification, on a", VISIBLE, "path."]} />
          <RouteFigure {...route} />
        </div>
        <HeroActions />
      </div>
    </section>
  );
}

/* Terrain: the survey backdrop made live. The same ink contours on bone drift, rise under the pointer and ripple where
   pressed (TopoField); the six phases climb across the map as ink flags; the headline sits low on the left. */
function HeroTerrain() {
  return (
    <section className="hero hero--terrain" id="top" aria-labelledby="hero-title">
      <TopoField />
      <div className="wrap hero__stage">
        <RouteFigure ys={[176, 132, 150, 96, 104, 46]} from={204} />
        <div className="hero__inner">
          <MaskedTitle as="h1" className="display hero__title" id="hero-title" lines={["Your certification,", <>on a {VISIBLE} path.</>]} />
          <HeroActions />
        </div>
      </div>
      <div className="hero__scroll" data-hero aria-hidden="true"><span />Scroll the path</div>
    </section>
  );
}

export const HERO_VARIANTS = [
  { id: "terrain", label: "Terrain", Component: HeroTerrain },
  { id: "ruler", label: "Ruler", Component: () => <PathHero id="ruler" route={{ ys: STRAIGHT, from: 64, to: 64 }} /> },
  { id: "banner", label: "Banner", Component: () => <PathHero id="banner" route={{ ys: [126, 96, 118, 88, 104, 74], from: 140, to: 60 }} /> },
];

/* Plain links, so each switch reloads and replays the entrance. */
export function HeroSwitch({ active }: { active: string }) {
  return (
    <nav className="hero-switch" aria-label="Hero variants (temporary)">
      {HERO_VARIANTS.map((v) => (
        <a key={v.id} href={`/?hero=${v.id}`} aria-current={v.id === active ? "page" : undefined}>{v.label}</a>
      ))}
    </nav>
  );
}
