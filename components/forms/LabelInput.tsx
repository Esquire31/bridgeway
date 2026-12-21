"use client";

/* Label input, adapted from Bencho (bencho.dev/licence, MIT).
   Changes for this site: it is a real form field (any input or textarea props pass through, uncontrolled or controlled),
   its width and corner come from the page instead of being fixed, and the password eye and showcase branches are gone. */

import { useId, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties } from "react";

/* ══ Label input ══════════════════════════════════════════
   A field whose label is its placeholder until you are in it.
   On focus the label lifts into the top edge with a small hop
   running along its letters, the outline darkens in place, and
   the top line parts under the label from its middle outward.

   ── ONE THING MOVES ─────────────────────────────────────
   It used to DRAW its outline out of the notch, both ways
   round the field — and that was the field performing, which
   is too much for a thing you focus forty times a day. Now the
   outline is always whole; focus only changes its ink and
   opens the gap. The label is the event, and the line makes
   room for it.

   The gap is two short paths across the notch, each from the
   middle to one side, retracted from the middle outward by a
   negative dash offset.

   ── STATE LIVES IN CSS ──────────────────────────────────
   Focus, filled and autofilled are read by CSS (:focus-within,
   :placeholder-shown, :autofill), not kept in React: the form
   restores saved answers by setting .value directly and the
   browser autofills without asking, and neither tells React. */

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/* the lifted label's size, against its resting one */
const S = 0.78;
/* the stroke sits half a stroke inside the box so none of it
   is clipped by the svg's own edge */
const IN = 0.75;

type Props = Omit<ComponentProps<"input">, "id"> & {
  label: string;
  /* defaults to a generated id; the enquiry form passes the field's name */
  id?: string;
  /* a textarea instead of an input: the label rests on its first line */
  multiline?: boolean;
};

export function LabelInput({ label, id: given, multiline = false, className, ...control }: Props) {
  const auto = `lbi-${useId().replace(/[^\w-]/g, "")}`;
  const id = given ?? auto;

  /* the box is as wide as its column and the textarea as tall as
     it is dragged, so both are measured; the corner is read from
     the CSS (--r-md) so the ring and the box agree */
  const box = useRef<HTMLDivElement | null>(null);
  /* the notch is the label's own width, so it is measured */
  const lab = useRef<HTMLLabelElement | null>(null);
  const [size, setSize] = useState({ W: 0, H: 52, r: 4, lw: 40 });
  useLayoutEffect(() => {
    const b = box.current;
    const l = lab.current;
    if (!b || !l) return;
    const measure = () =>
      setSize({ W: b.offsetWidth, H: b.offsetHeight, r: parseFloat(getComputedStyle(b).borderTopLeftRadius) || 0, lw: l.offsetWidth });
    measure();
    // The label is watched too: its width changes when the web font arrives.
    const ro = new ResizeObserver(measure);
    ro.observe(b);
    ro.observe(l);
    return () => ro.disconnect();
  }, []);

  const { W, H, lw } = size;
  const r = clamp(size.r, 0, H / 2);

  /* ── where the label sits, and the gap it leaves ─────────
     Never inside the corner's curve: the notch has to open on
     the straight part of the top edge, so a rounder field
     starts its label further in. 18px, not the source's 14, is
     the inset of the site's other fields, so text lines up. */
  const lx = Math.max(18, r + 4);
  const x0 = Math.max(r * 0.6, lx - 5);
  const x1 = lx + lw * S + 5;
  const a = r - IN;
  const R = W - IN;
  const B = H - IN;
  const mid = W / 2;
  /* the gap, as two halves from its middle to each side */
  const nm = (x0 + x1) / 2;
  const gapL = `M${nm},${IN} L${x0},${IN}`;
  const gapR = `M${nm},${IN} L${x1},${IN}`;
  /* right: from the notch, clockwise, to the bottom middle */
  const right = r > 0
    ? `M${x1},${IN} L${W - r},${IN} A${a},${a} 0 0 1 ${R},${r} L${R},${H - r} A${a},${a} 0 0 1 ${W - r},${B} L${mid},${B}`
    : `M${x1},${IN} L${R},${IN} L${R},${B} L${mid},${B}`;
  /* left: from the notch, the other way round, to the same point */
  const left = r > 0
    ? `M${x0},${IN} L${r},${IN} A${a},${a} 0 0 0 ${IN},${r} L${IN},${H - r} A${a},${a} 0 0 0 ${r},${B} L${mid},${B}`
    : `M${x0},${IN} L${IN},${IN} L${IN},${B} L${mid},${B}`;

  /* a single space, so :placeholder-shown means "empty". Named by the whole word, not the <label>, so no screen
     reader can spell out the hop's letters. The <label> stays, so a click on it focuses. */
  const field = { id, className: "lbi-field", placeholder: " ", "aria-labelledby": `${id}-name`, ...control };

  return (
    <div className={className ? `lbi ${className}` : "lbi"}>
      <div className="lbi-box" ref={box} style={{ "--lbi-x": `${lx}px` } as CSSProperties}>
        <svg className="lbi-ring" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          {/* drawn once measured: before that the field is in a hidden step, or not yet hydrated */}
          {W > 0 && (
            <>
              <path d={right} />
              <path d={left} />
              <path className="lbi-gap" d={gapL} pathLength={1} />
              <path className="lbi-gap" d={gapR} pathLength={1} />
            </>
          )}
        </svg>

        <label className="lbi-label" htmlFor={id} ref={lab}>
          {/* read as one word; the letters are only for the hop */}
          <span className="sr-only" id={`${id}-name`}>{label}</span>
          <span className="lbi-letters" aria-hidden="true">
            {[...label].map((ch, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties}>{ch}</span>
            ))}
          </span>
        </label>

        {multiline ? <textarea {...(field as ComponentProps<"textarea">)} /> : <input {...field} />}
      </div>
    </div>
  );
}
