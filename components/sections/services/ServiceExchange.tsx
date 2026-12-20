import { MaskedTitle } from "@/components/ui/MaskedTitle";

type Item = { title: string; text: string };

/* What each side brings to a service: what the client provides, and what they keep afterwards. */
export function ServiceExchange({ provide, keep }: { provide: Item[]; keep: Item[] }) {
  return (
    <section className="section" style={{ paddingBottom: 0 }} aria-label="What you provide and what you keep">
      <div className="wrap service-exchange">
        {[{ verb: "provide", items: provide }, { verb: "keep", items: keep }].map(({ verb, items }) => (
          <div key={verb}>
            <MaskedTitle lines={[<>You <em>{verb}</em></>]} />
            <ul className="service-exchange__list" role="list" data-stagger>
              {items.map((it) => <li key={it.title}><b>{it.title}</b>{it.text}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
