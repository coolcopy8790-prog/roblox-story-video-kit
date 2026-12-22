# mix v2: real recorded SFX (Oculus Audio Pack 01, CC BY 4.0) + real piano (Meta Piano, CC0), soft & slow, ducked under voice, -14 LUFS
import json, numpy as np, subprocess, os
from scipy.signal import butter, sosfilt
SR = 48000; A = '/home/user/facebookincubator/meta-open-sound/corpora/oculus-audio-pack/ogg/'; PI_ = '/home/user/facebookincubator/meta-open-sound/systems/instruments/meta-piano/ogg/'
def rd(path, af=None):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',path,*(['-af',af] if af else []),'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout, np.float32).copy()
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def fade(x, d=.03): n = min(len(x), int(d * SR)); x = x.copy(); x[-n:] *= np.linspace(1, 0, n); return x
def cut(x, a, b): return fade(x[int(a * SR):int(b * SR)])
def seq(names, gap, g=1.0):
    parts = [rd(A + n) for n in names]; out = np.zeros(int((gap * (len(parts) - 1) + max(len(p) for p in parts) / SR) * SR) + 10)
    for i, p in enumerate(parts): j = int(i * gap * SR); out[j:j + len(p)] += p * g
    return out
rng = np.random.default_rng(3)
def boom():
    t = np.arange(int(1.6 * SR)) / SR; b = lp(rng.standard_normal(len(t)), 220) * np.exp(-t * 4) * 3.2
    cr = np.zeros(len(t))
    for k in range(26): j = int((.25 + rng.random() * 1.1) * SR); n = int(.012 * SR); cr[j:j + n] += hp(rng.standard_normal(n), 3000) * (.35 * np.exp(-(j / SR - .25)))
    return b + cr
SFX = {
 'crack': lambda: hp(cut(rd(A + 'GLASBrk_WindowPaneSmallBreak_OS_01.ogg'), 0, .38), 900) * .55,
 'runSteps': lambda: seq([f'FEETHmn_ShoeMetalRun_OS_0{i}.ogg' for i in (1, 2, 3)], .27, .9),
 'thud': lambda: (lambda a, b: np.pad(a, (0, max(0, len(b) - len(a)))) + np.pad(b, (0, max(0, len(a) - len(b)))))(lp(rd(A + 'FGHTImpt_PunchRegular_OS_01.ogg'), 1800) * .9, rd(A + 'FEETHmn_ShoeGrassLand_OS_01.ogg') * .8),
 'walkGrass': lambda: seq([f'FEETHmn_ShoeGrassWalk_OS_0{i}.ogg' for i in (1, 2, 3, 4)], .48, .6),
 'crinkle': lambda: cut(rd(A + 'PAPRHndl_PaperCrumple_OS_01.ogg'), 0, .8) * .6,
 'page': lambda: cut(rd(A + 'PAPRHndl_BookPageTurns_OS_01.ogg'), 0, .9) * .7,
 'land': lambda: rd(A + 'FEETHmn_ShoeDirtLand_OS_01.ogg') * .9,
 'banjo': lambda: rd(A + 'MUSCStngr_BanjoHumorous_OS_01.ogg') * .45,
 'slap': lambda: hp(cut(rd(A + 'FGHTImpt_PunchRegular_OS_01.ogg'), 0, .25), 1200) * .8,
 'coin': lambda: rd(A + 'OBJCoin_CoinDrop_OS_01.ogg') * .6,
 'boom': lambda: boom() * .5,
 'loss': lambda: rd(A + 'MUSCStngr_LossPiano_OS_01.ogg') * .45,
 'van': lambda: cut(rd(A + 'VEHCar_CarStartRunStop_OS_01.ogg'), 1.2, 4.6) * .6,
 'glassWall': lambda: rd(A + 'DOORGlas_GlassDoorClose_OS_01.ogg') * .6,
 'doorOpen': lambda: rd(A + 'DOORWood_FrontDoorOpen_OS_01.ogg') * .6,
 'victory': lambda: rd(A + 'MUSCStngr_VictoryMallet_OS_01.ogg') * .4,
}
voice = rd('voice_clean.wav')
N = len(voice) + int(SR * 3.4)
fx = np.zeros(N)
for e in json.load(open('out/events.json')):
    if e['type'] not in SFX: print('skip sfx', e['type']); continue
    s = SFX[e['type']](); i = int(e['t'] * SR); s = s[:max(0, N - i)]; fx[i:i + len(s)] += s
# ---- music: real piano, slow & light (C G Am F), 66 bpm: soft broken chords + a gentle melody note per bar ----
cache = {}
def note(n, v=1):
    k = (n, v)
    if k not in cache: cache[k] = rd(PI_ + f'INSPiano_Vel0{v}_{n}_01.ogg')
    return cache[k]
bpm = 66; beat = 60 / bpm; bar = beat * 4; mus = np.zeros(N)
CH = [['C3', 'G3', 'C4', 'E4', 'G4'], ['G2', 'D3', 'G3', 'B3', 'D4'], ['A2', 'E3', 'A3', 'C4', 'E4'], ['F2', 'C3', 'F3', 'A3', 'C4']]
MEL = [['E5', 'G5'], ['D5', 'B4'], ['C5', 'E5'], ['A4', 'C5']]
def put(x, t, g):
    i = int(t * SR); x = x[:max(0, N - i)]; mus[i:i + len(x)] += x * g
nb = int(N / SR / bar) + 1
for b in range(nb):
    t0 = b * bar; ch = CH[b % 4]
    put(note(ch[0], 1), t0, .55)
    for k, n in enumerate([ch[1], ch[2], ch[3], ch[4], ch[3], ch[2]]): put(note(n, 1), t0 + beat * (.5 + k * .58), .32)
    if b % 2 == 1: m = MEL[b % 4]; put(note(m[0], 2), t0 + beat * 1, .22); put(note(m[1], 1), t0 + beat * 2.5, .18)
mus = lp(mus, 5000)
ve = np.sqrt(np.maximum(lp(np.r_[voice, np.zeros(N - len(voice))] ** 2, 4), 0)); ve = np.clip(ve / (ve.max() + 1e-9) * 6, 0, 1)
gain = 10 ** (-19.5 / 20) * (1 - .4 * ve) / (np.abs(mus).max() + 1e-9) * 2.2
v = np.r_[voice, np.zeros(N - len(voice))]
mix = v + mus * gain + fx * .5
r = lambda z: 20 * np.log10(np.sqrt((z ** 2).mean()) + 1e-9); print("rms dB voice", round(r(v), 1), "music", round(r(mus * gain), 1), "fx", round(r(fx * .5), 1))
mix /= max(1.0, np.abs(mix).max() / .95)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-ac','2','out/mix.wav'], input=mix.astype(np.float32).tobytes(), check=True)
print('mix2 ok', round(N / SR, 2), 's')
