import { gsap } from '../gsap';

/**
 * O sol nasce: começa escondido atrás das montanhas e sobe enquanto a cena com pin avança.
 * `direction: 'set'` faz o caminho inverso (pôr do sol, cena 06).
 */
export function rise(
  sun: HTMLElement,
  { trigger, direction = 'rise' }: { trigger: HTMLElement; direction?: 'rise' | 'set' },
) {
  const low = () => window.innerHeight * 0.26;
  const high = () => -window.innerHeight * 0.2;
  const [from, to] = direction === 'rise' ? [low, high] : [high, low];

  return gsap.fromTo(
    sun,
    { y: from, scale: direction === 'rise' ? 0.85 : 1 },
    {
      y: to,
      scale: direction === 'rise' ? 1 : 0.85,
      ease: 'none',
      scrollTrigger: { trigger, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
    },
  );
}

/** Estado fixo para prefers-reduced-motion: sol já acima das montanhas, sem movimento. */
export function riseStatic(sun: HTMLElement) {
  gsap.set(sun, { y: -window.innerHeight * 0.08 });
}
