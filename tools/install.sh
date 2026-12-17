#!/bin/bash
# one-time setup in a fresh machine: node packages (three.js + fonts) and python packages. Playwright + Chromium must already exist.
KIT=$(cd "$(dirname "$0")/.." && pwd); cd "$KIT"
npm install --no-audit --no-fund
pip install -q numpy scipy pillow pocketsphinx
node -e "require('playwright'); console.log('playwright ok')" || echo "WARNING: playwright not found (needs playwright + chromium)"
command -v ffmpeg >/dev/null && echo "ffmpeg ok" || echo "WARNING: ffmpeg missing (apt-get install -y ffmpeg)"
