# Cena 06 — CTA final (Pôr do sol → Noite)

**Pasta:** `src/assets/scenes/06-cta-por-do-sol/`
**Composição:** espelho do Hero. O sol se põe, o céu escurece (overlay CSS), estrelas surgem (CSS/SVG)
e **a mesma casa** acende as janelas — mensagem: "a energia continua com bateria".
Use `01-hero/house.png` como **imagem de referência** para a casa.

---

### 1. `sky.png` — depth -1 · 16:9 · opaco  ❌ **NÃO GERAR — feito em CSS**
```
[STYLE] Wide sunset sky background, smooth vertical gradient from deep navy #0B1A33 at the top through
purple and magenta-pink to glowing orange #F59E0B and golden yellow at the horizon at the bottom, a few
faint stars appearing in the upper area, no sun, no clouds, no landscape. 16:9.
```

### 2. `sun-setting.png` — depth -0.8 · 1:1 · transparente  ❌ **NÃO GERAR — feito em CSS**
```
[STYLE] A single large setting sun: a perfect circle in deep orange-amber #F59E0B with a soft red-orange
glowing halo fading outward, centered. [ISOLATE]. 1:1.
```

### 3. `mountains-dusk.png` — depth -0.6 · 21:9 · transparente
```
[STYLE] A distant mountain range silhouette spanning the entire width edge to edge, layered soft peaks
in deep purple and dark indigo with a thin warm orange rim light on the ridges, the mountains occupy the
bottom 45% of the frame, everything above is empty. [ISOLATE]. 21:9.
```

### 4. `hills-dusk.png` — depth -0.3 · 21:9 · transparente
```
[STYLE] Gently rolling hills in very dark green #1C5D47 shading to near-black navy, spanning the entire
width edge to edge, a few simple rounded tree silhouettes, a slightly higher hill on the right third,
occupying the bottom 35% of the frame, everything above is empty. [ISOLATE]. 21:9.
```

### 5. `house-night.png` — depth +0.2 · 4:3 · transparente
```
[STYLE] Three-quarter view of a modern single-story house with a pitched gable roof, white walls, warm
wooden accents, large windows, and a neat array of dark blue solar panels covering the roof, at dusk:
all windows glowing with warm yellow interior light, a small wall-mounted home battery unit beside the
door with a green glowing indicator, a warm porch light, sitting on a small patch of dark grass with two
small round bushes, cool blue-purple ambient light. [ISOLATE]. 4:3.
```

### 6. `foreground-dusk.png` — depth +0.5 · 21:9 · transparente
```
[STYLE] Close foreground framing layer at dusk: tall grass blades and broad leaves as dark navy-green
silhouettes with a thin warm orange rim light, a few tiny glowing fireflies, rising from the bottom edge,
denser at the left and right corners and lower in the center, spanning the full width, occupying the
bottom 25% of the frame, everything above empty. [ISOLATE]. 21:9.
```
