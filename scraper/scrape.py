import json
import re
import time
from pathlib import Path
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup

BASE = "https://www.royalkennelclub.com"
INDEX = f"{BASE}/search/breeds-a-to-z/"
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; breed-scraper/1.0)"}
DELAY = 0.5

OUT_DIR = Path(__file__).parent
ICON_DIR = OUT_DIR / "icons"
ICON_DIR.mkdir(exist_ok=True)


def get(url: str) -> str:
    r = requests.get(url, headers=HEADERS, timeout=30)
    r.raise_for_status()
    return r.text


def get_bytes(url: str) -> bytes:
    r = requests.get(url, headers=HEADERS, timeout=30)
    r.raise_for_status()
    return r.content


def collect_breed_urls() -> list[str]:
    html = get(INDEX)
    hrefs = re.findall(r'href="(/search/breeds-a-to-z/breeds/[^"]+/)"', html)
    return sorted(set(urljoin(BASE, h) for h in hrefs))


def parse_breed(url: str) -> dict:
    soup = BeautifulSoup(get(url), "html.parser")

    title_el = soup.select_one("h1.o-breed-header__title")
    category_el = soup.select_one(".o-breed-header__category")
    tagline_el = soup.select_one(".o-breed-header__tagline")
    img_el = soup.select_one(".o-breed-header__image img.a-media__image")

    stats: dict[str, str] = {}
    for item in soup.select(".m-breed-summary__list .m-breed-summary__item"):
        key_el = item.select_one(".m-breed-summary__key-label")
        val_el = item.select_one(".m-breed-summary__value")
        if key_el and val_el:
            stats[key_el.get_text(strip=True)] = " ".join(val_el.get_text(strip=True).split())

    return {
        "url": url,
        "slug": url.rstrip("/").rsplit("/", 1)[-1],
        "name": title_el.get_text(strip=True) if title_el else None,
        "category": category_el.get_text(strip=True) if category_el else None,
        "tagline": tagline_el.get_text(strip=True) if tagline_el else None,
        "icon_url": img_el["src"] if img_el and img_el.has_attr("src") else None,
        "stats": stats,
    }


def download_icon(breed: dict) -> str | None:
    src = breed.get("icon_url")
    if not src:
        return None
    ext = src.split("?")[0].rsplit(".", 1)[-1].lower()
    if ext not in {"jpg", "jpeg", "png", "webp", "gif", "svg"}:
        ext = "jpg"
    fname = f"{breed['slug']}.{ext}"
    path = ICON_DIR / fname
    if not path.exists():
        path.write_bytes(get_bytes(src))
    return f"icons/{fname}"


def main() -> None:
    urls = collect_breed_urls()
    print(f"Found {len(urls)} breed URLs")

    results: list[dict] = []
    for i, url in enumerate(urls, 1):
        try:
            breed = parse_breed(url)
            breed["icon_path"] = download_icon(breed)
            results.append(breed)
            print(f"[{i}/{len(urls)}] {breed['name']} ({breed['category']}) — {len(breed['stats'])} stats")
        except Exception as e:
            print(f"[{i}/{len(urls)}] FAILED {url}: {e}")
            results.append({"url": url, "error": str(e)})
        time.sleep(DELAY)

    (OUT_DIR / "breeds.json").write_text(json.dumps(results, indent=2, ensure_ascii=False))
    print(f"\nWrote breeds.json ({len(results)} entries)")


if __name__ == "__main__":
    main()
