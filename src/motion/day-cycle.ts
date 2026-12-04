import { ScrollTrigger } from './gsap';

/**
 * Calcula a hora do dia (0 → 1) conforme o scroll, faz o crossfade das camadas do céu
 * e escreve --day no :root. Cada seção tem a "hora" em que começa;
 * entre duas seções o valor é interpolado → o céu muda de cor sem saltos.
 * Não é movimento, então funciona também com prefers-reduced-motion.
 */
const STOPS: [sectionId: string, day: number][] = [
  ['inicio', 0],
  ['como-funciona', 0.25],
  ['beneficios', 0.5],
  ['simulador', 0.72],
  ['para-quem', 0.8],
  ['contato', 0.86],
];

/** Ponto de leitura: 40% da altura da tela. */
const PROBE = 0.4;

export function startDayCycle() {
  const root = document.documentElement;
  // Camadas do céu (Base.astro): cada uma com a hora em que fica 100% visível.
  const layers = [...document.querySelectorAll<HTMLElement>('.sky > [data-day]')].map((el) => ({
    el,
    at: Number(el.dataset.day),
  }));
  let points: { y: number; day: number }[] = [];
  let last = -1;
  let lastRounded = '';

  /**
   * Crossfade: a camada k aparece entre a hora da anterior e a sua.
   * Só ficam visíveis a camada opaca de cima e a que está surgindo sobre ela
   * (as cobertas saem da composição: menos trabalho por frame).
   */
  const paintSky = (day: number) => {
    const opacity = layers.map(({ at }, k) =>
      k === 0 ? 1 : Math.min(1, Math.max(0, (day - layers[k - 1]!.at) / (at - layers[k - 1]!.at))),
    );
    const top = opacity.lastIndexOf(1);
    layers.forEach(({ el }, k) => {
      const visible = k === top || (k === top + 1 && opacity[k]! > 0);
      el.style.visibility = visible ? 'visible' : 'hidden';
      if (visible) el.style.opacity = opacity[k]!.toFixed(3);
    });
  };

  const measure = () => {
    const probe = window.innerHeight * PROBE;
    points = STOPS.flatMap(([id, day]) => {
      const el = document.getElementById(id);
      return el ? [{ y: el.getBoundingClientRect().top + window.scrollY, day }] : [];
    });
    // Fim da página = noite completa.
    points.push({ y: ScrollTrigger.maxScroll(window) + probe, day: 1 });
  };

  const update = () => {
    const y = window.scrollY + window.innerHeight * PROBE;
    let day = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i]!;
      const b = points[i + 1]!;
      if (y >= a.y) day = a.day + (b.day - a.day) * Math.min(1, (y - a.y) / Math.max(1, b.y - a.y));
    }
    if (Math.abs(day - last) > 0.0005) {
      last = day;
      paintSky(day);
      // Variável no :root força recálculo de estilo da página toda: só a cada 0,01.
      const rounded = day.toFixed(2);
      if (rounded !== lastRounded) {
        lastRounded = rounded;
        root.style.setProperty('--day', rounded);
      }
    }
  };

  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: update,
    onRefresh: () => {
      measure();
      update();
    },
  });
}
