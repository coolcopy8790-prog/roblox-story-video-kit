// RING — section 4 (73–102): the deal, the four rules
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, RH, NO, RING, RINGC, WIDE, RSIDE, GYM, GR, DORM, DK, QD, GL, NF } from './gr.js';
const O = 73;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const DEAL = { p: [-3.6, 6.4, 16], p2: [-3.2, 6.2, 15], l: [0, 4.4, 4.4], fov: 38 };
const RA = (o = {}) => RH({ x: 0, z: 2.6, ry: -.3, ...o });
const NB = (o = {}) => st({ x: -.6, z: 7, ry: .3, poses: [[0, 'holdUp']], faces: [[0, 'nervous']], ...o });
const RULES = (a, b, n) => CARD(a, b, [[a, '1. An EXHIBITION — not a title fight 🏆❌'], ...(n > 1 ? [[a, '2. 3 rounds × 2 min · gear · referee · medic 🩺']] : []), ...(n > 2 ? [[a, '3. Don\'t beat her — LAST: stand, honest, no quitting']] : []), ...(n > 3 ? [[a, '4. NO CHEAP SHOTS 🚫', { color: '#c0392b' }]] : [])], { title: '📜 RHEA\'S RULES', x: 1450, y: 250, w: 760, size: 30 });
export const SHOTS = [
  // 73 You have a month. 74 Train honestly, 75 last three rounds with me at the charity final, 76 and you win the date.
  { t0: 0, t1: E(76), set: 'arena', cam: DEAL,
    acts: { rhea: RA({ poses: [[0, 'point'], [T(73, .5), 'holdUp'], [T(74), 'armBack'], [T(75), 'holdUp'], [T(76), 'cross']], talk: [[0, E(76)]], faces: [[0, 'determined'], [T(76), 'smug']] }), noahF: NB({ poses: [[0, 'startled'], [T(74), 'nervous'], [T(76), 'grabFace']], faces: [[0, 'shock'], [T(76), 'happy']] }) },
    items: { ...GL('rhea', 'r'), towel: { k: [[0, hand('noahF', 'R', [0, -.4, .2])]] } },
    ov: [B('rhea', 'You have a MONTH. 📅', 0, E(73)), B('rhea', 'Train honestly...', T(74), E(74)), B('rhea', '...last THREE ROUNDS with me at the charity final 🥊', T(75), E(75)), B('rhea', '...and you win the date. 💐', T(76), E(76))] },
  // 77 But hear me clearly — try to hurt me cheap, 78 try to make me look small for your camera, 79 and you lose everything. 80 Deal?" 81 Three hundred people turned to look at the film kid holding a muddy towel. 82 My mouth said yes before my brain could file an objection.
  { t0: T(77), t1: E(80), set: 'arena', cam: DEAL,
    acts: { rhea: RA({ poses: [[0, 'point'], [T(78), 'point'], [T(79), 'headshake'], [T(80), 'give']], talk: [[T(77), E(80)]], faces: [[0, 'annoyed'], [T(80), 'determined']] }), noahF: NB({ poses: [[0, 'nervous'], [T(79), 'startled']], faces: [[0, 'nervous'], [T(79), 'shock']] }) },
    items: { ...GL('rhea', 'r'), towel: { k: [[0, hand('noahF', 'R', [0, -.4, .2])]] } },
    ov: [B('rhea', 'But hear me clearly — hurt me CHEAP...', T(77), E(77)), B('rhea', '...make me look SMALL for your camera 🎥...', T(78), E(78)), B('rhea', '...and you lose EVERYTHING.', T(79), E(79)), B('rhea', 'Deal? 🥊🤝', T(80), E(80))] },
  { t0: T(81), t1: E(82), set: 'arena', cam: WIDE,
    acts: { rhea: RA({ poses: [[0, 'give']], faces: [[0, 'determined']] }), noahF: NB({ poses: [[0, 'nervous'], [T(82), 'nod'], [T(82, .5), 'thumbs']], talk: [[T(82), T(82, .4)]], faces: [[0, 'shock'], [T(82), 'happy'], [T(82, .5), 'scream']] }) },
    items: { ...GL('rhea', 'r'), towel: { k: [[0, hand('noahF', 'R', [0, -.4, .2])]] } },
    ov: [L('👀 300 PEOPLE TURNED — TO THE KID WITH THE MUDDY TOWEL', T(81), E(81), { size: 56 }), B('noahF', 'Y-yes! 😰', T(82), T(82, .6)), L('🧠 ...BEFORE MY BRAIN COULD OBJECT', T(82, .4), E(82), { y: 86 })], sfx: [[T(82, .4), 'crowd']] },
  // 83 Let me explain the rules, 84 because Rhea made sure I understood every single one. 85 Rule one: this was an exhibition, 86 not a title fight. 87 Her championship belt was never on the line, 88 and she made that clear to everyone, including the college newspaper.
  { t0: T(83), t1: E(88), set: 'gym', cam: GYM,
    acts: { rheaC: st({ x: -4.6, z: -1, ry: .7, poses: [[0, 'present'], [T(85), 'point'], [T(86), 'headshake'], [T(87), 'holdUp'], [T(88), 'paper']], talk: [[T(83), E(88)]], faces: [[0, 'determined']] }), noahF: st({ x: -.4, z: .6, ry: -.9, poses: [[0, 'nod'], [T(85), 'thinkHand'], [T(88), 'startled']], faces: [[0, 'nervous']] }) },
    items: { belt: { show: T(87), hide: T(88), k: [[0, hand('rheaC', 'R', [0, .2, .4])]] }, paper: { show: T(88), k: [[0, hand('rheaC', 'R', [0, -.3, .2])]] } },
    ov: [RULES(T(85), E(88), 1), L('📜 THE RULES — EVERY SINGLE ONE', T(83), E(84)), L('1️⃣ RULE ONE', T(85), E(86), { stamp: 1 }), L('🏆❌ THE BELT — NEVER ON THE LINE', T(87), E(87)), L('📰 ...EVEN THE COLLEGE NEWSPAPER KNEW', T(88), E(88))] },
  // 89 Rule two: three rounds, 90 two minutes each, 91 full protective gear, a referee, 92 and a medic at ringside.
  { t0: T(89), t1: E(92), set: 'arena', cam: RING,
    acts: { ref: st({ x: 0, z: -5, y: 1.2, ry: 0, poses: [[0, 'idle'], [T(91), 'wave']], faces: [[0, 'determined']] }), june: st({ x: -8.5, z: 5.4, ry: .4, showAt: T(92), poses: [[0, 'holdUp']], faces: [[0, 'smile']] }), noahB: NO({ poses: [[0, 'idle'], [T(91), 'cool']] }), rhea: RH({ poses: [[0, 'idle'], [T(91), 'armBack']] }) },
    items: { ...GL('rhea', 'r'), ...GL('noahB', 'n') },
    ov: [RULES(T(89), E(92), 2), L('2️⃣ THREE ROUNDS', T(89), E(89), { stamp: 1 }), { k: 'counter', a: 120, b: 0, t0: T(90), t1: E(90), fmt: '⏱️ {n}s', x: 50, y: 14, size: 80 }, L('🥽 GEAR · 🧑‍⚖️ A REFEREE', T(91), E(91)), L('🩺 A MEDIC AT RINGSIDE', T(92), E(92))] },
  // 93 Rule three: 94 I did not have to beat her. 95 I had to last — stay standing, 96 stay honest, and not quit.
  { t0: T(93), t1: E(96), set: 'gym', cam: GYM,
    acts: { rheaC: st({ x: -4.6, z: -1, ry: .7, poses: [[0, 'point'], [T(94), 'headshake'], [T(95), 'holdUp'], [T(96), 'cross']], talk: [[T(93), E(96)]], faces: [[0, 'determined']] }), noahF: st({ x: -.4, z: .6, ry: -.9, poses: [[0, 'thinkHand'], [T(94), 'startled'], [T(95), 'salute'], [T(96), 'nod']], faces: [[0, 'nervous'], [T(94), 'happy'], [T(95), 'determined']] }) },
    ov: [RULES(T(93), E(96), 3), L('3️⃣ RULE THREE', T(93), E(93), { stamp: 1 }), L('🏆❌ NOT TO BEAT HER', T(94), E(94)), L('🧍 STAND · 🤝 HONEST · 🚫 NO QUITTING', T(95), E(96), { size: 64 })] },
  // 97 Rule four, the one she repeated twice: no cheap shots. 98 No hitting after the bell, no targeting an injury, 99 no showboating for the cameras. 100 "Lasting is hard," 101 she told me. 102 "Lasting with honor is the actual test."
  { t0: T(97), t1: E(99), set: 'gym', cam: { ...GYM, fov: 40 },
    acts: { rheaC: st({ x: -4.6, z: -1, ry: .7, poses: [[0, 'point'], [T(97, .5), 'point'], [T(98), 'headshake'], [T(98, .5), 'grabWrist'], [T(99), 'holdUpCam']], move: [[T(97), T(97, .4), { x: -3.4 }]], talk: [[T(97), E(99)]], faces: [[0, 'annoyed']] }), noahF: st({ x: -.4, z: .6, ry: -.9, poses: [[0, 'nod'], [T(98), 'nervous']] }) },
    ov: [RULES(T(97), E(99), 4), L('4️⃣ RULE FOUR — SAID TWICE', T(97), E(97), { stamp: 1, color: RED }), L('🔔❌ AFTER THE BELL · 🩹❌ AN INJURY', T(98), E(98), { size: 62 }), L('📸❌ NO SHOWBOATING FOR CAMERAS', T(99), E(99))] },
  { t0: T(100), t1: PDUR, set: 'gym', cam: { p: [-2.2, 6.4, 10.4], p2: [-2.4, 6.3, 9.8], l: [-2.4, 4.4, -1], fov: 36 },
    acts: { rheaC: st({ x: -3.4, z: -1, ry: .5, poses: [[0, 'cross'], [T(101), 'idle'], [T(102), 'holdHand']], talk: [[T(100), E(100)], [T(102), PDUR]], faces: [[0, 'deadpan'], [T(102), 'smile']] }), noahF: st({ x: -.4, z: .6, ry: -.9, poses: [[0, 'nod'], [T(102), 'salute']], faces: [[0, 'nervous'], [T(102), 'determined']] }) },
    ov: [B('rheaC', 'Lasting is hard.', T(100), E(101)), B('rheaC', 'Lasting with HONOR is the actual test. 🫡', T(102), PDUR)] },
];
