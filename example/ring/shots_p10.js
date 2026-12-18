// RING — section 10 (252–271): the right wrist, June's warning — cliffhanger
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, RH, NO, RING, RINGC, WIDE, RSIDE, GYM, GR, DORM, DK, QD, GL, NF } from './gr.js';
const O = 252;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const VEND = C[C.length - 1][1];
const EDGE = { p: [4.8, 6.2, 11.4], p2: [4.8, 6, 10.6], l: [4.8, 3.8, 0], fov: 40 };
const WRIST = { p: [3, 5.4, 6.4], p2: [3, 5.3, 5.8], l: [2.8, 3.6, .4], fov: 32 };
const RS = (o = {}) => st({ x: 2.8, z: .5, y: .9, ry: .35, poses: [[0, 'sitHold']], faces: [[0, 'deadpan']], ...o });
const NS = (o = {}) => st({ x: 6.8, z: .5, y: .9, ry: -.35, poses: [[0, 'sitHold']], faces: [[0, 'smile']], ...o });
const JUN = { p: [-1.4, 6.8, 12.6], p2: [-1.4, 6.6, 11.8], l: [-1.4, 4.2, 0], fov: 38 };
export const SHOTS = [
  // 252 That was also the morning I noticed her right wrist. 253 She wrapped it twice as thick as the left, 254 and when she thought nobody was watching, 255 she flexed her fingers slowly, 256 like she was testing whether they still worked.
  { t0: 0, t1: E(253), set: 'gym', cam: EDGE,
    acts: { rhea: RS({ poses: [[0, 'sitLaugh'], [T(252, .5), 'sitHands'], [T(253), 'sitHold']], faces: [[0, 'happy'], [T(253), 'deadpan']] }), noahB: NS({ poses: [[0, 'sitLaugh'], [T(252, .4), 'sitHold']], move: [[T(252, .4), E(252), { ry: -.9 }]], faces: [[0, 'happy'], [T(252, .4), 'worried']] }) },
    items: { wraps: { k: [[0, hand('rhea', 'R', [0, -.3, .1]), { s: 1.6 }]] } },
    ov: [L('👀 ...I NOTICED HER RIGHT WRIST', 0, E(252)), L('🩹 WRAPPED TWICE AS THICK AS THE LEFT', T(253), E(253)), { k: 'ring', who: 'rhea', off: [.7, 1.2, .6], r: 60, t0: T(253), t1: E(253) }] },
  { t0: T(254), t1: E(256), set: 'gym', cam: WRIST,
    acts: { rhea: RS({ ry: -.4, poses: [[0, 'sitHold'], [T(255), 'sitHands'], [T(255, .5), 'sitReach'], [T(256), 'sitHands']], move: [[T(254), T(254, .5), { ry: -.8 }]], faces: [[0, 'deadpan'], [T(255), 'worried'], [T(256), 'sad']] }) },
    items: { wraps: { k: [[0, hand('rhea', 'R', [0, -.3, .1]), { s: 1.6 }]] } },
    ov: [L('🙈 WHEN SHE THOUGHT NOBODY WAS WATCHING...', T(254), E(254)), L('✊🖐️ SHE FLEXED HER FINGERS — SLOWLY', T(255), E(255)), L('🧪 ...TESTING IF THEY STILL WORKED', T(256), E(256), { color: RED })], sfx: [[T(255), 'heart']] },
  // 257 When she caught me looking, 258 she pulled her sleeve down and changed the subject so fast it gave me whiplash. 259 June saw it too. 260 June saw everything.
  { t0: T(257), t1: E(258), set: 'gym', cam: EDGE,
    acts: { rhea: RS({ ry: -.4, poses: [[0, 'sitHands'], [T(257), 'sitShiver'], [T(258), 'sitCover'], [T(258, .4), 'sitTalk']], move: [[T(257), T(257, .4), { ry: .8 }]], talk: [[T(258, .4), E(258)]], faces: [[0, 'sad'], [T(257), 'shock'], [T(258, .4), 'happy']] }), noahB: NS({ ry: -.9, poses: [[0, 'sitHold'], [T(257), 'sitShiver'], [T(258, .5), 'sitHold']], faces: [[0, 'worried'], [T(257), 'nervous']] }) },
    items: { wraps: { k: [[0, hand('rhea', 'R', [0, -.3, .1]), { s: 1.6 }]] } },
    ov: [L('👀 SHE CAUGHT ME LOOKING...', T(257), E(257)), B('rhea', 'Sooo... have you tried the new protein bars?! 🍫😅', T(258, .4), E(258)), L('💫 ...WHIPLASH', T(258, .4), E(258), { y: 86 })] },
  { t0: T(259), t1: E(260), set: 'gym', cam: { p: [5, 6.6, 8.4], p2: [5, 6.5, 7.8], l: [5.6, 4.4, -4], fov: 36 },
    acts: { june: st({ x: 6.2, z: -4.2, y: .6, ry: -.5, poses: [[0, 'cross'], [T(260), 'thinkHand']], move: [[T(259), T(259, .5), { ry: .2 }]], faces: [[0, 'deadpan'], [T(260), 'worried']] }) },
    ov: [L('👁️ JUNE SAW IT TOO', T(259), E(259)), L('👁️👁️ JUNE SAW EVERYTHING', T(260), E(260))] },
  // 261 Later, when Rhea had gone, June said, 262 "Forget what you think you saw." 263 I said, 264 "Is she hurt?" 265 June's face closed like a door.
  { t0: T(261), t1: E(265), set: 'gym', cam: JUN,
    acts: { june: st({ x: -3.4, z: -1, ry: .7, poses: [[0, 'walk'], [T(262), 'point'], [T(263), 'cross'], [T(265), 'headshake']], move: [[0, T(262), { x: -2.6, z: -.4 }]], talk: [[T(262), E(262)]], faces: [[0, 'deadpan'], [T(262), 'annoyed'], [T(265), 'deadpan']] }),
      noahB: st({ x: .8, z: 1, ry: -.9, poses: [[0, 'idle'], [T(263), 'talk'], [T(264), 'armsOpen'], [T(265), 'nervous']], talk: [[T(263), E(264)]], faces: [[0, 'worried'], [T(264), 'shock'], [T(265), 'nervous']] }) },
    ov: [L('🚪 LATER — WHEN RHEA HAD GONE', T(261), E(261)), B('june', 'Forget what you think you saw. 🤐', T(262), E(262)), B('noahB', 'Is she HURT? 😟', T(263), E(264)), L('🚪🔒 HER FACE CLOSED LIKE A DOOR', T(265), E(265))], sfx: [[T(265), 'door']] },
  // 266 "What I know," she said, 267 "is that some secrets are not yours to carry into a ring. 268 Train, Noah. 269 And if you care about her, 270 you will never, ever aim at a weakness she did not offer you." 271 I did not understand then how much that sentence would matter.
  { t0: T(266), t1: E(270), set: 'gym', cam: { ...JUN, fov: 32 },
    acts: { june: st({ x: -2.6, z: -.4, ry: .7, poses: [[0, 'holdUp'], [T(267), 'point'], [T(268), 'cross'], [T(269), 'holdHand'], [T(270), 'point']], talk: [[T(266), E(270)]], faces: [[0, 'determined'], [T(269), 'sad'], [T(270), 'determined']] }), noahB: st({ x: .8, z: 1, ry: -.9, poses: [[0, 'nervous'], [T(268), 'nod'], [T(270), 'startled']], faces: [[0, 'nervous'], [T(270), 'shock']] }) },
    ov: [B('june', 'What I know is... some secrets are not yours to carry into a ring. 🥊', T(266), E(267)), B('june', 'Train, Noah.', T(268), E(268)), B('june', 'And if you care about her...', T(269), E(269)), B('june', '...NEVER aim at a weakness she did not offer you. 🩹', T(270), E(270))], sfx: [[T(270, .5), 'sting']] },
  { t0: T(271), t1: VEND, set: 'arena', cam: { ...RING, p2: [0, 8.4, 19] }, filter: 'saturate(.8)',
    acts: { rhea: RH({ x: -1.4, z: -1, poses: [[0, 'grabWrist']], faces: [[0, 'scream']] }), noahB: NO({ x: 3.2, poses: [[0, 'armBack'], [T(271, .6), 'idle']], faces: [[0, 'determined'], [T(271, .6), 'worried']] }) },
    items: { ...GL('rhea', 'r'), ...GL('noahB', 'n') },
    ov: [L('⏳ I DIDN\'T UNDERSTAND YET...', T(271), T(271, .5)), L('🥊 ...HOW MUCH THAT SENTENCE WOULD MATTER', T(271, .5), VEND, { color: GOLD, size: 62 })], sfx: [[T(271), 'heart']] },
  { t0: VEND, t1: DUR, set: 'arena', cam: { p: [0, 8.4, 19], p2: [0, 9, 21], l: [0, 3.6, -2], fov: 42 },
    acts: { rhea: RH({ x: -1.4, z: -1, poses: [[0, 'grabWrist']], faces: [[0, 'scream']], freezeAt: 0 }), noahB: NO({ x: 3.2, poses: [[0, 'idle']], faces: [[0, 'worried']], freezeAt: 0 }) },
    items: { ...GL('rhea', 'r'), ...GL('noahB', 'n') },
    ov: [{ k: 'txt', text: 'TO BE CONTINUED...', t0: VEND + .2, t1: DUR, x: 50, y: 84, size: 96, color: GOLD }], sfx: [[VEND + .2, 'rewind']] },
];
