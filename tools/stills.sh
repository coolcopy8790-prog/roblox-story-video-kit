#!/bin/bash
# usage: stills.sh PROJECT_DIR N  -> renders one still per shot midpoint, contact sheet at PROJECT/pN/out/s.jpg (look at it!)
KIT=$(cd "$(dirname "$0")/.." && pwd); cd "$1/p$2" || exit 1
TS=$(node --input-type=module -e "globalThis.window={};const m=await import('./web/shots.js');console.log(m.SHOTS.map(s=>(+((s.t0+s.t1)/2).toFixed(2))).map(x=>Number.isInteger(x)?x+.05:x).join(' '))") || exit 1
rm -rf stills; timeout 400 node "$KIT/tools/render.mjs" still $TS 2>&1 | tail -3; python3 "$KIT/tools/sheet.py" out/s.jpg $TS; echo "sheet: $(pwd)/out/s.jpg"
