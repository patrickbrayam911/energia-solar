import type { SceneConfig } from '../motion/types';

/** Cena 02 — Manhã. Pin + scroll horizontal em 4 passos só no desktop. */
export const howItWorks: SceneConfig = {
  id: 'como-funciona',
  folder: '02-como-funciona',
  height: '320svh',
  pin: 'desktop',
  intensity: 0.12,
  layers: [
    {
      kind: 'image',
      id: 'hills',
      image: 'hills-morning',
      placeholder: 'hills',
      aspect: '21/6',
      depth: -0.3,
      // Até a versão própria ser regerada: colinas do hero, mais claras (luz da manhã).
      fallback: { folder: '01-hero', image: 'hills', filter: 'saturate(1.15) brightness(1.12) hue-rotate(6deg)' },
      class: 'layer-bleed bottom-0 [--sink:62%] max-lg:[--sink:55%]',
    },
    { kind: 'content', id: 'content', depth: 0 },
  ],
};

/** Ilustração de cada passo (mesma ordem de site.howItWorks.steps). */
export const stepImages = ['panel', 'inverter', 'home-interior', 'grid'] as const;
