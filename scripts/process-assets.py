#!/usr/bin/env python3
"""
Recorta as imagens geradas por IA e salva as camadas finais do parallax.

    docs/prompts/<pasta>/<origem>.(png|jpg)  →  src/assets/scenes/<cena>/<nome>.png

Passos: remove o fundo → corta as margens transparentes → upscale se o maior lado < 1500px →
PNG otimizado. Os originais em docs/prompts/ nunca são alterados.

Métodos de remoção de fundo (por camada, no MANIFEST):
  flood  "varinha mágica" a partir das bordas, tolerante a degradê (fundos lisos ou céu limpo)
  sky    estima a cor do céu linha a linha e usa a diferença como alfa: névoa fica
         semitransparente (montanhas em camadas, skyline)
  rembg  IA (rembg/isnet) — para objetos sobre fundo complexo

Uso (a partir da raiz do projeto):
    .venv/bin/python scripts/process-assets.py                  # tudo do MANIFEST
    .venv/bin/python scripts/process-assets.py 01-hero/house    # só algumas camadas
    .venv/bin/python scripts/process-assets.py --preview /tmp/x # + folha de conferência

Setup: python3 -m venv .venv && .venv/bin/pip install "rembg[cpu]" pillow opencv-python-headless numpy
"""

from __future__ import annotations

import argparse
import sys
from dataclasses import dataclass
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "docs" / "prompts"
OUT = ROOT / "src" / "assets" / "scenes"

MIN_SIDE = 1500
ALPHA_THRESHOLD = 8  # alfa abaixo disso conta como transparente no corte das margens


@dataclass(frozen=True)
class Job:
    scene: str  # pasta em src/assets/scenes/
    name: str  # nome final (sem .png)
    source: str  # <pasta>/<arquivo sem extensão> em docs/prompts/
    method: str = "flood"  # 'flood' | 'sky' | 'rembg' | 'keep' (mantém o fundo: ilustração de card)
    seeds: str = "border"  # flood: 'border' (4 bordas) | 'top' (só o topo: paisagens)
    tol: int = 3  # flood: diferença máxima entre pixels vizinhos
    split: str | None = None  # 'left' | 'right': metade da imagem (moitas do primeiro plano)
    main_only: bool = False  # descarta pedaços soltos (ex.: sol desenhado no céu de uma paisagem)
    # Depois do flood: apaga pixels claros nesse intervalo de matiz (OpenCV, 0–180) em qualquer lugar —
    # pega o céu preso entre objetos (ex.: triângulos sob os painéis). (matiz_min, matiz_max, brilho_min)
    key_hue: tuple[int, int, int] | None = None


# Camadas ✅/⚠️ do docs/prompts/CHECKLIST.md. Fontes com sufixo "1" = 3ª rodada (REGERAR.md, 04/12/2026);
# as versões antigas ficam guardadas ao lado.
# Conferidas (04/12/2026): todas as camadas abaixo saem limpas. Cards de 05-para-quem mantêm o fundo.
MANIFEST: list[Job] = [
    Job("01-hero", "clouds", "hero/clouds"),
    Job("01-hero", "mountains", "hero/mountains", method="sky"),
    Job("01-hero", "hills", "hero/hills", seeds="top"),
    Job("01-hero", "house", "hero/house"),
    Job("01-hero", "foreground-left", "hero/foreground", seeds="top", split="left"),
    Job("01-hero", "foreground-right", "hero/foreground", seeds="top", split="right"),
    Job("02-como-funciona", "panel", "como-funciona/panel"),
    Job("02-como-funciona", "home-interior", "como-funciona/home-interior"),
    Job("02-como-funciona", "inverter", "como-funciona/inverter1", method="rembg"),
    Job("02-como-funciona", "grid", "como-funciona/grid1", method="rembg"),
    Job("02-como-funciona", "hills-morning", "como-funciona/hills-morning1", seeds="top"),
    Job("03-beneficios", "clouds-noon", "beneficios/clouds-noon"),
    Job("03-beneficios", "solar-farm-far", "beneficios/solar-farm-far", seeds="top", main_only=True),
    Job("03-beneficios", "solar-farm-near", "beneficios/solar-farm-near1", seeds="top", key_hue=(16, 32, 185)),
    Job("03-beneficios", "tree-left", "beneficios/tree-left"),
    Job("04-simulador", "coin-sun", "beneficios/coin-sun1", method="rembg"),
    Job("04-simulador", "city-far", "simulador/city-far", method="sky"),
    Job("04-simulador", "rooftops", "simulador/rooftops1", seeds="top"),
    Job("05-para-quem", "residential", "para-quem/residential", method="keep"),
    Job("05-para-quem", "commercial", "para-quem/commercial", method="keep"),
    Job("05-para-quem", "rural", "para-quem/rural", method="keep"),
    Job("06-cta-por-do-sol", "mountains-dusk", "cta-por-do-sol/mountains-dusk", method="sky"),
    Job("06-cta-por-do-sol", "hills-dusk", "cta-por-do-sol/hills-dusk", seeds="top", main_only=True),
    Job("06-cta-por-do-sol", "house-night", "cta-por-do-sol/house-night", method="rembg"),
    Job("06-cta-por-do-sol", "foreground-dusk", "cta-por-do-sol/foreground-dusk1"),
]


def find_source(source: str) -> Path | None:
    """Prefere PNG (pode já vir transparente do gerador) a JPG."""
    for ext in (".png", ".jpg", ".jpeg", ".webp"):
        path = SRC / f"{source}{ext}"
        if path.exists():
            return path
    return None


_sessions: dict[str, object] = {}


def remove_rembg(img: Image.Image) -> Image.Image:
    from rembg import new_session, remove  # import tardio: carregar o modelo é lento

    if "isnet" not in _sessions:
        _sessions["isnet"] = new_session("isnet-general-use")
    return remove(img, session=_sessions["isnet"], post_process_mask=True)  # type: ignore[return-value]


def remove_flood(img: Image.Image, seeds: str, tol: int) -> Image.Image:
    """Flood fill de faixa flutuante (compara com o vizinho, não com a semente):
    segue degradês suaves do fundo e para nas bordas dos objetos."""
    rgb = np.array(img.convert("RGB"))
    h, w = rgb.shape[:2]
    smooth = cv2.bilateralFilter(rgb, 9, 40, 9)
    mask = np.zeros((h + 2, w + 2), np.uint8)
    step = 8
    points = [(x, 0) for x in range(0, w, step)]
    if seeds == "border":
        points += [(x, h - 1) for x in range(0, w, step)]
        points += [(0, y) for y in range(0, h, step)] + [(w - 1, y) for y in range(0, h, step)]
    flags = 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8)
    for x, y in points:
        if mask[y + 1, x + 1] == 0:
            cv2.floodFill(smooth, mask, (x, y), 0, (tol,) * 3, (tol,) * 3, flags)
    background = cv2.morphologyEx(mask[1:-1, 1:-1], cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    alpha = cv2.erode(255 - background, np.ones((2, 2), np.uint8))
    alpha = cv2.GaussianBlur(alpha, (3, 3), 0)  # borda suave, sem serrilhado
    return Image.fromarray(np.dstack([rgb, alpha]), "RGBA")


def remove_sky(img: Image.Image, lo: float = 10, hi: float = 34, row_tol: float = 9) -> Image.Image:
    """Alfa = distância até a cor do céu daquela linha. Acima do horizonte o céu é a mediana
    da linha; abaixo, repete a última linha de céu. Cores "des-misturadas" do fundo."""
    rgb = np.array(img.convert("RGB")).astype(np.float32)
    h = rgb.shape[0]
    smooth = cv2.GaussianBlur(rgb, (0, 0), 1.5)
    median = np.median(smooth, axis=1)
    deviation = np.percentile(np.abs(smooth - median[:, None, :]).max(axis=2), 97, axis=1)
    start = h // 20  # ignora vinheta/ruído no topo
    # Céu com vinheta varia na horizontal: a tolerância acompanha o "ruído" do terço de cima.
    row_tol = max(row_tol, 2.2 * float(np.median(deviation[start : h // 3])))
    rough = deviation > row_tol
    horizon = next((y for y in range(start, h - 3) if rough[y : y + 3].all()), h)
    sky = median.copy()
    sky[horizon:] = median[max(horizon - 1, 0)]
    dist = np.linalg.norm(smooth - sky[:, None, :], axis=2)
    alpha = np.clip((dist - lo) / (hi - lo), 0, 1)
    alpha[:horizon] = 0
    alpha = np.maximum.accumulate(alpha, axis=0)  # descendo, nunca volta a ficar transparente
    a = alpha[..., None]
    fg = np.where(a > 0.02, (rgb - (1 - a) * sky[:, None, :]) / np.maximum(a, 0.02), rgb)
    return Image.fromarray(np.dstack([np.clip(fg, 0, 255), alpha * 255]).astype(np.uint8), "RGBA")


def keep_main_component(img: Image.Image) -> Image.Image:
    """Mantém só o maior bloco opaco (a paisagem); some com sol, riscos e pássaros soltos."""
    rgba = np.array(img)
    solid = (rgba[..., 3] > 32).astype(np.uint8)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(solid, connectivity=8)
    if count <= 2:
        return img
    main = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    keep = cv2.dilate((labels == main).astype(np.uint8), np.ones((5, 5), np.uint8))  # preserva a borda suave
    rgba[..., 3] = (rgba[..., 3] * keep).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def remove_hue(img: Image.Image, lo: int, hi: int, min_value: int) -> Image.Image:
    """Apaga o fundo preso (sem contato com a borda) pela cor: matiz entre lo–hi e brilho alto."""
    rgba = np.array(img)
    hsv = cv2.cvtColor(rgba[..., :3], cv2.COLOR_RGB2HSV)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    bg = ((h >= lo) & (h <= hi) & (v >= min_value) & (s >= 60)).astype(np.uint8)
    bg = cv2.morphologyEx(bg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))  # ignora pixels soltos
    keep = cv2.GaussianBlur((1 - bg).astype(np.float32), (5, 5), 0)
    rgba[..., 3] = (rgba[..., 3] * keep).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def already_transparent(img: Image.Image) -> bool:
    if img.mode != "RGBA":
        return False
    lo, _ = img.getchannel("A").getextrema()
    return lo < 250


def trim(img: Image.Image) -> Image.Image:
    alpha = img.getchannel("A").point(lambda a: 255 if a > ALPHA_THRESHOLD else 0)
    box = alpha.getbbox()
    return img.crop(box) if box else img


def upscale(img: Image.Image) -> Image.Image:
    if max(img.size) >= MIN_SIDE:
        return img
    factor = 2 if max(img.size) * 2 >= MIN_SIDE else -(-MIN_SIDE // max(img.size))
    return img.resize((img.width * factor, img.height * factor), Image.LANCZOS)


def process(job: Job) -> Path | None:
    src = find_source(job.source)
    if not src:
        print(f"  ✗ {job.scene}/{job.name}: origem não encontrada ({job.source}.*)")
        return None

    img = Image.open(src).convert("RGBA")
    if job.method == "keep":
        pass
    elif not already_transparent(img):
        if job.method == "sky":
            img = remove_sky(img)
        elif job.method == "rembg":
            img = remove_rembg(img)
        else:
            img = remove_flood(img, job.seeds, job.tol)

    if job.key_hue:
        img = remove_hue(img, *job.key_hue)

    if job.main_only:
        img = keep_main_component(img)

    if job.split:
        half = img.width // 2
        img = img.crop((0, 0, half, img.height) if job.split == "left" else (half, 0, img.width, img.height))

    img = upscale(trim(img))

    out = OUT / job.scene / f"{job.name}.png"
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, optimize=True)
    print(f"  ✓ {job.scene}/{job.name}.png  {img.width}×{img.height}  ← {src.relative_to(ROOT)}")
    return out


def checkerboard(size: tuple[int, int], cell: int = 16) -> Image.Image:
    bg = Image.new("RGB", size, (235, 235, 235))
    draw = ImageDraw.Draw(bg)
    for y in range(0, size[1], cell):
        for x in range((y // cell % 2) * cell, size[0], cell * 2):
            draw.rectangle((x, y, x + cell - 1, y + cell - 1), fill=(200, 200, 200))
    return bg


def preview(paths: list[Path], dest: Path) -> None:
    """Folha com cada camada sobre xadrez, para conferir halos e cortes."""
    tile = 360
    cols = 4
    rows = -(-len(paths) // cols)
    sheet = Image.new("RGB", (tile * cols, (tile + 24) * rows), "white")
    draw = ImageDraw.Draw(sheet)
    for i, path in enumerate(paths):
        img = Image.open(path)
        img.thumbnail((tile - 8, tile - 8))
        cell = checkerboard(img.size)
        cell.paste(img, (0, 0), img)
        x, y = (i % cols) * tile, (i // cols) * (tile + 24)
        sheet.paste(cell, (x + 4, y + 24))
        draw.text((x + 4, y + 4), f"{path.parent.name}/{path.name}", fill="black")
    dest.mkdir(parents=True, exist_ok=True)
    sheet.save(dest / "assets-preview.jpg", quality=85)
    print(f"Prévia: {dest / 'assets-preview.jpg'}")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("only", nargs="*", help="filtra por <cena>/<nome> (ex.: 01-hero/house) ou <cena>")
    parser.add_argument("--preview", type=Path, help="pasta onde salvar a folha de conferência")
    args = parser.parse_args()

    jobs = [
        j for j in MANIFEST if not args.only or any(f"{j.scene}/{j.name}".startswith(o) for o in args.only)
    ]
    if not jobs:
        print("Nenhuma camada corresponde ao filtro.")
        return 1

    print(f"Processando {len(jobs)} camada(s)…")
    done = [p for p in (process(j) for j in jobs) if p]
    if args.preview and done:
        preview(done, args.preview)
    return 0 if len(done) == len(jobs) else 1


if __name__ == "__main__":
    sys.exit(main())
