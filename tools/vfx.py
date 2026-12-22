# voice character FX on cut segments: python3 vfx.py PROJECT  -> a/full_fx.wav, voice_clean.wav -> it
import json, subprocess, sys, os, numpy as np
P = sys.argv[1]; os.chdir(P + '/a'); SR = 48000
FX = json.load(open('../vfx.json'))  # {"mega":[8,9,..], "lily":[...], ...}
def rd(path, args=[]):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',path,*args,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout, np.float32).copy()
x = rd('full_cut.wav'); segs = json.load(open('segments_cut.json'))
cs = [0]
for a, b in segs: cs.append(cs[-1] + b - a)
AF = {
 'mega': 'highpass=f=420,lowpass=f=3600,acrusher=bits=12:mix=.25,volume=1.25,aecho=0.8:0.5:40:0.18',
 'lily': 'rubberband=pitch=1.19:formant=preserved,equalizer=f=3000:t=q:w=1:g=2',
 'lloyd': 'rubberband=pitch=0.89:formant=preserved',
 'big': 'aecho=0.8:0.6:180|320:0.22|0.12',
}
for kind, idx in FX.items():
    for i in idx:
        a, b = int(cs[i] * SR), int(cs[i + 1] * SR); seg = x[a:b]
        y = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',AF[kind],'-f','f32le','-ac','1','-ar',str(SR),'-'], input=seg.tobytes(), capture_output=True).stdout, np.float32)
        y = np.r_[y, np.zeros(max(0, len(seg) - len(y)), np.float32)][:len(seg)]
        r = np.sqrt((seg**2).mean() + 1e-12) / np.sqrt((y**2).mean() + 1e-12); y = y * min(r * (1.1 if kind == 'mega' else 1), 4)
        f = min(240, len(y) // 4); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
        x[a:b] = y
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','highpass=f=70,afftdn=nf=-30','full_fx.wav'], input=x.tobytes(), check=True)
if os.path.lexists('../voice_clean.wav'): os.remove('../voice_clean.wav')
os.symlink('a/full_fx.wav', '../voice_clean.wav'); print('vfx ok')
