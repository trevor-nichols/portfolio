"""Add a 16x16 PNG to lib/sprites.json.

Usage: python scripts/add_sprite.py my-sprite.png name
"""

import base64
import json
import sys
from pathlib import Path

from PIL import Image

SPRITES = Path(__file__).resolve().parent.parent / "lib" / "sprites.json"


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    path, name = sys.argv[1:]

    image = Image.open(path).convert("RGBA")
    if image.size != (16, 16):
        sys.exit(f"{path} is {image.width}x{image.height}. Use the original 16x16 PNG.")

    sprites = json.loads(SPRITES.read_text())
    sprites[name] = base64.b64encode(image.tobytes()).decode()
    SPRITES.write_text(json.dumps(sprites, indent=2) + "\n")
    print(f"Added {name}.")


if __name__ == "__main__":
    main()
