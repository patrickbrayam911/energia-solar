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
  },
});
