import type { ReactNode } from "react";
import { MaskedTitle } from "@/components/ui/MaskedTitle";

/* A heading on the left and a list of plain commitments on the right (company and standards pages). */
export function CommitSection({
  id,
  title,
  lead,
  items,
}: {
  id: string;
  title: ReactNode[];
  lead?: string;
  items: { title: string; text: string }[];
}) {
  return (
    <section className="section" aria-labelledby={id}>
      <div className="wrap commit-row">
        <div>
          <MaskedTitle id={id} lines={title} />
          {lead && (
            <p className="lead" data-reveal style={{ marginTop: 28 }}>
              {lead}
            </p>
          )}
        </div>
        <ul className="commit-list" data-stagger>
          {items.map((c) => (
            <li key={c.title}><b>{c.title}</b><span>{c.text}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
