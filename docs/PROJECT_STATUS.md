# PROJECT STATUS – LVI Jomutek Oy

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | LVI Jomutek Oy (Y-tunnus 2708898-9), aputoiminimi Joen Peltipaja |
| Original website | https://www.lvijomutek.com/ (Wix) – never linked from the new site |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | https://github.com/samijturunen01/lvi-jomutek-demo |
| Live demo | https://samijturunen01.github.io/lvi-jomutek-demo/ |
| Starter | Hades Design Technical Starter v2.4.1 (`package.json → hadesStarter`), initialised 2026-12-08 |

## Project-specific requirements and user instructions

- Build the Apollo package from `C:\VERKKOSIVUT\Prompt.md` (no Hermes/Zeus module).

## Conversion strategy

Primary goal: quote request (form on /yhteystiedot, preselected from service pages and the homepage
segment selector via `?palvelu=` and `?asiakas=`). Secondary: calls (main + direct numbers), e-mail,
references, directions, Joen Peltipaja quotes, open applications. Segments: builders, housing
companies, companies/public clients, homeowners. Details: `docs/CONVERSION_STRATEGY.md`.

## Brand kit

- **Logo colours:** `#2B2871` (100 % of the wordmark), measured with `npm run brand:colors` from
  `source-assets/original/brand/jomutek-logo-dark.png` (old site "LVI Jomutek Logo tumma", 2010×331).
  Favicon "J" file gives `#2A2871` (same colour). One-colour logo designed for light backgrounds → light base.
- **Colour tokens (`src/styles/index.css`):**
  - `indigo #2B2871` – logo colour: headings, primary buttons, lines.
  - `indigo-deep #1B1A4A` – derived darker indigo for dark sections (footer, CTA, references).
  - `ink #1E1C4F` – derived from the logo for body text and partner logos.
  - `facade #124066` – measured from the blue pilasters of the Avainkuja 1 facade (Google drone photo, median of saturated pixels): eyebrows, secondary accents, hover.
  - `sky #B9C9E6`, `sky-strong #9DB4DD` – derived light tints of the facade hue for text on dark (contrast 9.7:1 / 6.1:1).
  - `paper #F4F4F8`, `mist #E8E8F0`, `clad #D5D6DE`, `line #D3D4E0`, `steel #4F516B` – neutrals tinted toward the indigo and the silver ribbed cladding of the facade (`#D5D6DA` sampled). Steel on paper 7.0:1.
- **Fonts:** Exo 2 (display) echoes the wide, squared, rounded-corner superelliptic letters of the wordmark; Figtree (body) for readable Finnish.
- **Motifs:** (1) *J-kulma* – the hook of the logo's "J": every button and photo frame is square except a large rounded bottom-left corner; (2) *linja* – pipe-run mark (horizontal run turning down like the J) before every eyebrow, and the hero pipe line; (3) *lamelli + pilarit* – the ribbed metal cladding (repeating horizontal ribs) and the three vertical blue trims of the Avainkuja 1 facade as section backgrounds/edges.
- **Brand in the wild:** HQ facade = light-grey horizontally ribbed steel with deep-blue vertical pilasters; white vans with indigo "LVI Jomutek Oy" lettering; new white gate signs with the indigo wordmark; Facebook/Google avatar = white J on indigo.
- **Voice:** formal-friendly, "me"/"meiltä", customer as *sinä*, factual project posts with numbers. Kept phrases: "Laadukas ja luotettava talotekniikan kumppani", "Jokaisella hankkeella on uniikit piirteensä", "Kannamme vastuun onnistumisesta", "vastuulliseen ja luotettavaan toimintatapaan", "LVI Jomutek Oy – laadun ja yhteistyön voimin eteenpäin".

## Creative direction – "Linjasto"

Technical, calm, architectural: the company's facade and the J of its wordmark turned into a system
of lines, ribs and one rounded corner.

- **Hero composition.** Material inventory: 3 sharp large work photos (4032 px technical room, 4032 px ducts, 1599 px heat room), HQ drone 2482 px, ~10 reference building photos (1792–4032 px), Facebook photos ~1080 px. The proof is *variety* (pipes, ducts, big buildings) more than one showpiece.
  - Candidate A – full-bleed technical room with text over a scrim: rejected – the photo is busy everywhere (white pipes, labels) with no calm area for text; would need a heavy scrim that hides the proof.
  - Candidate B – **chosen**: text left + stepped 3-photo collage (technical room tall, ducts, Retail Park aerial) with the pipe line routed through the gaps; on phones a 3-photo strip under the CTAs. Shows inside work + scale, every photo sharp at its frame size.
  - Candidate C – typography-led hero with photos in the next section: rejected – the photos are strong enough to lead and prove the work immediately.
  - No enlargement needed (all hero photos ≥ 2× their frame on desktop except Retail Park 2050 px in a ~520 px frame).
  - Measured: hero photos fully visible at 1920×1080, 1366×768, 1280×720, 1024×768, 390×844, 360×740 (browser test `tests/site/jomutek.spec.ts`). The hero has no logo frame.
- **Signature moment "Linjaus" (≈1.25 s, CSS):** an indigo pipe line draws down the gap between the photos, turns with the J hook under the tall photo; a facade-blue branch runs through the horizontal gap; photos open with a duct-like clip wipe. H1, lead, CTAs and nav are static from first paint; final state is the default; reduced motion → no animation; `endIntro()` after 1.5 s.
- **Motion:** varied short reveals (fade-up, staggered cards, clip "wipe" for photo groups); nothing loops.
- **Recurring patterns:** dark "lamella" CTA band with a named person on every page; segment selector on the homepage (custom interaction, equal-height panels, no hover preview).

## Current phase

Phase 13–14 (deployment and handover). See Deployment.

## Completed

- Research (website, Google profile, Facebook, PRH), docs `CONTENT_SOURCES.md`, strategy, measurement, provenance, image list.
- Brand kit, traced logos, favicon, OG image, partner logos (one colour).
- Pages: Etusivu, Palvelut, 4 service pages, Referenssit (filters, 101 refs), Joen Peltipaja, Yritys (+ #tyopaikat), Yhteystiedot (form first, live status, map click-to-load, invoicing), Tietosuojaseloste, 404.
- Quote form (demo transport), Apps Script `Site.js` mirrored.
- Tests: unit (open status incl. summer time), site browser tests (first screen, hero photos at 6 sizes, selector height/keyboard/no hover, contact order, preselection + demo, filters, review source, whole words at 6 widths, no old-site links).
- Customer report `REDESIGN_IMPROVEMENTS.md` + PDF (visual QA passed).

## Remaining / known issues

- Items to confirm with the customer: see `CONTENT_SOURCES.md` → Conflicts.
- Rights of two aerial reference photos (Retail Park, Onttolan koulu).

## Asset permissions

Company logo and photos authorized by the user (Prompt §8). Third-party brand logos for identification only. Details: `ASSET_PROVENANCE.md`.

## Testing status

8.12.2026: `npm run validate` green – lint, typecheck, 150 unit tests, build (11 routes + 404), check-dist 0 errors/0 warnings, check-secrets clean, Playwright 135 passed / 7 skipped (desktop, mobile, production-preview). Live site (LIVE_URL) desktop + mobile: all tests pass after fixing the origin check in the demo-form test.

## Deployment

Deployed 8.12.2026 via GitHub Actions (Pages source: workflow, `DEPLOY_ENABLED=true`). Demo is `noindex, nofollow`; "Konseptidemo" in the footer only.

## Next recommended action

After customer feedback: confirm the open items, refresh the Google rating, decide retention for the privacy notice, then production setup (Apps Script, Turnstile, domain).
