# CLAUDE.md — site-paralax

Landing page de **energia solar** (marca fictícia **Lumen Solar**) com **parallax 2D em camadas**,
para o **portfólio** do usuário. PT-BR, conteúdo fixo no código, deploy no **GitHub Pages**.
Conceito: o scroll é **"um dia de sol"** — amanhecer no Hero até a noite no CTA final.

## 📍 Status — onde paramos

**Fase atual:** Fase 0 concluída (só planejamento, **nenhum código ainda**). Próxima: **Fase 1 — Fundação**.

- Usuário está **gerando as imagens com IA** em paralelo, usando `docs/prompts/`. Ver quais já existem:
  `ls src/assets/scenes/*/` ou o `docs/prompts/CHECKLIST.md`.
- **Primeira rodada do Hero (03/12/2026):** 8 JPGs em `docs/prompts/hero/` (o prompt do hero também foi
  movido para `docs/prompts/hero/01-hero.md`). **Ainda não servem como camadas:** são 1024×1024 (não 16:9/21:9),
  JPG sem transparência e sem fundo magenta, e o estilo saiu **foto/render 3D** em vez de vetor flat paper-cut
  (ex.: `hills.jpg` é uma paisagem fotográfica completa; `house.jpg` é render 3D em fundo cinza).
  O usuário vai refazer — conferir se o bloco `[STYLE]` foi colado por extenso no prompt. Não usar no código até
  estarem em `src/assets/scenes/01-hero/*.png` com os nomes do checklist.
- **Primeira rodada da cena 02** (03/12/2026): 5 JPGs em `docs/prompts/como-funciona/` (o prompt foi movido para lá).
  Têm os **mesmos problemas** do Hero: 1024×1024, JPG, render 3D/foto em vez de vetor flat.
  `panel.jpg` e `inverter.jpg` estão isolados em fundo branco (recortáveis), mas `inverter.jpg` tem o texto
  "SOLAR INVERTER"; `grid.jpg` e `hills-morning.jpg` são cenas completas (não servem como camada);
  `home-interior.jpg` é a mais próxima do estilo planejado.
  **Decisão pendente com o usuário:** manter o estilo flat paper-cut (e regerar) ou trocar a direção de arte
  para "render 3D suave" (o que o gerador está entregando naturalmente) — se trocar, atualizar `[STYLE]` no
  `docs/prompts/README.md` e reaproveitar `house`, `panel`, `inverter`.
- Repositório no GitHub **ainda não existe** — será criado no início da Fase 1. Git local já iniciado.
- **Pendências a perguntar ao usuário no início da Fase 1:** usuário do GitHub (provável `patrickbrayan911`,
  confirmar) e nome para o crédito no rodapé (`{Seu nome}` em `docs/CONTENT.md`).

_Ao fim de cada sessão: atualize esta seção e os checkboxes de `docs/ROADMAP.md`._

## Documentos (leia nesta ordem antes de implementar)

1. `ARCHITECTURE.md` — stack, cenas, modelo de camadas/depth, motor de animação, pastas, tokens, Pages
2. `docs/ROADMAP.md` — fases, tarefas, critérios de pronto, **regra de assets faltando**
3. `docs/CONTENT.md` — todos os textos da página
4. `docs/SIMULATOR.md` — fórmulas, constantes e casos de teste do simulador
5. `docs/prompts/` — prompts das imagens; define os **nomes exatos** dos arquivos de cada camada

## Decisões fechadas (não reabrir sem o usuário pedir)

- Astro 5 + TS strict · Tailwind v4 · GSAP 3 + ScrollTrigger · Lenis · CSS scroll-driven como melhoria progressiva
- Ilustração **2D em camadas** (sem 3D/WebGL) · sem CMS · sem backend
- Contato **só por WhatsApp** (`wa.me`), número fictício `5500000000000`
- Simulador em **TS puro** (sem React/Preact)
- `base: '/site-paralax'` · saída estática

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

## Comandos (a partir da Fase 1)

```
npm run dev            # desenvolvimento
npm run build          # build estático (dist/)
npm run preview        # testar o build com o base path
npm test               # Vitest (simulador)
npm run assets:check   # lista camadas faltando
```
