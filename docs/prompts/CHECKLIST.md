# Checklist de assets

Direção de arte: **render 3D suave** (ver `README.md`). Céus e sóis são **CSS** — não gerar.
**Total a ter: 24 camadas** (contando `foreground-left`/`right` como uma). Status final em 05/12/2026 (3ª rodada processada — **todas as camadas no site**):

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
| `inverter.png` | ✅ 3ª rodada | `como-funciona/inverter1.jpg` — sem texto; recorte com rembg |
| `home-interior.png` | ✅ Aproveitar | `como-funciona/home-interior.jpg` — recortar o retângulo arredondado |
| `grid.png` | ✅ 3ª rodada | `como-funciona/grid1.jpg` — postes em base de grama; recorte com rembg |
| `hills-morning.png` | ✅ 3ª rodada | `como-funciona/hills-morning1.jpg` — mesmo estilo das colinas do hero |

## 03-beneficios → `src/assets/scenes/03-beneficios/`
| Camada | Status | Origem / observação |
|---|---|---|
| `clouds-noon.png` | ✅ Aproveitar | `beneficios/clouds-noon.jpg` — nuvens brancas de massinha em fundo laranja liso |
| `solar-farm-far.png` | ⚠️ Aproveitar | `beneficios/solar-farm-far.jpg` — tem um **sol desenhado** no céu (o sol é CSS): sai junto com o céu no recorte. Estilo um pouco mais "flat" |
| `solar-farm-near.png` | ✅ 3ª rodada | `beneficios/solar-farm-near1.jpg` — estilo 3D suave; céu preso sob os painéis removido por cor (`key_hue`) |
| `tree-left.png` | ✅ Aproveitar ⭐ | `beneficios/tree-left.jpg` — árvore de massinha em fundo laranja liso |

## 04-simulador → `src/assets/scenes/04-simulador/`
| Camada | Status | Origem / observação |
|---|---|---|
| `city-far.png` | ✅ Aproveitar | `simulador/city-far.jpg` — silhuetas de prédios na faixa inferior, encosta nas bordas; remover o céu |
| `rooftops.png` | ✅ 3ª rodada | `simulador/rooftops1.jpg` — nítido, sem tilt-shift |
| `coin-sun.png` | ✅ 3ª rodada | `beneficios/coin-sun1.jpg` — sol no lugar do "B"; recorte com rembg |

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
| `foreground-dusk.png` | ✅ 3ª rodada | `cta-por-do-sol/foreground-dusk1.jpg` — capim noturno em fundo claro; a moita da direita é a mesma espelhada |

**Resumo (3ª rodada, 04/12/2026):** 23 ✅ · 1 ⚠️ (`solar-farm-far`, sol desenhado removido no recorte). Fontes novas com sufixo `1`; as antigas ficam guardadas.

## Pipeline de recorte (para os ✅ e ⚠️)

Feito pelo agente com script (`scripts/process-assets.py`: flood fill / chave de céu / `key_hue` com OpenCV, ou `rembg`; método por imagem no MANIFEST):
JPG da pasta `docs/prompts/<cena>/` → remove fundo → corta margens → upscale se < 1500px →
PNG em `src/assets/scenes/<cena>/<nome>.png`. Os originais continuam em `docs/prompts/`.

## Controle de qualidade (por imagem)
- [x] Sem texto, marca d'água ou logo gerado pela IA
- [x] Bordas limpas após remover o fundo (sem halo)
- [x] Paisagens encostam nas bordas esquerda e direita
- [x] Estilo e luz coerentes com `hero/house.jpg` e `como-funciona/panel.jpg`
- [x] Proporção certa (configurada no gerador, não só no texto)
