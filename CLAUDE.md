# CLAUDE.md

Portfolio site for Monika Singh (Senior Scrum Master / Agile PM). Astro 7, static output, TypeScript strict, Tailwind CSS v4. Deploys to any static host (Spacefast or Vercel); build output is folder-style (`page/index.html`), and canonical URLs end in `/`.

## Commands

- `npm run dev`: dev server on http://localhost:4321
- `npm run build`: production build to `dist/`. **Run after every change and fix all errors.**
- `npm run check`: `astro check` type-checking. Must report 0 errors, 0 warnings.
- `npm run preview`: serve `dist/`
- `npm run og`: regenerate `public/og-image.png` from `scripts/og-image.html` (needs global Playwright)

## Content rules (important)

- Copy is **first person**, warm and a little playful ("Hey, I'm Monika 👋", "Proof, not promises"), but still professional for recruiters. Short sentences, active voice, no buzzword soup. Use **only facts already on the site** or supplied by Monika. **Never invent numbers, clients, dates or outcomes.**
- **Never publish her phone number.** Contact is email (`monikasb910@gmail.com`) and LinkedIn only.
- Certifications not yet earned (PMP, CSM, PMI-ACP) must stay labeled "In progress / planned".
- Case studies follow `## Challenge` → `## Approach` → `## Outcome`.

## Where things live

- Case studies: `src/content/case-studies/*.md`. Experience: `src/content/experience/*.md`. Schemas: `src/content.config.ts` (Zod from `astro/zod`, `glob` loader). Sorting helpers: `src/lib/content.ts`.
- Site facts, metrics, nav, services: `src/data/site.ts`. Skills: `src/data/skills.ts`. Certs/education: `src/data/credentials.ts`.
- SEO (title, meta, canonical, OG/Twitter, JSON-LD `Person`): `src/components/BaseHead.astro`. Pass `title`/`description` to `BaseLayout`. The home page uses the default title "Monika Singh — Senior Scrum Master & Agile Project Manager".
- Domain: `SITE_URL` in `astro.config.mjs` plus the `Sitemap:` line in `public/robots.txt`. Keep them in sync.

## Conventions

- **Zero JS by default.** The only client scripts are the theme bootstrap (inline in `BaseLayout`), the theme toggle, the mobile menu, the cursor ring (`Cursor.astro`) and the scroll-reveal observer (which also counts up `[data-count]` numbers and toggles the scroll light/dark switch). Don't add frameworks or islands for static content.
- **Styling:** Tailwind utilities with the semantic color tokens defined in `src/styles/global.css` (`bg-bg`, `bg-surface`, `bg-subtle`, `text-ink`, `text-muted`, `border-line`, `text-accent`, `bg-accent-soft`, `text-on-accent`). Supporting colors `indigo`, `violet`, `amber`, `rose`, `sky` exist as tokens too (use `/10` for soft tints). Don't hard-code hex colors in components; light/dark values come from the CSS variables. Dark mode is the `.dark` class on `<html>`. Sections marked `data-scheme-flip` switch the page to the opposite theme while they cross the middle of the screen (`.scheme-flip` on `<html>`, added by the scroll observer; the palette cross-fades via `@property`-registered color tokens). `dark:` follows what is on screen; use `theme-dark:` only for things tied to the visitor's chosen theme (the toggle icon). Keep flipped sections full-height bands (`py-20 md:py-28`). The exceptions are the always-dark panels (ContactCTA, the Footer, the highlighted metric card, the monogram), which use fixed `teal-700 → indigo-700 → violet-700` with white text in both themes.
- **Color tones:** cards, metrics, timeline items and skill groups take a `tone` prop. Pick it with `toneAt(i)` from `src/lib/tones.ts` so neighbors differ. Add new tone classes there, written out in full so Tailwind finds them. Gradient text is the `text-gradient` utility.
- **Cursor:** the gradient arrow and the sparkle over clickable things are CSS `cursor: url(data:…)` SVGs in `global.css` (mouse only). `Cursor.astro` adds a trailing ring that grows over links. It's hidden on touch devices and under reduced motion.
- **Type:** `font-serif` (Source Serif 4) for headings and big numbers; `font-sans` (Inter) for body. Both are self-hosted Latin subsets in `public/fonts` and preloaded.
- **Layout helpers:** `container-page` for page width, `eyebrow` for small uppercase labels, `prose-body` for rendered Markdown.
- **Motion:** add `data-reveal` (or `="left"`, `="right"`, `="scale"`) for a reveal, staggered with `style="--reveal-delay: 100ms"`. The reading-progress bar, header shadow, `parallax-slow`/`parallax-fast` blobs and the timeline `rail-fill` use CSS scroll timelines (no JS, skipped where unsupported). All motion is disabled under `prefers-reduced-motion`, and content stays visible without JS.
- **Accessibility:** one `h1` per page, no skipped heading levels, visible focus (global `:focus-visible`), `aria-current` on active nav, `sr-only` "(opens in a new tab)" on external links, metric groups use `<dl>` (MetricCard renders `dt`/`dd`, so wrap it in a `<dl>`).
- **Optional files:** resume buttons render only if `public/Monika_Singh_Resume.pdf` exists (`hasResume` in `src/lib/assets.ts`); the headshot falls back to a monogram if `public/images/monika.jpg` is missing. Gate any new resume link with `hasResume`.
- **Button:** `Button.astro` takes `variant` (`primary`/`secondary`/`ghost`) and `size`. To hide one responsively, wrap it in an element; don't pass `hidden` (it conflicts with `inline-flex`).
- Target Lighthouse 95+ in all categories. Check after visual changes.
