# word-by-word captions: python3 caps.py PROJECT  -> pN/web/caps.js (local times) for each section
import json, re, subprocess, sys, os, glob, numpy as np
P = sys.argv[1]; SR = 16000
lines = [l.strip() for l in open(P + '/a/lines.txt', encoding='utf-8') if l.strip()]
segs = json.load(open(P + '/a/segments_cut.json'))
assert len(lines) == len(segs), (len(lines), len(segs))
x = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',P + '/a/full_cut.wav','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout, np.float32)
cs = [0]
for a, b in segs: cs.append(cs[-1] + b - a)
fr = int(.01 * SR); db = 20 * np.log10(np.sqrt(np.convolve(x ** 2, np.ones(fr) / fr, 'same')[::fr]) + 1e-9)
thr = db.max() - 40
def syl(w):
    w = w.lower(); n = len(re.findall(r'[aeiouy]+', w)); n -= w.endswith('e') and n > 1
    if re.search(r'\d', w): n = 3
    return max(1, n) + .4
caps = []
for i, line in enumerate(lines):
    a, b = cs[i], cs[i + 1]; f0, f1 = int(a * 100), int(b * 100)
    v = np.where(db[f0:f1] > thr)[0]
    s0, s1 = (a + v[0] / 100, a + (v[-1] + 1) / 100) if len(v) else (a, b)
    words = [re.sub(r'[^\w$\'-]', '', w) for w in line.replace('—', ' ').split()]
    words = [w.strip("'") for w in words]; words = [w for w in words if w]
    W = np.array([syl(w) for w in words]); edges = s0 + np.r_[0, np.cumsum(W)] / W.sum() * (s1 - s0)
    for j, w in enumerate(words):
        e = edges[j + 1] if j < len(words) - 1 else min(b, s1 + .12)
        caps.append([round(edges[j], 3), round(e, 3), w.upper()])
for d in sorted(glob.glob(P + '/p[0-9]*')):
    st = float(open(d + '/start.txt').read()); C = open(d + '/web/chunks.js').read(); dur = float(re.search(r'PDUR = ([\d.]+)', C).group(1))
    loc = [[round(a - st, 3), round(b - st, 3), w] for a, b, w in caps if a >= st - .01 and a < st + dur]
    open(d + '/web/caps.js', 'w').write('export const CAPS = ' + json.dumps(loc, ensure_ascii=False) + ';\n')
    print(d, len(loc), 'words')
