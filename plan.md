# Webthism → Coaching Institutes: Redesign Plan

## Context
Webthism is moving from restaurants to **coaching institutes**. Every section of the current site talks about restaurants (Zomato commission, menus, food). The new site has to make a coaching owner feel "this guy gets my business". It does that by naming their real daily problems, showing the fix (website + WhatsApp admission assistant + fee reminders + parent login), and presenting it with real 3D, proof and clear pricing.

**Decisions made:**
- **3D:** one real WebGL hero scene (React Three Fiber, desktop only, lazy-loaded). Everything else uses CSS 3D (tilt, flip, perspective). Mobile and reduced-motion users get a static fallback.
- **Proof:** keep the existing 3 WhatsApp screenshots + 2 videos, framed as "what clients say about working with us". They are not labelled as coaching clients.
- **Pricing:** Starter Site ₹19,999 / Admission Booster ₹34,999 + ₹3,999/mo / Smart Institute ₹74,999 + ₹4,999/mo, plus the compare table, add-ons and FAQ from the user's pricing doc.
- **Look:** dark navy + gold.

**Approach:** rebuild the page on the existing skeleton rather than a blank repo. The plumbing already works: Lenis scroll, `Reveal`/`MaskReveal`/`Eyebrow`, cookie consent, analytics, the `/api/checklist-signup` route and the Cloudflare deploy. Every visible section is rewritten: copy, layout, palette and 3D.

## Pain points the copy will name (the "knows ball" layer)
1. A parent messages at 10–11 PM, nobody replies, and by morning they've joined the institute down the road.
2. Admission season (Mar–Jun) floods the phone, and leads get lost in WhatsApp chats and notebooks.
3. Chasing fees means awkward calls to parents every month and money stuck as "will pay next week".
4. Parents call all day asking about attendance, marks and timings, so staff time goes into phone calls.
5. Toppers and results only live on pamphlets and Instagram posts, with no permanent proof wall.
6. A worse institute shows up first on Google for "coaching near me".
7. Pamphlet and newspaper ad money is spent with no idea which one brought an admission.

## Tasks

### 0. Setup
- [x] Copy this plan to `plan.md` at repo root (the user asked for it there).
- [x] `npm i three @react-three/fiber` (+ `@types/three` dev). Skip `drei` unless a specific helper is needed.

### 1. Theme: navy + gold — `src/app/globals.css`, `layout.tsx`
- [x] Replace the `@theme` palette: `ink` (deep navy, ~#070b18), `surface` (~#0f1629), `cream` (warm off-white), `brand` gold (~#d4a843), `brand-bright` (~#f0c75e), `ember` swapped for a soft blue accent (~#5b8cff). **Keep the token names** so the existing classes (`bg-ink`, `text-cream/60`…) recolor without touching every file.
- [x] Update the `::selection` color, `themeColor` and the shadow rgba values that hardcode red/orange (grep `193,39,45` and `232,121,46`).
- [x] Metadata: title, description, keywords and OG/Twitter text for coaching institutes. Flag `og-image.png` for the user to replace.

### 2. Hero + 3D scene — `hero.tsx`, new `src/components/hero-scene.tsx`
- [x] Headline: "More admissions. Fewer unpaid fees. Less time on the phone." Subline: a website + a 24x7 WhatsApp assistant that answers parents and chases fees. CTAs: "Book a free 20-min call" → `#book`, "See what you're losing" → `#calculator`.
- [x] `hero-scene.tsx`: an R3F canvas with a **gold graduation cap** built from primitives (box board + cylinder + tassel), metallic material, a slow float/rotate, mouse parallax, and small glowing particles orbiting (the "leads"). No model files to download.
- [x] Load it with `next/dynamic({ ssr:false })` only when `min-width:768px` and not reduced-motion. Otherwise show a CSS/SVG gold-cap fallback with a gradient glow.
- [x] Marquee: JEE / NEET · Board Classes · Tuition Centres · Foundation · Spoken English · Govt Exam Prep · Computer Institutes.

### 3. Problem — `problem.tsx` + new pain grid
- [x] Pinned section: a big "11:47 PM" counter, then the words light up: "A parent messages about admission." / "Nobody replies." / "By morning, they've joined someone else." (reuses the current word-light logic).
- [x] Below it, a "Sound familiar?" grid of the 7 pain points as **CSS 3D flip cards**. The front shows the pain; hover or tap flips to the fix. Tap works on mobile.

### 4. Calculator — `calculator.tsx`
- [x] Reframe as "How many admissions are slipping away?" Inputs: enquiries per month (slider) and average yearly fee per student (slider).
- [x] Assumption stated on screen: "if even 3 in 10 enquiries go unanswered or forgotten". Outputs: students lost per year and ₹ lost per year, plus "Admission Booster pays for itself with ~N admission(s)".
- [x] Keep the `CountUp` spring and the slider styling, recolored.

### 5. Product demo (new) — `src/components/whatsapp-demo.tsx`
- [x] A CSS 3D-tilted phone mock with a scripted WhatsApp chat that plays when scrolled into view. A parent asks at 11:47 PM about fees and batches, and the assistant answers and collects name/class/phone. Then a "New lead" alert card and a fee reminder message animate in.
- [x] This is the "show, don't tell" moment for the WhatsApp assistant. Pure HTML/CSS + framer-motion.

### 6. How it works — `how-it-works.tsx`
- [x] Keep the pinned horizontal scroll. Four panels: **Get found** (site + Google profile) → **Catch every enquiry** (24x7 assistant + Google Sheet) → **Collect fees on time** (auto reminders) → **Keep parents in the loop** (parent login, absence and marks alerts). Add a CSS 3D tilt-on-cursor on each panel.

### 7. Proof — `testimonials.tsx`
- [x] Heading: "What clients say about working with us." Screenshots sit in a CSS 3D perspective fan that straightens on scroll (extends the current drift/rotate). The videos keep their framed cards.
- [x] Add a "Results wall" preview (a demo toppers grid, labelled "what your results page could look like") to show the product, not to claim results.

### 8. Pricing — `pricing.tsx`
- [x] 3 tiers with the exact names, prices and features from the pricing doc, and Admission Booster highlighted as most popular. Show setup price + monthly price. Keep the "+ N more" expander and the spotlight, and add a subtle 3D tilt.
- [x] Expandable **compare table** and an **add-ons** list. Payment-terms line: 50/50, no GST, 3-month minimum, 2 months free yearly.

### 9. FAQ — `faq.tsx`
- [x] Replace with the 9 FAQs from the pricing doc. Show 4, with "Show all".

### 10. Lead magnet, CTA, footer, nav, loader
- [x] `checklist.tsx`: retitle to "Admission Season Checklist" (the flow stays, posting to the same API route). **The user supplies the new PDF.**
- [x] `final-cta.tsx`: coaching copy. Keep the same Google Calendar booking link and embed.
- [x] `sticky-bar.tsx`: nav links Problem / Demo / Pricing / FAQ. `site-footer.tsx` and `loading-screen.tsx`: recolor and update copy.
- [x] `page.tsx`: insert `WhatsAppDemo` after the calculator curtain. Keep the curtain structure.

### 11. Cleanup + docs
- [x] Remove any restaurant-only strings left behind (grep: Zomato, Swiggy, menu, café, restaurant, food).
- [x] Update `workflow.md` with the new sections and palette.

## Not doing (say so if wanted)
- Fake coaching testimonials or invented stats.
- Separate pages for each plan, a blog, or a Hindi version (Hindi is a paid add-on for clients, not for this site).

## Files touched
`src/app/{globals.css,layout.tsx,page.tsx}`, every file in `src/components/*.tsx`, plus new `hero-scene.tsx` and `whatsapp-demo.tsx`. Reused as-is: `ui/reveal.tsx`, `ui/text-repel.tsx`, `smooth-scroll.tsx`, `analytics-scripts.tsx`, `cookie-consent-banner.tsx`, `lib/*`, `api/checklist-signup/route.ts`.

## Verification
- `npm run lint` and `npm run build` pass (type errors and SSR issues with three.js would show up here).
- Grep finds no restaurant strings left.
- Code checks: the hero canvas only mounts behind the `md` + no-reduced-motion check, and the flip cards work on tap.
- The user reviews visually with `npm run dev` on desktop and phone, then `npm run preview` before deploying. (Per memory: no Chrome browser checks from me.)

## Still open (needs you)
- [ ] New `public/og-image.png`
- [ ] Update `privacy` and `terms` pages for coaching (packages, payment terms, student data, WhatsApp)
- [ ] Visual review: `npm run dev` on desktop + phone

## Round 2 (white theme, enquiry form, de-templating)
- [x] White theme: white / surface / navy ink / gold. Film grain, glow blobs and glass removed
- [x] Archivo as the single typeface (dropped Manrope, Inter, Instrument Serif)
- [x] Removed section eyebrows, italic accent words, pill badge, gradient text, marquee, letter-repel and cursor spotlights
- [x] Pain points: flip-card grid → two-column ledger
- [x] Google Calendar booking removed → enquiry form (`enquiry.tsx` + `/api/enquiry`)
- [x] Calculator removed. Hero's second button now goes to the WhatsApp demo
- [x] Admission season checklist removed (banner, email modal, `/api/checklist-signup`)
- [ ] Verify admin@webthism.com as a Brevo sender, then send a test enquiry
