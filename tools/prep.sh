#!/bin/bash
# usage: prep.sh PROJECT_DIR VOICE.mp3
# makes PROJECT/a (pause-cut voice + rough transcript) and PROJECT/web0 (copy of the engine)
set -e
KIT=$(cd "$(dirname "$0")/.." && pwd); P=$(mkdir -p "$1" && cd "$1" && pwd); V=$(realpath "$2")
mkdir -p "$P/a" "$P/out"; cp "$V" "$P/a/voice.mp3"
[ -d "$P/web0" ] || cp -r "$KIT/engine" "$P/web0"
[ -e "$P/node_modules" ] || ln -s "$KIT/node_modules" "$P/node_modules"
cd "$P/a"; python3 "$KIT/tools/cut_pauses.py" voice.mp3 full_clean.wav
echo "transcribing (pocketsphinx, a few minutes)..."
python3 "$KIT/tools/asr.py" full_clean.wav segments.json > asr_all.txt
python3 - <<'P'
import json; s=json.load(open('segments.json')); print(len(s),'segments,', round(sum(b-a for a,b in s),1),'s after cutting pauses')
P
echo "next: python3 $KIT/tools/cut_lines.py $P ''   (or a comma list of segment numbers to drop)"
