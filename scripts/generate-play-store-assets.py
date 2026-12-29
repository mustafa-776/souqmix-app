#!/usr/bin/env python3
"""Generate exact-spec Google Play Store graphic assets (24-bit RGB PNG, no alpha)
for Souq Mix (com.souqmix.app) using Playwright Chromium + Pillow.
"""

import base64
import subprocess
import sys
import time
import urllib.request
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "play-store-assets"
PORT = 8089
BASE_URL = f"http://127.0.0.1:{PORT}/"


def save_rgb_png(src_path: Path, dst_path: Path, expected_size: tuple[int, int]):
    with Image.open(src_path) as im:
        rgb = im.convert("RGB")
        if rgb.size != expected_size:
            rgb = rgb.resize(expected_size, Image.Resampling.LANCZOS)
        rgb.save(dst_path, "PNG", optimize=True)
    with Image.open(dst_path) as check:
        assert check.mode == "RGB", f"{dst_path.name} mode={check.mode}"
        assert check.size == expected_size, f"{dst_path.name} size={check.size} != {expected_size}"
    print(f"OK {dst_path.name}: {expected_size[0]}x{expected_size[1]} RGB ({dst_path.stat().st_size // 1024} KB)")


def wait_server(url: str, timeout: float = 10.0):
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=1.5) as resp:
                if resp.status == 200:
                    return
        except Exception:
            time.sleep(0.25)
    raise RuntimeError(f"Server did not start at {url}")


def make_feature_html(icon_b64: str, hero_b64: str) -> str:
    return f"""<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet" />
<style>
  * {{ box-sizing: border-box; }}
  html, body {{
    margin: 0;
    width: 1024px;
    height: 500px;
    overflow: hidden;
    font-family: "IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif;
    background: #121f27;
    color: #f5f1eb;
  }}
  .banner {{
    position: relative;
    width: 1024px;
    height: 500px;
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    align-items: center;
    padding: 46px 56px;
    gap: 36px;
    background: linear-gradient(125deg, #121f27 0%, #192c37 65%, #121f27 100%);
  }}
  .accent-arc {{
    position: absolute;
    top: -120px;
    left: -120px;
    width: 380px;
    height: 380px;
    border-radius: 50%;
    background: rgba(224, 82, 45, 0.16);
  }}
  .left {{
    position: relative;
    z-index: 2;
  }}
  .brand-row {{
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 18px;
  }}
  .brand-row img {{
    width: 72px;
    height: 72px;
    border-radius: 18px;
    box-shadow: 0 12px 30px rgba(0,0,0,0.35);
    border: 1px solid rgba(245,241,235,0.16);
  }}
  .eyebrow {{
    color: #ff8e6d;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.01em;
  }}
  h1 {{
    margin: 0 0 12px;
    font-size: 46px;
    line-height: 1.16;
    font-weight: 700;
  }}
  p {{
    margin: 0 0 24px;
    font-size: 20px;
    line-height: 1.55;
    color: #cfd8df;
    max-width: 480px;
  }}
  .pills {{
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }}
  .pill {{
    padding: 8px 16px;
    border-radius: 999px;
    font-size: 15px;
    font-weight: 700;
    background: rgba(245,241,235,0.1);
    border: 1px solid rgba(245,241,235,0.16);
    color: #f5f1eb;
  }}
  .pill--accent {{
    background: #e0522d;
    border-color: #e0522d;
    color: #fff;
  }}
  .visual {{
    position: relative;
    z-index: 2;
    height: 400px;
    border-radius: 26px;
    overflow: hidden;
    border: 2px solid rgba(245,241,235,0.14);
    box-shadow: 0 24px 60px rgba(0,0,0,0.45);
    background: #f5f1eb;
  }}
  .visual img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }}
</style>
</head>
<body>
  <div class="banner">
    <div class="accent-arc"></div>
    <div class="left">
      <div class="brand-row">
        <img src="data:image/png;base64,{icon_b64}" alt="" />
        <div>
          <div class="eyebrow">تطبيق الاختيارات الذكية · SAR</div>
          <div style="font-size:20px;font-weight:700;font-family:'Plus Jakarta Sans',sans-serif;direction:ltr;text-align:right;">Souq Mix</div>
        </div>
      </div>
      <h1>سوق ميكس</h1>
      <p>اختيارات وعروض Amazon.sa بالريال السعودي — مقارنة أذكى وقوائم محفوظة في مكان واحد.</p>
      <div class="pills">
        <span class="pill pill--accent">عروض وتخفيضات</span>
        <span class="pill">مقارنة جانبية</span>
        <span class="pill">عربي / English</span>
      </div>
    </div>
    <div class="visual">
      <img src="data:image/jpeg;base64,{hero_b64}" alt="" />
    </div>
  </div>
</body>
</html>"""


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    tmp_dir = ROOT / "build" / "play-tmp"
    tmp_dir.mkdir(parents=True, exist_ok=True)

    # 1. Exact 512x512 RGB full-bleed store icon (maskable = full bleed #121f27)
    icon_src = ROOT / "public" / "assets" / "icons" / "icon-maskable-512.png"
    save_rgb_png(icon_src, OUT / "icon-512x512.png", (512, 512))

    # Start temporary Node.js server cleanly on PORT 8089
    env = dict(**__import__("os").environ, PORT=str(PORT))
    proc = subprocess.Popen(
        ["node", str(ROOT / "server.js")],
        env=env,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    try:
        wait_server(BASE_URL + "api/health")

        icon_b64 = base64.b64encode((ROOT / "public" / "assets" / "icons" / "icon-192.png").read_bytes()).decode()
        hero_b64 = base64.b64encode((ROOT / "public" / "assets" / "img" / "hero-tech.jpg").read_bytes()).decode()

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)

            # 2. Feature Graphic 1024x500
            fg_page = browser.new_page(viewport={"width": 1024, "height": 500}, device_scale_factor=1)
            fg_page.set_content(make_feature_html(icon_b64, hero_b64), wait_until="networkidle")
            fg_page.wait_for_timeout(600)
            fg_raw = tmp_dir / "feature.png"
            fg_page.screenshot(path=str(fg_raw))
            fg_page.close()
            save_rgb_png(fg_raw, OUT / "feature-graphic-1024x500.png", (1024, 500))

            # 3. Four Phone Screenshots (360x640 @ 3x => 1080x1920)
            ctx_phone = browser.new_context(viewport={"width": 360, "height": 640}, device_scale_factor=3)
            page = ctx_phone.new_page()
            page.goto(BASE_URL, wait_until="networkidle")
            page.wait_for_timeout(900)

            p1 = tmp_dir / "p1.png"
            page.screenshot(path=str(p1))
            save_rgb_png(p1, OUT / "phone-01-home-ar.png", (1080, 1920))

            # Deals tab
            page.locator('.bottom-tab-btn[data-nav-tab="deals"]').click()
            page.wait_for_timeout(700)
            p2 = tmp_dir / "p2.png"
            page.screenshot(path=str(p2))
            save_rgb_png(p2, OUT / "phone-02-deals-ar.png", (1080, 1920))

            # Product Detail Bottom Sheet (Roborock Qrevo S Pro)
            page.locator('#view-deals [data-open-product="roborock-qrevo-s-pro"]').first.click()
            page.wait_for_timeout(650)
            p3 = tmp_dir / "p3.png"
            page.screenshot(path=str(p3))
            save_rgb_png(p3, OUT / "phone-03-product-sheet-ar.png", (1080, 1920))

            # Close sheet, add 2 products to compare, open Compare tab
            page.locator('#productSheet button[data-close-sheet]').click()
            page.wait_for_timeout(300)
            page.locator('#view-deals [data-compare-toggle="ring-indoor-cam-2"]').first.click()
            page.locator('#view-deals [data-compare-toggle="roborock-qrevo-s-pro"]').first.click()
            page.locator('.bottom-tab-btn[data-nav-tab="compare"]').click()
            page.wait_for_timeout(700)
            p4 = tmp_dir / "p4.png"
            page.screenshot(path=str(p4))
            save_rgb_png(p4, OUT / "phone-04-compare-ar.png", (1080, 1920))
            ctx_phone.close()

            # 4. Two Tablet Screenshots (960x600 @ 2x => 1920x1200)
            ctx_tab = browser.new_context(viewport={"width": 960, "height": 600}, device_scale_factor=2)
            tpage = ctx_tab.new_page()
            tpage.goto(BASE_URL, wait_until="networkidle")
            tpage.wait_for_timeout(700)
            tpage.locator('.desktop-tab-btn[data-nav-tab="explore"]').click()
            tpage.wait_for_timeout(900)
            t1 = tmp_dir / "t1.png"
            tpage.screenshot(path=str(t1))
            save_rgb_png(t1, OUT / "tablet-01-explore-ar.png", (1920, 1200))

            # Dark Mode + English Home
            tpage.locator('#themeToggleBtn').click()
            tpage.locator('#langToggleBtn').click()
            tpage.locator('.desktop-tab-btn[data-nav-tab="home"]').click()
            tpage.wait_for_timeout(800)
            t2 = tmp_dir / "t2.png"
            tpage.screenshot(path=str(t2))
            save_rgb_png(t2, OUT / "tablet-02-home-dark-en.png", (1920, 1200))
            ctx_tab.close()

            browser.close()
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=4)
        except Exception:
            proc.kill()

    print("All 8 Google Play Store graphics generated and verified!")


if __name__ == "__main__":
    main()
