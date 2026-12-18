// LIFT — section 7 (202–235): "maybe I was scared too", wrong entrance, "is it ever coming out?", hour five
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
import { LA, LZ, SA, SZ, W, W2, S2, CA, CZ, HANDS, BAT, IC, CLOCK, SAL, SALC } from './lh.js';
const O = 202;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const TOTE = { tote: { k: [[0, [2.9, .5, -2.6]]] } };
const A = (o = {}) => SA({ x: -1.1, ry: .5, ...o }), Z = (o = {}) => SZ({ x: 1.1, ry: -.5, ...o });
const MIC = { mic: { k: [[0, hand('salim', 'R', [0, -.3, .15])]] } };
export const SHOTS = [
  // 202 kept falling, and inside, 203 Zara had just told me she had been watching me almost-confess for two years and waiting to see if I would ever finish a sentence.
  { t0: T(202), t1: E(203), set: 'liftA', cam: { p: [0, 5.4, 11], p2: [0, 4.8, 8.6], l: [0, 3, -2.2], fov: 42 },
    acts: { arman: A({ poses: [[0, 'sit'], [T(203), 'sitShiver']], faces: [[0, 'shock']] }), zara: Z({ poses: [[0, 'sitHold'], [T(203, .5), 'sitFold']], faces: [[0, 'smile']] }) },
    items: TOTE, ov: [{ k: 'rain', t0: T(202), t1: E(202) }, L('👀 2 YEARS — WATCHING ME ALMOST-CONFESS', T(203), T(203, .55), { size: 66 }), L('⏳ ...WAITING FOR ME TO FINISH A SENTENCE', T(203, .55), E(203), { size: 66 })] },
  // 204 "Why didn't you say anything?" 205 I asked. 206 She shrugged. 207 "Maybe I was waiting for you to be brave. 208 Maybe I was scared too."
  { t0: T(204), t1: E(208), set: 'liftA', cam: S2,
    acts: { arman: A({ poses: [[0, 'sitTalk'], [T(206), 'sit']], faces: [[0, 'worried']], talk: [[T(204), E(205)]] }), zara: Z({ poses: [[0, 'sit'], [T(206), 'sitShiver'], [T(207), 'sitTalk'], [T(208), 'sitSad']], faces: [[0, 'smile'], [T(208), 'sad']], talk: [[T(207), E(208)]] }) },
    items: TOTE, ov: [B('arman', "Why didn't you say anything? 💭", T(204), E(205)), L('🤷‍♀️ SHE SHRUGGED', T(206), E(206)), B('zara', 'Maybe I was waiting for you to be BRAVE...', T(207), E(207)), B('zara', '...maybe I was scared too. 🥺', T(208), E(208))] },
  // 209 Scared. 210 Zara. 211 Of me. 212 The man who once apologized to a chair after bumping into it.
  { t0: T(209), t1: E(211), set: 'liftA', cam: CA,
    acts: { arman: A({ poses: [[0, 'sitShiver'], [T(211), 'sitPresent']], faces: [[0, 'shock']] }), zara: Z() },
    items: TOTE, ov: [L('😨 SCARED.', T(209), E(209)), L('ZARA.', T(210), E(210)), L('...OF ME?!', T(211), E(211), { stamp: 1 })] },
  { t0: T(212), t1: E(212), set: 'lib', filter: FB, cam: { p: [-3.4, 6.6, -2.2], l: [5.5, 3.8, -6.5], fov: 44 },
    acts: { arman: st({ x: 1.6, z: -5.4, ry: 1.5, poses: [[0, 'walk'], [T(212, .35), 'stumble'], [T(212, .6), 'propose']], move: [[T(212), T(212, .35), { x: 3.4 }]], faces: [[0, 'smile'], [T(212, .35), 'shock'], [T(212, .6), 'nervous']], talk: [[T(212, .6), E(212)]] }) },
    ov: [L('🪑 THE MAN WHO APOLOGIZED TO A CHAIR', T(212), T(212, .6)), B('arman', 'Oh! So sorry, sir! 🙇', T(212, .6), E(212))], sfx: [[T(212, .35), 'thump']] },
  // 213 Before I could respond with anything useful, 214 the intercom crackled and Mr. Salim said, "Update. 215 The rescue team has arrived at the building."
  { t0: T(213), t1: E(213), set: 'liftA', cam: S2,
    acts: { arman: A({ poses: [[0, 'sitTalk']], faces: [[0, 'determined']], talk: [[T(213), E(213)]] }), zara: Z({ faces: [[0, 'smile']] }) },
    items: TOTE, ov: [L('🗣️ BEFORE I COULD SAY ANYTHING USEFUL...', T(213), E(213))] },
  { t0: T(214), t1: E(215), set: 'pipe', cam: SALC,
    acts: { salim: SAL({ poses: [[0, 'mic'], [T(215), 'cheer']], faces: [[0, 'smile'], [T(215), 'happy']], talk: [[T(214), E(215)]] }) },
    items: MIC, ov: [B('salim', 'Update!', T(214), E(214)), B('salim', 'The rescue team has ARRIVED! 🚒', T(215), E(215))], sfx: [[T(214), 'crack']] },
  // 216 Zara grabbed my arm. 217 "Finally!" 218 "But," Mr. Salim continued, 219 "they are at the wrong entrance and the service lift is flooded. 220 We need more time."
  { t0: T(216), t1: E(217), set: 'liftA', cam: S2,
    acts: { zara: Z({ x: .8, ry: -.9, poses: [[0, 'sitReach'], [T(217), 'sitPresent']], faces: [[0, 'happy']], talk: [[T(217), E(217)]], move: [[T(216), T(216, .5), { x: .6 }]] }), arman: A({ poses: [[0, 'sit'], [T(217), 'sitPresent']], faces: [[0, 'happy']] }) },
    items: TOTE, ov: [L('✊ ZARA GRABBED MY ARM', T(216), E(216)), B('zara', 'FINALLY!! 🎉', T(217), E(217))] },
  { t0: T(218), t1: E(220), set: 'pipe', cam: SALC,
    acts: { salim: SAL({ poses: [[0, 'mic'], [T(219), 'scratch'], [T(220), 'shrug']], faces: [[0, 'nervous']], talk: [[T(218), E(220)]] }) },
    items: MIC, ov: [B('salim', '...BUT.', T(218), E(218)), B('salim', 'Wrong entrance... and the service lift is FLOODED. 🌊', T(219), E(219)), B('salim', 'We need more time. 😬', T(220), E(220))] },
  // 221 More time. 222 Of course. 223 The universe was not done with us.
  { t0: T(221), t1: E(223), set: 'liftA', cam: W,
    acts: { arman: A({ poses: [[0, 'sitCover'], [T(223), 'sitPresent']], faces: [[0, 'deadpan'], [T(223), 'smile']] }), zara: Z({ poses: [[0, 'sitSad'], [T(223), 'sitHold']], faces: [[0, 'sad'], [T(223), 'smile']] }) },
    items: TOTE, ov: [L('⏳ MORE TIME.', T(221), E(221)), L('🙄 ...OF COURSE.', T(222), E(222)), L('🌌 THE UNIVERSE WAS NOT DONE WITH US', T(223), E(223))] },
  // 224 Zara looked at me and said, "So. 225 The sentence behind your teeth. 226 Is it ever coming out?"
  { t0: T(224), t1: E(226), set: 'liftA', cam: { p: [.6, 4.4, 7.4], p2: [.6, 4.3, 6.8], l: [.8, 2.9, -2.4], fov: 40 },
    acts: { zara: Z({ ry: -.9, poses: [[0, 'sitTalk'], [T(226), 'sitPoint']], faces: [[0, 'smile'], [T(226), 'smug']], talk: [[T(224), E(226)]] }), arman: A({ ry: .9, faces: [[0, 'shock']] }) },
    items: TOTE, ov: [B('zara', 'So...', T(224), E(224)), B('zara', 'The sentence behind your teeth... 🦷', T(225), E(225)), B('zara', '...is it EVER coming out? 😏', T(226), E(226))] },
  // 227 I said, 228 "Ask me again when we're not trapped in a metal box." 229 She smiled like she knew exactly what that meant. 230 "Coward," she said softly. 231 "Strategic coward," I said. 232 But my voice cracked, 233 and we both heard it.
  { t0: T(227), t1: E(229), set: 'liftA', cam: S2,
    acts: { arman: A({ ry: .9, poses: [[0, 'sitPresent'], [T(228, .5), 'sitFold']], faces: [[0, 'nervous'], [T(228, .5), 'smug']], talk: [[T(227), E(228)]] }), zara: Z({ ry: -.9, poses: [[0, 'sit'], [T(229), 'sitFold']], faces: [[0, 'smile'], [T(229), 'smug']] }) },
    items: TOTE, ov: [B('arman', "Ask me again when we're NOT trapped in a metal box. 📦", T(227), E(228)), L('😏 SHE KNEW EXACTLY WHAT THAT MEANT', T(229), E(229)), { k: 'hearts', who: 'zara', t0: T(229), t1: E(229) }] },
  { t0: T(230), t1: E(233), set: 'liftA', cam: S2,
    acts: { zara: Z({ ry: -.9, poses: [[0, 'sitTalk'], [T(232), 'sit']], faces: [[0, 'smile'], [T(233), 'shock']], talk: [[T(230), E(230)]] }), arman: A({ ry: .9, poses: [[0, 'sitPresent'], [T(232), 'sitCover']], faces: [[0, 'smug'], [T(232), 'nervous']], talk: [[T(231), E(231)]] }) },
    items: TOTE, ov: [B('zara', '...coward. 🙂', T(230), E(230)), B('arman', 'Strategic coward—', T(231), E(231)), L('🎤💥 ...MY VOICE CRACKED', T(232), E(232)), L('👂 AND WE BOTH HEARD IT', T(233), E(233))], sfx: [[T(232), 'squeak']] },
  // 234 Hour five is when trapped people stop performing and start confessing things to the ceiling. 235 We had eaten the biscuits and played every game we could invent.
  { t0: T(234), t1: E(235), set: 'liftA', cam: { p: [0, 7.6, 7], p2: [0, 7.4, 6], l: [0, 2, -2.2], fov: 46 },
    acts: { arman: A({ x: -1.3, ry: .1, poses: [[0, 'sitFold'], [T(235), 'sitSad']], faces: [[0, 'deadpan']] }), zara: Z({ x: 1.3, ry: -.1, poses: [[0, 'sitHold'], [T(235), 'sitSad']], faces: [[0, 'deadpan']] }) },
    items: { biscuits: { k: [[0, [0, .2, -1.2], { r: [0, .8, 0] }]] }, mint: { k: [[0, [.6, .05, -1]]] }, ...TOTE },
    ov: [CLOCK('HOUR 5', T(234), E(235)), L('🕔 HOUR FIVE: CONFESSING THINGS TO THE CEILING', T(234), E(234), { size: 62 }), L('🍪❌ BISCUITS GONE · 🎲 EVERY GAME PLAYED', T(235), E(235), { size: 62 })] },
];
