# Webthism — Page Sections & Animation Workflow

Coaching-institute site. White theme: reads like a well-printed admission prospectus. Navy ink, highlighter-yellow accents. Sections as rendered in `src/app/page.tsx`, top to bottom.

---

## Global

- **Palette** (`globals.css` `@theme`): page `white`, `surface #f3f5f9` (alternate sections, panels), `ink #0b1633` (text, primary buttons, the recommended plan card), `ink-soft #1d2b55` (button hover), `marker #ffd02f` (highlighter yellow). Yellow is a fill only (bands, buttons, bars, dots, underlines), never text on white. For a yellow accent on text, wrap it in `.marked` (highlighter swipe). On navy, yellow text is fine.
- **Text contrast**: body copy is `text-ink/70` or darker; `/60` is the floor for small labels. Don't go lower on white.
- **Type**: Archivo only (`font-sans` = `font-heading`), using its width axis: headings sit at 108% (base CSS), big numbers use `[font-stretch:75%–90%]`. Pacifico is the logo only.
- **Style rules** (keep it from looking templated): no tracked uppercase labels above sections, no italic accent words in headings, no glow blobs, no gradient text, no glass blur. Radius 8–16px, 1px `ink/10` borders, soft navy shadows.
- **Breakpoints**: phone < 768, tablet 768–1023, desktop ≥ 1024 (`lg`). Side-by-side section layouts, the nav links, the pinned sideways "How it works" scroll and the WebGL hero all start at `lg`. Tablets get single-column sections (2-column only where columns stay ≥ ~300px: the ledger, How-it-works cards, add-ons). Check big type against its column width before moving a layout to `md`.
- **Smooth scroll**: `smooth-scroll.tsx` runs Lenis (`anchors: true`). Add `data-lenis-prevent` to anything that must scroll natively.
- **Motion helpers** (`ui/reveal.tsx`): `Reveal` (fade + lift once) and `MaskReveal` (hero headline only).
- **3D**: `hero-scene.tsx` is the only WebGL (React Three Fiber, lazy, desktop + motion-OK only, pauses off-screen). Everything else is CSS 3D: the phone in the demo, the screenshot fan, and the results-wall flip-in.
- **Reduced motion**: pinned and horizontal sections fall back to normal vertical stacks.

## 0. Loading Screen — `loading-screen.tsx`
Desktop only. Avatar on white pops in, grows and fades, unmounts at 1.5s, then the hero plays.

## 1. Nav — `sticky-bar.tsx`
Solid white once scrolled. Hides on scroll down, returns on scroll up. Yellow scroll-progress line. CTA → `#enquiry`.

## 2. Hero — `hero.tsx` + `hero-scene.tsx`
"More admissions. Fewer unpaid fees. Less time on the phone." Text left, 3D navy mortarboard with yellow enamel trim right. Phones / reduced motion get the flat SVG cap. CTAs: "Send an enquiry" → `#enquiry`, "See how it works" → `#demo`.

## 3. The 11:47 PM Problem — `problem.tsx` (`#problem`)
Pinned 260vh. Clock ticks 9:00 → 11:47 PM, then three lines light up word by word.
`PainGrid`: "Sound familiar?" ledger of 7 problems, columns *What happens now* / *With Webthism* (stacked on mobile).

## 4. WhatsApp demo — `whatsapp-demo.tsx` (`#demo`)
A phone mock in CSS 3D that swings with scroll. A scripted 11:47 PM parent chat plays in, then "New lead" / "Fee reminder" / "Absence alert" notes float at different depths.

## 5. How It Works — `how-it-works.tsx` (`#how`)
Pinned horizontal scroll, 400vh. Get found / Catch every enquiry / Collect fees on time / Keep parents in the loop, each with a small product mock.

## 6. Proof — `testimonials.tsx`
Client screenshots (framed generally, not as coaching clients) fan out in 3D and swing flat. Videos in framed cards. "Sample layout" results wall.

## 7. Pricing — `pricing.tsx` (`#pricing`)
Starter Site / Admission Booster (flat navy card, yellow "Recommended" band, yellow button) / Smart Institute. "See all N inclusions" expands features + monthly list. Terms line, "Compare all three plans" table, add-ons list.

## 8. FAQ — `faq.tsx` (`#faq`)
9 questions, 4 shown, "Show all" for the rest.

## 9. Enquiry — `enquiry.tsx` (`#enquiry`)
Form: name, institute, WhatsApp number, city, students (optional), plan (optional), message (optional), plus a hidden honeypot. Posts to `/api/enquiry`, which validates and emails admin@webthism.com through Brevo transactional email (`BREVO_API_KEY`). If sending fails, the error offers the same details pre-filled on WhatsApp.

## 10. Footer — `site-footer.tsx`
White footer: brand blurb, links, contact, copyright.

---

## Waiting on assets / setup
- **Brevo sender**: admin@webthism.com must be a verified sender in Brevo, or `/api/enquiry` fails (users then see the WhatsApp fallback).
- **OG image**: `public/og-image.png` is still the restaurant version.
- **Legal pages**: `privacy` and `terms` still describe restaurant packages and terms, and need student data, WhatsApp and the enquiry form added.
