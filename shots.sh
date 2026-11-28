#!/bin/sh
# FridayProof screenshots: start the local server, render the site in
# headless Chrome, capture 4 shots, compress each to <=256 KiB, stop.
# Usage: ./shots.sh   (run from entry-blackfriday/)
set -e
cd "$(dirname "$0")"
CHROME="$HOME/workspace/makefun/bf-tools/chrome-extract/opt/google/chrome/chrome"
PORT=8123

node serve.ts --port "$PORT" &
SRV=$!
trap 'kill $SRV 2>/dev/null || true' EXIT
sleep 2

shot() {
  "$CHROME" --headless=new --disable-gpu --no-sandbox --disable-dev-shm-usage \
    --hide-scrollbars --window-size="$1" --screenshot="$2" \
    --virtual-time-budget=5000 "$3"
}

shot 1280,800 screenshots/1-home.jpg "http://127.0.0.1:$PORT/#/"
shot 1280,800 screenshots/2-deal.jpg "http://127.0.0.1:$PORT/#/deal/apple-airpods-pro-3"
shot 1280,800 screenshots/3-filtered.jpg "http://127.0.0.1:$PORT/#/?min=50"
shot 390,844 screenshots/4-phone.jpg "http://127.0.0.1:$PORT/#/"

kill $SRV
trap - EXIT

python3 - <<'EOF'
from PIL import Image
from pathlib import Path
for p in sorted(Path("screenshots").glob("*.jpg")):
    img = Image.open(p).convert("RGB")
    q = 85
    while True:
        img.save(p, "JPEG", quality=q, optimize=True)
        if p.stat().st_size <= 256 * 1024 or q <= 40:
            break
        q -= 5
    print(f"{p}: {img.size[0]}x{img.size[1]}, {p.stat().st_size} bytes, quality {q}")
EOF
ls -l screenshots/
