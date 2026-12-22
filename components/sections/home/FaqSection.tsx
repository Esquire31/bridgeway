"use client";

import { useEffect, useId, useRef, useState } from "react";
import { reduceMotion } from "@/lib/gsap";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { FAQS } from "@/content/home";

/* Questions, set like the phases: the one-word title and lead pinned on the left, the list on the right, as a chat. Each
   question is the visitor's bubble, with a profile avatar on the left; its answer is Bridgeway's reply, an ink bubble on the
   right signed with the logo mark. One answer is open at a time, the first by default. The visitor's avatar shows on the open
   question only, as a chat shows one avatar per turn. */
export function FaqSection({ items = FAQS }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  // The answer still folding shut. Closed answers are hidden="until-found" (Ctrl+F finds and opens them), but that drops
  // their height at once, so it waits until the fold ends.
  const [closing, setClosing] = useState(-1);
  const base = useId();
  const inners = useRef<(HTMLDivElement | null)[]>([]);

  // React writes hidden as a boolean (hidden=""), which find-in-page skips, so the attribute is set here.
  useEffect(() => {
    inners.current.forEach((el, i) => {
      if (!el) return;
      if (i !== open && i !== closing) el.setAttribute("hidden", "until-found");
      else el.removeAttribute("hidden");
    });
  }, [open, closing]);

  // The fold takes 0.35s (faq.css); a timer, not transitionend, so a fold the browser skips still ends.
  useEffect(() => {
    if (closing < 0) return;
    const t = setTimeout(() => setClosing(-1), 400);
    return () => clearTimeout(t);
  }, [closing]);

  const toggle = (i: number) => {
    setClosing(reduceMotion() ? -1 : open);
    setOpen(open === i ? -1 : i);
  };

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="faq-layout">
        <div className="faq__head">
          <div className="mega-title-wrap">
            <h2 className="mega-title" id="faq-title">Questions</h2>
          </div>
          <p className="lead" data-reveal>
            What teams ask us on the first call. If yours is not here, ask it directly.
          </p>
          <TransitionLink className="text-link faq__ask" href="/contact">
            Ask your question <ArrowIcon className="text-link__arrow" />
          </TransitionLink>
        </div>

        <ul className="faq" role="list">
          {items.map((item, i) => {
            const isOpen = open === i;
            const qId = `${base}-q${i}`;
            const aId = `${base}-a${i}`;
            return (
              <li className={isOpen ? "faq__item is-open" : "faq__item"} key={item.q}>
                <h3 className="faq__q-wrap">
                  <span className="faq__avatar faq__avatar--you" aria-hidden="true">
                    <svg viewBox="0 0 32 32"><circle cx="16" cy="12.5" r="5" /><path d="M6.5 27c1.6-5 5.2-7.5 9.5-7.5s7.9 2.5 9.5 7.5" /></svg>
                  </span>
                  <button
                    type="button"
                    className="faq__q"
                    id={qId}
                    aria-expanded={isOpen}
                    aria-controls={aId}
                    onClick={() => toggle(i)}
                  >
                    <span>{item.q}</span>
                    <span className="faq__mark" aria-hidden="true" />
                  </button>
                </h3>
                {/* No inert: it would hide the text from find-in-page too. hidden="until-found" keeps it out of reach instead. */}
                <div className="faq__a" id={aId}>
                  <div
                    className="faq__a-inner"
                    ref={(el) => {
                      inners.current[i] = el;
                      if (!el) return;
                      const found = () => { setClosing(-1); setOpen(i); };
                      el.addEventListener("beforematch", found);
                      return () => el.removeEventListener("beforematch", found);
                    }}
                  >
                    <div className="faq__reply-row">
                      <div className="faq__reply">
                        <span className="faq__from" aria-hidden="true">Bridgeway</span>
                        <p>{item.a}</p>
                      </div>
                      {i === 0 && (
                        // The first reply "types" once as the section enters (PageMotion); idle otherwise.
                        <span className="faq__typing" aria-hidden="true"><i /><i /><i /></span>
                      )}
                      <span className="faq__avatar faq__avatar--us" aria-hidden="true">
                        {/* brand/bridgeway-logo/master/bridgeway-symbol-small.svg, the logo for small sizes */}
                        <svg viewBox="28 28 200 200"><path d="M60 158 V58 A18 18 0 0 1 96 58 V158 Z M60 158 A58 58 0 1 1 176 158 A58 58 0 1 1 60 158 Z M96 158 A22 22 0 1 0 140 158 A22 22 0 1 0 96 158 Z" /><circle cx="174" cy="70" r="22" /></svg>
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
