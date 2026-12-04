import type { SceneConfig } from '../motion/types';

/** Cena 05 — Fim de tarde. Só o céu global; as ilustrações ficam nos cards. */
export const audience: SceneConfig = {
  id: 'para-quem',
  folder: '05-para-quem',
  height: 'auto',
  pin: false,
  intensity: 0,
  layers: [{ kind: 'content', id: 'content', depth: 0 }],
};

/** Ilustração de cada card, por id do card (site.audience.cards). */
export const audienceImages = {
  residential: 'residential',
  commercial: 'commercial',
  rural: 'rural',
} as const;
