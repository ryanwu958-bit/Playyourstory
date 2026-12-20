"""Assemble the portable game. The sender and recipient use the same catalog."""
from pathlib import Path

root = Path(__file__).resolve().parent
game = (root / "game-source.html").read_text(encoding="utf-8")
for tag, filename in [
    ("ARCADE", "arcade.js"),
    ("FLIGHT", "flight.js"),
    ("SNAPSHOTS", "snapshots.js"),
    ("JOURNEY", "journey.js"),
    ("CATALOG", "dist/catalog.js"),
    ("RECIPIENT", "recipient.js"),
    ("APPEARANCE", "recipient.css"),
]:
    marker = f"/* {tag} */\n"
    if game.count(marker) != 1:
        raise ValueError(f"Expected one {tag} placeholder in game-source.html")
    game = game.replace(marker, (root / filename).read_text(encoding="utf-8"))
(root / "dist/game.html").write_text(game, encoding="utf-8")
(root / "dist/boards.js").write_text((root / "arcade.js").read_text(encoding="utf-8"), encoding="utf-8")
