"""Gera os ícones do site a partir da fonte versionada (Fase 3; Briefing §12, E17).

Monograma "R" em Manrope 600, Bone sobre um quadrado Graphite, sem cantos arredondados
(DESIGN-SPEC §5: raio 0). Saídas, servidas pelo Next.js como metadados de arquivo:
  app/icon.svg        favicon vetorial (navegadores atuais)
  app/favicon.ico     16, 32 e 48 px (navegadores antigos)
  app/apple-icon.png  180 px (tela inicial do iOS)

Requer (fora do projeto, só para gerar): Python com fonttools 4.68.0, brotli 1.2.1 e
pillow 12.3.0. Uso, na raiz do repositório:  python3 scripts/build-icons.py
As cores são as primitivas Bone e Graphite (DESIGN-SPEC §3.1), fixas nos arquivos gerados.
"""

from io import BytesIO
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

BONE = "#F2F0E9"
GRAPHITE = "#171817"
FONT = Path("assets/fonts/manrope/Manrope-600.woff2")
LETTER = "R"
SIZE = 64  # lado do quadrado no SVG
CAP_RATIO = 0.6  # altura da letra em relação ao lado do quadrado


def glyph_svg_path(font: TTFont) -> str:
    """Contorno da letra, escalado e centrado no quadrado de SIZE × SIZE (eixo y para baixo)."""
    glyph_set = font.getGlyphSet()
    name = font.getBestCmap()[ord(LETTER)]
    bounds = BoundsPen(glyph_set)
    glyph_set[name].draw(bounds)
    x_min, y_min, x_max, y_max = bounds.bounds
    scale = SIZE * CAP_RATIO / (y_max - y_min)
    dx = (SIZE - (x_max - x_min) * scale) / 2 - x_min * scale
    dy = (SIZE + (y_max - y_min) * scale) / 2 + y_min * scale
    svg = SVGPathPen(glyph_set, ntos=lambda value: f"{value:.2f}".rstrip("0").rstrip("."))
    glyph_set[name].draw(TransformPen(svg, (scale, 0, 0, -scale, dx, dy)))
    return svg.getCommands()


def raster(font_bytes: bytes, side: int) -> Image.Image:
    """Mesmo desenho em bitmap, com superamostragem 8× para bordas suaves."""
    big = side * 8
    image = Image.new("RGB", (big, big), GRAPHITE)
    draw = ImageDraw.Draw(image)
    font = ImageFont.truetype(BytesIO(font_bytes), size=big)
    left, top, right, bottom = draw.textbbox((0, 0), LETTER, font=font)
    scale = big * CAP_RATIO / (bottom - top)
    font = ImageFont.truetype(BytesIO(font_bytes), size=round(big * scale))
    left, top, right, bottom = draw.textbbox((0, 0), LETTER, font=font)
    position = ((big - (right - left)) / 2 - left, (big - (bottom - top)) / 2 - top)
    draw.text(position, LETTER, font=font, fill=BONE)
    # RGBA: o Next.js só aceita ícones .ico com imagens PNG em RGBA.
    return image.resize((side, side), Image.Resampling.LANCZOS).convert("RGBA")


def main() -> None:
    font = TTFont(FONT)
    path = glyph_svg_path(font)
    Path("app/icon.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SIZE} {SIZE}">'
        f'<rect width="{SIZE}" height="{SIZE}" fill="{GRAPHITE}"/>'
        f'<path d="{path}" fill="{BONE}"/></svg>\n'
    )

    # Pillow desenha a partir de TrueType: converte o WOFF2 em memória.
    font.flavor = None
    buffer = BytesIO()
    font.save(buffer)
    font_bytes = buffer.getvalue()

    raster(font_bytes, 180).save("app/apple-icon.png", optimize=True)
    raster(font_bytes, 48).save("app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    print("app/icon.svg, app/favicon.ico e app/apple-icon.png gerados.")


if __name__ == "__main__":
    main()
