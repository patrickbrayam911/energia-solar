/**
 * Grava docs/screenshots/scroll.gif: a página inteira rolando, do amanhecer à noite.
 * Quadro a quadro (rolagem em passos iguais + print), montado com ffmpeg (paleta otimizada).
 * Uso: node scripts/record-gif.mjs   (outro endereço: URL=http://localhost:4321/energia-solar/)
 * Requer ffmpeg no PATH.
 */
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = process.env.URL ?? 'https://patrickbrayam911.github.io/energia-solar/';
const OUT = 'docs/screenshots/scroll.gif';
const [W, H] = [1280, 720];
const FPS = 15;
const SCROLL_FRAMES = 190; // ~13 s de rolagem
const HOLD = { start: 18, end: 22 }; // quadros parados no começo e no fim

const dir = await mkdtemp(join(tmpdir(), 'lumen-gif-'));
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(2500); // animação de entrada do Hero

// Pré-carrega as imagens lazy: rola até o fim e volta.
const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
for (let y = 0; y <= max; y += H) {
  await page.evaluate((y) => scrollTo(0, y), y);
  await page.waitForTimeout(120);
}
await page.evaluate(() => scrollTo(0, 0));
await page.waitForTimeout(2500);

// Termina no fim do pin do CTA (casa acesa à noite), antes do FAQ e do rodapé.
const end = await page.evaluate(() => {
  const pin = document.querySelector('#contato .scene-pin');
  return Math.round(pin.getBoundingClientRect().bottom + scrollY - innerHeight * 1.3);
});

let n = 0;
const shot = () => page.screenshot({ path: join(dir, `f${String(n++).padStart(4, '0')}.png`) });
for (let i = 0; i < HOLD.start; i++) await shot();
for (let i = 1; i <= SCROLL_FRAMES; i++) {
  const t = i / SCROLL_FRAMES;
  const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2; // começa e termina devagar
  await page.evaluate((y) => scrollTo(0, y), Math.round(eased * end));
  await page.waitForTimeout(70); // deixa o GSAP (scrub) acompanhar
  await shot();
}
await page.waitForTimeout(800);
for (let i = 0; i < HOLD.end; i++) await shot();
await browser.close();

const filter = `fps=${FPS},scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`;
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(dir, 'f%04d.png'), '-vf', filter, '-loop', '0', OUT]);
await rm(dir, { recursive: true });
console.log(`✓ ${OUT} (${n} quadros)`);
