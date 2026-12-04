import { gsap } from '../motion/gsap';
import { registerScene } from '../motion/registry';

const nf = new Intl.NumberFormat('pt-BR');

/** Cards entram em sequência; números contam até o valor final ao aparecer. */
registerScene('beneficios', ({ el, conditions }) => {
  if (conditions.reduce) return; // valores finais já estão no HTML

  const cards = el.querySelectorAll('[data-card]');
  gsap.from(cards, {
    autoAlpha: 0,
    y: 32,
    duration: 0.7,
    ease: 'power2.out',
    stagger: 0.08,
    scrollTrigger: { trigger: cards[0] ?? el, start: 'top 85%', once: true },
  });

  el.querySelectorAll<HTMLElement>('[data-count]').forEach((node) => {
    const target = Number(node.dataset.count);
    const counter = { value: 0 };
    node.textContent = nf.format(0);
    gsap.to(counter, {
      value: target,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => {
        node.textContent = nf.format(Math.round(counter.value));
      },
      scrollTrigger: { trigger: node, start: 'top 90%', once: true },
    });
  });
});
