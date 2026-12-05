# CLAUDE.md — site-paralax

Landing page de **energia solar** (marca fictícia **Lumen Solar**) com **parallax em camadas** (imagens em render 3D suave),
para o **portfólio** do usuário. PT-BR, conteúdo fixo no código, deploy no **GitHub Pages**.
Conceito: o scroll é **"um dia de sol"** — amanhecer no Hero até a noite no CTA final.

## 📍 Status — onde paramos

**Fase atual:** Fases 1–5 concluídas, exceto o deploy (04/12/2026). Falta só **ativar o GitHub Pages**
(reativar `push` no `deploy.yml` + Settings → Pages → Source: GitHub Actions), com o OK do usuário.
- Fase 5: og-image + apple-touch-icon (`npm run og-image`), Hero compacto em telas baixas (`short:`/`tiny:`),
  `npm run test:visual` (1440/1024/375; prints em `test-results/`, ignorado), README com prints em `docs/screenshots/`.
  Lighthouse mobile 96/96/100/100, desktop 100/95/100/100 (a11y: só falsos positivos de contraste, ver ARCHITECTURE).
- Fase 4 pronta: simulador (`simulate.ts` puro + `format.ts` + `bill-scale.ts`, UI em `lib/simulator-ui.ts`),
  11 testes Vitest; teclado conferido (Tab, setas nos grupos, Home/End no slider).
- **Deploy adiado para o fim** (decisão do usuário): `deploy.yml` só com `workflow_dispatch`; Pages ainda não ativado.
  O usuário confere tudo em `npm run dev` → http://localhost:4321/energia-solar/ antes de cada passo.
- Fase 3 pronta: Header, Como funciona (trilho horizontal), Benefícios, Para quem, CTA final + FAQ.
  **3ª rodada de imagens processada (04/12/2026): 25/25 camadas com PNG próprio.** Fontes novas têm sufixo `1`
  (`docs/prompts/<cena>/<nome>1.jpg`); o MANIFEST do `process-assets.py` aponta para elas.
- **Dev server:** `optimizeDeps.include` (astro.config) pré-compila gsap/lenis; se ainda assim aparecer 504 "Outdated
  Optimize Dep" e o JS não roda). No dev as imagens demoram a aparecer (AVIF gerado na hora); no build não.
- Fase 2 pronta: motor (Lenis + GSAP/ScrollTrigger/SplitText), `Scene`/`Layer`, placeholders + overlay dev,
  `assets:check`, ciclo do dia (céu com crossfade), Hero completo. Decisões de implementação em ARCHITECTURE §4.
- Recorte: `npm run assets:process [-- 01-hero/house]` (venv `.venv/` com rembg, OpenCV, Pillow). Hero OK;
  as outras cenas precisam de ajuste por imagem na Fase 3 (lista no comentário do MANIFEST do script).
- Conferência visual: `node scripts/screenshot.mjs <prefixo> 1440 900 no-preference 0 0.5 …` (dev server rodando).
- `package.json` tem `overrides.vite: ^6` (Astro 5 usa Vite 6; Tailwind/Vitest puxavam Vite 7 e quebravam o `astro check`).
- `npm run build` roda `astro check` antes do build.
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
