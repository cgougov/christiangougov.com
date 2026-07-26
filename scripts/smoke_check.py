#!/usr/bin/env python3
"""Small, dependency-free checks for the static site."""

from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parent.parent
PAGES = [
    ROOT / "index.html",
    ROOT / "writing.html",
    ROOT / "reading.html",
    ROOT / "marginalia.html",
    ROOT / "about.html",
]


class SiteHTMLParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.references: list[tuple[str, str]] = []
        self.ids: set[str] = set()
        self.described_by: list[str] = []
        self.inline_scripts: list[str] = []
        self._script_parts: list[str] | None = None

    def handle_starttag(
        self, tag: str, attrs: list[tuple[str, str | None]]
    ) -> None:
        values = dict(attrs)
        if values.get("id"):
            self.ids.add(values["id"] or "")
        if values.get("aria-describedby"):
            self.described_by.extend((values["aria-describedby"] or "").split())
        for attribute in ("href", "src"):
            if values.get(attribute):
                self.references.append((attribute, values[attribute] or ""))
        if tag == "script" and not values.get("src"):
            self._script_parts = []

    def handle_data(self, data: str) -> None:
        if self._script_parts is not None:
            self._script_parts.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "script" and self._script_parts is not None:
            script = "".join(self._script_parts).strip()
            if script:
                self.inline_scripts.append(script)
            self._script_parts = None


errors: list[str] = []
notes: list[str] = []


def fail(message: str) -> None:
    errors.append(message)


def read(path: Path) -> str:
    try:
        return path.read_text(encoding="utf-8")
    except FileNotFoundError:
        fail(f"Missing required file: {path.relative_to(ROOT)}")
        return ""


def local_target(page: Path, reference: str) -> Path | None:
    split = urlsplit(reference)
    if split.scheme or split.netloc or not split.path or split.path.startswith("/"):
        return None
    return (page.parent / unquote(split.path)).resolve()


def check_pages() -> dict[Path, SiteHTMLParser]:
    parsed: dict[Path, SiteHTMLParser] = {}
    for page in PAGES:
        source = read(page)
        if not source:
            continue
        parser = SiteHTMLParser()
        parser.feed(source)
        parsed[page] = parser

        for attribute, reference in parser.references:
            target = local_target(page, reference)
            if target is not None and not target.exists():
                fail(
                    f"{page.name}: {attribute} points to missing "
                    f"{target.relative_to(ROOT)}"
                )

        for described_id in parser.described_by:
            if described_id not in parser.ids:
                fail(
                    f"{page.name}: aria-describedby references missing "
                    f"id {described_id!r}"
                )
    return parsed


def check_site_data() -> None:
    source = read(ROOT / "data" / "site.js")
    if "window.SITE.LAKES" not in source:
        fail("data/site.js does not define window.SITE.LAKES")

    urls = re.findall(r'\burl:\s*"([^"]+)"', source)
    for url in urls:
        if url.startswith(("http://", "https://")):
            object_end = source.find("}", source.find(f'url: "{url}"'))
            object_text = source[source.rfind("{", 0, source.find(f'url: "{url}"')) : object_end]
            if 'target: "_blank"' not in object_text:
                fail(f"External lake destination does not open in a new tab: {url}")
        else:
            target = (ROOT / url).resolve()
            if not target.exists():
                fail(f"Lake destination is missing: {url}")

    if 'action: "copy"' not in source or 'value: "cg5336@princeton.edu"' not in source:
        fail("The Contact lake is not configured to copy the expected email address")


def check_content_data() -> None:
    expected_namespaces = {
        ROOT / "data" / "marginalia.js": "window.SITE.MARGINALIA",
        ROOT / "data" / "reading.js": "window.SITE.READING",
        ROOT / "data" / "writings.js": "window.SITE.WRITINGS",
    }
    sources: dict[Path, str] = {}
    for path, namespace in expected_namespaces.items():
        source = read(path)
        sources[path] = source
        if namespace not in source:
            fail(f"{path.relative_to(ROOT)} does not define {namespace}")

    marginalia = sources[ROOT / "data" / "marginalia.js"]
    if re.search(r"\bdate\s*:", marginalia):
        fail("data/marginalia.js contains a quote date")

    writings = sources[ROOT / "data" / "writings.js"]
    for filename in re.findall(r'\bfile:\s*"([^"]+)"', writings):
        if not (ROOT / filename).is_file():
            fail(f"Writing PDF is missing: {filename}")


def check_stale_references() -> None:
    checks = {
        r"\bwork\.html\b": "obsolete work.html reference",
        r"""(?:href|url)\s*[:=]\s*["']work/""": "obsolete work/ destination",
        r"\bmailto:": "mailto link; Contact should use copy behavior",
    }
    for path in [*ROOT.glob("*.html"), *ROOT.glob("assets/*.js"), *ROOT.glob("data/*.js")]:
        source = read(path)
        for pattern, description in checks.items():
            if re.search(pattern, source, flags=re.IGNORECASE):
                fail(f"{path.relative_to(ROOT)} contains an {description}")


def check_javascript(parsed_pages: dict[Path, SiteHTMLParser]) -> None:
    node = shutil.which("node")
    if not node:
        notes.append("Node is unavailable; JavaScript syntax checks were skipped")
        return

    scripts = [*ROOT.glob("assets/*.js"), *ROOT.glob("data/*.js")]
    for script in scripts:
        result = subprocess.run(
            [node, "--check", str(script)],
            capture_output=True,
            text=True,
            check=False,
        )
        if result.returncode:
            fail(f"{script.relative_to(ROOT)} has invalid JavaScript:\n{result.stderr.strip()}")

    for page, parser in parsed_pages.items():
        for index, source in enumerate(parser.inline_scripts, start=1):
            with tempfile.NamedTemporaryFile(
                mode="w", suffix=".js", encoding="utf-8"
            ) as temporary:
                temporary.write(source)
                temporary.flush()
                result = subprocess.run(
                    [node, "--check", temporary.name],
                    capture_output=True,
                    text=True,
                    check=False,
                )
            if result.returncode:
                fail(
                    f"{page.name} inline script {index} has invalid JavaScript:\n"
                    f"{result.stderr.strip()}"
                )


def main() -> int:
    parsed_pages = check_pages()
    check_site_data()
    check_content_data()
    check_stale_references()
    check_javascript(parsed_pages)

    for note in notes:
        print(f"NOTE: {note}")
    if errors:
        print("\nSmoke checks failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print("Smoke checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
