# /// script
# dependencies = ["fonttools", "brotli"]
# ///
"""Writes public/chest/letters.js: A to Z of Sofia Sans Condensed Black as outlines,
so the logos look the same where the font is missing. Run: uv run scripts/letters.py"""
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).parent.parent
font = instantiateVariableFont(TTFont(root / "public/fonts/sofia-sans-condensed-latin-wght-normal.woff2"), {"wght": 900})
glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
scale = 45 / font["head"].unitsPerEm
lines = []
for code in range(ord("A"), ord("Z") + 1):
    glyph = glyphs[cmap[code]]
    bounds = BoundsPen(glyphs)
    glyph.draw(bounds)
    left, _, right, _ = bounds.bounds
    pen = SVGPathPen(glyphs, ntos=lambda n: f"{n:.2f}".rstrip("0").rstrip("."))
    # Centred on x, standing on y = 0.
    glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, -(left + right) / 2 * scale, 0)))
    lines.append(f"  {chr(code)}: '{pen.getCommands()}',")
(root / "public/chest/letters.js").write_text(
    "// Made by scripts/letters.py from Sofia Sans Condensed (fonts/OFL.txt). Do not edit.\n"
    "export const LETTERS = {\n" + "\n".join(lines) + "\n}\n"
)
