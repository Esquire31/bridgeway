import { BandSteps } from "@/components/sections/shared/BandSteps";
import { Chars } from "@/components/ui/Chars";

const BEFORE = "Most certification projects stall at the handover, not at the audit. We run the work as a sequence you can see, so the ";
const EM = "evidence";
const AFTER = " is built while the business keeps running.";

/* The one-word title like the other home sections, then the statement. Both hold still together while the statement
   fills in letter by letter (see PageMotion). Set on the ink band (band.css), the home page's dark opening beat before the
   moss Clients band near its end. */
export function WhyStatement() {
  return (
    <section className="section band band--ink why" id="why" data-tone="dark" aria-labelledby="why-title">
      <div className="why__track">
        <div className="why__pin">
          <div className="mega-title-wrap"><h2 className="mega-title" id="why-title">About us</h2></div>
          <div className="wrap">
            <p className="statement">
              <span className="sr-only">{BEFORE + EM + AFTER}</span>
              <span aria-hidden="true">
                <Chars>{BEFORE}</Chars>
                <em><Chars>{EM}</Chars></em>
                <Chars>{AFTER}</Chars>
              </span>
            </p>
          </div>
        </div>
      </div>
      <BandSteps />
    </section>
  );
}
