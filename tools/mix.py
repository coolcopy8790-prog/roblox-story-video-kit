import json, numpy as np, subprocess
from scipy.signal import butter, sosfilt
SR = 48000; rng = np.random.default_rng(7)
def rd(path):
    raw = subprocess.run(['ffmpeg','-v','error','-i',path,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
voice = rd('voice_clean.wav')
import os
if os.path.exists('vend.txt'):
    ve_ = int(float(open('vend.txt').read()) * SR); fd = int(.03 * SR)
    voice = voice[:ve_ + fd].copy(); voice[ve_:ve_ + fd] *= np.linspace(1, 0, len(voice[ve_:ve_ + fd]))
N = len(voice) + int(SR * 3.4)
T = lambda d: np.arange(int(d * SR)) / SR
env = lambda d, a=.005, k=8: np.minimum(T(d) / a, 1) * np.exp(-T(d) * k)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def sweep(f0, f1, d): t = T(d); f = f0 + (f1 - f0) * t / d; return np.sin(2 * np.pi * np.cumsum(f) / SR)
noise = lambda d: rng.standard_normal(int(d * SR))
def cat(*xs, gap=0):
    out = np.zeros(int(sum(len(x) for x in xs) + gap * SR * len(xs)))
    p = 0
    for x in xs: out[p:p+len(x)] += x; p += len(x) + int(gap * SR)
    return out
def bell(f, d=1.0, k=4): t = T(d); return (np.sin(2*np.pi*f*t) + .4*np.sin(2*np.pi*f*2.76*t) + .2*np.sin(2*np.pi*f*5.4*t)) * env(d, .002, k) / 1.6
def pluck(f, d=.6):
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n): out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .996
    return out
SFX = {
 'pop': lambda: sweep(900, 260, .09) * env(.09, .002, 30) * .8,
 'kiss': lambda: (sweep(1300, 500, .14) * env(.14, .002, 18) + hp(noise(.03), 3000) * .3 * np.r_[env(.03, .001, 80)]).__add__(0) if False else np.r_[sweep(1300, 500, .14) * env(.14, .002, 18)] * .8,
 'shimmer': lambda: sum(np.r_[np.zeros(int(i * .07 * SR)), bell(f, 1.2, 3.5)][:int(1.6*SR)] if len(np.r_[np.zeros(int(i * .07 * SR)), bell(f, 1.2, 3.5)]) >= int(1.6*SR) else np.pad(np.r_[np.zeros(int(i * .07 * SR)), bell(f, 1.2, 3.5)], (0, int(1.6*SR) - len(np.r_[np.zeros(int(i * .07 * SR)), bell(f, 1.2, 3.5)]))) for i, f in enumerate([1047, 1319, 1568, 2093, 2637, 3136])) * .28,
 'stamp': lambda: (np.sin(2*np.pi*70*T(.3)) * env(.3, .002, 14) + lp(noise(.3), 900) * env(.3, .001, 30) * .6) * .9,
 'sad': lambda: cat(*[lp(np.sign(np.sin(2*np.pi*f*T(.32))) * .3, 1400) * env(.32, .02, 3) for f in [392, 370]]) * .5,
 'alarm': lambda: cat(*[np.sign(np.sin(2*np.pi*1900*T(.12))) * .18 for _ in range(4)], gap=.08),
 'boing': lambda: np.sin(2*np.pi*np.cumsum(220 + 380 * T(.45) / .45 + 60 * np.sin(2*np.pi*14*T(.45))) / SR) * env(.45, .005, 5) * .6,
 'whoosh': lambda: bp(noise(.5), 500, 3000) * np.sin(np.pi * T(.5) / .5) ** 2 * .45,
 'sting': lambda: sum(lp(((T(1.6) * f) % 1 * 2 - 1) + ((T(1.6) * f * 1.006) % 1 * 2 - 1), 2200) for f in [147, 175, 220, 294]) * np.minimum(T(1.6) / .15, 1) * np.exp(-T(1.6) * 1.6) * .09,
 'ding': lambda: bell(1568, 1.2, 3) * .6,
 'tick': lambda: cat(*[hp(noise(.02), 3000) * env(.02, .001, 200) * .6 for _ in range(4)], gap=.23),
 'crunch': lambda: cat(*[bp(noise(.05), 800, 5000) * env(.05, .002, 60) * .5 for _ in range(4)], gap=.03),
 'step': lambda: cat(*[lp(noise(.08), 300) * env(.08, .002, 40) * .8 for _ in range(2)], gap=.25),
 'scream': lambda: np.r_[sweep(500, 1600, .35) * .35 * np.minimum(T(.35)/.05, 1), lp(noise(.9), 7000) * env(.9, .002, 3.5) * .4],
 'splash': lambda: lp(noise(.8), 2500) * env(.8, .003, 5) * .6 + cat(*[np.sin(2*np.pi*np.cumsum(np.linspace(600 + i*90, 1500 + i*90, int(.06*SR)))/SR) * env(.06, .002, 40) * .25 for i in range(5)], gap=.05)[:int(.8*SR)].__add__(0) if False else lp(noise(.8), 2500) * env(.8, .003, 5) * .6,
 'chomp': lambda: (lp(noise(.12), 3000) * env(.12, .002, 30) + np.sin(2*np.pi*120*T(.12)) * env(.12, .002, 30)) * .7,
 'drawer': lambda: np.r_[bp(noise(.3), 200, 1500) * np.sin(np.pi * T(.3) / .3) * .5, lp(noise(.05), 2000) * env(.05, .001, 60) * .8],
 'snip': lambda: cat(*[(np.sin(2*np.pi*4200*T(.05)) * .5 + hp(noise(.05), 4000) * .5) * env(.05, .001, 90) for _ in range(2)], gap=.06) * .7,
 'fail': lambda: cat(*[lp(((T(d) * f * (1 + .01 * np.sin(2*np.pi*6*T(d)))) % 1 * 2 - 1), 1500) * env(d, .01, 2) for f, d in [(311, .16), (294, .16), (277, .5)]]) * .25,
}

def laugh_fx():
    out = []
    for i, f0 in enumerate([330, 360, 340, 380, 350, 400]):
        d = .11; t = T(d); src = np.sign(np.sin(2*np.pi*(f0 + 40*np.sin(2*np.pi*3*t))*t))
        v = bp(src, 700, 1400) + .6 * bp(src, 1800, 2600)
        out.append(v * np.sin(np.pi * t / d) ** 1.5 * .5)
    return cat(*out, gap=.045)
SFX.update({
 'laugh': lambda: laugh_fx() * .8,
 'engine': lambda: lp(((T(1.5) * 55) % 1 * 2 - 1) + .5 * ((T(1.5) * 82) % 1 * 2 - 1), 400) * np.minimum(T(1.5) / .3, 1) * np.minimum((1.5 - T(1.5)) / .4, 1) * .35,
 'brake': lambda: np.sin(2*np.pi*np.cumsum(2600 + 120*np.sin(2*np.pi*30*T(.45)))/SR) * np.sin(np.pi*T(.45)/.45) * .12,
 'gasp': lambda: bp(noise(.4), 900, 4000) * np.minimum(T(.4)/.25, 1) * np.exp(-np.maximum(T(.4) - .25, 0) * 20) * .35,
 'steps': lambda: cat(*[lp(noise(.06), 400) * env(.06, .002, 50) * .7 for _ in range(4)], gap=.14),
 'door': lambda: np.r_[lp(noise(.04), 3000) * env(.04, .001, 90) * .7, np.sin(2*np.pi*np.cumsum(np.linspace(300, 520, int(.35*SR)))/SR) * .08 * np.sin(np.pi*T(.35)/.35)],
 'rewind': lambda: sweep(2400, 300, .5) * .18 * np.abs(np.sin(2*np.pi*14*T(.5))),
 'thump': lambda: (np.sin(2*np.pi*90*T(.16)) * env(.16, .002, 22) + lp(noise(.16), 700) * env(.16, .001, 40) * .5) * .8,
 'flap': lambda: lp(noise(.05), 1800) * env(.05, .001, 70) * .65,
 'ching': lambda: (np.r_[lp(noise(.06), 5000) * env(.06, .001, 60) * .5, np.zeros(int(.06*SR))][:int(.12*SR)].tolist() and 0) + 0 if False else np.r_[hp(noise(.05), 2500) * env(.05, .001, 70) * .5, bell(2093, .9, 4) * .5 + bell(2637, .9, 4) * .35],
})
SFX.update({
 'paper': lambda: cat(*[bp(noise(.07), 1500, 7000) * env(.07, .003, 35) * .35 for _ in range(5)], gap=.025),
 'squirt': lambda: (bp(noise(.3), 300, 1800) * np.sin(np.pi * T(.3) / .3) * .5 + np.sin(2*np.pi*np.cumsum(np.linspace(180, 90, int(.3*SR)))/SR) * env(.3, .01, 6) * .3),
 'chop': lambda: (np.sin(2*np.pi*160*T(.15)) * env(.15, .001, 30) + hp(noise(.15), 2000) * env(.15, .001, 60) * .4) * .8,
 'squeak': lambda: cat(*[np.sin(2*np.pi*np.cumsum(1500 + 400*np.sin(2*np.pi*9*T(.12)))/SR) * np.sin(np.pi*T(.12)/.12) * .1 for _ in range(2)], gap=.1),
 'scrape': lambda: bp(noise(2.0), 400, 3500) * np.minimum(T(2.0)/.05, 1) * np.exp(-T(2.0) * .8) * (1 + .3*np.sin(2*np.pi*23*T(2.0))) * .35,
})
SFX.update({
 'rain': lambda: lp(hp(noise(2.4), 800), 6000) * np.minimum(T(2.4) / .3, 1) * np.minimum((2.4 - T(2.4)) / .5, 1) * .22,
 'shutter': lambda: cat(hp(noise(.03), 2500) * env(.03, .001, 90) * .7, hp(noise(.04), 1500) * env(.04, .001, 70) * .6, gap=.05),
 'clap': lambda: cat(*[bp(noise(.05), 800, 4000) * env(.05, .001, 70) * (.5 + .3 * (i % 2)) for i in range(7)], gap=.09),
 'crash': lambda: lp(noise(.9), 3500) * env(.9, .002, 5) * .7 + cat(*[bp(noise(.06), 1200, 6000) * env(.06, .002, 40) * .4 for _ in range(6)], gap=.05)[:int(.9*SR)].__add__(0) if False else lp(noise(.9), 3500) * env(.9, .002, 5) * .7,
 'tape': lambda: bp(noise(.35), 900, 5000) * np.sin(np.pi * T(.35) / .35) * (1 + .5 * np.sin(2*np.pi*60*T(.35))) * .35,
})

SFX.update({
 'rumble': lambda: lp(noise(2.0), 160) * np.minimum(T(2.0)/.4, 1) * np.minimum((2.0 - T(2.0))/.6, 1) * 2.2,
 'crack': lambda: (lambda a: a + np.pad(np.sin(2*np.pi*80*T(.2)) * env(.2, .002, 20) * .5, (0, max(0, len(a) - int(.2*SR))))[:len(a)])(cat(*[bp(noise(.04), 1500, 7000) * env(.04, .001, 90) * (.6 - .08*i) for i in range(5)], gap=.035)),
 'drip': lambda: np.sin(2*np.pi*np.cumsum(np.linspace(900, 1900, int(.09*SR)))/SR) * env(.09, .002, 35) * .45,
 'wind': lambda: bp(noise(3.0), 250, 1200) * np.minimum(T(3.0)/.8, 1) * np.minimum((3.0 - T(3.0))/1.0, 1) * (1 + .4*np.sin(2*np.pi*.7*T(3.0))) * .35,
 'hum': lambda: sum(np.sin(2*np.pi*f*T(2.4)) for f in [110, 165, 220.5, 331]) * np.minimum(T(2.4)/.2, 1) * np.minimum((2.4 - T(2.4))/.6, 1) * .12 + bp(noise(2.4), 2000, 6000) * np.minimum(T(2.4)/1.5, 1) * np.minimum((2.4 - T(2.4))/.6, 1) * .12,
 'chirp': lambda: cat(*[np.sin(2*np.pi*np.cumsum(np.linspace(2800, 4200, int(.07*SR)))/SR) * np.sin(np.pi*T(.07)/.07) * .25 for _ in range(3)], gap=.06),
 'monkey': lambda: cat(*[np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(380+60*i, 620+60*i, int(.13*SR)))/SR)) * np.sin(np.pi*T(.13)/.13) * .14 for i in range(4)], gap=.05),
 'bat': lambda: cat(*[np.sin(2*np.pi*np.cumsum(np.linspace(5200, 3000, int(.04*SR)))/SR) * np.sin(np.pi*T(.04)/.04) * .2 for _ in range(5)], gap=.07),
 'fire': lambda: lp(noise(2.0), 900) * .25 * np.minimum(T(2.0)/.2, 1) * np.minimum((2.0 - T(2.0))/.4, 1) + np.pad(cat(*[hp(noise(.02), 2000) * env(.02, .001, 120) * (.3 + .15*((i*7)%3)) for i in range(14)], gap=.12), (0, int(2.0*SR)))[:int(2.0*SR)],
 'pour': lambda: bp(noise(1.6), 400, 2200) * (1 + .5*np.sin(2*np.pi*11*T(1.6))) * np.minimum(T(1.6)/.1, 1) * np.minimum((1.6 - T(1.6))/.3, 1) * .3,
 'heart': lambda: cat(*[np.sin(2*np.pi*55*T(.14)) * env(.14, .003, 25) * .9 for _ in range(2)], gap=.16),
 'gulp': lambda: np.sin(2*np.pi*np.cumsum(np.linspace(300, 120, int(.15*SR)))/SR) * env(.15, .005, 18) * .6,
 'grow': lambda: np.sin(2*np.pi*np.cumsum(np.linspace(200, 700, int(1.2*SR)))/SR) * np.sin(np.pi*T(1.2)/1.2) * .12,
 'magic': lambda: sum(np.pad(bell(f, 1.0, 3.5), (int(i*.09*SR), int(1.6*SR)))[:int(1.6*SR)] for i, f in enumerate([523, 659, 784, 1047, 1319])) * .3,
 'hiccup': lambda: np.sin(2*np.pi*np.cumsum(np.linspace(700, 380, int(.12*SR)))/SR) * env(.12, .003, 22) * .55 + np.pad(bp(noise(.03), 800, 3000) * .3, (0, int(.09*SR))),
 'snore': lambda: lp(noise(1.1), 400) * (np.sin(np.pi * T(1.1) / 1.1) ** 2) * (1 + .6*np.sin(2*np.pi*28*T(1.1))) * 1.6,
 'sizzle': lambda: hp(noise(1.8), 2500) * np.exp(-T(1.8) * 1.6) * (1 + .3*np.sin(2*np.pi*37*T(1.8))) * .5,
 'knock': lambda: cat(*[lp(noise(.09), 500) * env(.09, .001, 40) * 2.2 for _ in range(3)], gap=.16),
 'snow': lambda: cat(*[bp(noise(.08), 300, 1800) * env(.08, .005, 30) * .6 for _ in range(4)], gap=.2),
 'creak': lambda: np.sin(2*np.pi*np.cumsum(180 + 60*np.sin(2*np.pi*3*T(.9)))/SR) * bp(noise(.9), 150, 900) * np.sin(np.pi*T(.9)/.9) * 2.0,
 'scratch': lambda: bp(noise(.35), 1800, 6000) * (np.abs(np.sin(2*np.pi*9*T(.35))) ** 2) * env(.35, .01, 3) * .7,
 'bark': lambda: cat(*[(bp(noise(.16), 400, 1600) * 1.2 + np.sin(2*np.pi*np.cumsum(np.interp(T(.16), [0, .04, .16], [300, 520, 260]))/SR) * .6) * env(.16, .008, 14) for _ in range(2)], gap=.12),
 'meow': lambda: (lambda f: sum(np.sin(2*np.pi*np.cumsum(f*k)/SR)/k for k in (1,2,3)) * np.sin(np.pi*T(.55)/.55)**1.5 * .35)(np.interp(T(.55), [0,.18,.55], [520,880,430]) * (1 + .02*np.sin(2*np.pi*7*T(.55)))),
 'purr': lambda: lp(noise(1.4), 300) * (.5 + .5*np.sign(np.sin(2*np.pi*24*T(1.4)))) * np.sin(np.pi*T(1.4)/1.4) * 1.4,
 'slam': lambda: lp(noise(.35), 700) * env(.35, .001, 14) * 3.0 + np.sin(2*np.pi*60*T(.35)) * env(.35, .002, 12) * .9,
 'fizz': lambda: hp(noise(2.0), 1500) * np.minimum(T(2.0)/.05, 1) * np.exp(-T(2.0)*1.3) * .7 + lp(noise(2.0), 500) * np.exp(-T(2.0)*2.5) * 1.2,
 'crowd': lambda: bp(noise(2.6), 300, 3500) * np.minimum(T(2.6)/.25, 1) * np.minimum((2.6 - T(2.6))/.8, 1) * (1 + .35*np.sin(2*np.pi*3.1*T(2.6)) + .2*np.sin(2*np.pi*7.3*T(2.6))) * .5,
 'groan': lambda: sum(lp(np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(f, f*.7, int(1.8*SR)))/SR)), 900) for f in [150, 178, 205, 232]) * np.minimum(T(1.8)/.2, 1) * np.minimum((1.8 - T(1.8))/.6, 1) * .07 + bp(noise(1.8), 200, 900) * np.minimum((1.8 - T(1.8))/.6, 1) * .25,
 'whistle': lambda: (np.sin(2*np.pi*np.cumsum(2900 + 140*np.sign(np.sin(2*np.pi*38*T(.55))))/SR) * .3 + bp(noise(.55), 2500, 4000) * .08) * np.minimum(T(.55)/.02, 1) * np.minimum((.55 - T(.55))/.05, 1),
 'kick': lambda: (np.sin(2*np.pi*110*T(.12)) * env(.12, .001, 40) + bp(noise(.12), 300, 2000) * env(.12, .001, 50) * .6) * 1.1,
 'cricket': lambda: cat(*[np.sin(2*np.pi*4300*T(.18)) * (.5 + .5*np.sign(np.sin(2*np.pi*55*T(.18)))) * np.sin(np.pi*T(.18)/.18) * .12 for _ in range(4)], gap=.35),
 'flutter': lambda: cat(*[lp(noise(.05), 1500) * env(.05, .001, 50) * .5 for _ in range(14)], gap=.04),
 'chant': lambda: cat(*[bp(noise(.32), 250, 2200) * np.sin(np.pi*T(.32)/.32) * .7 for _ in range(3)], gap=.28),
 'bonk': lambda: (np.sin(2*np.pi*np.cumsum(np.linspace(520, 380, int(.25*SR)))/SR) * env(.25, .002, 14) + bp(noise(.25), 600, 2400) * env(.25, .001, 40) * .4) * .9,
 'slip': lambda: np.r_[sweep(400, 1800, .25) * np.sin(np.pi*T(.25)/.25) * .25, lp(noise(.2), 600) * env(.2, .002, 25) * 1.2],
 'rope': lambda: cat(*[bp(noise(.12), 600, 3000) * np.sin(np.pi*T(.12)/.12) * .35 for _ in range(6)], gap=.2),
})
SFX.update({
 'firework': lambda: np.r_[sweep(300, 1400, .35) * np.sin(np.pi*T(.35)/.35) * .06, lp(noise(.25), 900) * env(.25, .002, 18) * 1.4, np.zeros(int(.05*SR)), cat(*[hp(noise(.02), 2500) * env(.02, .001, 120) * (.35 - .02*i) for i in range(12)], gap=.05)],
 'slap': lambda: (bp(noise(.08), 900, 6000) * env(.08, .001, 70) * 1.2 + np.sin(2*np.pi*180*T(.08)) * env(.08, .001, 50) * .4),
 'cheer': lambda: bp(noise(3.0), 400, 4000) * np.minimum(T(3.0)/.2, 1) * np.minimum((3.0 - T(3.0))/1.2, 1) * (1 + .4*np.sin(2*np.pi*4.3*T(3.0)) + .25*np.sin(2*np.pi*9.1*T(3.0))) * .55 + cat(*[bp(noise(.05), 800, 4000) * env(.05, .001, 70) * .35 for i in range(18)], gap=.11)[:int(3.0*SR)].__add__(0) if False else bp(noise(3.0), 400, 4000) * np.minimum(T(3.0)/.2, 1) * np.minimum((3.0 - T(3.0))/1.2, 1) * (1 + .4*np.sin(2*np.pi*4.3*T(3.0)) + .25*np.sin(2*np.pi*9.1*T(3.0))) * .55,
 'flush': lambda: bp(noise(1.6), 250, 2500) * np.minimum(T(1.6)/.1, 1) * np.exp(-T(1.6) * 1.8) * (1 + .4*np.sin(2*np.pi*6*T(1.6))) * .6,
})
fx = np.zeros(N)
for e in json.load(open('out/events.json')):
    s = SFX[e['type']](); i = int(e['t'] * SR); s = s[:N - i]; fx[i:i + len(s)] += s
# ---- music: soft mysterious piano/pad, 76 bpm, Am F C G ----
import os
bpm = 76; beat = 60 / bpm; mus = np.zeros(N)
chords = [[261.6, 329.6, 392.0], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [196.0, 246.9, 293.7]]
MOOD = open('mood.txt').read().strip() if os.path.exists('mood.txt') else 'soft'
if MOOD == 'light':  # light, slow, warm: C G Am F at 68 bpm
    bpm = 68; beat = 60 / bpm; chords = [[261.6, 329.6, 392.0], [196.0, 246.9, 293.7], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6]]
def piano(f, d=1.6): t = T(d); return (np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*2*f*t) + .12*np.sin(2*np.pi*3*f*t)) * env(d, .004, 2.6) / 1.5
pl = {}
def P(f):
    if f not in pl: pl[f] = piano(f)
    return pl[f]
bar = beat * 4; nbar = int(N / SR / bar) + 2
for bi in range(nbar):
    ch = chords[bi % 4]; t0 = bi * bar; i0 = int(t0 * SR)
    if i0 >= N: break
    d = bar * 1.1; t = T(d); pad = sum(np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*f*1.003*t) for f in [ch[0]/2, ch[1], ch[2]])
    pad = lp(pad, 900) * np.minimum(t/.8, 1) * np.minimum((d - t)/.8, 1) * .06; pad = pad[:N - i0]; mus[i0:i0+len(pad)] += pad
    for k in range(8):
        i = int((t0 + k * beat / 2) * SR)
        if i >= N: break
        f = [ch[0], ch[1], ch[2], ch[1] * 2, ch[2] * 2, ch[1] * 2, ch[2], ch[1]][k] * 2
        s = P(round(f, 1)) * (.16 if k % 2 == 0 else .11); s = s[:N - i]; mus[i:i+len(s)] += s
    bass = np.sin(2*np.pi*ch[0]/2*T(bar)) * env(bar, .02, 1.2) * .3; bass = bass[:N - i0]; mus[i0:i0+len(bass)] += bass
# duck music under voice
ve = np.sqrt(np.maximum(lp(np.r_[voice, np.zeros(N - len(voice))] ** 2, 4), 0)); ve = np.clip(ve / (ve.max() + 1e-9) * 6, 0, 1)
gain = 10 ** (-16 / 20) * (1 - .45 * ve)
v = np.r_[voice, np.zeros(N - len(voice))]
mix = v * 1.0 + mus * gain + fx * .55
mix /= max(1.0, np.abs(mix).max() / .95)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-ac','2','out/mix.wav'], input=mix.astype(np.float32).tobytes(), check=True)
print('mix ok', round(N / SR, 2), 's')
