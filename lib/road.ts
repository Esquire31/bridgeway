/* The phase road (PhaseRoad, PageMotion): a box 100 wide and 100 tall per stop; each stop sits mid-row, alternately 35 and 65
   across, so every bend bulges toward the card beside it. The road enters at the top middle and winds through every stop to
   the last. sx and sy scale it to real pixels, so the paint's dash is measured on an unstretched path. */
export const stopX = (i: number) => (i % 2 ? 65 : 35);
export const stopY = (i: number) => 100 * i + 50;

export function roadPath(stops: number, sx = 1, sy = 1) {
  const p = (x: number, y: number) => `${x * sx} ${y * sy}`;
  let d = `M${p(50, 0)} C${p(50, 25)} ${p(stopX(0), 25)} ${p(stopX(0), stopY(0))}`;
  for (let i = 1; i < stops; i++) {
    d += ` C${p(stopX(i - 1), stopY(i - 1) + 50)} ${p(stopX(i), stopY(i) - 50)} ${p(stopX(i), stopY(i))}`;
  }
  return d;
}
