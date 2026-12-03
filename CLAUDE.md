# CLAUDE.md — site-paralax

Landing page de **energia solar** (marca fictícia **Lumen Solar**) com **parallax em camadas** (imagens em render 3D suave),
para o **portfólio** do usuário. PT-BR, conteúdo fixo no código, deploy no **GitHub Pages**.
Conceito: o scroll é **"um dia de sol"** — amanhecer no Hero até a noite no CTA final.

## 📍 Status — onde paramos

**Fase atual:** Fase 0 concluída (só planejamento, **nenhum código ainda**). Próxima: **Fase 1 — Fundação**.

- Usuário está **gerando as imagens com IA** em paralelo, usando `docs/prompts/`. Ver quais já existem:
  `ls src/assets/scenes/*/` ou o `docs/prompts/CHECKLIST.md`.
- **Direção de arte DECIDIDA (03/12/2026): render 3D suave** (substitui vetor flat). Céus e sóis = CSS.
- **1ª rodada de imagens** (JPGs 1024×1024 em `docs/prompts/hero/` e `docs/prompts/como-funciona/`, junto
  com os prompts dessas cenas). Status de cada uma em `docs/prompts/CHECKLIST.md`:
  6 aproveitáveis após recorte (`house`, `panel`, `home-interior`, `clouds`, `foreground` → dividir em
  left/right, `mountains` parcial), 4 a regerar (`hills`, `hills-morning`, `grid`, `inverter` — tem texto).
- **Recorte é tarefa do agente** (Fase 2): `scripts/process-assets.py` com `rembg` + Pillow, de
  `docs/prompts/<cena>/*.jpg` → `src/assets/scenes/<cena>/<nome>.png`. Não apagar os JPGs originais.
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
- Camadas de imagem em **render 3D suave**, recortadas em PNG (sem WebGL) · céu e sol em CSS · sem CMS · sem backend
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
