# usage: python3 plan.py PROJECT_DIR [seconds=60]  -> suggested sections (about 1 min each) as "N A B" lines for section.py
import sys
P = sys.argv[1]; S = float(sys.argv[2]) if len(sys.argv) > 2 else 60
L = [l.split(' ', 4) for l in open(P + '/a/asr_cut.txt').read().strip().split('\n')]
n = 1; a = 0
for i, x in enumerate(L):
    if float(x[2]) - float(L[a][1]) >= S or i == len(L) - 1:
        print(n, a, i, f"# {float(L[a][1]):.1f}-{float(x[2]):.1f}s"); n += 1; a = i + 1
