"""Versões otimizadas das capturas dos projetos (Fase 3; decisão E17: imagens otimizadas no build).

Lê os originais PNG em assets/capturas/<projeto>/ (gerados por scripts/capture-projects.mjs)
e grava em public/capturas/<projeto>/ as versões AVIF e WebP nas larguras da DESIGN-SPEC §7
(480, 960 e 1440 px), sem ampliar além do original. Grava também content/capturas.json com
as dimensões de cada imagem, para a página reservar o espaço certo (sem deslocamento).

Requer (fora do projeto, só para gerar): Python com pillow 12.3.0 (com AVIF e WebP).
Uso, na raiz do repositório:  python3 scripts/build-images.py
"""

import json
from pathlib import Path

from PIL import Image

SOURCE = Path("assets/capturas")
OUTPUT = Path("public/capturas")
WIDTHS = (480, 960, 1440)


def main() -> None:
    metadata: dict[str, dict[str, dict]] = {}
    for original in sorted(SOURCE.glob("*/*.png")):
        project, name = original.parent.name, original.stem
        image = Image.open(original).convert("RGB")
        widths = [w for w in WIDTHS if w < image.width] + [min(image.width, WIDTHS[-1])]
        widths = sorted(set(widths))
        target = OUTPUT / project
        target.mkdir(parents=True, exist_ok=True)
        for width in widths:
            height = round(image.height * width / image.width)
            resized = image.resize((width, height), Image.Resampling.LANCZOS)
            resized.save(target / f"{name}-{width}.avif", quality=60)
            resized.save(target / f"{name}-{width}.webp", quality=80, method=6)
        metadata.setdefault(project, {})[name] = {
            "width": image.width,
            "height": image.height,
            "widths": widths,
        }
        print(f"{original} → {len(widths)} larguras × AVIF/WebP")
    Path("content/capturas.json").write_text(json.dumps(metadata, indent=2) + "\n")


if __name__ == "__main__":
    main()
