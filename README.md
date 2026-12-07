# Monika Singh: Portfolio

Personal portfolio site for Monika Singh, Senior Scrum Master & Agile Project Manager.
Built with [Astro](https://astro.build) (static output, zero JS by default), TypeScript (strict) and Tailwind CSS v4.

## Run it locally

You need **Node.js 22.12 or newer**.

```bash
npm install
```

```bash
npm run dev        # http://localhost:4321, reloads as you edit
```

Other commands:

| Command           | What it does                                           |
| :---------------- | :----------------------------------------------------- |
| `npm run build`   | Builds the production site into `dist/`                |
| `npm run preview` | Serves the built `dist/` locally to check before deploy |
| `npm run check`   | Type-checks all `.astro` and `.ts` files               |
| `npm run og`      | Regenerates `public/og-image.png` (see below)          |

## Files you need to add

| File | Where | Notes |
| :--- | :---- | :---- |
| Resume | `public/Monika_Singh_Resume.pdf` | The "Download resume" buttons appear automatically once this file exists (checked at build time), so the live site never links to a missing file. |
| Headshot | `public/images/monika.jpg` | ✅ Added: 640×800 (4:5), white background replaced with the brand gradient. To replace it, use a 4:5 portrait at least 640×800. Without it the site shows an "MS" monogram. The photo is picked up at **build time**, so restart `npm run dev` after changing it. |

## Editing content

Almost everything is plain Markdown or a small TypeScript data file. Edit, save, and the dev server updates.

### Case studies: `src/content/case-studies/*.md`

One file per case study. The file name becomes the URL (`partner-management.md` → `/case-studies/partner-management`).

```markdown
---
title: A Scrum turnaround for a six-developer team
summary: One or two sentences shown on cards and in search results (max 220 characters).
company: Green Byte Web
role: Team Lead & Scrum Master / Project Manager
period: Jul 2021 – Jul 2022        # optional
metrics:                            # optional, up to 4; the first one is shown on the card
  - value: '20%+'
    label: Velocity improvement
tags: [Scrum, Kanban]               # first 3 shown on the card
featured: true                      # featured studies appear on the home page (first 3 by order)
order: 4                            # sort order, lowest first
---

## Challenge
...
## Approach
...
## Outcome
...
```

### Experience: `src/content/experience/*.md`

One file per role, shown on `/experience` as a timeline.

```markdown
---
role: Web Operations Head & Senior Project Manager
company: Seahawk
location: Boston, MA
remote: true
start: 2022-11-01
end: present            # or a date like 2022-07-01
highlights:             # 2–4 bullets
  - ...
order: 1                # lowest appears first
---
```

The schemas for both collections live in `src/content.config.ts`. If a file is missing a field or has the wrong type, `npm run build` fails with a message naming the file and field.

### Everything else: `src/data/`

| File | Controls |
| :--- | :------- |
| `site.ts` | Name, title, value proposition, email, LinkedIn, location, the 7 impact metrics, nav links, and the "What I do" cards |
| `skills.ts` | Skill groups and tags on `/skills` |
| `credentials.ts` | Certifications (`status: 'earned'` or `'planned'`) and education |

### Open Graph image

`public/og-image.png` (1200×630) is the preview image shown when the site is shared on LinkedIn, Slack and similar. It was generated from `scripts/og-image.html`. To change it, edit that HTML file and run `npm run og`. This needs Playwright installed globally (`npm i -g playwright && npx playwright install chromium`). You can also replace the PNG with any 1200×630 image.

## Deploying to Spacefast

Spacefast builds Astro sites straight from GitHub. This site is fully static, so it needs no adapter or runtime configuration.

1. Sign in to Spacefast and connect your GitHub account.
2. Create a new site from the `monikasingh-sh/Monika-Singh` repository and pick the branch to deploy.
3. If Spacefast asks for build settings, use build command `npm run build`, output directory `dist`, and Node.js 22 or newer.
4. Deploy. Spacefast gives you a live URL, and every push to that branch redeploys.
5. Put the live URL (or your custom domain) into `SITE_URL` in `astro.config.mjs` and the `Sitemap:` line in `public/robots.txt`, then push.

## Deploying to Vercel (alternative)

The site is fully static, so it needs no Vercel adapter. `vercel.json` already sets the build command, trailing slashes and cache headers.

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project**, import the repository. It detects Astro automatically. Keep the defaults (build command `npm run build`, output directory `dist`).
3. Click **Deploy**.
4. **Set your real domain.** The canonical URLs, sitemap and Open Graph tags use `SITE_URL` in `astro.config.mjs`, which is currently `https://fractal-lake.space.fast` (the Spacefast URL). When you know your final URL (a custom domain or the `*.vercel.app` URL Vercel gives you), update it in two places and push:
   - `SITE_URL` in `astro.config.mjs`
   - the `Sitemap:` line in `public/robots.txt`

Every push to the main branch redeploys automatically. Other branches get preview URLs.

## Project structure

```
public/                    static files served as-is (fonts, favicon, og-image, robots.txt, resume, headshot)
scripts/                   OG image generator
src/
  components/              BaseHead (SEO), Header, Footer, Button, MetricCard, CaseStudyCard,
                           TimelineItem, SkillGroup, SectionHeading, ContactCTA, Headshot, ThemeToggle, ArrowIcon
  content/                 Markdown content collections (case-studies, experience)
  content.config.ts        typed schemas for the collections
  data/                    site facts, skills, credentials
  layouts/BaseLayout.astro page shell, theme bootstrap, scroll-reveal script
  lib/                     small helpers (sorting collections, date formatting)
  pages/                   routes: /, /case-studies, /case-studies/[slug], /experience, /skills, /contact, 404
  styles/global.css        Tailwind, design tokens (light/dark), fonts
```
