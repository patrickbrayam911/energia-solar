/**
 * Gera public/og-image.jpg (1200×630, print do Hero) e public/apple-touch-icon.png (180×180, do favicon).
 * Uso: npm run build && npm run preview → node scripts/og-image.mjs  (outra porta: URL=http://localhost:4330/energia-solar/)
 */
import { chromium } from 'playwright-core';
import { readFile } from 'node:fs/promises';

const BASE = process.env.URL ?? 'http://localhost:4321/energia-solar/';
const browser = await chromium.launch({ channel: 'chrome' });

const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.emulateMedia({ reducedMotion: 'reduce' }); // sem animação de entrada: texto já no lugar
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({ content: 'astro-dev-toolbar,[data-missing-assets]{display:none!important}' });
await page.waitForTimeout(800);
await page.screenshot({ path: 'public/og-image.jpg', type: 'jpeg', quality: 85 });

const svg = await readFile('public/favicon.svg', 'utf8');
const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
await icon.setContent(
  `<body style="margin:0;display:grid;place-items:center;width:180px;height:180px;background:#0B1A33">
     <div style="width:132px;height:132px">${svg.replace('<svg', '<svg width="132" height="132"')}</div></body>`,
);
await icon.screenshot({ path: 'public/apple-touch-icon.png' });

await browser.close();
console.log('✓ public/og-image.jpg · public/apple-touch-icon.png');
