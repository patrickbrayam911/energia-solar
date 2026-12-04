# Checklist de assets

Direção de arte: **render 3D suave** (ver `README.md`). Céus e sóis são **CSS** — não gerar.
**Total a ter: 24 camadas** (contando `foreground-left`/`right` como uma). Status em 04/12/2026 (2ª rodada revisada):

- ✅ **Aproveitar** — serve; só precisa de recorte/ajuste (feito por script, ver abaixo)
- ⚠️ **Aproveitar com ressalva** — dá para usar, mas tem um problema anotado (estilo, recorte difícil etc.)
- 🔁 **Regerar** — não serve como camada
- 🎨 **CSS** — não é imagem

> **Observação geral:** todas as imagens são 1024×1024. As paisagens (montanhas, colinas, cidade,
> primeiro plano) precisam cobrir telas 21:9: o script vai cortar a faixa útil e fazer upscale;
> se ficarem esticadas/borradas, o ideal é **outpaint para 21:9** (ou regerar já em 21:9 no gerador).

## 01-hero → `src/assets/scenes/01-hero/`
| Camada | Status | Origem / observação |
|---|---|---|
| `sky` | 🎨 CSS | `hero/sky.jpg` serve só como **referência de cor** do gradiente |
| `sun` | 🎨 CSS | radial-gradient animado |
| `clouds.png` | ✅ Aproveitar | `hero/clouds.jpg` — nuvens de papel rosadas em fundo azul liso; recortar. Faixa estreita: repetir lado a lado no código |
| `mountains.png` | ✅ Aproveitar | `hero/mountains.jpg` — cordilheira em camadas, encosta nas bordas; remover o céu |
| `hills.png` | ✅ Aproveitar | `hero/hills.jpg` (**regerada**) — colinas estilizadas com luz da manhã; remover o céu |
| `house.png` | ✅ Aproveitar ⭐ | `hero/house.jpg` — recortar fundo bege. **Referência de estilo** |
| `foreground-left.png` / `foreground-right.png` | ✅ Aproveitar | `hero/foreground.jpg` — capim com margaridas na faixa inferior inteira; recortar e **dividir em 2** (metades esquerda/direita) |

## 02-como-funciona → `src/assets/scenes/02-como-funciona/`
Nenhuma imagem desta cena mudou na 2ª rodada.

| Camada | Status | Origem / observação |
|---|---|---|
| `panel.png` | ✅ Aproveitar ⭐ | `como-funciona/panel.jpg` — fundo branco; recortar |
| `inverter.png` | 🔁 Regerar (ou editar) | tem o texto "SOLAR INVERTER" e estilo foto de produto — regerar ou apagar o texto com inpaint |
| `home-interior.png` | ✅ Aproveitar | `como-funciona/home-interior.jpg` — recortar o retângulo arredondado |
| `grid.png` | 🔁 Regerar | foto realista com céu; regerar **isolado em fundo liso**, no estilo 3D suave |
| `hills-morning.png` | 🔁 Regerar (ou derivar) | foto realista. Alternativa: **derivar de `hero/hills.jpg`** com filtro de cor no código |

## 03-beneficios → `src/assets/scenes/03-beneficios/`
| Camada | Status | Origem / observação |
|---|---|---|
| `clouds-noon.png` | ✅ Aproveitar | `beneficios/clouds-noon.jpg` — nuvens brancas de massinha em fundo laranja liso |
| `solar-farm-far.png` | ⚠️ Aproveitar | `beneficios/solar-farm-far.jpg` — tem um **sol desenhado** no céu (o sol é CSS): sai junto com o céu no recorte. Estilo um pouco mais "flat" |
| `solar-farm-near.png` | ⚠️ Aproveitar | `beneficios/solar-farm-near.jpg` — fileira de painéis na grama; estilo mais **realista** que o resto. Remover o céu |
| `tree-left.png` | ✅ Aproveitar ⭐ | `beneficios/tree-left.jpg` — árvore de massinha em fundo laranja liso |

## 04-simulador → `src/assets/scenes/04-simulador/`
| Camada | Status | Origem / observação |
|---|---|---|
| `city-far.png` | ✅ Aproveitar | `simulador/city-far.jpg` — silhuetas de prédios na faixa inferior, encosta nas bordas; remover o céu |
| `rooftops.png` | ⚠️ Aproveitar | `simulador/rooftops.jpg` — telhados com painéis; estilo **foto tilt-shift** (desfoque nas bordas), diferente do 3D suave. Remover o céu |
| `coin-sun.png` | 🔁 Regerar (ou editar) | `simulador/coin-sun.jpg` — a moeda tem um **"B" que lembra Bitcoin**; trocar por um sol ou "R$" (inpaint). O brilho e o reflexo atrapalham o recorte: o halo pode ser CSS |

## 05-para-quem → `src/assets/scenes/05-para-quem/`
São ilustrações de card: o fundo pode ser mantido dentro do card ou removido.

| Camada | Status | Origem / observação |
|---|---|---|
| `residential.png` | ✅ Aproveitar | `para-quem/residential.jpg` — casa isométrica com carros e sol laranja atrás. Não é a mesma casa do hero (aceitável num card) |
| `commercial.png` | ✅ Aproveitar | `para-quem/commercial.jpg` — loja isométrica com disco laranja atrás |
| `rural.png` | ✅ Aproveitar | `para-quem/rural.jpg` — fazenda em base redonda, sem disco atrás (inconsistente com as outras duas; ok se o fundo for removido) |

## 06-cta-por-do-sol → `src/assets/scenes/06-cta-por-do-sol/`
| Camada | Status | Origem / observação |
|---|---|---|
| `sky` / `sun-setting` | 🎨 CSS | — |
| `mountains-dusk.png` | ✅ Aproveitar | `cta-por-do-sol/mountains-dusk.jpg` — camadas azuladas; remover o céu. **Descartar `mountains-dusk1.jpg`** (tem sol e nuvens) |
| `hills-dusk.png` | ✅ Aproveitar | `cta-por-do-sol/hills-dusk.jpg` — colinas com luz dourada; remover o céu |
| `house-night.png` | ✅ Aproveitar ⭐ | `cta-por-do-sol/house-night.jpg` — janelas acesas. As janelas da frente diferem um pouco da `house.jpg` do hero |
| `foreground-dusk.png` | ⚠️ Aproveitar (ou derivar) | `cta-por-do-sol/foreground-dusk.jpg` — capim escuro em fundo escuro com brilho laranja e vaga-lumes: **recorte difícil**. Plano B: derivar de `foreground-*` escurecido no código (os vaga-lumes podem ser CSS) |

**Resumo:** 16 ✅ · 4 ⚠️ · 4 🔁 (`inverter`, `grid`, `hills-morning`, `coin-sun`) — duas delas
(`hills-morning`, `inverter`) têm saída sem regerar (filtro / inpaint).

## Pipeline de recorte (para os ✅ e ⚠️)

Feito pelo agente na Fase 2 com script (`scripts/process-assets.py`, `rembg` + Pillow):
JPG da pasta `docs/prompts/<cena>/` → remove fundo → corta margens → upscale se < 1500px →
PNG em `src/assets/scenes/<cena>/<nome>.png`. Os originais continuam em `docs/prompts/`.

## Controle de qualidade (por imagem)
- [ ] Sem texto, marca d'água ou logo gerado pela IA
- [ ] Bordas limpas após remover o fundo (sem halo)
- [ ] Paisagens encostam nas bordas esquerda e direita
- [ ] Estilo e luz coerentes com `hero/house.jpg` e `como-funciona/panel.jpg`
- [ ] Proporção certa (configurada no gerador, não só no texto)
