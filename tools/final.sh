#!/bin/bash
# usage: final.sh PROJECT_DIR "Title"  -> joins all sections, one global mix (voice + soft music + SFX, -14 LUFS), PROJECT/<Title>.mp4
set -e
KIT=$(cd "$(dirname "$0")/.." && pwd); cd "$1"; NS=$(ls -d p[0-9]* | wc -l)
python3 - "$NS" <<'P'
import json, sys
ev = []
for i in range(1, int(sys.argv[1]) + 1):
    st = float(open(f'p{i}/start.txt').read())
    for e in json.load(open(f'p{i}/out/events.json')): ev.append({'t': e['t'] + st, 'type': e['type']})
json.dump(ev, open('out/events.json', 'w')); print(len(ev), 'sound events')
P
rm -f out/list.txt; for i in $(seq 1 $NS); do for c in 0 1 2 3; do echo "file '$(pwd)/p$i/out/part$c.mp4'" >> out/list.txt; done; done
ffmpeg -y -v error -f concat -safe 0 -i out/list.txt -c copy out/video.mp4
python3 "$KIT/tools/mix.py"
NF=$(ffprobe -v error -count_packets -select_streams v:0 -show_entries stream=nb_read_packets -of csv=p=0 out/video.mp4); D=$(python3 -c "print($NF/24)")
ffmpeg -y -v error -i out/video.mp4 -i out/mix.wav -t $D -c:v libx264 -preset medium -crf 21 -c:a aac -b:a 192k -af "apad,afade=t=out:st=$(python3 -c "print($D-0.6)"):d=0.6" -movflags +faststart "$2.mp4"
echo "decode errors: $(ffmpeg -v error -i "$2.mp4" -f null - 2>&1 | wc -l)   length: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$2.mp4") s"
echo "FINAL: $(pwd)/$2.mp4"
