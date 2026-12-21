import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { unsplashUrl } from "@/content/standards";

export type StackItem = { id: string; code: string; name: string; text: string; href: string; label: string; cta: string; image: string; index?: string }; // index: its name in the sticky index, if not the title

/* A list as full-screen cards that stack as you scroll (standards and services pages): each card sticks at the top and the
   next slides up over it, while PageMotion dims and lifts the one being covered ([data-deck]). One index of every item
   stays on the left over the whole stack, and its dot follows the cards as they arrive ([data-deck-index]). Its names open
   the items' pages for the mouse; keyboards and screen readers have the same link on each card, so the index stays out of
   their way. */
export function CardStack({ items, heading: Heading }: { items: StackItem[]; heading: "h2" | "h3" }) {
  return (
    <div className="card-stack">
      <div className="card-stack__rail" aria-hidden="true">
        <ol className="card-stack__index" data-deck-index>
          {items.map((item, i) => (
            <li key={item.id} className={i === 0 ? "is-current" : undefined}>
              <TransitionLink className="link-u" href={item.href} label={item.label} tabIndex={-1}>{item.index ?? item.name}</TransitionLink>
            </li>
          ))}
        </ol>
        <span className="card-stack__dot" data-deck-dot />
      </div>
      <ol className="card-stack__cards" data-deck>
        {items.map((item) => (
          <li className="card-stack__card" id={item.id} key={item.id}>
            <div className="card-stack__inner" data-deck-inner>
              <div className="card-stack__body">
                <span className="card-stack__code">{item.code}</span>
                <Heading className="card-stack__name">{item.name}</Heading>
                <p className="card-stack__text">{item.text}</p>
                <TransitionLink className="text-link" href={item.href} label={item.label}>
                  {item.cta} <ArrowIcon className="text-link__arrow" />
                </TransitionLink>
              </div>
              <div className="card-stack__media" aria-hidden="true">
                {item.label}
                <img className="card-stack__photo" src={unsplashUrl(item.image, 720)} alt="" loading="lazy" decoding="async" />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
