# usage: python3 section.py PROJECT_DIR N A B   -> PROJECT/pN for cut-segments A..B (inclusive)
# writes pN/web (links to ../web0 files), pN/web/chunks.js (C = per-segment [start,end] local times, PDUR), pN/start.txt
import json, os, sys
P, N, A, B = sys.argv[1], *map(int, sys.argv[2:5])
P = os.path.abspath(P); D = f'{P}/p{N}'
os.makedirs(D + '/web', exist_ok=True); os.makedirs(D + '/out', exist_ok=True)
for f in os.listdir(P + '/web0'):
    if f in ('shots.js', 'chunks.js'): continue
    dst = f'{D}/web/{f}'
    if not os.path.lexists(dst): os.symlink(f'../../web0/{f}', dst)
if not os.path.lexists(D + '/node_modules'): os.symlink('../node_modules', D + '/node_modules')
segs = json.load(open(P + '/a/segments_cut.json'))
cs = [0]
for a, b in segs: cs.append(cs[-1] + b - a)
st = cs[A]
C = [[round(cs[i] - st, 3), round(cs[i + 1] - st, 3)] for i in range(A, B + 1)]
# frame-exact section length so all sections join with no drift; last section gets +3 s for the end card
F0 = round(cs[A] * 24); F1 = round(cs[B + 1] * 24); PD = (F1 - F0) / 24 + (3.0 if B + 1 == len(segs) else 0)
open(D + '/web/chunks.js', 'w').write('export const C = ' + json.dumps(C) + ';\nexport const PDUR = ' + repr(PD) + ';\n')
open(D + '/start.txt', 'w').write(repr(st))
print(D, 'segments', A, '-', B, 'start', round(st, 2), 'length', round(PD, 2))
