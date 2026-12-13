import { STANDARDS } from "@/content/standards";

/* An endless strip of standard codes. The list is rendered twice so the loop has no seam; the copy is hidden from screen readers. */
export function StandardsMarquee() {
  return (
    <div className="marquee" aria-label="Standards Bridgeway prepares organisations for">
      <div className="marquee__track">
        {STANDARDS.map((s) => (
          <span className="marquee__item" key={s.shortCode}><i />{s.shortCode}</span>
        ))}
        {STANDARDS.map((s) => (
          <span className="marquee__item" aria-hidden="true" key={s.shortCode + "-copy"}><i />{s.shortCode}</span>
        ))}
      </div>
    </div>
  );
}
