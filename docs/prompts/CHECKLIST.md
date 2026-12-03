# Checklist de assets

Direção de arte: **render 3D suave** (ver `README.md`). Céus e sóis são **CSS** — não gerar.
**Total a ter: 23 camadas.** Status em 03/12/2026:

- ✅ **Aproveitar** — imagem da 1ª rodada serve; só precisa de recorte/ajuste (feito por script, ver abaixo)
- 🔁 **Regerar** — não serve como camada
- ⬜ **Gerar** — ainda não gerada
- 🎨 **CSS** — não é imagem

## 01-hero → `src/assets/scenes/01-hero/`
| Camada | Status | Origem / observação |
|---|---|---|
| `sky` | 🎨 CSS | `hero/sky.jpg` serve só como **referência de cor** do gradiente |
| `sun` | 🎨 CSS | radial-gradient animado |
| `clouds.png` | ✅ Aproveitar | `hero/clouds.jpg` — nuvens de papel em fundo liso; recortar. Faixa estreita: repetir lado a lado no código |
| `mountains.png` | ✅ Aproveitar (parcial) | `hero/mountains.jpg` — recortar a faixa inferior; precisa **outpaint** para 21:9 (ou regerar) |
| `hills.png` | 🔁 Regerar | `hero/hills.jpg` é uma paisagem fotográfica completa |
| `house.png` | ✅ Aproveitar ⭐ | `hero/house.jpg` — recortar fundo cinza. **Referência de estilo** |
| `foreground-left.png` / `foreground-right.png` | ✅ Aproveitar | `hero/foreground.jpg` — fundo branco, moitas nas laterais; recortar e **dividir em 2** (cantos) |

## 02-como-funciona → `src/assets/scenes/02-como-funciona/`
| Camada | Status | Origem / observação |
|---|---|---|
| `panel.png` | ✅ Aproveitar ⭐ | `como-funciona/panel.jpg` — fundo branco; recortar |
| `inverter.png` | 🔁 Regerar (ou editar) | tem o texto "SOLAR INVERTER" — regerar ou apagar o texto com inpaint |
| `home-interior.png` | ✅ Aproveitar | `como-funciona/home-interior.jpg` — recortar o retângulo arredondado |
| `grid.png` | 🔁 Regerar | cena completa com céu; regerar **isolado em fundo liso** |
| `hills-morning.png` | 🔁 Regerar | foto completa |

## 03-beneficios → `src/assets/scenes/03-beneficios/`
| Camada | Status |
|---|---|
| `clouds-noon.png` | ⬜ Gerar |
| `solar-farm-far.png` | ⬜ Gerar |
| `solar-farm-near.png` | ⬜ Gerar |
| `tree-left.png` | ⬜ Gerar |

## 04-simulador → `src/assets/scenes/04-simulador/`
| Camada | Status |
|---|---|
| `city-far.png` | ⬜ Gerar |
| `rooftops.png` | ⬜ Gerar |
| `coin-sun.png` | ⬜ Gerar |

## 05-para-quem → `src/assets/scenes/05-para-quem/`
| Camada | Status |
|---|---|
| `residential.png` | ⬜ Gerar (anexar `house.jpg` como referência) |
| `commercial.png` | ⬜ Gerar |
| `rural.png` | ⬜ Gerar |

## 06-cta-por-do-sol → `src/assets/scenes/06-cta-por-do-sol/`
| Camada | Status |
|---|---|
| `sky` / `sun-setting` | 🎨 CSS |
| `mountains-dusk.png` | ⬜ Gerar (ou derivar de `mountains.png` com filtro de cor no código) |
| `hills-dusk.png` | ⬜ Gerar (ou derivar de `hills.png` com filtro) |
| `house-night.png` | ⬜ Gerar (anexar `house.jpg` como referência — mesma casa!) |
| `foreground-dusk.png` | ⬜ Gerar (ou derivar de `foreground-*` escurecido) |

**Resumo:** 6 aproveitáveis · 4 regerar · 13 novas (3 delas podem ser derivadas por filtro CSS).

## Pipeline de recorte (para os ✅)

Feito pelo agente na Fase 1/2 com script (`scripts/process-assets.py`, `rembg` + Pillow):
JPG da pasta `docs/prompts/<cena>/` → remove fundo → corta margens → upscale se < 1500px →
PNG em `src/assets/scenes/<cena>/<nome>.png`. Os originais continuam em `docs/prompts/`.

## Controle de qualidade (por imagem)
- [ ] Sem texto, marca d'água ou logo gerado pela IA
- [ ] Bordas limpas após remover o fundo (sem halo)
- [ ] Paisagens encostam nas bordas esquerda e direita
- [ ] Estilo e luz coerentes com `hero/house.jpg` e `como-funciona/panel.jpg`
- [ ] Proporção certa (configurada no gerador, não só no texto)
