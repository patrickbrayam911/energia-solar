import { ScrollTrigger, type MotionConditions } from './gsap';
import { parallax } from './effects/parallax';
import { rise, riseStatic } from './effects/rise';

export interface SceneContext {
  el: HTMLElement;
  conditions: MotionConditions;
  pinned: boolean;
  intensity: number;
}

type SceneInit = (ctx: SceneContext) => void;

const custom = new Map<string, SceneInit>();

/** Animações específicas de uma cena (além das camadas genéricas). */
export function registerScene(id: string, init: SceneInit) {
  custom.set(id, init);
}

function initScene(el: HTMLElement, conditions: MotionConditions) {
  const pinned = el.hasAttribute('data-pin');
  const base = Number(el.dataset.intensity ?? 0.2);
  const intensity = conditions.mobile ? base * 0.6 : base;
  const ctx: SceneContext = { el, conditions, pinned, intensity };

  el.querySelectorAll<HTMLElement>('[data-layer]').forEach((layer) => {
    if (layer.offsetParent === null) return; // camada oculta (ex.: mobile:false)
    const effect = layer.dataset.effect;
    if (conditions.reduce) {
      if (effect === 'rise') riseStatic(layer);
      return; // sem parallax com reduced-motion
    }
    if (effect === 'parallax') {
      parallax(layer, { trigger: el, depth: Number(layer.dataset.depth), intensity, pinned });
    } else if (effect === 'rise') {
      rise(layer, { trigger: el });
    }
  });

  custom.get(el.dataset.scene ?? '')?.(ctx);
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
