import json, subprocess, sys
from pocketsphinx import Decoder
src = sys.argv[1]; segs = json.load(open(sys.argv[2]))
raw = subprocess.run(['ffmpeg','-v','error','-i',src,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout
d = Decoder(samprate=16000)
c = 0.0
for i,(a,b) in enumerate(segs):
    dur = b - a
    chunk = raw[int(c*16000)*2:int((c+dur)*16000)*2]
    d.start_utt(); d.process_raw(chunk, full_utt=True); d.end_utt()
    h = d.hyp()
    print(i, round(c,2), round(c+dur,2), h.hypstr if h else '')
    c += dur
