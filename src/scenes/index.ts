import type { SceneConfig } from '../motion/types';
import { hero } from './hero.scene';
import { howItWorks } from './how-it-works.scene';
import { benefits } from './benefits.scene';
import { audience } from './audience.scene';
import { finalCta } from './final-cta.scene';

/** Todas as cenas com camadas (o simulador entra na Fase 4). */
export const scenes: SceneConfig[] = [hero, howItWorks, benefits, audience, finalCta];
