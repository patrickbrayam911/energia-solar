import type { SceneConfig } from '../motion/types';
import { hero } from './hero.scene';
import { howItWorks } from './how-it-works.scene';
import { benefits } from './benefits.scene';
import { simulator } from './simulator.scene';
import { audience } from './audience.scene';
import { finalCta } from './final-cta.scene';

/** Todas as cenas com camadas. */
export const scenes: SceneConfig[] = [hero, howItWorks, benefits, simulator, audience, finalCta];
