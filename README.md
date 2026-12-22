# Bridgeway

Marketing site for Bridgeway, a consultancy that prepares companies for ISO management-system certification (ISO 27001, 9001, 14001, 45001, 42001, 27701, 22301 and ISO/IEC 20000-1).

Bridgeway does not certify organisations; accredited certification bodies issue certificates. The site's copy must never say otherwise.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) with React 19 and TypeScript
- [GSAP](https://gsap.com) and ScrollTrigger for motion
- Plain global CSS: no framework, no CSS-in-JS
- Fonts from `next/font/google` (Anton for display, Inter Tight for body)

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script          | What it does                    |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the dev server            |
| `npm run build` | Production build                |
| `npm run start` | Serve the production build      |
| `npm run lint`  | Type-check with `tsc --noEmit`  |

## Pages

| Route                              | Content                                                             |
| ---------------------------------- | ------------------------------------------------------------------- |
| `/`                                | Hero, standards marquee, six-phase deck, standards grid, evidence, call to action |
| `/services`                        | The six services                                                    |
| `/services/<slug>`                 | One page per service: steps, what each side brings, a sample, questions |
| `/standards`                       | The standards and how scoping works                                  |
| `/company`                         | Values and how ownership stays with the client                      |
| `/contact`                         | Four-step enquiry form                                              |
| `/privacy`, `/terms`, `/cookies`   | Legal pages                                                         |
| `POST /api/contact`                | Receives the enquiry form                                           |

## Project structure

```
app/                     Routes only: each page sets its metadata and lists its sections
  api/contact/route.ts   Enquiry endpoint
  globals.css            Imports every file in styles/, in cascade order

components/
  layout/                SiteHeader, SiteFooter
  motion/                PageMotion (scroll and entrance animation), TransitionProvider, TransitionLink
  effects/               CursorTrail, PointerGlow, HeroBackdrop, SectionRail
  ui/                    Small building blocks: MaskedTitle, ArrowIcon, Words
  forms/enquiry/         EnquiryForm, its fields, step list and thank-you panel
  sections/
    home/                One file per home page section
    services/  company/  standards/
    shared/              PageHero, CtaBand, CommitSection, LegalPage

content/                 All page text and lists, kept apart from markup
  standards.ts           The one list of standards (marquee, grid, standards page, form)
  phases.ts  services.ts  company.ts  home.ts  navigation.ts  enquiry.ts
  legal/                 Privacy, terms and cookie policy text

lib/
  enquiry.ts             Form validation, shared by the browser form and the API route
  gsap.ts                GSAP setup and the reduced-motion check
  format.ts              Small formatting helpers

styles/                  The CSS, in folders that mirror components/
  base/  layout/  ui/  motion/  effects/  forms/  sections/<page>/
  responsive.css         Breakpoints and reduced motion; must load last
```

## Making changes

| To change...                         | Edit                                                                 |
| ------------------------------------ | -------------------------------------------------------------------- |
| Text or a list on a page             | The matching file in `content/`                                      |
| The list of standards                | `content/standards.ts`; the marquee, grid, standards page and form all follow |
| Header and footer links              | `content/navigation.ts`                                              |
| Form choices                         | `content/enquiry.ts`                                                 |
| Form validation                      | `lib/enquiry.ts`; it applies in the browser and on the server         |
| Colours, fonts and spacing           | `styles/base/tokens.css`                                             |

**Adding a section:** create the component in `components/sections/<page>/`, put its styles in `styles/sections/<page>/`, add an `@import` for them to `app/globals.css`, and place the component in the page.

### Conventions

- **CSS order matters.** `app/globals.css` imports the style files in cascade order. Add new files before `responsive.css`, which must stay last.
- **Class names are global and stable.** `PageMotion` finds elements by class name and `data-` attribute, so renaming a class can silently stop an animation.
- **Motion hooks.** Mark an element with an attribute and `PageMotion` animates it:
  - `data-hero`: fades in with the hero
  - `data-reveal`: rises in on scroll
  - `data-stagger`: its children reveal one after another
  - `data-fade-scale`: fades and scales in
  - `data-speed`: parallax
  - `data-foot`: animates with the footer
- **Headings.** Masked headings use `MaskedTitle` with one array item per line.
- **Reduced motion.** When the visitor asks for reduced motion, all content shows without animation. Keep it that way for anything new.

## Before launch

- **Turn on enquiry emails.** `/api/contact` emails each enquiry through [Resend](https://resend.com); nothing is stored. Set `RESEND_API_KEY` and `ENQUIRY_TO` (see `.env.example`) in the Vercel project's environment variables and redeploy; until then the form tells visitors it could not send. Before launch, verify the domain in Resend and set `ENQUIRY_FROM` to an address on it: the default test sender only reaches the Resend account's own address.
- **Keep the enquiry rate limit.** It is a firewall rule in the Vercel project, not code: Request Path equals `/api/contact`, Rate Limit, fixed window, 5 requests per 10 minutes per IP address, then 429. The form has its own message for a 429. Set the rule up again if the site moves to another project or host.
- **Let search engines in:** remove the `robots: { index: false }` line from `app/layout.tsx`. Until then no page can appear in search results.
- **Set the real domain** in `metadataBase` in `app/layout.tsx`. It is currently `https://bridgeway.example`.
- **Replace the placeholder testimonials** in `content/testimonials.ts`. They are invented and show on every deployment; with the list empty, the Clients section hides itself.
- **Legal pages are drafts** marked for review by counsel (`content/legal/`).