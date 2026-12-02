"""Subset the self-hosted fonts to the characters and weights the site uses.

Usage (needs `pip install fonttools brotli`):
    python scripts/subset-fonts.py <dir with the original woff2 files of the design kit>

Writes the subsets into src/assets/fonts/. Re-run it when a page uses new characters:
- Geist keeps Latin (French included), common punctuation and arrows, weights 300-700.
- Inter only renders the Teachapp preview (src/components/Projects.astro): exactly its characters.
- JetBrains Mono only renders the name in the header: Basic Latin.
"""

import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

SOURCE = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent.parent / "src" / "assets" / "fonts"

LATIN = (
    list(range(0x20, 0x7F))  # Basic Latin
    + list(range(0xA0, 0x100))  # Latin-1 Supplement: é, à, ç, ô, ·, ×, ©...
    + [0x152, 0x153, 0x178]  # Œ œ Ÿ
    + list(range(0x2010, 0x2028))  # dashes, quotes, bullet, ellipsis
    + [0x202F, 0x2039, 0x203A, 0x20AC]  # narrow no-break space, ‹ ›, €
    + [0x2190, 0x2191, 0x2192, 0x2193, 0x2197]  # ← ↑ → ↓ ↗
)

TEACHAPP_TEXT = (
    "Teachapp teachapp.fr ↗ "
    "Une nouvelle façon de travailler pour les enseignants. "
    "Gratuit · Sans inscription · Données locales"
)


def write(font: TTFont, unicodes: list[int], name: str) -> None:
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "tnum"]
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6]
    options.notdef_outline = True
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=unicodes)
    subsetter.subset(font)
    path = OUT / name
    subset.save_font(font, str(path), options)
    print(f"{name}: {path.stat().st_size / 1024:.1f} KiB")


geist = instancer.instantiateVariableFont(TTFont(SOURCE / "Geist-Variable.woff2"), {"wght": (300, 700)})
write(geist, LATIN, "Geist-Variable.woff2")

teachapp = sorted({ord(c) for c in TEACHAPP_TEXT})
for weight in (600, 800, 900):
    write(TTFont(SOURCE / f"inter-latin-{weight}-normal.woff2"), teachapp, f"inter-latin-{weight}-normal.woff2")

write(
    TTFont(SOURCE / "jetbrains-mono-latin-600-normal.woff2"),
    list(range(0x20, 0x7F)),
    "jetbrains-mono-latin-600-normal.woff2",
)
