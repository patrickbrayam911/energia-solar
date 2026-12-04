// Prints da página em vários pontos do scroll (uso: node scripts/screenshot.mjs <prefixo> <largura> <altura> <no-preference|reduce> <frações de tela...>)
// Requer o dev server rodando (npm run dev) e o Google Chrome. Outra URL: URL=http://localhost:4330/energia-solar/ node scripts/screenshot.mjs …
import { chromium } from 'playwright-core';
const [,, out, w = '1440', h = '900', reduce = 'no-preference', ...fracs] = process.argv;
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, reducedMotion: reduce });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.goto(process.env.URL ?? 'http://localhost:4321/energia-solar/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1800);
for (const f of fracs.length ? fracs : ['0']) {
  await page.evaluate((y) => window.scrollTo(0, y * innerHeight), +f);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}-${w}-${f}.png` });
}
const day = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--day'));
console.log('errors:', errors.length ? errors : 'none', '| --day at end:', day);
await browser.close();
