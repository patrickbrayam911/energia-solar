# Arquitetura — Landing Page Energia Solar (Parallax 2D)

> Projeto de portfólio. Marca fictícia: **Lumen Solar** (troque à vontade — basta alterar `src/content/site.ts`).
> Idioma: PT-BR · Conteúdo fixo no código · Hospedagem: GitHub Pages.

---

## 1. Conceito narrativo: "Um dia de sol"

O scroll da página é **um dia inteiro**. Cada seção é um momento do dia, e o céu muda de cor
continuamente conforme o usuário desce. É o fio condutor visual e o diferencial do portfólio.

| # | Cena | Momento do dia | Objetivo de negócio | Pin? |
|---|------|----------------|---------------------|------|
| 1 | **Hero** | Amanhecer | Promessa de valor + CTA "Simular economia" | Sim (150vh) — sol nasce |
| 2 | **Como funciona** | Manhã | Sol → painel → inversor → casa → rede (4 passos) | Sim (300vh) — passos horizontais |
| 3 | **Benefícios** | Meio-dia | Economia até 95%, valorização do imóvel, sustentabilidade | Não |
| 4 | **Simulador** | Tarde | Calculadora interativa (conta de luz → economia/ano) | Não |
| 5 | **Para quem** | Fim de tarde | Residencial · Comercial · Rural (3 cards) | Não |
| 6 | **CTA final** | Pôr do sol → noite | "Fale com um especialista" + rodapé; casa acesa (bateria) | Sim (120vh) — estrelas surgem |

---

## 2. Stack

| Camada | Escolha | Nota |
|---|---|---|
| Framework | **Astro 5** + TypeScript | Saída 100% estática (`output: 'static'`) → ideal p/ GitHub Pages |
| Estilo | **Tailwind CSS v4** + tokens em CSS custom properties | Paleta compartilhada com os prompts de imagem |
| Animação | **GSAP 3 + ScrollTrigger** (+ SplitText nos títulos) | Pin, scrub, timelines |
| Scroll suave | **Lenis** | Integrado ao `gsap.ticker` (um único RAF) |
| Parallax leve | **CSS scroll-driven animations** (`animation-timeline: view()`) | Melhoria progressiva em cenas sem pin (3, 5) |
| Imagens | `astro:assets` (`<Image>` / `<Picture>`) | PNG fonte → AVIF/WebP + `srcset` gerados no build |
| Simulador | **TS puro** em `<script>` do componente | Única parte com estado — ver `docs/SIMULATOR.md` |
| Deploy | **GitHub Actions** → GitHub Pages (`withastro/action`) | |

Sem 3D, sem CMS, sem backend. Contato exclusivamente via WhatsApp (`wa.me`).

---

## 3. Modelo de camadas

`deslocamentoY = progressoDaCena × depth × intensidade` — texto sempre em `depth: 0`.

```
depth -1.0  céu            (gradiente CSS — sem imagem)
depth -0.8  sol / lua      (CSS radial-gradient)
depth -0.7  nuvens
depth -0.6  montanhas distantes
depth -0.3  colinas / cidade / fazenda solar (plano médio)
depth  0.0  CONTEÚDO (títulos, cards, simulador)
depth +0.2  casa / elemento-herói
depth +0.5  grama / folhagem de primeiro plano (moldura)
```

### Ciclo do dia (global)
Uma variável `--day` (0 → 1) é ligada ao progresso do scroll da página inteira e interpola o gradiente
do céu de fundo via `@property` + `color-mix()`. **Céu e sol são 100% CSS em todas as cenas**
(sem imagens: menos peso, transição contínua). Cores do amanhecer tiradas de `docs/prompts/hero/sky.jpg`.

**Direção de arte das camadas:** imagens com **render 3D suave** (objetos estilizados, luz de estúdio),
recortadas em PNG e montadas em camadas 2D com parallax — não é WebGL.

```
--day: 0.00 amanhecer (#2B2D5C → #F59E6B)
       0.25 manhã     (#7CC4F2 → #FDE7B0)
       0.50 meio-dia  (#4FA9E8 → #CDEBFA)
       0.75 tarde     (#F2A65A → #FBD38D)
       1.00 noite     (#0B1A33 → #3B2A5C)
```

### Configuração de cena (dados)

```ts
// src/scenes/hero.scene.ts
// camadas resolvidas por nome via src/lib/assets.ts (fallback p/ placeholder se faltar)
export const hero: SceneConfig = {
  id: 'hero',
  height: '150vh',
  pin: true,
  layers: [
    { id: 'sky',        css: 'sky',  depth: -1 },
    { id: 'sun',        css: 'sun',  depth: -0.8, effect: 'rise' },
    { id: 'clouds',     image: 'clouds', depth: -0.7, repeatX: true },
    { id: 'mountains',  image: 'mountains', depth: -0.6 },
    { id: 'hills',      image: 'hills', depth: -0.3 },
    { id: 'content',    slot: 'default', depth: 0 },
    { id: 'house',      image: 'house', depth: 0.2 },
    { id: 'fg-left',    image: 'foreground-left',  depth: 0.5, mobile: false },
    { id: 'fg-right',   image: 'foreground-right', depth: 0.5, mobile: false },
  ],
};
```

---

## 4. Motor de animação

```
MotionProvider (1x no Base.astro)
 ├─ Lenis → gsap.ticker            (um RAF só)
 ├─ gsap.matchMedia()
 │    ├─ desktop  (≥1024px): parallax completo + pins
 │    ├─ mobile   (<1024px): camadas com mobile:false removidas, pins mais curtos
 │    └─ reduce   (prefers-reduced-motion): sem parallax, só fades; Lenis desligado
 ├─ DayCycle: escreve --day no :root
 └─ SceneRegistry: init lazy (IntersectionObserver) / destroy()
```

Regras: animar só `transform`/`opacity`; `will-change` só durante animação ativa;
`ScrollTrigger.refresh()` após `document.fonts.ready` e load das imagens.

Decisões de implementação (Fase 2):
- **Pin = palco `position: sticky`** dentro de uma `<section>` alta (ex.: 150svh); o ScrollTrigger só
  mede o progresso (`start: 'top top'`, `end: 'bottom bottom'`). Sem `pin` do GSAP: sem pin-spacer, sem saltos.
- **Parallax em cena com pin = "a câmera sobe"**: `y = progresso × (depth + 1) × intensidade × altura da tela`
  — céu parado, primeiro plano desce mais rápido. Sem pin: `y` vai de `+depth×I` a `-depth×I`.
- **Cada camada tem 2 caixas**: a externa posiciona (pode usar `translate`/`scale` do CSS, ex.: `.layer-bleed`,
  `--sink`); a interna (`[data-layer]`) é a animada — o GSAP reescreve o transform e apagaria o posicionamento.
- **Céu**: 6 degradês fixos empilhados (`.sky > div`), crossfade só por opacidade em `day-cycle.ts`.
- As configs de cena só existem no build; no navegador o motor lê `data-depth` / `data-effect` das camadas.

Decisões de implementação (Fase 3):
- `SceneConfig.pin`: `'all'` (hero, CTA) ou `'desktop'` (Como funciona: no celular/reduced-motion vira lista).
  A altura fica no `.scene-pin` (não na `<section>`), para a seção poder ter conteúdo depois do pin (FAQ).
- **Camada emprestada** (`fallback`): enquanto o PNG próprio não existe, usa o de outra cena com filtro CSS
  (colinas da manhã = colinas do hero clareadas; capim do anoitecer = capim do hero escurecido).
- **Casa acendendo**: a mesma `house-night` duas vezes — uma "apagada" por filtro, outra acesa em `fade-in`.
- **Estrelas** em tiles SVG (data URI): os degradês radiais em tela cheia custavam ~200 ms por frame.
- Ilustrações dentro do conteúdo (passos, cards) usam `SceneImage.astro` (mesmo loader, mesmo placeholder).

Decisões de implementação (Fase 5):
- Variantes de altura no Tailwind (`global.css`): `short:` (≤ 820px) e `tiny:` (≤ 480px) compactam o Hero em
  notebooks e celular deitado.
- Classe passada a outro componente (ex.: `class="step-art"` no `SceneImage`) não recebe o escopo do Astro:
  estilizar com `:global(.step-art)`.
- Lighthouse acusa contraste nos títulos escuros sobre o céu (o céu é fixo e fica fora da árvore do texto,
  então ele compara com o fundo do `<html>`). Falso positivo: contraste real medido em pixels, 8,3–10,9:1.

---

## 5. Estrutura de pastas

```
site-paralax/
├─ .github/workflows/deploy.yml
├─ docs/prompts/                 # prompts de IA para gerar as camadas (ver README)
├─ public/                       # favicon, og-image.jpg
├─ src/
│  ├─ assets/scenes/<cena>/      # PNGs finais (transparentes) — Astro otimiza no build
│  │   └─ _raw/                  # gerações originais da IA (antes de recortar)
│  ├─ components/
│  │  ├─ scene/Scene.astro, Layer.astro
│  │  ├─ sections/Hero.astro, HowItWorks.astro, Benefits.astro,
│  │  │           Simulator.astro, Audience.astro, FinalCta.astro
│  │  ├─ sections/SimulatorWidget (script TS) → lógica em src/lib/simulate.ts
│  │  └─ ui/Header.astro, Button.astro, Footer.astro
│  ├─ content/site.ts            # todo o texto (espelha docs/CONTENT.md)
│  ├─ content/simulator.ts       # constantes do simulador
│  ├─ lib/assets.ts, simulate.ts # loader de camadas c/ fallback; cálculo puro
│  ├─ motion/provider.ts, registry.ts, day-cycle.ts, types.ts
│  │  └─ effects/parallax.ts, rise.ts, splitReveal.ts, horizontalSteps.ts
│  ├─ scenes/*.scene.ts
│  ├─ styles/tokens.css, global.css
│  ├─ layouts/Base.astro
│  └─ pages/index.astro
└─ astro.config.mjs
```

> Imagens ficam em `src/assets` (não em `public`) para o Astro gerar AVIF/WebP e `srcset`
> automaticamente e já resolver o `base` do GitHub Pages.

---

## 6. Design tokens (compartilhados com os prompts)

| Token | Hex | Uso |
|---|---|---|
| `--ink` | `#0F172A` | Texto principal |
| `--night` | `#0B1A33` | Céu noturno, fundos escuros |
| `--sun` | `#FFC53D` | Cor de marca, CTAs, sol |
| `--sun-warm` | `#F59E0B` | Hover, brilho |
| `--dawn` | `#F59E6B` | Amanhecer/pôr do sol |
| `--panel` | `#1E3A8A` | Painéis solares |
| `--sky` | `#7CC4F2` | Céu diurno |
| `--leaf` | `#2F9E6E` | Vegetação clara |
| `--leaf-dark` | `#1C5D47` | Vegetação/montanhas escuras |
| `--sand` | `#F6EEDF` | Fundos de cards |

Tipografia: **Sora** (títulos) + **Inter** (texto), via Fontsource (self-hosted).

---

## 7. GitHub Pages

```js
// astro.config.mjs
export default defineConfig({
  site: 'https://patrickbrayam911.github.io',
  base: '/energia-solar',          // nome do repositório
  output: 'static',
});
```
- Links internos sempre com `import.meta.env.BASE_URL`.
- Deploy: push na `main` → workflow `withastro/action` → Pages (Settings → Pages → Source: GitHub Actions).

---

## 8. Metas de qualidade

- LCP < 2,5 s · CLS ≈ 0 · INP < 200 ms · 60 fps no scroll (notebook médio)
- Peso total de imagens da 1ª dobra < 400 KB (AVIF)
- Lighthouse ≥ 90 em Performance e 100 em Acessibilidade
- Camadas decorativas `aria-hidden`, conteúdo em ordem lógica no DOM, foco visível

---

## 9. Roadmap

1. **Assets** — gerar imagens com os prompts de `docs/prompts/`, recortar, salvar nas pastas.
2. **Fundação** — Astro + Tailwind + tokens + Base layout + deploy no Pages (página vazia no ar).
3. **Motor** — MotionProvider, Scene/Layer, DayCycle, efeitos base. Validar com o Hero.
4. **Cenas 2–6** — montagem com conteúdo de `site.ts`.
5. **Simulador** — TS puro + testes Vitest.
6. **Polimento + QA** — mobile, reduced-motion, Lighthouse, og-image.
