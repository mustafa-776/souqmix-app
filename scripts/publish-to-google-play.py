#!/usr/bin/env python3
"""Zero-dependency Google Play Android Publisher API v3 uploader for Souq Mix (com.souqmix.app).
Uses only Python 3 stdlib + cryptography (preinstalled).

Usage:
  python3 scripts/publish-to-google-play.py --dry-run
  GOOGLE_PLAY_SERVICE_ACCOUNT_JSON=/path/to/key.json python3 scripts/publish-to-google-play.py --track internal
"""

import argparse
import base64
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding

ROOT = Path(__file__).resolve().parent.parent
API_BASE = "https://androidpublisher.googleapis.com/androidpublisher/v3/applications"
UPLOAD_BASE = "https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications"
TOKEN_URL = "https://oauth2.googleapis.com/token"
SCOPE = "https://www.googleapis.com/auth/androidpublisher"

LISTINGS = {
    "ar": {
        "title": "سوق ميكس - عروض ومقارنة",
        "shortDescription": "اكتشف وقارن واحفظ أفضل منتجات وعروض Amazon.sa بالريال السعودي بسهولة.",
        "fullDescription": (
            "سوق ميكس هو دليلك الهادئ والذكي لاكتشاف أفضل المنتجات العملية والعروض المختارة من Amazon.sa "
            "بالريال السعودي، دون ازدحام أو إعلانات مزعجة.\n\n"
            "• واجهة تطبيق سلسة من 5 أقسام: الرئيسية، العروض، الكتالوج، المقارنة، وقائمتي.\n"
            "• عروض وتخفيضات واضحة مع مقارنة السعر السابق والحالي وإجمالي التوفير.\n"
            "• مقارنة جانبية حتى 4 منتجات مع إبراز أقل سعر وأعلى تقييم.\n"
            "• قائمة مفضلة محفوظة محليًا مع حاسبة الإجمالي ورابط مشاركة.\n"
            "• دعم كامل للعربية والإنجليزية والوضع الفاتح والداكن دون الحاجة لحساب.\n\n"
            "إفصاح الشفافية: بصفتنا شريكًا في برنامج شركاء أمازون (Amazon Associates)، "
            "قد نحقق عائدًا من عمليات الشراء المؤهلة دون أي تكلفة إضافية عليك."
        ),
        "releaseNotes": (
            "الإصدار 1.0.1: تحسين الأمان وتوافق شاشات Android 15، إضافة أيقونة تكيفية، "
            "وصفحة سياسة الخصوصية وحذف البيانات، وتطوير عرض المقارنة على الجوال."
        ),
    },
    "en-US": {
        "title": "Souq Mix - Deals & Compare",
        "shortDescription": "Discover, compare, and save curated Amazon.sa picks and deals in SAR.",
        "fullDescription": (
            "Souq Mix is a calm, bilingual curation app for shoppers in Saudi Arabia to discover, "
            "compare, and bookmark practical Amazon.sa products and deals in Saudi Riyals (SAR).\n\n"
            "• Clean 5-tab navigation: Home, Deals, Explore, Compare, and Saved App Hub.\n"
            "• Dedicated Deals view showing markdowns, previous prices, and total SAR savings.\n"
            "• Side-by-side comparison for up to 4 items with lowest-price and top-rated badges.\n"
            "• Local Saved list with bundle total calculator and shareable links.\n"
            "• Instant Arabic (RTL) / English (LTR) switching plus Light and Dark themes.\n\n"
            "Affiliate disclosure: As an Amazon Associate, we earn from qualifying purchases "
            "at no extra cost to you."
        ),
        "releaseNotes": (
            "Version 1.0.1: Hardened WebView security, Android 15 edge-to-edge support, "
            "adaptive launcher icon, standalone privacy policy, and mobile compare improvements."
        ),
    },
}


def b64url(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def load_service_account(raw_env: str) -> dict:
    raw = raw_env.strip()
    if raw.startswith("{"):
        return json.loads(raw)
    path = Path(raw)
    if path.is_file():
        return json.loads(path.read_text(encoding="utf-8"))
    raise RuntimeError("GOOGLE_PLAY_SERVICE_ACCOUNT_JSON must be a valid JSON string or file path.")


def get_access_token(sa: dict) -> str:
    now = int(time.time())
    header = {"alg": "RS256", "typ": "JWT"}
    claim = {
        "iss": sa["client_email"],
        "scope": SCOPE,
        "aud": sa.get("token_uri", TOKEN_URL),
        "iat": now,
        "exp": now + 3600,
    }
    signing_input = f"{b64url(json.dumps(header).encode())}.{b64url(json.dumps(claim).encode())}".encode("ascii")
    private_key = serialization.load_pem_private_key(sa["private_key"].encode("utf-8"), password=None)
    signature = private_key.sign(signing_input, padding.PKCS1v15(), hashes.SHA256())
    jwt_token = f"{signing_input.decode('ascii')}.{b64url(signature)}"

    data = urllib.parse.urlencode({
        "grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
        "assertion": jwt_token,
    }).encode("utf-8")
    req = urllib.request.Request(
        sa.get("token_uri", TOKEN_URL),
        data=data,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))["access_token"]


def api_json(method: str, url: str, token: str, payload=None) -> dict:
    body = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {"Authorization": f"Bearer {token}", "Accept": "application/json"}
    if body is not None:
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=body, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            raw = resp.read().decode("utf-8")
            return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        detail = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {e.code} on {method} {url}: {detail}") from e


def upload_binary(url: str, token: str, file_path: Path, content_type: str) -> dict:
    data = file_path.read_bytes()
    req = urllib.request.Request(
        url,
        data=data,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": content_type,
            "Content-Length": str(len(data)),
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        detail = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {e.code} uploading {file_path.name}: {detail}") from e


def validate_local_assets(aab_path: Path, assets_dir: Path):
    if not aab_path.is_file():
        raise FileNotFoundError(f"Missing AAB bundle: {aab_path}")
    required = [
        assets_dir / "icon-512x512.png",
        assets_dir / "feature-graphic-1024x500.png",
        assets_dir / "phone-01-home-ar.png",
        assets_dir / "phone-02-deals-ar.png",
        assets_dir / "phone-03-product-sheet-ar.png",
        assets_dir / "phone-04-compare-ar.png",
        assets_dir / "tablet-01-explore-ar.png",
        assets_dir / "tablet-02-home-dark-en.png",
    ]
    missing = [str(p) for p in required if not p.is_file()]
    if missing:
        raise FileNotFoundError(f"Missing store assets: {missing}")

    from PIL import Image
    specs = {
        "icon-512x512.png": (512, 512),
        "feature-graphic-1024x500.png": (1024, 500),
    }
    for name, expected in specs.items():
        with Image.open(assets_dir / name) as im:
            assert im.mode == "RGB", f"{name} must be RGB PNG"
            assert im.size == expected, f"{name} is {im.size}, expected {expected}"
    for p in assets_dir.glob("phone-*.png"):
        with Image.open(p) as im:
            assert im.mode == "RGB" and im.size == (1080, 1920), f"{p.name}: {im.mode} {im.size}"
    for p in assets_dir.glob("tablet-*.png"):
        with Image.open(p) as im:
            assert im.mode == "RGB" and im.size == (1920, 1200), f"{p.name}: {im.mode} {im.size}"

    for lang, entry in LISTINGS.items():
        assert len(entry["title"]) <= 30, f"{lang} title > 30 chars"
        assert len(entry["shortDescription"]) <= 80, f"{lang} shortDescription > 80 chars"
        assert len(entry["fullDescription"]) <= 4000, f"{lang} fullDescription > 4000 chars"

    print(f"[OK] AAB ready: {aab_path} ({aab_path.stat().st_size // 1024} KB)")
    print(f"[OK] All 8 Play Store graphics verified (exact RGB PNG dimensions)")
    print(f"[OK] Arabic & English metadata lengths verified within Play Console limits")


def main():
    parser = argparse.ArgumentParser(description="Upload Souq Mix AAB & Store Listing to Google Play Console")
    parser.add_argument("--package", default="com.souqmix.app")
    parser.add_argument("--aab", default=str(ROOT / "public" / "downloads" / "souqmix-playstore-release.aab"))
    parser.add_argument("--assets-dir", default=str(ROOT / "play-store-assets"))
    parser.add_argument("--track", default="internal", choices=["internal", "alpha", "beta", "production"])
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    aab_path = Path(args.aab)
    assets_dir = Path(args.assets_dir)
    validate_local_assets(aab_path, assets_dir)

    if args.dry_run:
        print(f"[DRY-RUN] Would upload {aab_path.name} for package={args.package} track={args.track}")
        return

    raw_sa = os.environ.get("GOOGLE_PLAY_SERVICE_ACCOUNT_JSON", "")
    if not raw_sa:
        print("ERROR: GOOGLE_PLAY_SERVICE_ACCOUNT_JSON env var is not set.", file=sys.stderr)
        sys.exit(2)

    sa = load_service_account(raw_sa)
    token = get_access_token(sa)
    pkg = urllib.parse.quote(args.package, safe="")

    edit = api_json("POST", f"{API_BASE}/{pkg}/edits", token, {})
    edit_id = edit["id"]
    print(f"Created edit: {edit_id}")

    bundle = upload_binary(
        f"{UPLOAD_BASE}/{pkg}/edits/{edit_id}/bundles?uploadType=media",
        token,
        aab_path,
        "application/octet-stream",
    )
    version_code = bundle["versionCode"]
    print(f"Uploaded AAB bundle versionCode={version_code}")

    for lang, info in LISTINGS.items():
        api_json(
            "PUT",
            f"{API_BASE}/{pkg}/edits/{edit_id}/listings/{lang}",
            token,
            {
                "language": lang,
                "title": info["title"],
                "shortDescription": info["shortDescription"],
                "fullDescription": info["fullDescription"],
            },
        )
        print(f"Updated listing: {lang}")

        # Upload store graphics into default Arabic & English listings
        upload_binary(
            f"{UPLOAD_BASE}/{pkg}/edits/{edit_id}/listings/{lang}/icon?uploadType=media",
            token,
            assets_dir / "icon-512x512.png",
            "image/png",
        )
        upload_binary(
            f"{UPLOAD_BASE}/{pkg}/edits/{edit_id}/listings/{lang}/featureGraphic?uploadType=media",
            token,
            assets_dir / "feature-graphic-1024x500.png",
            "image/png",
        )
        for shot in sorted(assets_dir.glob("phone-*.png")):
            upload_binary(
                f"{UPLOAD_BASE}/{pkg}/edits/{edit_id}/listings/{lang}/phoneScreenshots?uploadType=media",
                token,
                shot,
                "image/png",
            )
        for shot in sorted(assets_dir.glob("tablet-*.png")):
            upload_binary(
                f"{UPLOAD_BASE}/{pkg}/edits/{edit_id}/listings/{lang}/tenInchScreenshots?uploadType=media",
                token,
                shot,
                "image/png",
            )
        print(f"Uploaded graphics for: {lang}")

    release_payload = {
        "track": args.track,
        "releases": [{
            "name": "1.0.1",
            "versionCodes": [str(version_code)],
            "status": "completed",
            "releaseNotes": [
                {"language": "ar", "text": LISTINGS["ar"]["releaseNotes"]},
                {"language": "en-US", "text": LISTINGS["en-US"]["releaseNotes"]},
            ],
        }],
    }
    try:
        api_json("PUT", f"{API_BASE}/{pkg}/edits/{edit_id}/tracks/{args.track}", token, release_payload)
    except RuntimeError:
        # Fallback to draft if initial Play Console declarations are still pending
        release_payload["releases"][0]["status"] = "draft"
        api_json("PUT", f"{API_BASE}/{pkg}/edits/{edit_id}/tracks/{args.track}", token, release_payload)
        print("Track saved as DRAFT (finish declarations in Play Console to roll out).")

    api_json("POST", f"{API_BASE}/{pkg}/edits/{edit_id}:commit", token, {})
    print(f"SUCCESS: Committed edit {edit_id} to track '{args.track}' for {args.package}!")


if __name__ == "__main__":
    main()
