# Lumen Solar — landing page com parallax em camadas

![Rolagem da página: do amanhecer no Hero até a noite no CTA final, com as camadas em parallax](docs/screenshots/scroll.gif)

Landing page de energia solar para uma marca **fictícia**, feita como projeto de portfólio.
O conceito: **rolar a página é viver um dia de sol**. O céu começa no amanhecer do Hero, passa pela
manhã, pelo meio-dia e pela tarde, e termina na noite do CTA final, com a casa acesa pelas baterias.

**Ver online:** https://patrickbrayam911.github.io/energia-solar/

| Como funciona | Benefícios |
|---|---|
| ![Passos em trilho horizontal](docs/screenshots/como-funciona.jpg) | ![Cards de benefícios sobre a fazenda solar](docs/screenshots/beneficios.jpg) |
| **Simulador** | **CTA final** |
| ![Simulador de economia](docs/screenshots/simulador.jpg) | ![CTA ao anoitecer](docs/screenshots/contato.jpg) |

![Versão mobile](docs/screenshots/mobile.jpg)

## Destaques

- **Parallax em camadas** com ilustrações em render 3D suave (geradas com IA e recortadas em PNG),
  sem WebGL. Cada cena é **declarada em dados** (`src/scenes/*.scene.ts`): camadas, profundidade e efeito.
- **Ciclo do dia contínuo**: seis degradês de céu fixos, alternados só por opacidade. Animar as cores do
  degradê repintava a tela inteira a cada frame.
- **Seções fixadas sem o `pin` do GSAP**: o palco é `position: sticky` e o ScrollTrigger só mede o progresso.
  Assim não há pin-spacer nem saltos de layout (CLS = 0).
- **Simulador de economia** em TypeScript puro: uma função `simulate()` sem efeitos colaterais, testada com
  Vitest contra uma tabela de casos. A interface recalcula a cada mudança, anima o valor, anuncia o resultado
  ao leitor de tela e monta a mensagem do WhatsApp com a simulação.
- **Acessível e leve**: respeita `prefers-reduced-motion`, funciona sem JavaScript (o resultado inicial do
  simulador é gerado no build), navegação completa por teclado, imagens AVIF/WebP com `srcset`.

## Números (Lighthouse, build de produção)

| | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| Mobile | 96 | 96\* | 100 | 100 |
| Desktop | 100 | 95\* | 100 | 100 |

CLS 0 · LCP 0,6 s no desktop · TBT ≤ 40 ms.

\* Os únicos alertas são falsos positivos de contraste: o céu fica fixo atrás da página, e o Lighthouse
compara o texto escuro com a cor de fundo do `<html>` (azul-noite). Medido nos pixels reais, o contraste
desses títulos vai de 8,3:1 a 10,9:1.

## Stack

- [Astro 5](https://astro.build) (saída estática) + TypeScript strict
- Tailwind CSS v4, com os tokens de cor compartilhados com os prompts das imagens
- GSAP 3 (ScrollTrigger, SplitText) + Lenis, num único loop de animação
- CSS scroll-driven animations (`animation-timeline: view()`) como melhoria progressiva
- Vitest (simulador) · Playwright (teste visual) · GitHub Actions → GitHub Pages
- Python (rembg, OpenCV, Pillow) para recortar as ilustrações

## Rodando localmente

```bash
npm install
npm run dev            # http://localhost:4321/energia-solar/
npm test               # testes do simulador
npm run build          # astro check + build estático em dist/
npm run preview        # serve o build
npm run test:visual    # com o preview rodando: prints em 1440, 1024 e 375 px + verificações
node scripts/record-gif.mjs  # regrava o GIF do README (precisa de ffmpeg)
```

## Estrutura

```
src/
├─ scenes/            # configuração de cada cena (camadas, profundidade, efeitos)
├─ motion/            # motor: Lenis + GSAP, ciclo do dia, efeitos de parallax
├─ components/        # Scene/Layer, seções e UI
├─ content/           # todos os textos (site.ts) e constantes do simulador
├─ lib/               # simulate(), formatação pt-BR, loader de imagens
└─ assets/scenes/     # PNGs das camadas (o Astro gera AVIF/WebP no build)
docs/                 # arquitetura, roadmap, conteúdo, especificação do simulador, prompts das imagens
scripts/              # recorte das imagens, checagem de camadas, teste visual, og-image
```

Documentação completa: [`ARCHITECTURE.md`](ARCHITECTURE.md) · [`docs/ROADMAP.md`](docs/ROADMAP.md) ·
[`docs/SIMULATOR.md`](docs/SIMULATOR.md).

## Créditos

Projeto de portfólio por **Patrick Borges**. Lumen Solar é uma marca fictícia: os valores do simulador são
referências aproximadas e o número de WhatsApp é inválido de propósito. Ilustrações geradas com IA.
