# Prompts de IA — Camadas do Parallax

Cada pasta de cena (`hero/`, `como-funciona/`, `beneficios/`, `simulador/`, `para-quem/`, `cta-por-do-sol/`) tem um `NN-cena.md` que lista as camadas daquela cena: **nome do arquivo final**, **onde salvar**,
**proporção** e o **prompt** (em inglês, pois os geradores respondem melhor).

## Ordem recomendada

1. A **referência de estilo** é `hero/house.jpg` (+ `como-funciona/panel.jpg`), já gerados e aprovados.
2. Em todas as gerações seguintes, anexe essas imagens como referência de estilo
   (Midjourney: `--sref <url>`; ChatGPT/Gemini/Ideogram/Firefly: "use this image as style reference").
3. Gere cena por cena, na ordem 01 → 06.

## Bloco de estilo (já incluído em cada prompt)

Todo prompt começa com `[STYLE]`. Substitua pelo texto abaixo **sem alterar nada**, para manter consistência:

```
[STYLE] = Clean stylized 3D render, soft studio lighting with gentle global illumination and soft
ambient occlusion, smooth matte materials, simplified realistic shapes with a subtle miniature/diorama
feel, soft natural shadows, minimal detail, warm optimistic mood, cohesive color palette: deep navy #0B1A33,
warm sun yellow #FFC53D, amber #F59E0B, peach #F59E6B, solar-panel blue #1E3A8A, sky blue #7CC4F2,
leaf green #2F9E6E, dark green #1C5D47, warm cream #F6EEDF. No text, no letters, no labels, no logos.
Not a photograph.
```

> Direção de arte: **render 3D suave** (decidido em 03/12/2026, substitui o vetor flat paper-cut).
> **Céus e sóis NÃO são gerados** — são feitos em CSS (gradientes), pois precisam mudar de cor com o scroll.

## Camadas isoladas (transparência)

Camadas que **não** são céu precisam de fundo transparente. Duas opções:

- **Se a ferramenta suporta PNG transparente** (ex.: ChatGPT/gpt-image com "transparent background"):
  troque `[ISOLATE]` por `on a fully transparent background, PNG`.
- **Se não suporta**: peça fundo liso e remova depois (o `rembg` usa IA, não chroma — fundo branco/cinza
  liso também funciona, desde que o objeto não seja da mesma cor). Magenta é o mais seguro:
  ```
  [ISOLATE] = isolated on a solid flat pure magenta (#FF00FF) background, no shadows on the background,
  no gradient in the background, crisp clean edges
  ```
  Remoção: `rembg i entrada.png saida.png` (`pip install "rembg[cli]"`), remove.bg, ou varinha mágica
  no Photopea/GIMP selecionando o magenta. (Magenta porque a paleta tem muito verde — chroma verde estragaria a grama.)

## Proporção: configure no gerador, não só no texto

Quase todos os geradores **ignoram "21:9" escrito no prompt** e entregam 1:1. Escolha a proporção nas
opções da ferramenta (Midjourney `--ar 21:9`; ChatGPT/Gemini/Firefly/Ideogram: seletor de proporção).
Se só sair quadrado, use **expandir/outpaint** ("generative expand") para alargar.

## Regras para camadas de paisagem (montanhas, colinas, grama)

- O elemento deve **ocupar a largura inteira** e encostar nas bordas esquerda/direita.
- O topo da imagem fica vazio (transparente) — o prompt diz em qual faixa vertical o elemento fica.
- Gere **mais largo que a tela** (21:9 ou 3:1). O parallax desloca as camadas; sobra evita bordas aparecendo.

## Especificações técnicas

| Tipo | Proporção | Resolução mínima | Formato salvo |
|---|---|---|---|
| Céu (opaco) | 16:9 | 2560 × 1440 | PNG ou JPG |
| Paisagem em faixa | 21:9 | 2560 × 1100 | PNG transparente |
| Objeto isolado | 1:1 ou 4:3 | 1500 px no maior lado | PNG transparente |
| Ilustração de card | 4:3 | 1200 × 900 | PNG transparente |

Se o gerador entregar resolução menor, faça upscale (Upscayl, gratuito) **antes** de recortar.

## Fluxo de arquivos

```
src/assets/scenes/01-hero/_raw/   ← geração original da IA (guarde as variações aqui)
src/assets/scenes/01-hero/sky.png ← versão final escolhida, recortada, com o nome exato da tabela
```

Use **exatamente** os nomes de arquivo indicados — o código das cenas vai importá-los por esse nome.

## Checklist geral

Veja [`CHECKLIST.md`](./CHECKLIST.md) — marque cada camada conforme for gerando.
O que falta regerar (com prompts prontos): [`REGERAR.md`](./REGERAR.md).

## Configuração no Leonardo.ai (ferramenta usada pelo usuário)

O prompt fica igual (`[STYLE]` + descrição + `[ISOLATE]`). Ajustes na interface (nomes podem variar por modelo/versão):

| Opção | Valor |
|---|---|
| Modelo | Um que suporte **Transparency** e **Style Reference** (ex.: Phoenix) |
| Style / preset | **3D Render** (ou "None" se o resultado ficar exagerado) |
| Aspect ratio | Pela tabela de especificações (16:9, 21:9/"custom", 4:3, 1:1) — **no seletor, não no texto** |
| Transparency | **Ligado** para camadas isoladas → aí `[ISOLATE]` = `isolated subject, plain empty background` |
| Image Guidance → Style Reference | `hero/house.jpg` (+ `como-funciona/panel.jpg`), força média |
| Prompt Enhance | **Desligado** (ele reescreve o prompt e quebra a consistência) |
| Negative prompt (se o modelo aceitar) | `text, letters, words, logo, watermark, photograph, photorealistic, sky, horizon, frame, border` |
| Seed | Ao achar um resultado bom, fixe o seed para gerar variações da mesma cena |

Dicas: o Leonardo tem limite de tamanho de prompt — se cortar, encurte o `[STYLE]` removendo a lista de hex
e deixando só os nomes das cores (`warm yellow, amber, peach, navy, solar-panel blue, leaf green, cream`).
Modelos de imagem não "leem" hex com precisão; o Style Reference pesa mais na paleta.
Para alargar uma imagem boa que saiu quadrada: **Canvas Editor → Outpaint**.
