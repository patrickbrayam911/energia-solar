# Roadmap de implementação

> Atualize os checkboxes e a seção **Status** do `CLAUDE.md` ao fim de cada sessão.
> Uma fase só termina quando todos os critérios de "Pronto quando" passam.

## Regra: assets faltando NÃO bloqueiam o desenvolvimento

As imagens estão sendo geradas em paralelo. O código precisa funcionar com qualquer subconjunto delas:

- `src/lib/assets.ts` carrega tudo com `import.meta.glob('/src/assets/scenes/*/*.png', { eager: true, import: 'default' })`
  e expõe `getLayer('01-hero', 'sky')` → `ImageMetadata | null`.
- **Nunca** use `import sky from '.../sky.png'` direto (quebra o build se o arquivo não existir).
- Camada ausente → `<Layer>` renderiza um **placeholder**: `div` com gradiente da paleta + forma simples
  (colina = `clip-path` elíptico, sol = círculo), na mesma posição/profundidade. O parallax funciona igual.
- Em `npm run dev`, um overlay discreto (canto inferior) lista as camadas faltando. Não aparece em produção.
- Script `npm run assets:check` compara `docs/prompts/CHECKLIST.md` com os arquivos presentes e imprime o que falta.

---

## Fase 0 — Planejamento ✅
- [x] Arquitetura (`ARCHITECTURE.md`)
- [x] Prompts de IA + checklist (`docs/prompts/`)
- [x] Conteúdo (`docs/CONTENT.md`), simulador (`docs/SIMULATOR.md`), roadmap
- [x] `CLAUDE.md` + `git init` local

## Fase 1 — Fundação
- [x] Confirmar usuário do GitHub: `patrickbrayam911`
- [x] Nome para o rodapé: Patrick Borges
- [x] Criar repositório no GitHub: `patrickbrayam911/energia-solar`, remote `origin` adicionado
- [x] Scaffold Astro 5 + TypeScript strict **na raiz atual** (sem apagar `docs/`, `src/assets/`, `CLAUDE.md`)
- [x] Tailwind v4 (`@tailwindcss/vite`), `src/styles/tokens.css` com os tokens do ARCHITECTURE §6
- [x] Fontes Sora + Inter via Fontsource
- [x] `astro.config.mjs` com `site` e `base: '/energia-solar'`
- [x] `Base.astro` (meta/SEO do CONTENT.md, `lang="pt-BR"`), `index.astro` com as 6 `<section>` vazias + âncoras
- [x] `src/content/site.ts` com todo o texto do CONTENT.md
- [x] `.github/workflows/deploy.yml` (withastro/action)
- [x] Pages configurado e site no ar — feito no fim, com o site completo (05/12/2026)
- [x] Vitest instalado

**Pronto quando:** `npm run build` passa; site publicado em `https://patrickbrayam911.github.io/energia-solar/`
mostrando as 6 seções com texto; links de âncora funcionam com o `base`.

## Fase 2 — Motor de parallax
- [x] `src/motion/types.ts` (`SceneConfig`, `LayerConfig`)
- [x] `scripts/process-assets.py` (flood fill / chave de céu com OpenCV; rembg como opção): Hero recortado.
  Demais cenas: ajustar o método por imagem na Fase 3 (ver comentário no MANIFEST)
- [x] `src/lib/assets.ts` + placeholders + overlay dev + `assets:check`
- [x] `Scene.astro` / `Layer.astro` (usa `<Picture>` com AVIF/WebP, `aria-hidden`, dimensões reservadas)
- [x] `motion/provider.ts`: Lenis ↔ gsap.ticker, `gsap.matchMedia` (desktop / mobile / reduce)
- [x] `motion/registry.ts`: init lazy por IntersectionObserver, `destroy()`
- [x] `motion/day-cycle.ts`: `--day` 0→1 no `:root`; céu = 6 degradês fixos com crossfade de opacidade
  (animar as cores com `@property` repintava a tela toda: ~50ms/frame)
- [x] Efeitos: `parallax`, `rise` (sol), `splitReveal` (títulos)
- [x] Hero completo (`scenes/hero.scene.ts` + `hero.motion.ts`) com pin 150svh (palco `position: sticky`)
- [ ] Usuário conferir 60 fps no próprio navegador (DevTools → Performance); headless sem GPU mediu ~46 fps
  _(único item em aberto; Lighthouse desktop: TBT 0 ms)_

**Pronto quando:** Hero roda a 60 fps no desktop (DevTools Performance sem long tasks no scroll);
com `prefers-reduced-motion` não há movimento de parallax; funciona sem nenhuma imagem (placeholders)
e com as imagens reais; CLS = 0.

## Fase 3 — Cenas 2, 3, 5, 6
- [x] Como funciona: pin 320svh (só desktop) + trilho horizontal em 4 passos + linha de energia (scaleX + faísca)
- [x] Benefícios: parallax via CSS scroll-driven (fallback GSAP) + contadores animados + ícones Lucide
- [x] Para quem: 3 cards com tilt sutil no hover (desktop) + links WhatsApp
- [x] CTA final: pôr do sol, estrelas (tiles SVG), janelas da casa acendem, FAQ `<details>`, rodapé
- [x] Header fixo translúcido + menu mobile acessível (`<dialog>`, trava a rolagem) + link "pular para o conteúdo"
- [x] Recorte das camadas das cenas 2, 3, 5, 6 (métodos por imagem no MANIFEST)
- [x] Trocar as camadas emprestadas/placeholder pelas imagens da 3ª rodada (25/25 camadas com PNG próprio)

**Pronto quando:** página completa navegável do topo ao rodapé em desktop e mobile (375px);
ciclo do dia contínuo, sem "saltos" de cor entre seções.

## Fase 4 — Simulador
- [x] `src/content/simulator.ts` (constantes) + `src/lib/simulate.ts` (função pura) + `src/lib/format.ts`
- [x] Testes Vitest com a tabela de casos do SIMULATOR.md (+ formatação e escala do slider)
- [x] UI: slider (escala logarítmica) + input, região, perfil, resultados com `aria-live` (resumo após parar de mexer), contagem animada; valores iniciais calculados no build (funciona sem JS)
- [x] Botão WhatsApp com mensagem montada
- [x] Cena 04 com camadas (cidade + telhados); `coin-sun` aparece sozinha quando for regerada

**Pronto quando:** `npm test` passa; navegação por teclado completa no simulador.

## Fase 5 — Polimento e QA
- [x] Deploy: reativar `push` no `deploy.yml`, ativar Pages (Settings → Pages → Source: GitHub Actions)
- [x] `og-image.jpg` (print do Hero, `npm run og-image`), favicon (sol SVG) + `apple-touch-icon.png`
- [x] Lighthouse mobile: Performance 96, SEO 100, Boas práticas 100 · Acessibilidade 96 (só falsos positivos de contraste — céu fixo; contraste real medido 8,3–10,9:1)
- [x] Teste visual Playwright (1440, 1024, 375) — `npm run test:visual`
- [x] README.md do repositório (prints, stack, decisões, números)

**Pronto quando:** metas do ARCHITECTURE §8 atingidas e site publicado.
