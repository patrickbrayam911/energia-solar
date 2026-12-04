import { gsap } from '../motion/gsap';
import { registerScene } from '../motion/registry';
import { fadeUp } from '../motion/effects/splitReveal';

/**
 * Desktop (pin): o trilho anda na horizontal, passo a passo, e a linha de energia
 * cresce junto (scaleX). Sem pin: os passos só aparecem ao entrar na tela.
 */
registerScene('como-funciona', ({ el, pin, pinned, conditions }) => {
  const track = el.querySelector<HTMLElement>('[data-steps-track]');
  const line = el.querySelector<HTMLElement>('[data-energy-line]');
  const steps = [...el.querySelectorAll<HTMLElement>('[data-step]')];
  if (!track) return;

  if (pinned) {
    const distance = () => track.scrollWidth - window.innerWidth;
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: pin, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
    });
    // Respiro no começo e no fim: o 1º e o último passo ficam parados um instante.
    tl.to(track, { x: () => -distance(), duration: 1 }, 0.08);
    // A linha de energia cresce junto (scaleX) e a faísca acompanha a ponta.
    const start = 0.25 / steps.length;
    if (line) tl.fromTo(line, { scaleX: start }, { scaleX: 1, duration: 1 }, 0.08);
    const spark = el.querySelector<HTMLElement>('[data-energy-spark]');
    if (spark) {
      tl.fromTo(spark, { x: () => start * track.offsetWidth }, { x: () => track.offsetWidth, duration: 1 }, 0.08);
    }
    tl.to({}, { duration: 0.08 });
    return;
  }

  if (!conditions.reduce) {
    steps.forEach((step) => {
      gsap.set(step, { autoAlpha: 0 });
      gsap.timeline({ scrollTrigger: { trigger: step, start: 'top 85%', once: true } }).add(fadeUp([step]));
    });
  }
});
