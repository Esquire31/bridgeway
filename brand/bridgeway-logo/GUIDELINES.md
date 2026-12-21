# Bridgeway: logo guidelines

## 1. The logo
**Idea:** a hand-drawn **bw**. The w is two cables slung between three towers, a bridge drawn as a letter. The **rider** dot on the middle tower is the client crossing, and it comes back as the dot on the i in the wordmark.

The horizontal logo has one **two-colour** version: the bw in oxblood, the dots and the name in black ink. It is the site header's logo. Every other use is **one colour**: oxblood, black or white.

| Version | File (`master/`) | Use it for |
|---|---|---|
| Horizontal, two colours (primary) | `bridgeway-horizontal-color.svg` | site header, documents, email signatures |
| Horizontal, one colour | `bridgeway-horizontal.svg` | where only one colour is possible |
| Stacked | `bridgeway-stacked.svg` | square or tall spaces: signs, badges, slide covers |
| Symbol | `bridgeway-symbol.svg` | when the name is already nearby |
| Small symbol (b + rider) | `bridgeway-symbol-small.svg` | anything under 24 px: favicon, avatars |
| Wordmark | `bridgeway-wordmark.svg` | running text, where the symbol would repeat |
| Reversed (white) | `*-reversed.svg` | on oxblood or other dark grounds |

The masters are oxblood. Black and white versions are in `variants/`, as SVG and PNG. The web icon set (favicon.ico, favicon.svg, apple-touch-icon, PWA icons, manifest, `<head>` snippet) is in `web/`: a white b and rider on an oxblood tile.

## 2. Clear space
Keep clear space on every side equal to **the height of the w** (the logo's x-height). It scales with the logo, so never use a fixed distance.

## 3. Minimum size
| Version | Screen | Print |
|---|---|---|
| Horizontal | 120 px wide | 30 mm wide |
| Stacked | 64 px wide | 18 mm wide |
| Symbol | 24 px | 8 mm |
| Below 24 px | use the small symbol | — |

## 4. Colour: oat and oxblood
| Name | HEX | RGB | CMYK (approx.) | Role |
|---|---|---|---|---|
| Oxblood | `#6e1f24` | 110 31 36 | 0 72 67 57 | the logo, the site's accent |
| Oat | `#ebe3d3` | 235 227 211 | 0 3 10 8 | the site's page ground |
| Paper | `#f8f4ec` | 248 244 236 | 0 2 5 3 | cards, the header bar |
| Ink | `#1f1a17` | 31 26 23 | 0 16 26 88 | text |

The CMYK values are straight conversions. Before printing, match each colour against a physical Pantone or CMYK swatch book with the printer. No Pantone references have been chosen yet.

**Approved uses:**
- oxblood on oat, paper or white
- white on oxblood, ink, black or dark photos
- black when only black prints, such as faxes, stamps and newsprint

Measured contrast: oxblood on oat 8.7:1 · oxblood on paper 10.2:1 · white on oxblood 11.1:1.

## 5. Typography
- **Wordmark:** Inter Tight at weight 620, tracking −2/150, outlined in the files. Never retype it.
- **Site:** Inter Tight for text and Anton for display. Both fonts are under the SIL Open Font License, which allows logo use.

## 6. Don'ts
- Don't stretch, rotate or redraw the logo.
- Don't use any colour but oxblood, black or white. The only two-colour version is the horizontal one: an oxblood bw, with black dots and a black name.
- Don't add shadows, outlines or gradients.
- Don't move or drop the rider.
- Don't rearrange or resize the parts of a lockup.
- Don't place it on busy photos without an oat or oxblood panel.
- Don't use the full bw symbol below 24 px. Use the small symbol instead.

## 7. Handover notes
- **Construction:** the symbol sits on a 256 grid with one stroke weight (24). Baseline 212, x-height 116, ascender 44. Cable centreline radius 24, rider radius 16, and every stroke is outlined. The small cut uses a heavier stroke (36) so it reads at 16 px.
- **Tested:**
  - the SVG audit, with no issues
  - the symbol at 16, 24, 32 and 64 px
  - the favicon at its real 16 and 32 px sizes
  - the black and white versions
  - the wordmark outlined from the font, with its kerning
- **Not done:**
  - **Reversed weight:** the white version has not been thinned to make up for how light-on-dark marks look heavier.
  - **Trademark:** there's been no professional trademark search.
  - **Print files:** no print-ready PDF or EPS has been made; the SVGs open in any vector editor for that.
