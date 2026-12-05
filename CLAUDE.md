# CLAUDE.md — site-paralax

Landing page de **energia solar** (marca fictícia **Lumen Solar**) com **parallax em camadas** (imagens em render 3D suave),
para o **portfólio** do usuário. PT-BR, conteúdo fixo no código, deploy no **GitHub Pages**.
Conceito: o scroll é **"um dia de sol"** — amanhecer no Hero até a noite no CTA final.

## 📍 Status — onde paramos

**✅ Projeto concluído (05/12/2026).** Todas as fases do `docs/ROADMAP.md` feitas; site publicado.
- **Site:** https://patrickbrayam911.github.io/energia-solar/ · **Repo:** https://github.com/patrickbrayam911/energia-solar
  (remote `origin`; o nome do repo define o `base` `/energia-solar`; a pasta local continua `site-paralax`).
- **Deploy automático a cada push na `main`** (`deploy.yml`: testes → build → Pages). Antes de dar push em mudança
  visual, mostrar ao usuário no localhost (`npm run dev` → http://localhost:4321/energia-solar/).
- **Único item em aberto:** o usuário conferir 60 fps no próprio navegador (headless sem GPU mediu ~46 fps).
- **Qualidade:** Lighthouse mobile 96/96/100/100, desktop 100/95/100/100 (perf/a11y/práticas/SEO). A11y < 100 só por
  falso positivo de contraste (céu fixo fora da árvore do texto; contraste real 8,3–10,9:1 — ver ARCHITECTURE §4).
  11 testes Vitest (simulador) · `npm run test:visual` passa em 1440/1024/375 (local e no site publicado).
- **Imagens:** 25/25 camadas com PNG próprio. Fontes em `docs/prompts/<cena>/` (3ª rodada com sufixo `1`; as antigas
  ficam guardadas). Recorte: `npm run assets:process [-- <pasta>/<camada>]` (venv `.venv/`: rembg, OpenCV, Pillow);
  método por imagem no MANIFEST do `scripts/process-assets.py`. Não apagar os JPGs originais.
- **README do portfólio:** GIF da rolagem (`node scripts/record-gif.mjs`, precisa de ffmpeg; grava do site publicado),
  prints em `docs/screenshots/`, og-image em `public/` (`npm run og-image`, com o preview rodando).
- **Usuário do GitHub: `patrickbrayam911`** (com **m**). **Crédito no rodapé: Patrick Borges.**
- O `gh` CLI não está instalado: configurações do repositório (Pages etc.) o usuário faz no navegador.

### Armadilhas conhecidas
- **Dev server:** `optimizeDeps.include` (astro.config) pré-compila gsap/lenis. Se aparecer 504 "Outdated Optimize Dep"
  (o JS para: trilho dos passos parado, céu preso no amanhecer), reiniciar com `npm run dev -- --force`.
  No dev as imagens demoram a aparecer (AVIF gerado na hora); no build não.
- Classe passada a outro componente (ex.: `class="step-art"` no `SceneImage`) não recebe o escopo do Astro:
  estilizar com `:global(...)`.
- Variantes de altura do Tailwind: `short:` (≤ 820px) e `tiny:` (≤ 480px), em `global.css`.
- `package.json` tem `overrides.vite: ^6` (Astro 5 usa Vite 6; Tailwind/Vitest puxavam Vite 7 e quebravam o `astro check`).
- `npm run build` roda `astro check` antes do build. Scripts de Playwright precisam ficar em `scripts/`
  (o `playwright-core` é resolvido a partir do projeto).

_Se o projeto voltar a mudar: atualize esta seção e os checkboxes de `docs/ROADMAP.md`._

## Documentos (leia nesta ordem antes de implementar)

1. `ARCHITECTURE.md` — stack, cenas, modelo de camadas/depth, motor de animação, pastas, tokens, Pages
2. `docs/ROADMAP.md` — fases, tarefas, critérios de pronto, **regra de assets faltando**
3. `docs/CONTENT.md` — todos os textos da página
4. `docs/SIMULATOR.md` — fórmulas, constantes e casos de teste do simulador
5. `docs/prompts/` — prompts das imagens; define os **nomes exatos** dos arquivos de cada camada

## Decisões fechadas (não reabrir sem o usuário pedir)

- Astro 5 + TS strict · Tailwind v4 · GSAP 3 + ScrollTrigger · Lenis · CSS scroll-driven como melhoria progressiva
- Camadas de imagem em **render 3D suave**, recortadas em PNG (sem WebGL) · céu e sol em CSS · sem CMS · sem backend
- Contato **só por WhatsApp** (`wa.me`), número fictício `5500000000000`
- Simulador em **TS puro** (sem React/Preact)
- `base: '/energia-solar'` · saída estática

## Regras do projeto

- **Textos** só em `src/content/site.ts` (espelhando `docs/CONTENT.md`); componentes não têm texto fixo.
- **Imagens** em `src/assets/scenes/<cena>/<nome>.png`, carregadas via `src/lib/assets.ts` (`import.meta.glob`).
  Nunca importar PNG de camada diretamente; camada ausente → placeholder (ver ROADMAP).
- Nunca mover imagens para `public/` (perde a otimização do Astro e o `base`).
- `src/assets/scenes/*/_raw/` guarda gerações brutas e é ignorado pelo git.
- Links internos sempre com `import.meta.env.BASE_URL`.
- Animar só `transform`/`opacity`; um único RAF (Lenis → gsap.ticker); respeitar `prefers-reduced-motion`.
- Camadas decorativas com `aria-hidden="true"`; conteúdo sempre em `depth: 0`.
- Ao concluir uma fase, verificar os critérios "Pronto quando" do ROADMAP antes de marcá-la.

## Comandos

```
npm run dev            # desenvolvimento
npm run build          # build estático (dist/)
npm run preview        # testar o build com o base path
npm test               # Vitest (simulador)
npm run assets:check   # lista camadas faltando
npm run test:visual    # prints 1440/1024/375 + checagens (com o preview rodando; URL=... para outro endereço)
node scripts/record-gif.mjs  # regrava o GIF do README
```
