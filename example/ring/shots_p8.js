// RING — section 8 (196–223): "keep going, towel boy", week three mornings, her father's gym
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, RH, NO, RING, RINGC, WIDE, RSIDE, GYM, GR, DORM, DK, QD, GL, NF } from './gr.js';
const O = 196;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const C7 = { p: [3.4, 7, 12], p2: [3.2, 6.8, 11.2], l: [3, 4.1, -1], fov: 40 };
const NG = GL('noahB', 'n');
const BAGS = { p: [-4, 6.6, 9], p2: [-3.6, 6.4, 8.2], l: [-6, 4.4, -6], fov: 42 };
export const SHOTS = [
  // 196 Then she stood up, 197 and just before leaving, 198 she added, quieter, 199 "But you did not quit today. 200 The last nine challengers quit in week one. 201 So... 202 keep going, 203 towel boy." 204 She left before I could answer.
  { t0: 0, t1: E(204), set: 'gym', cam: C7,
    acts: { rheaC: st({ x: 1.6, z: .4, y: .9, ry: .4, poses: [[0, 'sitHold'], [T(196, .3), 'stand'], [T(197), 'walk'], [T(198), 'idle'], [T(199), 'talk'], [T(201), 'shrug'], [T(202), 'wave'], [T(204), 'walk']], move: [[T(196), T(196, .4), { y: 0, z: 1.4 }], [T(197), E(197), { x: -1.4, z: 2.6, ry: -1.4 }], [T(198), T(198, .5), { ry: .6 }], [T(204), E(204), { x: -8, z: 5, ry: -1.8 }]], talk: [[T(199), E(203)]], faces: [[0, 'deadpan'], [T(199), 'smile'], [T(202), 'happy']] }),
      noahB: st({ x: 4.2, z: -1.2, y: .6, ry: -1, poses: [[0, 'idle'], [T(199), 'startled'], [T(203), 'cheer'], [T(204), 'reach']], faces: [[0, 'smile'], [T(199), 'shock'], [T(203), 'happy']] }) },
    items: { ...NG, wbottle: { k: [[0, hand('noahB', 'R', [0, -.2, .3])]] } },
    ov: [L('🧍 SHE STOOD UP...', T(196), E(197)), B('rheaC', 'But you did not quit today.', T(199), E(199)), B('rheaC', 'The last NINE challengers quit in week one.', T(200), E(200)), B('rheaC', 'So... keep going, towel boy. 🙂', T(201), E(203)), L('🚪 ...GONE BEFORE I COULD ANSWER', T(204), E(204))] },
  // 205 June watched me watch the door and said, 206 "Guard up, 207 Noah. 208 Even for that."
  { t0: T(205), t1: E(208), set: 'gym', cam: { p: [5, 6.6, 8.4], p2: [5, 6.5, 7.8], l: [5, 4.4, -4], fov: 36 },
    acts: { noahB: st({ x: 3.8, z: -3.4, y: .6, ry: 2.2, poses: [[0, 'idle'], [T(206), 'startled'], [T(208), 'coverFace']], move: [[T(206), T(206, .4), { ry: 1.2 }]], faces: [[0, 'happy'], [T(206), 'shock'], [T(208), 'nervous']] }),
      june: st({ x: 6.2, z: -4.2, y: .6, ry: -1.1, poses: [[0, 'cross'], [T(206), 'point'], [T(208), 'cross']], talk: [[T(206), E(208)]], faces: [[0, 'smug']] }) },
    items: NG, ov: [L('🚪👀 ...WATCHING THE DOOR', T(205), E(205)), B('june', 'Guard up, Noah. 🛡️', T(206), E(207)), B('june', 'Even for THAT. 😏', T(208), E(208)), { k: 'hearts', who: 'noahB', t0: T(205), t1: E(205) }] },
  // 209 Week three changed everything, 210 because Rhea started joining the early sessions. 211 Not to spar with me — June would have ended us both — 212 but to do her own training on the other side of the gym while I did mine.
  { t0: T(209), t1: E(212), set: 'gym', cam: { p: [-1, 7.4, 14], p2: [-1, 7.2, 13], l: [-1, 3.8, -4], fov: 48 },
    acts: { rhea: st({ x: -6.4, z: -5.2, ry: .5, poses: [[0, 'armBack'], [T(209, .5), 'kickSide'], [T(211), 'armBack'], [T(212), 'kickSide']], faces: [[0, 'determined']] }),
      noahB: st({ x: 4.4, z: -3, y: .6, ry: -.6, poses: [[0, 'walk'], [T(210), 'startled'], [T(212), 'kickSide']], move: [[0, T(210), { x: 3.8 }]], faces: [[0, 'determined'], [T(210), 'shock'], [T(212), 'determined']] }),
      june: st({ x: 6.4, z: -5, y: .6, ry: -.8, poses: [[0, 'holdUp'], [T(211), 'cross'], [T(211, .5), 'headshake']], faces: [[0, 'determined'], [T(211), 'annoyed']] }) },
    items: { ...NG, ...GL('rhea', 'r'), padL: { k: [[0, hand('june', 'L', [0, -.3, .1])]] }, padR: { k: [[0, hand('june', 'R', [0, -.3, .1])]] } },
    ov: [L('3️⃣ WEEK THREE CHANGED EVERYTHING', T(209), E(209), { stamp: 1 }), L('🌅 RHEA JOINED THE EARLY SESSIONS', T(210), E(210)), L('🥊❌ NOT TO SPAR — JUNE WOULD END US BOTH', T(211), E(211), { size: 60 }), L('↔️ HER SIDE · MY SIDE', T(212), E(212))], sfx: [[T(209, .5), 'thump']] },
  // 213 Six in the morning. 214 Same freezing air. 215 Same smell of leather. 216 And slowly, between rounds, 217 we started talking. 218 Real talking, 219 not champion-and-challenger talking.
  { t0: T(213), t1: E(219), set: 'gym', cam: BAGS,
    acts: { rhea: st({ x: -7, z: -5, ry: .5, poses: [[0, 'armBack'], [T(214), 'kickSide'], [T(216), 'drink'], [T(217), 'talk'], [T(218), 'laugh']], move: [[T(216), T(217), { x: -5.4, z: -3, ry: .9 }]], talk: [[T(217), E(219)]], faces: [[0, 'determined'], [T(217), 'smile'], [T(218), 'happy']] }),
      noahB: st({ x: -1.8, z: -2.4, ry: -1.2, poses: [[0, 'walk'], [T(214), 'nervous'], [T(216), 'drink'], [T(217), 'talk'], [T(218), 'laugh']], move: [[0, T(214), { x: -2.6, z: -2.6 }]], talk: [[T(217, .5), E(218)]], faces: [[0, 'nervous'], [T(217), 'smile'], [T(218), 'happy']] }) },
    items: { ...NG, ...GL('rhea', 'r') },
    ov: [{ k: 'txt', text: '🕕 6:00 AM', t0: T(213), t1: E(213), x: 50, y: 30, size: 110, color: '#ffe14d' }, L('🥶 SAME FREEZING AIR', T(214), E(214)), L('🥊 SAME SMELL OF LEATHER', T(215), E(215)), L('💬 ...WE STARTED TALKING', T(216), E(217)), L('🗣️ REAL TALKING — NOT CHAMPION & CHALLENGER', T(218), E(219), { size: 60 })] },
  // 220 I learned that Rhea started boxing at eleven because her father's community gym was the only place in her neighborhood where a loud, 221 angry kid could hit something without getting in trouble.
  { t0: T(220), t1: E(221), set: 'gym', filter: FB, cam: { p: [-6, 6, 8], p2: [-5.6, 5.9, 7.4], l: [-8, 3.4, -5], fov: 40 },
    acts: { kidB: st({ x: -8, z: -5.4, ry: .5, poses: [[0, 'armBack'], [T(220, .5), 'kickSide'], [T(221), 'armBack'], [T(221, .5), 'cheer']], faces: [[0, 'annoyed'], [T(221, .5), 'happy']] }), rDad: st({ x: -5, z: -3.4, ry: -.6, poses: [[0, 'cross'], [T(221), 'clap']], faces: [[0, 'smile']] }) },
    ov: [L('👧 RHEA, AGE 11 — HER FATHER\'S COMMUNITY GYM', T(220), E(220), { size: 60 }), L('😤🥊 A LOUD, ANGRY KID — HITTING WITHOUT TROUBLE', T(221), E(221), { size: 58 })], sfx: [[T(220, .5), 'thump']] },
  // 222 I learned the gym was struggling now, 223 that her college scholarship and a small sponsorship from a local sports brand were the only things keeping its doors open for the kids who trained there after school.
  { t0: T(222), t1: PDUR, set: 'gym', cam: BAGS,
    acts: { rhea: st({ x: -5.4, z: -3, ry: .9, poses: [[0, 'sad'], [T(223), 'present'], [T(223, .6), 'lookDown']], talk: [[T(222), PDUR]], faces: [[0, 'sad'], [T(223), 'determined'], [T(223, .6), 'sad']] }),
      noahB: st({ x: -2.6, z: -2.6, ry: -1.2, poses: [[0, 'idle'], [T(223), 'thinkHand']], faces: [[0, 'worried']] }) },
    items: { ...NG, ...GL('rhea', 'r') },
    ov: [L('📉 HER DAD\'S GYM — STRUGGLING', T(222), E(222)), CARD(T(223), PDUR, [[T(223), '🎓 her scholarship'], [T(223, .3), '👟 a small sports sponsorship'], [T(223, .6), '= the only things keeping the doors open 🚪', { color: '#c0392b' }]], { x: 1380, y: 300, w: 760, size: 38 })] },
];
