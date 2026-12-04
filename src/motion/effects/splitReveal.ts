import { gsap, SplitText } from '../gsap';

/**
 * Título entra palavra por palavra (máscara + subida).
 * `on: 'load'` anima ao iniciar (1ª dobra); `on: 'scroll'` quando entra na tela.
 * SplitText mantém o texto acessível (aria-label no elemento, partes aria-hidden).
 */
export function splitReveal(el: HTMLElement, { on = 'scroll', delay = 0 }: { on?: 'load' | 'scroll'; delay?: number } = {}) {
  gsap.set(el, { autoAlpha: 1 });
  return SplitText.create(el, {
    type: 'words',
    mask: 'words',
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self.words, {
        yPercent: 110,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.06,
        delay,
        scrollTrigger: on === 'scroll' ? { trigger: el, start: 'top 85%', once: true } : undefined,
      });
    },
  });
}

/** Fade-up simples para blocos de texto (eyebrow, subtítulo, botões). */
export function fadeUp(els: Element[], { delay = 0 }: { delay?: number } = {}) {
  return gsap.fromTo(
    els,
    { autoAlpha: 0, y: 24 },
    { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out', stagger: 0.1, delay },
  );
}
