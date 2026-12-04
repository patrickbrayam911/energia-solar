import { gsap } from '../gsap';

export interface ParallaxOptions {
  /** Seção que dirige o scroll. */
  trigger: HTMLElement;
  depth: number;
  /** Fração da altura da tela. */
  intensity: number;
  /** Cena com palco sticky (pin). */
  pinned: boolean;
}

/**
 * deslocamentoY = progresso × depth × intensidade
 *
 * - Cena com pin: "a câmera sobe" — tudo desce, o fundo (depth -1) fica parado e o
 *   primeiro plano desce mais rápido: y = progresso × (depth + 1) × intensidade.
 * - Cena sem pin: o fundo atrasa e a frente adianta em relação ao scroll,
 *   y vai de +depth×I a -depth×I enquanto a seção cruza a tela.
 */
export function parallax(layer: HTMLElement, { trigger, depth, intensity, pinned }: ParallaxOptions) {
  const h = () => window.innerHeight * intensity;

  if (pinned) {
    return gsap.fromTo(
      layer,
      { y: 0 },
      {
        y: () => (depth + 1) * h(),
        ease: 'none',
        scrollTrigger: { trigger, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
      },
    );
  }

  return gsap.fromTo(
    layer,
    { y: () => depth * h() },
    {
      y: () => -depth * h(),
      ease: 'none',
      scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    },
  );
}
