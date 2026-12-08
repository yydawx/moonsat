#!/usr/bin/env python3
"""Split the `moon run cmd/demo` output into artifact files.

Sections are delimited by `===== FILE: <path> =====`; the `===== STATS =====`
section is printed to stdout.
"""

import pathlib
import sys


def main():
    text = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8")
    files = {}
    stats = []
    mode = None
    cur = None
    buf = []
    for line in text.splitlines(keepends=True):
        if line.startswith("===== FILE: "):
            if cur is not None:
                files[cur] = "".join(buf)
            cur = line[len("===== FILE: "):].strip().rstrip("=").strip()
            buf = []
            mode = "file"
        elif line.startswith("===== STATS ====="):
            if cur is not None:
                files[cur] = "".join(buf)
                cur = None
            mode = "stats"
        elif mode == "file":
            buf.append(line)
        elif mode == "stats":
            stats.append(line)
    if cur is not None:
        files[cur] = "".join(buf)

    for path, content in files.items():
        p = pathlib.Path(path)
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(content.strip("\n") + "\n", encoding="utf-8")
        print(f"wrote {path} ({len(content)} chars)")

    sys.stdout.write("".join(stats))


if __name__ == "__main__":
    main()
