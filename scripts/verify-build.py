#!/usr/bin/env python3
"""Static build smoke verification for the portfolio site.

Uses only the Python 3 standard library. Run after `bun run build`.
"""

from __future__ import annotations

import gzip
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BUILD_DIR = ROOT / "build"

LANGS = ("en", "id")

JOURNAL_SLUGS = (
    "from-complex-systems-to-simple-outcomes",
    "detecting-collusion-patterns-in-dpos-consensus",
)

ROOT_REQUIRED_FILES = (
    "index.html",
    "404.html",
    "robots.txt",
    "sitemap.xml",
    "rss.xml",
    "favicon.svg",
    "favicon-32x32.png",
    "apple-touch-icon.png",
    "og-image.png",
)

LANG_REQUIRED_SUFFIXES = (
    "{lang}.html",
    "{lang}/work.html",
    "{lang}/work/real-time-iot-monitoring.html",
    "{lang}/work/automated-software-delivery.html",
    "{lang}/work/grassroots-competition-automation.html",
    "{lang}/lab.html",
    "{lang}/about.html",
    "{lang}/cv.html",
    "{lang}/journal.html",
    "{lang}/journal/from-complex-systems-to-simple-outcomes.html",
    "{lang}/journal/detecting-collusion-patterns-in-dpos-consensus.html",
)

FORBIDDEN_TERMS = (
    "GHM",
    "Chiyoda",
    "TOMATO",
    "Hairnerds",
    "Rooftop",
    "Daisho",
    "FASI",
    "Hellowork",
    "SiMei",
    "Hanoman",
    "SIIX",
    "Maha-job",
    "ILC Logistics",
    "NG WMS",
    "SMART WMS",
    "Korwil Margahayu",
    "Festival Anak Soleh",
)

# Allowed on /about and /cv (past employers), forbidden inside work/ and journal/.
WORK_JOURNAL_FORBIDDEN_TERMS = (
    "Gilang Joseph",
    "Kerja Keren",
)

FORBIDDEN_FONT_HOSTS = (
    "fonts.googleapis.com",
    "fonts.gstatic.com",
)

MAX_PRELOAD_GZIP_BYTES = 200 * 1024
MAX_SINGLE_CHUNK_GZIP_BYTES = 100 * 1024


class PreloadLinkParser(HTMLParser):
    """Collect local preloaded JS/CSS hrefs from <link> tags."""

    def __init__(self) -> None:
        super().__init__()
        self.assets: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag.lower() != "link":
            return
        attr_map = {k.lower(): (v or "") for k, v in attrs}
        rel_tokens = set(attr_map.get("rel", "").lower().split())
        href = attr_map.get("href", "")
        if not href or href.startswith(("http://", "https://", "//", "data:")):
            return
        as_val = attr_map.get("as", "").lower()
        is_asset = (
            "modulepreload" in rel_tokens
            or "stylesheet" in rel_tokens
            or ("preload" in rel_tokens and as_val in ("script", "style"))
        )
        if is_asset and (href.endswith(".js") or href.endswith(".css")):
            clean_href = href.split("?", 1)[0].split("#", 1)[0]
            if clean_href not in self.assets:
                self.assets.append(clean_href)


def resolve_asset_path(page: Path, href: str) -> Path:
    if href.startswith("/"):
        return (BUILD_DIR / href.lstrip("/")).resolve()
    return (page.parent / href).resolve()


def gzip_size(path: Path) -> int:
    data = path.read_bytes()
    return len(gzip.compress(data, compresslevel=9))


def main() -> int:
    errors: list[str] = []

    if not BUILD_DIR.is_dir():
        print(f"ERROR: build directory not found: {BUILD_DIR}", file=sys.stderr)
        return 1

    # 1. Expected static files
    expected_files = list(ROOT_REQUIRED_FILES)
    for lang in LANGS:
        for tmpl in LANG_REQUIRED_SUFFIXES:
            expected_files.append(tmpl.format(lang=lang))

    missing_files: list[str] = []
    for rel in expected_files:
        if not (BUILD_DIR / rel).is_file():
            missing_files.append(rel)
    if missing_files:
        errors.append(
            f"Missing expected build files ({len(missing_files)}): " + ", ".join(missing_files)
        )

    # 2. SEO tags on en.html & id.html
    for lang in LANGS:
        page = BUILD_DIR / f"{lang}.html"
        if not page.is_file():
            continue
        html = page.read_text(encoding="utf-8", errors="replace")
        if '<link rel="icon" type="image/svg+xml" href="/favicon.svg"' not in html:
            errors.append(
                f"{lang}.html: missing '<link rel=\"icon\" type=\"image/svg+xml\" href=\"/favicon.svg\"'"
            )
        if 'property="og:image"' not in html:
            errors.append(f"{lang}.html: missing 'property=\"og:image\"'")

    # 3. Zero Google Fonts references across ALL .html files
    html_files = sorted(BUILD_DIR.rglob("*.html"))
    for html_path in html_files:
        content = html_path.read_text(encoding="utf-8", errors="replace")
        lower = content.lower()
        for host in FORBIDDEN_FONT_HOSTS:
            if host in lower:
                rel = html_path.relative_to(BUILD_DIR)
                errors.append(f"{rel}: contains forbidden external font host '{host}'")

    # 4. rss.xml & sitemap.xml checks
    rss_path = BUILD_DIR / "rss.xml"
    if rss_path.is_file():
        rss_text = rss_path.read_text(encoding="utf-8", errors="replace")
        for slug in JOURNAL_SLUGS:
            if slug not in rss_text:
                errors.append(f"rss.xml: missing journal slug '{slug}'")

    sitemap_path = BUILD_DIR / "sitemap.xml"
    if sitemap_path.is_file():
        sitemap_text = sitemap_path.read_text(encoding="utf-8", errors="replace")
        for slug in JOURNAL_SLUGS:
            if slug not in sitemap_text:
                errors.append(f"sitemap.xml: missing journal slug '{slug}'")
        if "/explore" in sitemap_text:
            errors.append("sitemap.xml: must not contain '/explore'")

    # 5. Forbidden internal client terms across ALL .html and .xml files
    term_patterns = [
        (term, re.compile(rf"\b{re.escape(term)}\b", re.IGNORECASE))
        for term in FORBIDDEN_TERMS
    ]
    scoped_patterns = [
        (term, re.compile(rf"\b{re.escape(term)}\b", re.IGNORECASE))
        for term in WORK_JOURNAL_FORBIDDEN_TERMS
    ]
    scan_files = sorted(list(html_files) + list(BUILD_DIR.rglob("*.xml")))
    for path in scan_files:
        content = path.read_text(encoding="utf-8", errors="replace")
        rel = path.relative_to(BUILD_DIR)
        rel_posix = rel.as_posix()
        for term, pattern in term_patterns:
            match = pattern.search(content)
            if match:
                errors.append(f"{rel}: contains forbidden term '{term}' (matched '{match.group(0)}')")
        if path.suffix == ".html" and re.search(
            r"/(?:work|journal)(?:/|\.html$)", f"/{rel_posix}"
        ):
            for term, pattern in scoped_patterns:
                match = pattern.search(content)
                if match:
                    errors.append(
                        f"{rel}: contains work/journal-forbidden term '{term}' "
                        f"(matched '{match.group(0)}')"
                    )

    # 6. Preload JS+CSS gzip size budgets
    preload_reports: list[tuple[str, int, int, str, int]] = []
    for page_rel in ("en.html", "en/lab.html"):
        page = BUILD_DIR / page_rel
        if not page.is_file():
            continue
        parser = PreloadLinkParser()
        parser.feed(page.read_text(encoding="utf-8", errors="replace"))
        total_gz = 0
        largest_name = "-"
        largest_gz = 0
        for href in parser.assets:
            asset_path = resolve_asset_path(page, href)
            if not asset_path.is_file():
                errors.append(f"{page_rel}: preloaded asset not found on disk: {href}")
                continue
            gz = gzip_size(asset_path)
            total_gz += gz
            if gz > largest_gz:
                largest_gz = gz
                largest_name = asset_path.name
            if gz > MAX_SINGLE_CHUNK_GZIP_BYTES:
                errors.append(
                    f"{page_rel}: preloaded chunk {asset_path.name} is "
                    f"{gz / 1024:.1f} KiB gzipped (limit {MAX_SINGLE_CHUNK_GZIP_BYTES // 1024} KiB)"
                )
        if total_gz > MAX_PRELOAD_GZIP_BYTES:
            errors.append(
                f"{page_rel}: initial preload JS+CSS is "
                f"{total_gz / 1024:.1f} KiB gzipped (limit {MAX_PRELOAD_GZIP_BYTES // 1024} KiB)"
            )
        preload_reports.append((page_rel, len(parser.assets), total_gz, largest_name, largest_gz))

    # Summary output
    print("Build Smoke Verification Summary")
    print("=" * 68)
    print(f"Expected static files checked : {len(expected_files)} ({len(missing_files)} missing)")
    print(f"HTML/XML files scanned        : {len(scan_files)} ({len(html_files)} html)")
    print()
    print(f"{'Page':<16} {'Assets':>6} {'Total Gzip':>14} {'Largest Chunk':<30}")
    print("-" * 68)
    for page_rel, count, total_gz, largest_name, largest_gz in preload_reports:
        total_str = f"{total_gz / 1024:.1f} KiB"
        largest_str = f"{largest_name} ({largest_gz / 1024:.1f} KiB)"
        print(f"{page_rel:<16} {count:>6} {total_str:>14} {largest_str:<30}")
    print("=" * 68)

    if errors:
        print(f"\nFAIL ({len(errors)} error(s)):", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print("PASS: All build smoke checks succeeded.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
