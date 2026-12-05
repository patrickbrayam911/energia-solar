// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages: o `base` é o nome do repositório.
export default defineConfig({
  site: 'https://patrickbrayam911.github.io',
  base: '/energia-solar',
  output: 'static',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
    // Pré-compila as libs de animação ao iniciar o dev. Sem isso, o Vite as descobre no meio da sessão,
    // recompila, e o navegador recebe 504 "Outdated Optimize Dep": o JS para e nada anima.
    optimizeDeps: {
      include: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText', 'lenis'],
    },
  },
});
