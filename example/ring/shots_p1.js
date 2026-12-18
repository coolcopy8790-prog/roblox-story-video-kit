// RING — section 1 (0–23): the final round, "Not like this", who Rhea is
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, RH, NO, RING, RINGC, WIDE, RSIDE, GYM, GR, DORM, DK, QD, GL } from './gr.js';
const O = 0;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const GLV = { ...GL('rhea', 'r'), ...GL('noahB', 'n') };
const REF = (o = {}) => st({ x: 0, z: -6, y: 1.2, ry: 0, poses: [[0, 'idle']], faces: [[0, 'determined']], ...o });
export const SHOTS = [
  // 0 Three hundred people were screaming at me to hit her. 1 Rhea Kapoor, undefeated champion, the girl I had loved from a distance for two years, 2 had just stumbled in the final round of our charity match.
  { t0: 0, t1: E(2), set: 'arena', cam: WIDE,
    acts: { rhea: RH({ poses: [[0, 'idle'], [T(1), 'idle'], [T(2), 'stumble']], move: [[T(2), E(2), { x: -1.4, z: -1 }]], faces: [[0, 'determined'], [T(2), 'shock']] }), noahB: NO({ poses: [[0, 'cool'], [T(1), 'idle']], faces: [[0, 'nervous']] }), ref: REF() },
    items: GLV, ov: [{ k: 'counter', a: 1, b: 300, t0: 0, t1: E(0), fmt: '📣 {n} PEOPLE: "HIT HER!"', x: 50, y: 14, size: 76 }, L('🥊 RHEA KAPOOR — UNDEFEATED CHAMPION', T(1), T(1, .55)), L('💘 ...THE GIRL I\'D LOVED FOR TWO YEARS', T(1, .55), E(1)), L('🔔 FINAL ROUND — SHE STUMBLED', T(2), E(2), { color: RED })], sfx: [[0, 'crowd'], [T(2, .3), 'thump']] },
  // 3 Her guard dropped. 4 Her injured wrist turned the wrong way. 5 The whole arena saw the opening at the exact same second I did.
  { t0: T(3), t1: E(5), set: 'arena', cam: RINGC,
    acts: { rhea: RH({ x: -1.4, z: -1, poses: [[0, 'stumble'], [T(3), 'hurt'], [T(4), 'grabWrist']], faces: [[0, 'shock'], [T(4), 'scream']] }), noahB: NO({ poses: [[0, 'idle'], [T(5), 'startled']], faces: [[0, 'nervous'], [T(5), 'shock']] }) },
    items: { ...GLV, rgR: { k: [[0, hand('rhea', 'R', [0, -.3, 0])], [T(4), hand('rhea', 'R', [0, -.3, 0]), { r: [0, 0, 1.2] }]] } },
    ov: [L('⬇️ HER GUARD DROPPED', T(3), E(3)), L('🩹 HER INJURED WRIST — TURNED THE WRONG WAY', T(4), E(4), { color: RED, size: 62 }), L('👀 THE WHOLE ARENA SAW THE OPENING', T(5), E(5)), { k: 'ring', who: 'rhea', off: [.8, 1.6, .4], r: 70, t0: T(5), t1: E(5) }], sfx: [[T(4), 'gasp']] },
  // 6 One punch. 7 That was all it would have taken. 8 One punch, and the scrawny film student nobody believed in would have knocked down a champion in front of the entire college.
  { t0: T(6), t1: E(8), set: 'arena', cam: { p: [7.4, 6.2, 9.4], p2: [6.8, 6.1, 8.8], l: [-.6, 4.4, -1.6], fov: 38 },
    acts: { noahB: NO({ poses: [[0, 'idle'], [T(6), 'armBack'], [T(8), 'armBack']], faces: [[0, 'determined']] }), rhea: RH({ x: -1.4, z: -1, poses: [[0, 'grabWrist']], faces: [[0, 'scream']] }) },
    items: GLV, ov: [L('☝️🥊 ONE PUNCH.', T(6), E(7), { stamp: 1 }), L('🎥 THE SCRAWNY FILM STUDENT... vs. 🏆 THE CHAMPION', T(8), E(8), { size: 58 })], sfx: [[T(6), 'heart']] },
  // 9 My glove came up. 10 The crowd roared. 11 And then I did the one thing nobody in that building expected. 12 I stepped back, lowered my hand, 13 and said, "Not like this."
  { t0: T(9), t1: E(11), set: 'arena', cam: WIDE,
    acts: { noahB: NO({ poses: [[0, 'armBack'], [T(11), 'idle']], faces: [[0, 'determined'], [T(11), 'deadpan']] }), rhea: RH({ x: -1.4, z: -1, poses: [[0, 'grabWrist'], [T(11), 'hurt']], faces: [[0, 'scream'], [T(11), 'shock']] }), ref: REF({ poses: [[0, 'idle'], [T(10), 'point']] }) },
    items: GLV, ov: [L('🥊⬆️ MY GLOVE CAME UP', T(9), E(9)), L('📣 THE CROWD ROARED', T(10), E(10), { stamp: 1 }), L('😶 ...THE ONE THING NOBODY EXPECTED', T(11), E(11))], sfx: [[T(10), 'crowd']] },
  { t0: T(12), t1: E(13), set: 'arena', cam: RINGC,
    acts: { noahB: NO({ poses: [[0, 'stepBack'], [T(12, .5), 'idle'], [T(13), 'headshake']], move: [[0, T(12, .5), { x: 3.2 }]], talk: [[T(13), E(13)]], faces: [[0, 'deadpan'], [T(13), 'determined']] }), rhea: RH({ x: -1.4, z: -1, poses: [[0, 'hurt'], [T(13), 'startled']], faces: [[0, 'shock']] }) },
    items: GLV, ov: [L('🔙 I STEPPED BACK — LOWERED MY HAND', T(12), E(12)), B('noahB', 'Not like this. ✋', T(13), E(13))] },
  // 14 What happened next is the reason this story exists — because Rhea looked at me through the noise, smiled like she had been waiting two years to hear those three words, 15 and whispered, "There you are."
  { t0: T(14), t1: E(15), set: 'arena', cam: { p: [-1, 6, 9.6], p2: [-.6, 5.9, 8.8], l: [-.4, 4.6, -1.4], fov: 34 },
    acts: { rhea: RH({ x: -1.4, z: -1, poses: [[0, 'hurt'], [T(14, .4), 'idle'], [T(15), 'whisper']], move: [[T(14, .4), E(14), { ry: 1.4 }]], talk: [[T(15), E(15)]], faces: [[0, 'shock'], [T(14, .4), 'happy']] }), noahB: NO({ x: 3.2, poses: [[0, 'idle'], [T(15), 'startled']], faces: [[0, 'determined'], [T(15), 'happy']] }) },
    items: GLV, ov: [L('📖 THE REASON THIS STORY EXISTS...', T(14), T(14, .45)), L('😊 SHE SMILED — LIKE SHE\'D WAITED TWO YEARS', T(14, .45), E(14), { size: 62 }), B('rhea', 'There you are. 💗', T(15), E(15))], sfx: [[T(15), 'heart']] },
  // 16 But to understand why that moment mattered, 17 you need to know how a boy who was afraid of his own shadow ended up in a boxing ring with the most feared girl on campus.
  { t0: T(16), t1: E(17), set: 'quad', cam: QD, filter: FB,
    acts: { noahF: st({ x: -3, z: 4, ry: .6, poses: [[0, 'walk'], [T(17), 'startled'], [T(17, .5), 'stepBack']], move: [[0, T(17), { x: 0 }]], faces: [[0, 'smile'], [T(17), 'scream']] }) },
    items: { hcam: { k: [[0, hand('noahF', 'R', [0, -.3, .3])]] } },
    ov: [L('⏪ TO UNDERSTAND WHY THAT MATTERED...', T(16), E(16)), L('👻 A BOY AFRAID OF HIS OWN SHADOW', T(17), T(17, .5)), L('🥊 ...IN A RING WITH THE MOST FEARED GIRL ON CAMPUS', T(17, .5), E(17), { size: 58 })] },
  // 18 Rhea Kapoor was not just good at boxing. 19 She was a campus legend. 20 Twenty-one years old, a sports-management major, 21 and the undefeated champion of our college boxing league for three straight years.
  { t0: T(18), t1: E(21), set: 'gym', cam: GR, filter: FB,
    acts: { rhea: st({ x: 5, z: -4, y: .6, ry: 0, poses: [[0, 'armBack'], [T(18, .5), 'kickSide'], [T(19), 'cheer'], [T(20), 'present'], [T(21), 'holdUp']], faces: [[0, 'determined'], [T(19), 'smug']] }) },
    items: { ...GL('rhea', 'r'), belt: { show: T(21), k: [[0, hand('rhea', 'R', [0, .3, .4])]] } },
    ov: [L('🥊 NOT JUST GOOD AT BOXING...', T(18), E(18)), L('🌟 A CAMPUS LEGEND', T(19), E(19), { stamp: 1, color: GOLD }), L('2️⃣1️⃣ · SPORTS-MANAGEMENT MAJOR', T(20), E(20)), L('🏆 UNDEFEATED — THREE STRAIGHT YEARS', T(21), E(21), { color: GOLD })] },
  // 22 Boys did not flirt with Rhea. 23 Boys survived Rhea.
  { t0: T(22), t1: PDUR, set: 'quad', cam: QD, filter: FB,
    acts: { rheaC: st({ x: -3.4, z: 5, ry: .6, poses: [[0, 'walk']], move: [[0, PDUR, { x: -.6 }]], faces: [[0, 'deadpan']] }), jake: st({ x: 2.6, z: 4, ry: -.9, poses: [[0, 'wave'], [T(23), 'stepBack']], move: [[T(23), PDUR, { x: 5.4, ry: -2 }]], faces: [[0, 'smug'], [T(23), 'scream']] }), ben: st({ x: 4.6, z: 2.4, ry: -.6, poses: [[0, 'cool'], [T(23), 'run']], move: [[T(23), PDUR, { x: 8 }]], faces: [[0, 'smile'], [T(23), 'scream']] }) },
    ov: [L('😏❌ BOYS DID NOT FLIRT WITH RHEA', T(22), E(22)), L('🏃💨 BOYS SURVIVED RHEA.', T(23), PDUR, { stamp: 1 })] },
];
