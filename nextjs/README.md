# Dotdrum: print studio website template for Next.js

A one-page site for a risograph studio or small press, as a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. It has a live price calculator with a job ticket, an editions shop, workshop dates, a press log and a contact form. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves exactly like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot at desktop and phone widths, and step by step through the menu, the calculator and the form.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

`next.config.mjs` sets `output: 'export'`, so the build is plain HTML, CSS and JS in `out/`: upload it to any static host (Netlify, Cloudflare Pages, GitHub Pages, S3) or deploy the project to Vercel. To add server features (a form handler, API routes), remove `output: 'export'` and deploy to a Node host or Vercel.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph, fonts preload, the motion switch |
| `app/page.tsx` | The page: sections in order |
| `components/sections/` | One component per section: `Nav`, `Press` (the opening), `Inks`, `Process`, `Studio`, `Editions`, `Workshops`, `Quote`, `Runs`, `Faq`, `Contact`, `Footer` |
| `components/ui/` | The interactive parts: `QuoteBuilder` (calculator and job ticket), `ContactForm`, `OffscreenSection` (pauses the opening's drums off screen); the phone menu is in `Nav.tsx` |
| `styles/tokens.css` | Colours, fonts, sizes: start here to restyle |
| `styles/sections/`, `styles/scenes/` | Each section's layout and its scroll animation |
| `lib/motion/` | The motion kit and the per-section scene measurements |

Text lives in the section components as plain JSX: edit it there. The calculator's rates are in `components/ui/QuoteBuilder.tsx`. To drop a section, remove it from `app/page.tsx` (and its menu links in `Nav`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome, Edge, Safari 26+) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. On a mouse or trackpad the wheel scrolls smoothly; touch scrolling is native.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into letters and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-primary`, `font-gabarito`, `font-rethink-sans`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (prices, workshop dates, rates, address and hours), the contact details and the Open Graph image (`data-8b-placeholder` marks them), and connect the form in `components/ui/ContactForm.tsx` (it checks the fields and shows a line, but sends nothing). Point the Order and Book a place links at your shop and booking pages. See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
