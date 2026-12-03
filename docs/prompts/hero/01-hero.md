# Cena 01 — Hero (Amanhecer)

**Pasta:** `src/assets/scenes/01-hero/`
**Composição:** vale ao amanhecer; o sol nasce atrás das montanhas enquanto o usuário rola. Uma casa moderna
com painéis solares no telhado fica sobre uma colina no lado direito. O título ocupa o lado esquerdo — deixe-o "respirável".

> 🏠 **Casa-âncora** — esta mesma descrição é reutilizada na cena 06. Não altere:
> `a modern single-story house with a pitched gable roof, white walls, warm wooden accents, large windows,
> and a neat array of dark blue solar panels covering the roof`

---

### 1. `sky.png` — depth -1 · 16:9 · opaco  ❌ **NÃO GERAR — feito em CSS**
```
[STYLE] Wide dawn sky background, smooth vertical gradient from deep indigo #2B2D5C at the top through
soft violet to warm peach #F59E6B and pale golden yellow near the horizon at the bottom, a few faint
fading stars in the upper area, no sun, no clouds, no landscape, empty and calm. 16:9.
```

### 2. `sun.png` — depth -0.8 · 1:1 · transparente  ❌ **NÃO GERAR — feito em CSS**
```
[STYLE] A single large rising sun: a perfect circle in warm yellow #FFC53D with a soft glowing halo of
amber and peach light fading outward, gentle concentric glow rings, centered. [ISOLATE]. 1:1.
```

### 3. `clouds.png` — depth -0.7 · 21:9 · transparente
```
[STYLE] A loose horizontal band of soft stylized paper-cut clouds lit from below by dawn light, pink and
peach undersides with cream tops, scattered across the full width in the upper half of the frame, lower
half empty. [ISOLATE]. 21:9.
```

### 4. `mountains.png` — depth -0.6 · 21:9 · transparente
```
[STYLE] A distant mountain range silhouette spanning the entire width edge to edge, layered soft peaks
in muted dusty purple and desaturated blue with atmospheric haze, the mountains occupy the bottom 45% of
the frame, everything above is empty. [ISOLATE]. 21:9.
```

### 5. `hills.png` — depth -0.3 · 21:9 · transparente
```
[STYLE] Gently rolling green hills spanning the entire width edge to edge, leaf green #2F9E6E and dark
green #1C5D47 with warm dawn rim light on the hilltops, a few simple rounded trees scattered, a slightly
higher hill on the right third, the hills occupy the bottom 35% of the frame, everything above is empty.
[ISOLATE]. 21:9.
```

### 6. `house.png` — depth +0.2 · 4:3 · transparente  ⭐ referência de estilo
```
[STYLE] Three-quarter view of a modern single-story house with a pitched gable roof, white walls, warm
wooden accents, large windows, and a neat array of dark blue solar panels covering the roof, the panels
catching a warm golden glint of sunrise, sitting on a small patch of green grass with two small round
bushes, soft dawn light from the left. [ISOLATE]. 4:3.
```

### 7. `foreground.png` — depth +0.5 · 21:9 · transparente
```
[STYLE] Close foreground framing layer: tall grass blades, wildflowers in yellow and cream, and broad
leaves in dark green #1C5D47 rising from the bottom edge, denser at the left and right corners and lower
in the center, spanning the full width, occupying the bottom 25% of the frame, everything above empty.
[ISOLATE]. 21:9.
```

### ~~(Opcional) `sky-mobile.png`~~ ❌ não necessário — céu em CSS
Mesmo prompt do `sky.png`, trocando `16:9` por `9:16, vertical composition`.
