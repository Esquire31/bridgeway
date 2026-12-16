import { TransitionLink } from "@/components/motion/TransitionLink";
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_LINK, CONTACT_PHONE, NAV_LINKS, PHONE_HREF } from "@/content/navigation";
import { pad2 } from "@/lib/format";

const LINKS = [{ href: "/", label: "Home" }, ...NAV_LINKS, CONTACT_LINK];

const WORDMARK = "Bridgeway";

export function SiteFooter() {
  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="footer__orbit" aria-hidden="true" />
      <div className="wrap">
        <div className="footer__top">
          <div data-foot>
            <p className="footer__lead" id="footer-title">
              Questions about your <em>path</em>? Write to us.
            </p>
            <address className="footer__contact">
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <a href={PHONE_HREF}>{CONTACT_PHONE}</a>
              <span>{CONTACT_ADDRESS}</span>
            </address>
          </div>
          <ul className="footer__links">
            {LINKS.map((l, i) => (
              <li key={l.href}>
                <TransitionLink href={l.href}>
                  {l.label} <span aria-hidden="true">{pad2(i + 1)}</span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer__base" data-foot>
          <p className="footer__copy">&copy; 2026 Bridgeway. All rights reserved.</p>
          <nav aria-label="Legal">
            <TransitionLink href="/privacy">Privacy</TransitionLink>
            <TransitionLink href="/terms">Terms</TransitionLink>
            <TransitionLink href="/cookies">Cookies</TransitionLink>
          </nav>
          <p className="footer__disclaimer">
            Bridgeway prepares organisations for ISO certification. It does not certify organisations; accredited certification
            bodies issue certificates.
          </p>
          <a className="footer__top-link" href="#">
            Back to top &uarr;
          </a>
        </div>
      </div>
      <p className="footer__word" aria-label={WORDMARK}>
        {WORDMARK.split("").map((ch, i) => (
          <span className="ch" aria-hidden="true" key={i}>
            <span>{ch}</span>
          </span>
        ))}
      </p>
    </footer>
  );
}
