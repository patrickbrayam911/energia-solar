import { gsap, ScrollTrigger, type MotionConditions } from './gsap';
import { parallax } from './effects/parallax';
import { rise, riseStatic } from './effects/rise';
import { splitReveal } from './effects/splitReveal';

export interface SceneContext {
  /** A <section> da cena. */
  el: HTMLElement;
  /** O trecho que dirige a cena (.scene-pin): use como trigger dos ScrollTriggers. */
  pin: HTMLElement;
  conditions: MotionConditions;
  /** Palco sticky ativo neste breakpoint. */
  pinned: boolean;
  intensity: number;
}

/** Pode devolver uma limpeza (listeners) — roda quando o gsap.matchMedia reverte. */
type SceneInit = (ctx: SceneContext) => void | (() => void);

const custom = new Map<string, SceneInit>();

/** Animações específicas de uma cena (além das camadas genéricas). */
export function registerScene(id: string, init: SceneInit) {
  custom.set(id, init);
}

const supportsViewTimeline = () => CSS.supports('animation-timeline: view()');

/** Trecho do scroll em que a cena "acontece": o pin inteiro, ou enquanto cruza a tela. */
export function sceneRange(el: HTMLElement, pinned: boolean) {
  return pinned
    ? { trigger: el, start: 'top top', end: 'bottom bottom' }
    : { trigger: el, start: 'top 80%', end: 'bottom 60%' };
}

function initScene(el: HTMLElement, conditions: MotionConditions): void | (() => void) {
  const pin = el.dataset.pin;
  const pinned = pin === 'all' || (pin === 'desktop' && conditions.desktop);
  const base = Number(el.dataset.intensity ?? 0.2);
  const intensity = conditions.mobile ? base * 0.6 : base;
  const pinEl = el.querySelector<HTMLElement>(':scope > .scene-pin') ?? el;
  const ctx: SceneContext = { el, pin: pinEl, conditions, pinned, intensity };

  el.querySelectorAll<HTMLElement>('[data-layer]').forEach((layer) => {
    if (layer.offsetParent === null) return; // camada oculta (ex.: mobile:false)
    const effect = layer.dataset.effect;
    const depth = Number(layer.dataset.depth);

    if (effect === 'fade-in') {
      // Opacidade não é movimento: vale também com reduced-motion.
      gsap.fromTo(layer, { autoAlpha: 0 }, { autoAlpha: 1, ease: 'none', scrollTrigger: { ...sceneRange(pinEl, pinned), scrub: true } });
      return;
    }
    if (conditions.reduce) {
      if (effect === 'rise' || effect === 'set') riseStatic(layer);
      return; // sem parallax com reduced-motion
    }
    if (effect === 'parallax' || (effect === 'parallax-css' && !supportsViewTimeline())) {
      parallax(layer, { trigger: pinEl, depth, intensity, pinned });
    } else if (effect === 'rise' || effect === 'set') {
      rise(layer, { trigger: pinEl, direction: effect });
    }
  });

  // Títulos de seção: palavra por palavra ao entrar na tela.
  el.querySelectorAll<HTMLElement>('[data-reveal="scroll"]').forEach((title) => {
    if (conditions.reduce) gsap.set(title, { autoAlpha: 1 });
    else splitReveal(title, { on: 'scroll' });
  });

  // Cena com pin: ao sair da tela, a paisagem se dissolve no céu global (sem corte reto).
  const stage = pinEl.querySelector<HTMLElement>(':scope > .scene-stage');
  if (pinned && stage && el.dataset.exitFade !== 'off') {
    gsap.to(stage, {
      autoAlpha: 0,
      ease: 'none',
      scrollTrigger: { trigger: pinEl, start: 'bottom 125%', end: 'bottom 55%', scrub: true },
    });
  }

  return custom.get(el.dataset.scene ?? '')?.(ctx);
}

/**
 * Inicia as cenas só quando chegam perto da tela (IntersectionObserver).
 * Tudo é criado dentro do contexto do gsap.matchMedia → revertido ao mudar de breakpoint.
 */
export function startScenes(context: gsap.Context, conditions: MotionConditions) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        context.add(() => initScene(entry.target as HTMLElement, conditions));
      }
      ScrollTrigger.sort();
    },
    { rootMargin: '50% 0px' },
  );

  document.querySelectorAll<HTMLElement>('[data-scene]').forEach((el) => io.observe(el));
  return () => io.disconnect();
}
