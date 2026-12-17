# usage: python3 cut_lines.py PROJECT_DIR "3,17,18"   (segment numbers from a/asr_all.txt to drop; "" = keep all)
# writes a/full_cut.wav, a/segments_cut.json, a/asr_cut.txt (new numbering, [old] in brackets) and voice_clean.wav link
import json, wave, sys, os
P = sys.argv[1]; cut = {int(x) for x in sys.argv[2].split(',') if x.strip()} if len(sys.argv) > 2 else set()
os.chdir(P + '/a')
segs = json.load(open('segments.json'))
asr = [(l.split(' ', 3) + [''])[3] for l in open('asr_all.txt').read().strip().split('\n')]
w = wave.open('full_clean.wav'); p = w.getparams(); sr = w.getframerate(); data = w.readframes(w.getnframes()); bw = p.sampwidth * p.nchannels
cs = [0]
for a, b in segs: cs.append(cs[-1] + b - a)
out = bytearray(); ns = []; lines = []; t = 0
for i, (a, b) in enumerate(segs):
    if i in cut: continue
    s0 = int(round(cs[i] * sr)); s1 = int(round(cs[i + 1] * sr))
    out += data[s0 * bw:s1 * bw]; ns.append([a, b]); d = (s1 - s0) / sr
    lines.append(f"{len(ns)-1} {t:.2f} {t+d:.2f} [{i}] {asr[i] if i < len(asr) else ''}"); t += d
o = wave.open('full_cut.wav', 'wb'); o.setparams(p); o.writeframes(bytes(out)); o.close()
json.dump(ns, open('segments_cut.json', 'w')); open('asr_cut.txt', 'w').write('\n'.join(lines) + '\n')
if not os.path.lexists('../voice_clean.wav'): os.symlink('a/full_cut.wav', '../voice_clean.wav')
print(len(ns), 'segments,', round(t, 2), 's =', f'{int(t//60)}:{t%60:04.1f}', '(+3 s end card)')
