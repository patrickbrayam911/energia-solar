/**
 * Teste visual (Fase 5): 1440, 1024 e 375 px. Para cada largura, passa por todas as seções e
 *  - salva um print de cada uma em test-results/visual/<largura>/<seção>.png
 *  - falha se houver erro de JS, rolagem horizontal, imagem quebrada, camada placeholder
 *    ou se o simulador não mostrar o resultado padrão.
 * Uso: npm run build && npm run preview  →  npm run test:visual
 *      (outra porta: URL=http://localhost:4330/energia-solar/ npm run test:visual)
 */
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const BASE = process.env.URL ?? 'http://localhost:4321/energia-solar/';
const WIDTHS = [
  [1440, 900],
  [1024, 768],
  [375, 812],
];
const SECTIONS = ['inicio', 'como-funciona', 'beneficios', 'simulador', 'para-quem', 'contato'];
const problems = [];

const browser = await chromium.launch({ channel: 'chrome' });
for (const [width, height] of WIDTHS) {
  const dir = `test-results/visual/${width}`;
  await mkdir(dir, { recursive: true });
  const page = await browser.newPage({ viewport: { width, height } });
  const fail = (msg) => problems.push(`[${width}px] ${msg}`);
  page.on('pageerror', (e) => fail(`erro de JS: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && fail(`console: ${m.text()}`));
  page.on('requestfailed', (r) => fail(`requisição falhou: ${r.url()}`));

  await page.goto(BASE, { waitUntil: 'networkidle' });

  for (const id of SECTIONS) {
    await page.evaluate((id) => {
      const el = document.getElementById(id);
      scrollTo(0, el.getBoundingClientRect().top + scrollY);
    }, id);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${dir}/${id}.png` });
  }
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${dir}/rodape.png` });

  const report = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - innerWidth,
    broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
    missing: [...document.querySelectorAll('[data-missing]')].map((e) => e.getAttribute('data-missing')),
    monthly: document.querySelector('[data-out="monthly"]')?.textContent,
  }));
  if (report.overflow > 0) fail(`rolagem horizontal de ${report.overflow}px`);
  report.broken.forEach((src) => fail(`imagem quebrada: ${src}`));
  report.missing.forEach((m) => fail(`camada sem PNG (placeholder): ${m}`));
  if (report.monthly !== 'R$ 385') fail(`simulador mostra "${report.monthly}", esperado "R$ 385"`);

  console.log(`✓ ${width}px — ${SECTIONS.length + 1} prints em ${dir}/`);
  await page.close();
}
await browser.close();

if (problems.length) {
  console.error(`\n✗ ${problems.length} problema(s):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('\n✓ Sem erros de JS, rolagem horizontal, imagens quebradas ou placeholders.');
