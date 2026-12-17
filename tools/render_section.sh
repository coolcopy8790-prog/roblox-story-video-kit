#!/bin/bash
# usage: render_section.sh PROJECT_DIR N  -> pN/out/part0..3.mp4 (4 parallel chunks)
KIT=$(cd "$(dirname "$0")/.." && pwd); cd "$1/p$2" || exit 1
node "$KIT/tools/sfx.mjs" >/dev/null
D=$(node --input-type=module -e "globalThis.window={};const m=await import('./web/shots.js');console.log(m.DUR)")
rm -f out/log*.txt out/part*.mp4
for i in 0 1 2 3; do a=$(python3 -c "print(round($i*$D/4,3))"); b=$(python3 -c "print(round(($i+1)*$D/4,3))"); nohup node "$KIT/tools/render.mjs" video $a $b out/part$i.mp4 > out/log$i.txt 2>&1 & done
wait
for i in 0 1 2 3; do grep -q "^done" out/log$i.txt || { echo "CHUNK $i FAILED"; tail -3 out/log$i.txt; exit 1; }; done
echo "P$2 rendered"
