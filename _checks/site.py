"""Validate local links, bilingual markup and publication files. Uses only Python 3.9+."""
from collections import Counter
from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import unquote, urljoin, urlsplit
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HOST = "https://chen-zhijian.github.io/"
errors = []


def check(condition, source, message):
    if not condition:
        errors.append(f"{source}: {message}")


class Document(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.path = source.relative_to(ROOT).as_posix()
        self.ids = set()
        self.controls = []
        self.urls = []
        self.languages = []
        self.counts = Counter()
        self.feed(source.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        classes = attr.get("class", "").split()
        here = f"{self.path}:{self.getpos()[0]}"
        if "id" in attr:
            check(attr["id"] not in self.ids, here, "duplicate ID " + attr["id"])
            self.ids.add(attr["id"])
        for field in ("aria-controls", "aria-labelledby", "aria-describedby"):
            self.controls.extend(attr.get(field, "").split())
        for field in ("href", "src"):
            if field in attr:
                self.urls.append(attr[field])
        if tag == "html":
            check(attr.get("lang") == "en", here, "fresh visits must start in English")
        if "data-language" in attr:
            self.languages.append(attr["data-language"])
        for cls, lang in (("en", "en"), ("zh", "zh-Hans")):
            if cls in classes:
                self.counts[cls] += 1
                check(attr.get("lang") == lang, here, "missing language annotation")
        for key, value in attr.items():
            if key.startswith("data-zh-"):
                field = key[8:]
                check(value and attr.get(field) == attr.get("data-en-" + field) and field in attr,
                      here, "incomplete paired attribute " + field)
        if tag == "img":
            check("alt" in attr, here, "missing image alternative")
        if ("paper-name" in classes or "citation" in classes or
                tag == "h3" and self.path == "index.html" or
                tag == "h1" and self.path != "index.html"):
            check(attr.get("translate") == "no" and attr.get("lang") == "en",
                  here, "formal title or citation needs English protection")
        if "work" in classes:
            self.counts["works"] += 1
        if "toggle" in classes:
            self.counts["toggles"] += 1
        if tag == "math":
            self.counts["math"] += 1


def verify_file(file, expected, source):
    check(file.is_file() and sha256(file.read_bytes()).hexdigest() == expected,
          source, f"missing file or SHA-256 mismatch for {file.name}")


def check_target(source, ref, pages):
    url = urlsplit(urljoin(HOST + source, ref))
    if url.hostname != urlsplit(HOST).hostname or url.path.startswith("/bidisk-corona/"):
        return  # External publications are checked after deployment.
    path = unquote(url.path).lstrip("/")
    if not path or path.endswith("/"):
        path += "index.html"
    check((ROOT / path).is_file(), source, "missing local file " + ref)
    if path in pages and url.fragment:
        check(unquote(url.fragment) in pages[path].ids, source, "broken fragment " + ref)


def main():
    docs = [ROOT / "index.html", *(p for p in ROOT.glob("*/index.html")
                                  if not p.parent.name.startswith((".", "_")))]
    pages = {page.path: page for page in map(Document, docs)}
    total = Counter()
    for source, page in pages.items():
        total.update(page.counts)
        check(page.languages == ["en", "zh-Hans"], source, "language selector missing")
        check(all(page.counts[x] for x in ("en", "zh", "math")), source, "missing text or math")
        check(page.counts["toggles"] >= page.counts["works"], source, "missing abstract control")
        for missing in sorted(set(page.controls) - page.ids):
            errors.append(f"{source}: missing accessible reference {missing}")
        for ref in page.urls:
            check_target(source, ref, pages)
    for css in (ROOT / "assets").glob("*.css"):
        for ref in re.findall(r"""url\(['"]?([^'")]+)""", css.read_text(encoding="utf-8")):
            check_target(css.relative_to(ROOT).as_posix(), ref, pages)
    manifest = ROOT / "papers" / "manifest.json"
    for entry in json.loads(manifest.read_text(encoding="utf-8"))["files"]:
        verify_file(ROOT / entry["site_path"], entry["sha256"], manifest.name)
    for checksum in ROOT.glob("*/SHA256SUMS.txt"):
        for line in checksum.read_text(encoding="utf-8").splitlines():
            if line.strip():
                digest, path = line.split(maxsplit=1)
                verify_file(checksum.parent / path, digest, checksum.name)
    for archive in ROOT.glob("*/*.zip"):
        if not archive.parent.name.startswith("."):
            with ZipFile(archive) as z:
                check(z.testzip() is None, archive.name, "damaged archive")
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Checked {len(pages)} pages, {total['works']} works, local links and downloads.")


if __name__ == "__main__":
    main()
