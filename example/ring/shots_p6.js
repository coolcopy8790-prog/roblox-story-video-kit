// RING — section 6 (132–165): Rhea's first wraps, the stance, June's philosophy, footwork, "Rhea will invoice"
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, RH, NO, RING, RINGC, WIDE, RSIDE, GYM, GR, DORM, DK, QD, GL, NF } from './gr.js';
const O = 132;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const TWO = { p: [-1.4, 6.8, 12.6], p2: [-1.4, 6.6, 11.8], l: [-1.4, 4.2, 0], fov: 38 };
const JU = (o = {}) => st({ x: -3.4, z: -1, ry: .7, poses: [[0, 'cross']], faces: [[0, 'deadpan']], ...o });
const NA = (o = {}) => st({ x: .6, z: 1, ry: -.9, poses: [[0, 'idle']], faces: [[0, 'nervous']], ...o });
const JR = (o = {}) => st({ x: 6.8, z: -4.2, y: .6, ry: -1.1, poses: [[0, 'holdUp']], faces: [[0, 'determined']], ...o });   // June in the training ring
const NR = (o = {}) => st({ x: 3.4, z: -3.4, y: .6, ry: 1.2, poses: [[0, 'idle']], faces: [[0, 'determined']], ...o });  // Noah in the training ring
const PADS = { padL: { k: [[0, hand('june', 'L', [0, -.3, .1])]] }, padR: { k: [[0, hand('june', 'R', [0, -.3, .1])]] } };
export const SHOTS = [
  // 132 She handed me a pair of red hand wraps. 133 "These were Rhea's first wraps," she said. 134 "She said to give them to you. 135 Try not to bleed on them. 136 Now show me your stance."
  { t0: 0, t1: E(136), set: 'gym', cam: TWO,
    acts: { june: JU({ poses: [[0, 'give'], [T(133), 'holdUp'], [T(134), 'point'], [T(135), 'cross'], [T(136), 'point']], talk: [[T(133), E(136)]], faces: [[0, 'deadpan'], [T(135), 'smug']] }),
      noahF: NA({ poses: [[0, 'reach'], [T(133), 'holdUp'], [T(134), 'startled'], [T(135), 'nervous'], [T(136), 'nod']], faces: [[0, 'smile'], [T(134), 'shock'], [T(135), 'nervous']] }) },
    items: { wraps: { k: [[0, hand('june', 'R', [0, -.3, .2])], [T(132, .6), hand('noahF', 'R', [0, -.3, .2])]] } },
    ov: [L('🔴 A PAIR OF RED HAND WRAPS', 0, E(132)), B('june', "These were RHEA'S first wraps.", T(133), E(133)), B('june', 'She said to give them to you. 🎁', T(134), E(134)), B('june', 'Try not to bleed on them. 🩸', T(135), E(135)), B('june', 'Now — show me your stance.', T(136), E(136))] },
  // 137 I showed her my stance. 138 She stared at it the way a doctor stares at an X-ray. 139 "Okay," she said. 140 "We have a month. 141 We are going to need every minute of it."
  { t0: T(137), t1: E(141), set: 'gym', cam: TWO,
    acts: { noahF: NA({ poses: [[0, 'armBack'], [T(137, .5), 'kickSide'], [T(139), 'nervous']], faces: [[0, 'determined'], [T(139), 'nervous']] }),
      june: JU({ poses: [[0, 'thinkHand'], [T(138), 'lookDown'], [T(139), 'nod'], [T(140), 'holdUp'], [T(141), 'cross']], move: [[T(138), E(138), { x: -2.6 }]], talk: [[T(139), E(141)]], faces: [[0, 'deadpan'], [T(138), 'worried'], [T(141), 'determined']] }) },
    items: { wraps: { k: [[0, hand('noahF', 'R', [0, -.3, .2])]] } },
    ov: [L('🧍 MY STANCE...', T(137), E(137)), L('🩻 ...LIKE A DOCTOR READING AN X-RAY', T(138), E(138)), B('june', 'Okay. We have a month. 📅', T(139), E(140)), B('june', "We're going to need EVERY minute of it. ⏱️", T(141), E(141))] },
  // 142 June's training plan had a simple philosophy: 143 "You cannot out-punch Rhea. 144 Nobody can. 145 So you will learn to move, to breathe, 146 and to stay calm while the world is trying to hit you in the face."
  { t0: T(142), t1: E(146), set: 'gym', cam: GR,
    acts: { june: JR({ poses: [[0, 'present'], [T(143), 'headshake'], [T(144), 'cross'], [T(145), 'point'], [T(146), 'holdHand']], talk: [[T(143), E(146)]], faces: [[0, 'determined']] }),
      noahB: NR({ poses: [[0, 'idle'], [T(145), 'walk'], [T(145, .5), 'idle'], [T(146), 'nervous']], move: [[T(145), T(145, .5), { z: -2 }]], faces: [[0, 'nervous']] }) },
    items: { ...PADS, ...GL('noahB', 'n') },
    ov: [L("📋 JUNE'S PHILOSOPHY:", T(142), E(142)), B('june', "You can't out-punch Rhea. NOBODY can. 🥊❌", T(143), E(144)), CARD(T(145), E(146), [[T(145), '👣 MOVE'], [T(145, .4), '🌬️ BREATHE'], [T(146), '😌 stay CALM — while the world tries to hit you']], { x: 1440, y: 300, w: 700, size: 38 })] },
  // 147 Week one was footwork. 148 Step, 149 slide, 150 pivot. 151 Step, 152 slide, 153 pivot.
  { t0: T(147), t1: E(153), set: 'gym', cam: GR,
    acts: { noahB: NR({ poses: [[0, 'idle']], move: [[T(148), E(148), { x: 4.2 }], [T(149), E(149), { x: 3.2 }], [T(150), E(150), { ry: 2.2 }], [T(151), E(151), { x: 3.8, z: -4.6 }], [T(152), E(152), { x: 4.4, z: -5.2 }], [T(153), E(153), { ry: 1.2 }]], faces: [[0, 'determined']] }),
      june: JR({ poses: [[0, 'point'], [T(148), 'clap'], [T(151), 'clap']], talk: [[T(148), E(153)]] }) },
    items: { ...PADS, ...GL('noahB', 'n') },
    ov: [L('1️⃣ WEEK ONE: FOOTWORK 👣', T(147), E(147)), L('STEP', T(148), E(148), { stamp: 1 }), L('SLIDE', T(149), E(149), { stamp: 1 }), L('PIVOT', T(150), E(150), { stamp: 1 }), L('STEP', T(151), E(151), { stamp: 1 }), L('SLIDE', T(152), E(152), { stamp: 1 }), L('PIVOT', T(153), E(153), { stamp: 1 })], sfx: [[T(148), 'step'], [T(149), 'step'], [T(151), 'step'], [T(152), 'step']] },
  // 154 I learned to move in a circle without crossing my feet, 155 to keep my guard 156 up even when my arms burned, 157 and to breathe out on every movement so I would not gasp like a fish.
  { t0: T(154), t1: E(157), set: 'gym', cam: GR,
    acts: { noahB: NR({ x: 4.4, z: -2, ry: .6, poses: [[0, 'walk'], [T(155), 'idle'], [T(156), 'nervous'], [T(157), 'idle']], move: [[T(154), E(154), { x: 3.2, z: -4.6, ry: 1.6 }]], faces: [[0, 'determined'], [T(156), 'scream'], [T(157), 'deadpan']] }), june: JR({ poses: [[0, 'point'], [T(156), 'holdUp']] }) },
    items: { ...PADS, ...GL('noahB', 'n') },
    ov: [L('🔄 IN A CIRCLE — FEET NEVER CROSS', T(154), E(154)), L('🛡️ GUARD UP...', T(155), E(155)), L('🔥 ...EVEN WHEN MY ARMS BURNED', T(156), E(156)), L('🌬️ BREATHE OUT — DON\'T GASP LIKE A FISH 🐟', T(157), E(157), { size: 62 })] },
  // 158 June held the pads and called combinations while I shuffled around her, 159 and every time my guard dropped she tapped my forehead with a glove, 160 gently, 161 like a reminder from the universe. 162 "Guard up, 163 Noah. 164 Rhea will not tap. 165 Rhea will invoice."
  { t0: T(158), t1: E(161), set: 'gym', cam: { p: [5, 6.6, 8.4], p2: [5.2, 6.5, 7.8], l: [5, 4.4, -4], fov: 38 },
    acts: { june: JR({ x: 6.2, z: -4.2, ry: -1.1, poses: [[0, 'holdUp'], [T(158, .5), 'point'], [T(159, .4), 'pat'], [T(160), 'holdUp']], talk: [[T(158), E(158)]], faces: [[0, 'determined'], [T(159, .4), 'smug']] }),
      noahB: NR({ x: 3.8, z: -3.4, ry: 1.3, poses: [[0, 'armBack'], [T(158, .5), 'kickSide'], [T(159), 'idle'], [T(159, .4), 'startled'], [T(161), 'nervous']], faces: [[0, 'determined'], [T(159, .4), 'shock']] }) },
    items: { ...PADS, ...GL('noahB', 'n') },
    ov: [L('🥊 PADS · COMBINATIONS · SHUFFLING', T(158), E(158)), L('👆 *TAP* — ON MY FOREHEAD', T(159), E(159)), L('🌌 ...GENTLY — A REMINDER FROM THE UNIVERSE', T(160), E(161), { size: 62 })], sfx: [[T(159, .4), 'boing']] },
  { t0: T(162), t1: PDUR, set: 'gym', cam: { p: [5, 6.6, 8.4], p2: [4.8, 6.5, 7.8], l: [5, 4.6, -4], fov: 34 },
    acts: { june: JR({ x: 6.2, z: -4.2, ry: -1.1, poses: [[0, 'point'], [T(164), 'headshake'], [T(165), 'paper']], talk: [[T(162), PDUR]], faces: [[0, 'determined'], [T(165), 'smug']] }), noahB: NR({ x: 3.8, z: -3.4, ry: 1.3, poses: [[0, 'nervous'], [T(165), 'startled']], faces: [[0, 'nervous'], [T(165), 'scream']] }) },
    items: { ...PADS, ...GL('noahB', 'n') },
    ov: [B('june', 'Guard UP, Noah. 🛡️', T(162), E(163)), B('june', 'Rhea will not tap...', T(164), E(164)), B('june', 'Rhea will INVOICE. 🧾', T(165), PDUR)] },
];
