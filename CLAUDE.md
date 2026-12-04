# CLAUDE.md — site-paralax

Landing page de **energia solar** (marca fictícia **Lumen Solar**) com **parallax em camadas** (imagens em render 3D suave),
para o **portfólio** do usuário. PT-BR, conteúdo fixo no código, deploy no **GitHub Pages**.
Conceito: o scroll é **"um dia de sol"** — amanhecer no Hero até a noite no CTA final.

## 📍 Status — onde paramos

**Fase atual:** Fase 1 — Fundação **quase concluída** (04/12/2026). Código pronto: Astro 5.18 + TS strict,
Tailwind v4 (tokens em `src/styles/tokens.css` via `@theme`), Sora/Inter (Fontsource), `src/content/site.ts`,
`Base.astro`, `index.astro` com as 6 seções (estáticas, sem parallax), `Footer.astro`, helpers `url()`/`whatsappLink()`,
Vitest, workflow de deploy. **Falta:** o usuário ativar o Pages (Settings → Pages → Source: GitHub Actions) e
conferir o site no ar. Próxima: **Fase 2 — Motor de parallax**.
- `package.json` tem `overrides.vite: ^6` (Astro 5 usa Vite 6; Tailwind/Vitest puxavam Vite 7 e quebravam o `astro check`).
- `npm run build` roda `astro check` antes do build.

- Usuário está **gerando as imagens com IA** em paralelo, usando `docs/prompts/`. Ver quais já existem:
  `ls src/assets/scenes/*/` ou o `docs/prompts/CHECKLIST.md`.
- **Direção de arte DECIDIDA (03/12/2026): render 3D suave** (substitui vetor flat). Céus e sóis = CSS.
- **2ª rodada de imagens (04/12/2026)**: todas as 6 cenas têm JPGs 1024×1024 em `docs/prompts/<cena>/`
  (pastas: `hero`, `como-funciona`, `beneficios`, `simulador`, `para-quem`, `cta-por-do-sol`), junto com
  o `.md` de prompts de cada cena. Revisão em `docs/prompts/CHECKLIST.md`: 16 ✅ · 4 ⚠️ · 4 🔁
  (a regerar: `inverter` — tem texto, `grid`, `hills-morning`, `coin-sun` — "B" de Bitcoin).
  Prompts prontos da 3ª rodada em `docs/prompts/REGERAR.md` — usuário está gerando.
- **Recorte é tarefa do agente** (Fase 2): `scripts/process-assets.py` com `rembg` + Pillow, de
  `docs/prompts/<cena>/*.jpg` → `src/assets/scenes/<cena>/<nome>.png`. Não apagar os JPGs originais.
- **Repositório: `https://github.com/patrickbrayam911/energia-solar`** (remote `origin`). O nome do repo define o `base` (`/energia-solar`); a pasta local continua `site-paralax`.
- **Usuário do GitHub: `patrickbrayam911`** (com **m**; confirmado em 04/12/2026) → site em
  `https://patrickbrayam911.github.io/energia-solar/`.
- **Crédito no rodapé: Patrick Borges** (confirmado em 04/12/2026).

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

## Comandos (a partir da Fase 1)

```
npm run dev            # desenvolvimento
npm run build          # build estático (dist/)
npm run preview        # testar o build com o base path
npm test               # Vitest (simulador)
npm run assets:check   # lista camadas faltando
```
