#!/usr/bin/env python3
"""Stamp index.html's asset URLs with the content hash of each file.

Run on every push to main by .github/workflows/stamp-asset-versions.yml, so a
deploy can never leave a stale ?v= behind and a browser can never serve a
stylesheet from an older build.
"""
import hashlib
import pathlib
import re
import sys

ASSETS = ("main.css", "main.js", "nav.js")
INDEX = pathlib.Path("index.html")


def main() -> int:
    if not INDEX.exists():
        print("index.html not found", file=sys.stderr)
        return 1
    text = INDEX.read_text(encoding="utf-8")
    original = text
    for asset in ASSETS:
        path = pathlib.Path(asset)
        if not path.exists():
            continue
        digest = hashlib.sha256(path.read_bytes()).hexdigest()[:8]
        pattern = r"\./" + re.escape(asset) + r"\?v=[A-Za-z0-9._-]+"
        text = re.sub(pattern, f"./{asset}?v={digest}", text)
    if text == original:
        print("versions already current")
        return 0
    INDEX.write_text(text, encoding="utf-8")
    print("versions stamped")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
