import { SERVICES } from "@/content/services";
import { pad2 } from "@/lib/format";

export function ServiceList() {
  return (
    <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Service list">
      <div className="wrap">
        <div className="service-list">
          {SERVICES.map((s, i) => (
            <article className="service-row" key={s.title}>
              <span className="service-row__num">{pad2(i + 1)}</span>
              <h2>{s.title}</h2>
              <div className="service-row__body">
                <p>{s.text}</p>
                <ul className="service-row__tags">
                  {s.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
