import { Words } from "@/components/ui/Words";

export function WhyStatement() {
  return (
    <section className="section" id="why" aria-label="Why the path matters">
      <div className="wrap">
        <p className="statement" style={{ marginTop: 32 }}>
          <Words>Most certification projects stall at the handover, not at the audit. We run the work as a sequence you can see, so the </Words>
          <em><Words>evidence</Words></em>
          <Words> is built while the business keeps running.</Words>
        </p>
      </div>
    </section>
  );
}
