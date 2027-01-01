#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11"
# dependencies = ["websockets", "pillow"]
# ///
"""Share images (Open Graph, 1200×630) for every page.

    ./scripts/og.py            # rebuilds public/og/home.png, public/og/*.png and og/work/<slug>.png
    ./scripts/og.py home cv    # rebuilds only the cards named (home, cv, harness, work/<slug>)

A project's card is its cover, whole, in the middle (1008×630): LinkedIn crops its Projects thumbnails to that 16:10 part. The sides
take the colours of the cover's edges. The other cards are scripts/og-card.html filled with the page's title and its real
images (CV pages), rendered in headless Chrome. The home card (public/og/home.png) comes from scripts/og.html.
A changed image needs a new URL (the page bumps its ?v=): platforms cache share images by URL.
Run it again after adding or renaming a project.
"""
import json, sys
from pathlib import Path
from urllib.parse import quote

from PIL import Image, ImageFilter, ImageOps

sys.path.insert(0, str(Path(__file__).parent))
from shoot import shoot

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og"


LAND = {"work/browsie"}  # covers whose lower half is a landscape from edge to edge


def projects():
    return {f"work/{p['slug']}": ROOT / "public" / p["thumb"].lstrip("/")
            for p in json.loads((ROOT / "src/data/projects.json").read_text()) if not p.get("hidden")}


def project_card(name, cover):
    im = ImageOps.fit(Image.open(cover).convert("RGB"), (1008, 630), Image.LANCZOS)
    card = Image.new("RGB", (1200, 630))
    for x, edge in ((0, 0), (1104, 1004)):
        side = im.crop((edge, 0, edge + 4, 630)).resize((1, 630)).filter(ImageFilter.GaussianBlur(6)).resize((96, 630))
        card.paste(side, (x, 0))
        if name in LAND:  # a mirror of the lower half, where the land is: it goes on past the edge
            card.paste(ImageOps.mirror(im.crop((0 if x == 0 else 912, 315, 96 if x == 0 else 1008, 630))), (x, 315))
    card.paste(im, (96, 0))
    dst = OUT / f"{name}.png"
    dst.parent.mkdir(parents=True, exist_ok=True)
    card.quantize(256, dither=Image.Dither.FLOYDSTEINBERG).save(dst, optimize=True)
    print(f"{name:42} cover  {dst.stat().st_size // 1024} KB")


def cards():
    p = "/public"
    yield "cv", {
        "eyebrow": "moubarak.dev/cv", "title": "Curriculum vitae",
        "sub": "Software & AI Engineer · Full\u2011Stack, LLM\u00a0Systems, Agents. PDF in English and French.",
        "foot": "El Mahdi Moubarak",
        "images": [
            {"src": f"{p}/cv-fr-page.webp", "w": 290, "x": 640, "y": 110, "r": 0},
            {"src": f"{p}/cv-en-page.webp", "w": 290, "x": 850, "y": 70, "r": 0},
        ],
    }
    yield "harness", {
        "eyebrow": "Agent harness · moubarak.dev", "title": "I deleted most of my AI agent setup", "titleSize": 54,
        "sub": "What I removed, what I kept, and why.",
        "foot": "El Mahdi Moubarak",
        "images": [{"src": f"{p}/work/harness-ask-cover.webp", "w": 540, "x": 624, "y": 146, "r": 0}],
    }


def render(items, home=True):
    jobs = [(f"/scripts/og-card.html#" + quote(json.dumps(card)), OUT / f"{name}.png", "fit()") for name, card in items]
    if home:
        # the home card has its own layout (photo and first sentence)
        jobs.append(("/scripts/og.html", OUT / "home.png", None))
        items = items + [("home", None)]
    for (name, _), size in zip(items, shoot(jobs, 1200, 630)):
        dst = OUT / f"{name}.png"
        print(f"{name:42} " + (f"title {size}px  " if size else "") + f"{dst.stat().st_size // 1024} KB")


def main():
    names = set(sys.argv[1:])
    covers = projects()
    for n in covers:
        if not names or n in names:
            project_card(n, covers[n])
    if not names:
        return render(list(cards()))
    names -= covers.keys()
    if not names:
        return
    items = [(n, c) for n, c in cards() if n in names]
    unknown = names - {n for n, _ in items} - {"home"}
    if unknown:
        sys.exit(f"unknown card(s): {', '.join(sorted(unknown))}")
    render(items, home="home" in names)


if __name__ == "__main__":
    main()
