---
version: 2
slug: "home"
primary_target: "home"
related_targets: []
---

# Home surface: Surveyor's Plan

## Scope and visitor mode
Persuade. Whole marketing site (home, services, standards, company, contact, legal). Visitor: operational leader who must achieve ISO certification and is comparing consultancies.

## Direction contract
THESIS: Certification is a route you survey, phase by phase, with a named owner at each checkpoint. The site reads like a surveyor's plan: big type, hard edges, one accent used sparingly.
OWN-WORLD: Committed palette, defined as tokens in app/globals.css (:root): bone ground #ece8df, paper #f6f3ee, sand #e1d9cb, taupe #b5a993, ink #1d1b18, ink-soft #5a554c, night #22211d for dark bands, cream #efe9dd for text on dark, moss #4c5c4d as the one accent (the word "visible", the hero rule, emphasised words), deep #4b5a4c, taupe-hi #d8cdbb, moss-soft #9aa897, error #9b3b22. Every tint is derived from these tokens with color-mix; no colour literals are left outside :root except the mask alpha.
TRIAL PALETTE (temporary, not committed): html[data-palette="trial"] swaps the tokens. Primary #192a4a drives ink, night and deep; secondary #ffeed9 drives the ground and cream; accent #f2842f takes the moss role. Derived: paper #fff8ef, sand #f5ddbd, taupe #d9ae82, ink-soft #4d5870, moss-soft #f7b98a. A temporary toggle (components/site/PaletteToggle.tsx) switches it and remembers the choice in localStorage.
STORY: The visitor sees that ISO prep is a sequence of phases with owners, believes Bridgeway can carry them through, and starts an enquiry.
MOTION: Line-by-line headline reveals on scroll, a one-time hero entrance (the flag behind "visible" draws in, contour lines fade up, the fixed bottom progress rail draws in and its six stations land in order), a slowly drifting contour backdrop, a scroll-linked progress dot on the rail with a hover label per section and click-to-section stations, a pointer-following glow in the hero, a pinned scroll journey through the six phases on desktop (below 900px the phases stack), and standards cards that fade a texture in on hover. All motion is GSAP ScrollTrigger or CSS transitions, and it is disabled under prefers-reduced-motion (content stays visible).
FIRST VIEWPORT: Centred oversized headline "Your certification, on a visible path.", primary action "Start a conversation", secondary "See the services", and the disclaimer line that Bridgeway does not certify. No subtitle and no side visual. The contour backdrop is decoration only and carries no text. The bottom progress rail has six stations, one per home section (Start, Why it matters, Six phases, Nine standards, Evidence, Get in touch). The headline is sized to stay on two lines at every width, and "visible" is cut out of the moss flag in the ground colour.
FINISH: no shipping raster or DESIGN.md yet; the palette and type live in app/globals.css. The trial palette and its toggle are to be removed once a palette is chosen.
