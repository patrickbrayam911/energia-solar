import Lenis from 'lenis';
import { gsap, ScrollTrigger, MEDIA, type MotionConditions } from './gsap';
import { startScenes } from './registry';
import { startDayCycle } from './day-cycle';

let lenis: Lenis | null = null;

/** Rolagem suave até uma âncora (com ou sem Lenis). */
function scrollToHash(hash: string) {
  const target = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!target) return false;
  if (lenis) lenis.scrollTo(target);
  else target.scrollIntoView({ behavior: matchMedia(MEDIA.reduce).matches ? 'auto' : 'smooth' });
  return true;
}

/** Links internos (`/energia-solar/#secao`) rolam até a seção sem recarregar. */
function handleAnchors() {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!link || link.target === '_blank') return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    if (scrollToHash(url.hash)) {
      event.preventDefault();
      history.pushState(null, '', url.hash);
    }
  });
}

/**
 * MotionProvider — chamado 1x no Base.astro.
 * Lenis → gsap.ticker (um único RAF), gsap.matchMedia (desktop / mobile / reduce),
 * DayCycle e o registro de cenas.
 */
export function startMotion() {
  const mm = gsap.matchMedia();

  mm.add(MEDIA, (context) => {
    const conditions = context.conditions as unknown as MotionConditions;

    const raf = (time: number) => lenis?.raf(time * 1000);
    if (!conditions.reduce) {
      lenis = new Lenis({ autoRaf: false });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const stopScenes = startScenes(context, conditions);

    return () => {
      stopScenes();
      gsap.ticker.remove(raf);
      lenis?.destroy();
      lenis = null;
    };
  });

  startDayCycle();
  handleAnchors();

  // Menu mobile aberto: trava a rolagem da página.
  window.addEventListener('scroll:lock', () => {
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
  });
  window.addEventListener('scroll:unlock', () => {
    document.documentElement.style.overflow = '';
    lenis?.start();
  });

  // Medidas finais só depois das fontes e imagens (evita triggers deslocados).
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
