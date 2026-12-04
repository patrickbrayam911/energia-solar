import { gsap } from '../motion/gsap';
import { registerScene } from '../motion/registry';
import { fadeUp, splitReveal } from '../motion/effects/splitReveal';

/** Hero: entrada do texto ao carregar + texto sai no fim do pin. */
registerScene('inicio', ({ el, conditions }) => {
  const title = el.querySelector<HTMLElement>('[data-reveal="title"]');
  const rest = [...el.querySelectorAll('[data-reveal="item"]')];
  const content = el.querySelector<HTMLElement>('[data-hero-text]');
  const hint = el.querySelector<HTMLElement>('[data-scroll-hint]');

  if (conditions.reduce) {
    gsap.set([title, ...rest], { autoAlpha: 1 });
  } else {
    if (title) splitReveal(title, { on: 'load', delay: 0.15 });
    fadeUp(rest, { delay: 0.45 });
  }

  const scroll = { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true };

  // Dica de rolagem some logo no início.
  if (hint) gsap.to(hint, { autoAlpha: 0, scrollTrigger: { ...scroll, end: '+=15%' } });

  // Ao sair da tela, a paisagem se dissolve no céu global (sem corte reto entre seções).
  const stage = el.querySelector<HTMLElement>('.scene-stage');
  if (stage) {
    gsap.to(stage, {
      autoAlpha: 0,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'bottom 125%', end: 'bottom 55%', scrub: true },
    });
  }

  // Texto sai na parte final do pin (com reduced-motion: só fade).
  if (content) {
    gsap
      .timeline({ scrollTrigger: scroll })
      .to(content, { autoAlpha: 0, y: conditions.reduce ? 0 : -60, ease: 'none', duration: 0.4 }, 0.6);
  }
});
