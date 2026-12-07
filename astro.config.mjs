// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Change this to your real domain once the site is live (Spacefast, Vercel or a custom domain).
export const SITE_URL = 'https://fractal-lake.space.fast';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  // Folder-style output (about/index.html) works on any static host.
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: { plugins: [tailwindcss()] },
});
