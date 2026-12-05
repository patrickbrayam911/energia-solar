import type { SceneConfig } from '../motion/types';

const darkGrass = { filter: 'brightness(0.32) saturate(0.6) hue-rotate(-12deg)' };
const houseClass =
  'right-[4%] bottom-[8%] w-[min(64vw,330px)] lg:right-[12%] lg:bottom-[12%] lg:w-[min(30vw,460px)]';

/**
 * Cena 06 — Pôr do sol → noite. Espelho do hero: o sol se põe, as estrelas surgem
 * e as janelas da casa acendem (versão "apagada" por filtro + versão acesa em fade-in).
 */
export const finalCta: SceneConfig = {
  id: 'contato',
  folder: '06-cta-por-do-sol',
  height: '180svh',
  pin: 'all',
  intensity: 0.16,
  layers: [
    { kind: 'css', id: 'stars', css: 'stars', depth: -0.9, effect: 'fade-in', class: 'inset-0' },
    {
      kind: 'css',
      id: 'sun',
      css: 'sun-dusk',
      depth: -0.8,
      effect: 'set',
      class: 'left-[60%] top-[40%] w-[clamp(100px,20vmin,240px)] aspect-square -translate-x-1/2 max-lg:left-[72%] max-lg:top-[74%]',
    },
    {
      kind: 'image',
      id: 'mountains',
      image: 'mountains-dusk',
      placeholder: 'mountains',
      aspect: '2/1',
      depth: -0.6,
      class: 'layer-bleed bottom-0 [--sink:42%]',
    },
    {
      kind: 'image',
      id: 'hills',
      image: 'hills-dusk',
      placeholder: 'hills',
      aspect: '21/10',
      depth: -0.3,
      class: 'layer-bleed bottom-0 [--sink:38%]',
    },
    { kind: 'content', id: 'content', depth: 0 },
    {
      kind: 'image',
      id: 'house-off',
      image: 'house-night',
      placeholder: 'house',
      aspect: '3/2',
      depth: 0.2,
      effect: 'none',
      filter: 'brightness(0.55) saturate(0.55)',
      sizes: '(min-width: 1024px) 30vw, 64vw',
      class: houseClass,
    },
    {
      kind: 'image',
      id: 'house-lit',
      image: 'house-night',
      placeholder: 'house',
      aspect: '3/2',
      depth: 0.2,
      effect: 'fade-in',
      sizes: '(min-width: 1024px) 30vw, 64vw',
      class: houseClass,
    },
    {
      kind: 'image',
      id: 'fg-left',
      image: 'foreground-dusk',
      placeholder: 'foliage',
      aspect: '4/3',
      depth: 0.5,
      mobile: false,
      sizes: '22vw',
      fallback: { folder: '01-hero', image: 'foreground-left', ...darkGrass },
      class: '-left-[1%] -bottom-[6%] w-[22vw]',
    },
    {
      kind: 'image',
      id: 'fg-right',
      image: 'foreground-dusk',
      placeholder: 'foliage',
      aspect: '4/3',
      depth: 0.5,
      mobile: false,
      sizes: '22vw',
      fallback: { folder: '01-hero', image: 'foreground-right', ...darkGrass },
      flipX: true, // mesma moita da esquerda (imagem própria), espelhada
      class: '-right-[1%] -bottom-[6%] w-[22vw]',
    },
  ],
};
