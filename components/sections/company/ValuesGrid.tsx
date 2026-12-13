import { MaskedTitle } from "@/components/ui/MaskedTitle";
import { VALUES } from "@/content/company";
import { pad2 } from "@/lib/format";

export function ValuesGrid() {
  return (
    <section className="section--tight" style={{ paddingTop: 0 }} aria-labelledby="values-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <MaskedTitle id="values-title" lines={["Four things", <>we <em>hold</em> ourselves to.</>]} />
          </div>
        </div>
        <div className="values" data-stagger>
          {VALUES.map((v, i) => (
            <article className="value" key={v.title}>
              <span className="mono">{pad2(i + 1)}</span>
              <div>
                <h3>{v.title}</h3>
                <p style={{ marginTop: 16 }}>{v.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
