import type { SceneConfig } from '../motion/types';

/**
 * Cena 01 — Amanhecer. O céu é o global (DayCycle); o sol é CSS e "nasce" com o scroll.
 * Camadas em ordem de pintura (fundo → frente).
 */
export const hero: SceneConfig = {
  id: 'inicio',
  folder: '01-hero',
  height: '150svh',
  pin: 'all',
  intensity: 0.22,
  layers: [
    {
      kind: 'css',
      id: 'sun',
      css: 'sun-dawn',
      depth: -0.8,
      effect: 'rise',
      class: 'left-[62%] top-[46%] w-[clamp(100px,22vmin,260px)] aspect-square -translate-x-1/2',
    },
    {
      kind: 'image',
      id: 'clouds',
      image: 'clouds',
      placeholder: 'clouds',
      aspect: '21/5',
      depth: -0.7,
      repeatX: true,
      class: 'inset-x-0 top-[7%] h-[11%] max-lg:h-[7%]',
    },
    {
      kind: 'image',
      id: 'mountains',
      image: 'mountains',
      placeholder: 'mountains',
      aspect: '21/7',
      depth: -0.6,
      class: 'layer-bleed bottom-0 [--sink:4%] max-lg:bottom-[12%]',
    },
    {
      kind: 'image',
      id: 'hills',
      image: 'hills',
      placeholder: 'hills',
      aspect: '21/6',
      depth: -0.3,
      class: 'layer-bleed bottom-0 [--sink:50%] max-lg:[--sink:40%]',
    },
    { kind: 'content', id: 'content', depth: 0 },
    {
      kind: 'image',
      id: 'house',
      image: 'house',
      placeholder: 'house',
      aspect: '4/3',
      depth: 0.2,
      sizes: '(min-width: 1024px) 30vw, 62vw',
      class:
        'right-[6%] bottom-[7%] w-[min(62vw,320px)] lg:right-[15%] lg:bottom-[13%] lg:w-[min(30vw,460px)]',
    },
    {
      kind: 'image',
      id: 'fg-left',
      image: 'foreground-left',
      placeholder: 'foliage',
      aspect: '4/3',
      depth: 0.5,
      mobile: false,
      sizes: '24vw',
      class: '-left-[1%] -bottom-[6%] w-[24vw] short:-bottom-[12%] short:w-[18vw]',
    },
    {
      kind: 'image',
      id: 'fg-right',
      image: 'foreground-right',
      placeholder: 'foliage',
      aspect: '4/3',
      depth: 0.5,
      mobile: false,
      sizes: '24vw',
      class: '-right-[1%] -bottom-[6%] w-[24vw] short:-bottom-[12%] short:w-[18vw]',
    },
  ],
};
