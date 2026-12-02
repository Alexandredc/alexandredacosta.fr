# alexandredacosta.fr

Personal site of Alexandre Da Costa, Senior Engineering Manager & Principal Engineer.

Static site built with [Astro](https://astro.build): pages are rendered at build time, no framework runs in the browser. Deployed on Vercel.

## Commands

| Command           | Action                                                         |
| ----------------- | -------------------------------------------------------------- |
| `npm install`     | Install dependencies (Node ≥ 22.23)                            |
| `npm run dev`     | Dev server on `http://localhost:4321`                          |
| `npm run build`   | Build the static site into `dist/`                             |
| `npm run preview` | Serve `dist/` locally                                          |
| `npm run check`   | Type-check `.astro` and `.ts` files                            |
| `npm test`        | Unit tests, plus checks on `dist/` (run `npm run build` first) |
| `npm run format`  | Format with Prettier                                           |

## Structure

```
src/
├── i18n/ui.ts          # every string, in `en` and `fr`, and the external links
├── layouts/Base.astro  # <head>: SEO, Open Graph, JSON-LD, hreflang, theme, Google Analytics
├── components/         # one component per section (Header, Hero, Roles, Situation, Projects, Contact, Footer)
├── pages/              # `/` (English, default) and `/fr/`
├── scripts/            # client script: theme toggle, spotlight, counters, scroll reveal, touch flip
├── styles/             # design tokens (both themes) and shared styles
└── assets/             # fonts and images processed by Astro (hashed, cached for a year)
public/                 # files served as-is: favicon, Open Graph image, Weavenn logos, robots.txt
tests/                  # node:test suites (dictionary, motion helpers, built pages)
```

## Notes

- **Languages**: English at `/`, French at `/fr/`. Each language is a real pre-rendered page with its own `canonical`, `hreflang` alternates and sitemap entry. Add a string in both dictionaries of `src/i18n/ui.ts`: a test fails when the keys differ.
- **Theme**: dark by default, the visitor's choice is stored in `localStorage('theme')` and applied by an inline script in `<head>` before the first paint.
- **Analytics**: Google Analytics 4 (`G-K0JHTS4FW6`). Commands are queued immediately; `gtag.js` loads once the page is idle, so it never delays rendering.
- **Motion**: every animation has a `prefers-reduced-motion: reduce` fallback. The hero entrance starts at `opacity: 0.01` and the light sweep on "Lead. Build. Scale." has its offsets built into the keyframes: both keep the hero text as the Largest Contentful Paint at first render (see comments in the code).
- **Open Graph images**: `public/og-image.jpg` (English) and `public/og-image-fr.jpg` are 1200×630 captures of the dark hero. Regenerate them when the hero changes.
- **Fonts**: the files in `src/assets/fonts/` are subsets of the design kit's fonts (Latin only, used weights only). Re-run `scripts/subset-fonts.py` when the site uses new characters or weights; its docstring explains how.
