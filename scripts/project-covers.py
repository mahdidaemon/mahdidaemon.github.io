#!/usr/bin/env -S uv run --with playwright --with pillow python
"""Presentation pictures of the projects: scripts/project-covers/<name>.html becomes public/work/<name>-cover.webp (1600x1000)."""
import asyncio, glob, io, os, pathlib, sys
from PIL import Image
from playwright.async_api import async_playwright

HERE = pathlib.Path(__file__).resolve().parent
names = sys.argv[1:] or sorted(p.stem for p in (HERE / "project-covers").glob("*.html"))


async def main():
    shells = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/chromium_headless_shell-*/*/*headless-shell*")))
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=shells[-1] if shells else None)

        async def one(name):
            page = await browser.new_page(viewport={"width": 1600, "height": 1000})
            await page.goto((HERE / "project-covers" / f"{name}.html").as_uri(), wait_until="networkidle")
            await page.evaluate("document.fonts.ready")
            out = HERE.parent / "public" / "work" / f"{name}-cover.webp"
            Image.open(io.BytesIO(await page.screenshot())).convert("RGB").save(out, quality=90, method=6)
            print(out.relative_to(HERE.parent), out.stat().st_size // 1024, "KB")

        await asyncio.gather(*map(one, names))
        await browser.close()

asyncio.run(main())
