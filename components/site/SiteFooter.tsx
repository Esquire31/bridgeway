import { TransitionLink } from "./TransitionLink";

const LINKS = [
  { href: "/services", label: "Services" },
  { href: "/standards", label: "Standards" },
  { href: "/company", label: "Company" },
  { href: "/contact", label: "Contact" },
];

const WORDMARK = "Bridgeway";

export function SiteFooter() {
  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="footer__orbit" aria-hidden="true" />
      <div className="wrap">
        <div className="footer__top">
          <p className="footer__lead" id="footer-title" data-foot>
            Ready to see your <em>path</em> to certification?
          </p>
          <ul className="footer__links">
            {LINKS.map((l, i) => (
              <li key={l.href}>
                <TransitionLink href={l.href}>
                  {l.label} <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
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
