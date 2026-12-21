/* The hero's survey backdrop: contour lines that drift slowly behind the headline. Decorative only. */

// Contour rings around a point off to the right of the headline. Computed here so the server and client render the same markup.
const RINGS = Array.from({ length: 9 }, (_, i) => {
  const base = 80 + i * 66;
  const points = Array.from({ length: 73 }, (_, k) => {
    const t = (k / 72) * Math.PI * 2;
    const r = base * (1 + 0.07 * Math.sin(3 * t + i * 0.8) + 0.04 * Math.sin(5 * t - i * 0.5));
    return `${(1040 + Math.cos(t) * r * 1.3).toFixed(1)} ${(360 + Math.sin(t) * r * 0.9).toFixed(1)}`;
  });
  return { d: `M${points.join("L")}Z`, dashed: i % 3 === 2 };
});

export function HeroBackdrop() {
  return (
    <div className="hero__backdrop" aria-hidden="true">
      <svg className="hero__contours" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {RINGS.map((ring, i) => (
          <path key={i} d={ring.d} className={ring.dashed ? "is-dashed" : undefined} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </svg>
    </div>
  );
}
