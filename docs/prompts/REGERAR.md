# O que regerar — 3ª rodada

Lista tirada da revisão do `CHECKLIST.md` (04/12/2026). Os prompts abaixo já vêm **prontos para colar**
(estilo curto embutido, sem `[STYLE]`/`[ISOLATE]` para substituir) e foram ajustados para corrigir
o que deu errado na rodada anterior.

## Configuração do Leonardo.ai (vale para todas)

| Opção | Valor |
|---|---|
| Modelo | Phoenix (ou outro com **Transparency** + **Style Reference**) |
| Style / preset | **3D Render** |
| Transparency | **Ligado** |
| Style Reference | `docs/prompts/hero/house.jpg` + `docs/prompts/como-funciona/panel.jpg`, força média (+ a referência extra de cada item) |
| Prompt Enhance | **Desligado** |
| Negative prompt | `text, letters, words, logo, watermark, photograph, photorealistic, realistic photo, sky, horizon, sun, frame, border` |
| Aspect ratio | O indicado em cada item, **no seletor** (não só no texto) |

## Onde salvar

Salve na **pasta da cena dentro de `docs/prompts/`**, com o **nome exato** indicado,
**substituindo** o arquivo antigo (a versão anterior fica guardada no histórico do git).
Pode ser `.jpg` ou `.png` — se o Leonardo entregar PNG transparente, salve como `.png` e apague o `.jpg`
antigo de mesmo nome. Depois eu recorto tudo para `src/assets/scenes/` com o script.

---

## 🔁 Obrigatórias (4)

### 1. `inverter` — Cena 02 · 1:1
**Problema anterior:** texto "SOLAR INVERTER" escrito na caixa e cara de foto de produto.
**Salvar em:** `docs/prompts/como-funciona/inverter.jpg` (ou `.png`)
**Referência extra:** `docs/prompts/como-funciona/panel.jpg` (mesmo ângulo e luz)
**Alternativa sem regerar:** no Canvas Editor do Leonardo, use inpaint só na área do texto com o prompt
`smooth plain cream surface`.

```
Clean stylized 3D render, soft studio lighting, smooth matte materials, simplified toy-like shapes with a
subtle miniature diorama feel, soft shadows, minimal detail, warm optimistic mood. A small wall-mounted
solar inverter box, three-quarter view from slightly above, rounded cream casing with soft beveled
edges, a small dark screen showing only a simple green lightning bolt icon, three short cables exiting
the bottom, soft morning light from the left. Completely blank casing with no writing. Isolated subject,
plain empty background. No text, no letters, no labels, no logos. Not a photograph.
```

### 2. `grid` — Cena 02 · 4:3
**Problema anterior:** foto realista com céu e horizonte — não dá para recortar.
**Salvar em:** `docs/prompts/como-funciona/grid.jpg` (ou `.png`)
**Referência extra:** `docs/prompts/como-funciona/panel.jpg`

```
Clean stylized 3D render, soft studio lighting, smooth matte materials, simplified toy-like shapes with a
subtle miniature diorama feel, soft shadows, minimal detail, warm optimistic mood. Two small stylized
wooden utility power poles standing on a small round patch of green grass, connected by gently curving
power lines, a small cream electricity meter box on the nearest pole with a glowing green two-way arrow,
three-quarter view from slightly above, soft morning light from the left. Isolated diorama object,
plain empty background, no sky, no landscape. No text, no letters, no logos. Not a photograph.
```

### 3. `hills-morning` — Cena 02 · 21:9
**Problema anterior:** foto realista de colinas.
**Salvar em:** `docs/prompts/como-funciona/hills-morning.jpg` (ou `.png`)
**Referência extra:** `docs/prompts/hero/hills.jpg` (mesmo estilo das colinas do hero)
**Alternativa sem regerar:** pular esta — eu derivo do `hero/hills.jpg` com filtro de cor no código.

```
Clean stylized 3D render, soft studio lighting, smooth matte materials, simplified shapes with a subtle
miniature diorama feel, soft shadows, minimal detail. Low gently rolling smooth hills in bright leaf
green with lighter sunlit tops, a few tiny round trees, spanning the entire width edge to edge, the
hills occupy only the bottom 25% of the image, everything above is empty plain background.
No text, no logos. Not a photograph.
```

### 4. `coin-sun` — Cena 04 · 1:1
**Problema anterior:** a moeda tem um "B" que lembra **Bitcoin**; o halo de brilho e o reflexo no chão
atrapalham o recorte. (O brilho em volta será feito em CSS — não precisa vir na imagem.)
**Salvar em:** `docs/prompts/simulador/coin-sun.jpg` (ou `.png`)
**Referência extra:** `docs/prompts/beneficios/tree-left.jpg` (estilo "massinha" que ficou bom)
**Alternativa sem regerar:** inpaint só no centro da moeda com `embossed simple sun symbol with rays`.

```
Clean stylized 3D render, soft studio lighting, smooth materials, simplified toy-like shapes, soft
shadows, minimal detail, warm optimistic mood. A single chunky golden coin seen slightly from the front
at an angle, with a simple embossed sun symbol (a circle with short rays) in the center, smooth rounded
rim, warm amber and yellow tones. No glow, no halo, no reflection, no floor. Isolated subject, plain
empty background. No text, no letters, no numbers, no currency symbols, no logos. Not a photograph.
```

---

## ⚠️ Opcionais (dão para usar como estão — regere só se sobrar crédito)

### 5. `rooftops` — Cena 04 · 21:9
**Problema:** estilo de foto tilt-shift (desfoque nas bordas), destoa do resto.
**Salvar em:** `docs/prompts/simulador/rooftops.jpg` (ou `.png`)
**Referência extra:** `docs/prompts/para-quem/residential.jpg`

```
Clean stylized 3D render, soft studio lighting, smooth matte materials, simplified toy-like houses with a
miniature diorama feel, soft shadows, minimal detail, everything in sharp focus. A row of small
residential rooftops seen from slightly above, terracotta and grey pitched roofs, many covered with dark
blue solar panels reflecting warm amber late-afternoon light, a few small round trees between houses,
spanning the entire width edge to edge, occupying the bottom 35% of the image, everything above is empty
plain background. No text, no logos. Not a photograph, no blur, no depth of field.
```

### 6. `solar-farm-near` — Cena 03 · 21:9
**Problema:** estilo realista demais (grama de foto).
**Salvar em:** `docs/prompts/beneficios/solar-farm-near.jpg` (ou `.png`)
**Referência extra:** `docs/prompts/como-funciona/panel.jpg`

```
Clean stylized 3D render, soft studio lighting, smooth matte materials, simplified shapes with a subtle
miniature diorama feel, soft shadows, minimal detail. A close row of large tilted solar panels on simple
metal stands, dark blue cells with bright white midday reflections, on smooth stylized green grass,
spanning the entire width edge to edge, occupying the bottom 30% of the image, everything above is
empty plain background. No text, no logos. Not a photograph.
```

### 7. `foreground-dusk` — Cena 06 · 21:9
**Problema:** capim escuro sobre fundo escuro com brilho laranja — recorte difícil.
**Salvar em:** `docs/prompts/cta-por-do-sol/foreground-dusk.jpg` (ou `.png`)
**Referência extra:** `docs/prompts/hero/foreground.jpg` (mesmo capim, versão noturna)
**Alternativa sem regerar:** pular — eu escureço o `foreground` do hero no código e faço os vaga-lumes em CSS.

```
Clean stylized 3D render, soft lighting, smooth matte materials, simplified shapes. Tall stylized grass
blades and broad leaves in dark navy-green with a thin warm orange rim light on their edges, rising from
the bottom edge, denser at the left and right corners and lower in the center, spanning the full width,
occupying the bottom 25% of the image, everything above is empty plain light grey background.
No glow, no fireflies, no sky. No text, no logos. Not a photograph.
```
> Fundo **claro** de propósito: contraste com o capim escuro facilita o recorte.

---

## Checklist desta rodada
- [*] 1. `inverter`
- [*] 2. `grid`
- [*] 3. `hills-morning` (ou derivar no código)
- [*] 4. `coin-sun`
- [*] 5. `rooftops` (opcional)
- [*] 6. `solar-farm-near` (opcional)
- [*] 7. `foreground-dusk` (opcional ou derivar no código)

**Rodada concluída e processada em 04/12/2026** (ver `CHECKLIST.md`).
