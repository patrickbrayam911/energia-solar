import { gsap } from '../motion/gsap';
import { registerScene } from '../motion/registry';

/** Cards entram em sequência; no desktop com mouse, inclinam de leve seguindo o ponteiro. */
registerScene('para-quem', ({ el, conditions }) => {
  if (conditions.reduce) return;
  const cards = [...el.querySelectorAll<HTMLElement>('[data-tilt]')];

  gsap.from(cards, {
    autoAlpha: 0,
    y: 40,
    duration: 0.8,
    ease: 'power2.out',
    stagger: 0.12,
    scrollTrigger: { trigger: cards[0] ?? el, start: 'top 85%', once: true },
  });

  if (!conditions.desktop || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const abort = new AbortController();
  for (const card of cards) {
    gsap.set(card, { transformPerspective: 900 });
    const rotX = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' });
    const rotY = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' });
    const onMove = (event: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      rotY(x * 8);
      rotX(-y * 8);
    };
    const onLeave = () => {
      rotX(0);
      rotY(0);
    };
    card.addEventListener('pointermove', onMove, { signal: abort.signal });
    card.addEventListener('pointerleave', onLeave, { signal: abort.signal });
  }
  return () => abort.abort();
});
