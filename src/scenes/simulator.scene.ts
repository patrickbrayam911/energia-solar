import type { SceneConfig } from '../motion/types';

/**
 * Cena 04 — Tarde. Bairro com telhados solares; o card da calculadora fica na frente,
 * por isso o conteúdo é a última camada (nada cobre os campos).
 */
export const simulator: SceneConfig = {
  id: 'simulador',
  folder: '04-simulador',
  height: 'auto',
  pin: false,
  intensity: 0.14,
  layers: [
    {
      kind: 'image',
      id: 'city',
      image: 'city-far',
      placeholder: 'mountains',
      aspect: '2/1',
      depth: -0.5,
      effect: 'parallax-css',
      class: 'layer-bleed bottom-0 [--sink:28%] opacity-80',
    },
    {
      kind: 'image',
      id: 'rooftops',
      image: 'rooftops',
      placeholder: 'hills',
      aspect: '16/10',
      depth: 0.2,
      effect: 'parallax-css',
      class: 'layer-bleed bottom-0 [--sink:30%] max-lg:[--sink:20%]',
    },
    { kind: 'content', id: 'content', depth: 0 },
  ],
};
