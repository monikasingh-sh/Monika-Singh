// Regenerate public/og-image.png: `node scripts/og-image.mjs`
// Uses the fonts installed in node_modules and Playwright's Chromium.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url);
// Playwright is resolved from the global install (it is not a project dependency).
const { chromium } = createRequire(import.meta.url)('playwright');
const font = (p) => readFileSync(fileURLToPath(new URL(`public/fonts/${p}`, root))).toString('base64');
const faces = `
@font-face{font-family:'Inter Variable';src:url(data:font/woff2;base64,${font('inter-latin-wght.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:'Source Serif 4 Variable';src:url(data:font/woff2;base64,${font('source-serif-4-latin-wght.woff2')}) format('woff2');font-weight:200 900}`;
const html = readFileSync(fileURLToPath(new URL('scripts/og-image.html', root)), 'utf8').replace('<style>', `<style>${faces}`);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: fileURLToPath(new URL('public/og-image.png', root)) });
await browser.close();
console.log('Wrote public/og-image.png');
