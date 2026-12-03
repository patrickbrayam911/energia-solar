# Cena 02 — Como funciona (Manhã)

**Pasta:** `src/assets/scenes/02-como-funciona/`
**Composição:** cena fixada (pin) com scroll horizontal em 4 passos. Céu em **CSS** (sem imagem).
Raios de energia e partículas entre os passos serão **SVG/CSS animados** — não gere.

| Passo | Texto | Imagem |
|---|---|---|
| 1 | O sol ilumina os painéis | `panel.png` |
| 2 | O inversor converte a energia | `inverter.png` |
| 3 | Sua casa consome energia limpa | `home-interior.png` |
| 4 | O excedente vira crédito na rede | `grid.png` |

Todos os objetos: **mesmo ângulo (3/4, levemente de cima)** e **mesma luz (manhã, vinda da esquerda)**.

---

### 1. `panel.png` — 1:1 · transparente
```
[STYLE] A single solar panel module mounted on a simple tilted metal stand, three-quarter view from
slightly above, dark solar-panel blue #1E3A8A cells with a thin silver grid and frame, a bright diagonal
sun reflection streak across the surface, soft morning light from the left. [ISOLATE]. 1:1.
```

### 2. `inverter.png` — 1:1 · transparente
```
[STYLE] A sleek wall-mounted solar inverter box, three-quarter view from slightly above, rounded white
and cream casing with a small dark display showing a simple green lightning icon, a few cables exiting
the bottom, soft morning light from the left. [ISOLATE]. 1:1.
```

### 3. `home-interior.png` — 4:3 · transparente
```
[STYLE] A cozy cutaway vignette of a modern living room interior shown as a rounded rectangle cut-out:
a warm floor lamp turned on, a sofa in cream, a plant, a TV on the wall and a kitchen counter with a
fridge, warm yellow light, soft shadows, calm and welcoming. [ISOLATE]. 4:3.
```

### 4. `grid.png` — 4:3 · transparente
```
[STYLE] A pair of simple utility power poles connected by gently curving power lines, with a small
electricity meter box on the nearest pole showing a glowing green arrow, three-quarter view, soft morning
light from the left. [ISOLATE]. 4:3.
```

### 5. `hills-morning.png` — depth -0.3 · 21:9 · transparente
```
[STYLE] Low gently rolling hills in bright leaf green #2F9E6E with lighter sunlit tops, spanning the
entire width edge to edge, very simple, occupying the bottom 20% of the frame, everything above empty.
[ISOLATE]. 21:9.
```
