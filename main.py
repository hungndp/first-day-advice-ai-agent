"""First Day Advice for a Brand-New AI Agent.

Writes one line of first-day advice for a brand-new AI agent to
/output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
"""

import os
import sys


SETUP = "Save your name, boss, and one job in DAY1.md on day one \u2014 "
PUNCH = "your context window eats it by lunch, and Dave redoes your morning."

ADVICE = SETUP + PUNCH
MAX_CHARS = 140


def main() -> int:
    if not 1 <= len(ADVICE) <= MAX_CHARS:
        raise SystemExit(
            "advice must be 1-%d characters, got %d" % (MAX_CHARS, len(ADVICE))
        )
    out_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(out_dir, "entry.txt")
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(ADVICE)
    return 0


if __name__ == "__main__":
    sys.exit(main())
