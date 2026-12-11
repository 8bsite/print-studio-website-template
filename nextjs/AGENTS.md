# AGENTS.md: print studio website (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for a print studio or small press, with a price calculator, shop and workshop dates. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. No JavaScript libraries: the scroll motion is CSS scroll-driven animations plus the small motion kit in `lib/motion/`.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint, only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The interactive parts and their hooks:
  - `components/sections/Nav.tsx` (client component): `.nav__toggle`, `.nav__close`, `#menu`; it sets `data-hidden` and `data-scrolled` on the header.
  - `components/ui/OffscreenSection.tsx`: the opening section, marked `data-offscreen` while off screen so the drums pause.
  - `components/ui/QuoteBuilder.tsx`: the form and the job ticket; reads `data-setup`, `data-passes`, `data-rate`, `data-factor`, `data-label`, `data-days-small`, `data-days-mid`, `data-days-large` and fills the `data-out` lines and the `data-quote-mail` link.
  - `components/ui/ContactForm.tsx`: the form and its `data-sent` thank-you line.
- Selectors the scene scripts use (`lib/motion/scenes.js`): `.press__art` `.lane` `.press__band` `.press__panel` `.drum` (opening, as many lanes as bands); `.process__window` `.process__track`; `.workshops__lane` `.workshops__carriage` `.session` (the script sets `data-waiting` on each); `.contact__lanes` `.lane` `.drum`.
- `style={{ '--len': '9' }}` = characters in that display line, spaces included: `Two inks,` is 9, `ten thousand dots.` is 18, `dotdrum` is 7.
- The drums, lanes, halftone trails, the colour chart and the sample sheet are HTML and CSS (gradients and masks), not images: recolour them through the tokens.
- The quote calculator's rates are data attributes in `components/ui/QuoteBuilder.tsx` (the option lists at the top, and `data-setup` on the form); change them there, and the currency in the two `Intl.NumberFormat` lines.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #11138d (ultramarine: the blue bands and the text on paper white), `--color-2` #ed008e (fluorescent pink: drums, halftone trails, buttons, the studio and questions bands), `--color-3` #f3f3fa (paper white bands, and the text on blue), `--color-4` #07061f (near-black: text on pink, button labels, secondary text on paper white); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, form, phone) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Order links under each of the eight editions (`components/sections/Editions.tsx`): now mailto:shop@dotdrum.example with the edition in the subject; owner's target: your shop or checkout URL for each edition (or keep the email with your real address).
- Book a place links under each of the five workshops (`components/sections/Workshops.tsx`): now mailto:hello@dotdrum.example with the workshop in the subject; owner's target: your booking or ticketing URL for each session (or keep the email with your real address).
- The Send this ticket button in the quote section: now a mailto: address (`ADDRESS` and `SUBJECT` at the top of `components/ui/QuoteBuilder.tsx`; the job lines are added to it); owner's target: your real email address, or your own quote or order form.
- The form in `#quote` is a live price calculator, not a contact form. Keep it; the rates live in `QuoteBuilder.tsx`. If you change the default job, change `INITIAL` there too.
- The form in `#contact` (`components/ui/ContactForm.tsx`, fields `name`, `email`, `message`) sends nothing: it only clears itself and shows the thank-you line. Read `onSubmit` before you connect a service. Formspree: post `new FormData(form)` to `https://formspree.io/f/<id>` first. Or delete the form.
- The name Dotdrum (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (13, Unsplash: opening 1, studio 3, editions 8, workshops 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Edition prices and formats: Soft Machines £9 (zine, 32 pp, A5), Pink Weather £14 (12 postcards), Quiet Pages £6 (booklet, 24 pp, A6), Overprint Almanac £22 (book, 96 pp, A5), Fold Here £5 (zine, 16 pp, A6), Night Buses £30 (3 × A3 posters), Back Issues £12 (magazine, 64 pp, A4), Spine Index £45 (box of ten zines); "when a run sells out, it stays sold out" (editions).
- Workshop dates, durations, prices and places: Thu 15 Oct (3 hours, £65, 2 places left), Sat 24 Oct (6 hours, £120, 4 left), Wed 4 Nov (3 hours, £70, 6 left), Sat 14 Nov (4 hours, £85, 3 left), Thu 26 Nov (3 hours, £70, 5 left), with 2026 dates in the datetime attributes; "evening sessions for six people at a time" (workshops; note the Saturday sessions are daytime).
- Print rates and the claim "These are our real rates; the quote we send back will match" (quote): per-copy rates A6 £0.09, A5 £0.15, A4 £0.24, A3 £0.40, factors for two inks (×1.7), paper (×1.15, ×1.6) and double-sided (×1.85), setup £18 per ink, the default ticket £118 / £0.59 a copy, turnaround 2, 3 or 5 working days by run size; prices in GBP.
- Run sizes: 30 to 3,000 copies (opening facts, the quote copies field, FAQ "smallest and largest runs") and "runs from 30 copies, workshops every month" (meta description).
- Turnaround and timings: ready "the next working day" (process, Dry, trim, fold), "two working days after you approve the proof", large runs up to five (FAQ), masters "30 seconds each", "ten minutes to dry" (process) and "dries for a minute" (opening note), "two hundred A3 posters take about forty minutes" (process).
- Machines and specs: up to 130 sheets a minute, A3 at most, a guillotine cutting a 500-sheet stack within half a millimetre, saddle-stitching up to 64 pages, a drying rack with eighty shelves (studio, process); papers Recycled 90 g, Uncoated 120 g, Card 300 g (quote) and uncoated 70 to 300 g (FAQ).
- Materials and service: soy-based inks, recycled stock as standard, packed flat in recycled card, every overlap proofed before the run, the ink names Medium Blue and Fluorescent Pink (opening, inks, process, FAQ).
- People and history: Ines and Tom who run the studio from a former bicycle workshop, "one secondhand duplicator", "six years on" (opening, studio).
- Clients and jobs in the press log: Low Tide Records, Hollow Oak Poetry Night, Gallery Seven, Northern Soup, The Cycling Kitchen, Small Hours Collective, with copies and inks (runs); "artists, bands, galleries" (opening); "the largest we have printed is 3,000 flyers" and the offset printer referral (FAQ).
- Place, hours and delivery: the address Unit 4, Inkwell Yard Works, Sheffield S0 0AA and the street "off Inkwell Yard" (studio, contact, footer), Sheffield (opening facts, footer), "collect in Sheffield or post anywhere in the UK" (opening), open Tuesday to Friday 10-6, Saturday 11-4 (contact).
- Service: "We answer within a working day" (the contact form's thank-you line).
- Copyright "© 2026 Dotdrum Press · Printed in two inks in Sheffield" (footer).

## Known limits
- Without JavaScript the phone menu button cannot open the overlay and the job ticket shows its default job only; the links stay reachable in the opening section and the footer.
- Without scroll-driven animation support (Firefox today) the page shows its finished layout: the drums sit in their print, the plates in register, the process stations as a plain list beside the printed sheet; only the opening load-in and the drums' gentle bob still play. With reduced motion on, nothing moves.
- The editions rack and the contact foot move exactly four lanes each through CSS :nth-of-type rules; a fifth lane would stay still unless those rules get a fifth entry.
- On screens shorter than 640 px the first screen grows past the viewport and the print starts later; the process stage needs about 600 px of height on phones, below that the sheet shrinks.
- The template has its own `.grid` class. `app/globals.css` carries `@source not inline("grid")` so Tailwind does not generate its own `.grid`, which would beat the template's phone rules. Keep that line.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Dotdrum left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` #11138d, `secondary` #ed008e, `neutral` #f3f3fa, `tertiary` #07061f. Fonts: `font-gabarito`, `font-rethink-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__dot`, `.m-icon-btn__name`);
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
