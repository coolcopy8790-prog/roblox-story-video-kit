// WREN — section 10 (249–271): the storm, the back office folder, the photo, Wren is the owner — cliffhanger
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, WR, CAF, CTR, CTL, DORM, DK, QD, SEAT, TALK, WRT, CUS, OFF } from './wr.js';
const O = 249;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const VEND = C[C.length - 1][1];
const DESK = { p: [0, 6.6, 9], p2: [0, 6.4, 8], l: [0, 3.6, -1.4], fov: 40 };
const FOLD = { folder: { k: [[0, [-.6, 2.85, -1.2]]] }, papers: { k: [[0, [.8, 2.85, -1.4]]] } };
export const SHOTS = [
  // 249 A storm hit campus, 250 the cafeteria flooded with wet students, 251 and Mr. Ortiz asked me to grab extra towels from the back office.
  { t0: 0, t1: E(249), set: 'quadR', cam: QD,
    acts: { jake: st({ x: -6, z: 1.6, ry: 1.2, poses: [[0, 'run']], move: [[0, E(249), { x: 6 }]] }), ava: st({ x: 5, z: 3, ry: -1.4, poses: [[0, 'umbrellaWalk']], move: [[0, E(249), { x: -5 }]] }), eli: st({ x: -4, z: 3, ry: 1.2, poses: [[0, 'run']], move: [[0, E(249), { x: 3, z: 3.6 }]] }) },
    items: { umb: { k: [[0, hand('ava', 'R', [0, -.3, .2])]] } },
    ov: [{ k: 'rain', t0: 0, t1: E(249) }, L('⛈️ A STORM HIT CAMPUS', 0, E(249))], sfx: [[0, 'rain']] },
  { t0: T(250), t1: E(251), set: 'cafR', cam: CAF,
    acts: { ortiz: WR({ x: -2, poses: [[0, 'armsOpen'], [T(251), 'point']], talk: [[T(251), E(251)]], faces: [[0, 'shock'], [T(251), 'determined']] }),
      eli: st({ x: 3, z: -3.6, ry: -1, poses: [[0, 'shrug'], [T(251, .5), 'salute'], [T(251, .8), 'run']], move: [[T(251, .8), E(251), { x: 9, z: -3, ry: 1.57 }]], faces: [[0, 'nervous']] }),
      jake: st({ x: -5, z: 2.6, ry: .4, poses: [[0, 'nervous']], faces: [[0, 'worried']] }), ava: st({ x: -8, z: 4, ry: .8, poses: [[0, 'scrub']] }), max: st({ x: 8.4, z: 3, ry: -.6, poses: [[0, 'flail']] }), kia: st({ x: 7, z: 2.2, ry: -2, poses: [[0, 'sad']] }) },
    items: { puddle: { k: [[0, [0, .02, 1.6]]] } },
    ov: [L('💦 FLOODED WITH WET STUDENTS', T(250), E(250)), B('ortiz', 'Eli! Extra TOWELS — from the back office! 🧻', T(251), E(251))] },
  // 252 The office door was open. 253 On the desk, under a stack of delivery forms, 254 was a folder with Briarwood's crest and a red stamp that said "CONFIDENTIAL: OWNERSHIP REVIEW."
  { t0: T(252), t1: E(254), set: 'back', cam: DESK,
    acts: { eli: st({ x: 7, z: -3, ry: -1.57, poses: [[0, 'walk'], [T(253), 'lookDown'], [T(254), 'startled']], move: [[0, T(253), { x: -.4, z: -3, ry: 0 }]], faces: [[0, 'deadpan'], [T(254), 'shock']] }) },
    items: FOLD, ov: [L('🚪 THE OFFICE DOOR WAS OPEN', T(252), E(252)), L('📦 UNDER A STACK OF DELIVERY FORMS...', T(253), E(253)), CARD(T(254), E(254), [[T(254), '🏛️ BRIARWOOD COLLEGE'], [T(254, .3), '🔴 CONFIDENTIAL: OWNERSHIP REVIEW', { color: '#c0392b' }]], { x: 960, y: 900, w: 900, size: 42, rot: 0 })], sfx: [[T(254, .3), 'stamp']] },
  // 255 I should have walked away. 256 I want the record to show I considered walking away for a full half-second.
  { t0: T(255), t1: E(256), set: 'back', cam: DESK,
    acts: { eli: st({ x: -.4, z: -3, ry: 0, poses: [[0, 'stepBack'], [T(256), 'walk'], [T(256, .5), 'reach']], move: [[T(256), T(256, .4), { x: 2.4, ry: 1.57 }], [T(256, .45), T(256, .6), { x: -.4, ry: 0 }]], faces: [[0, 'nervous'], [T(256, .5), 'smug']] }) },
    items: FOLD, ov: [L('🚶 I SHOULD HAVE WALKED AWAY...', T(255), E(255)), { k: 'counter', a: 0, b: 5, t0: T(256), t1: T(256, .45), fmt: '⏱️ 0.{n} s', x: 78, y: 30, size: 80 }, L('📝 FOR THE RECORD: I CONSIDERED IT — FOR HALF A SECOND', T(256), E(256), { y: 86, size: 54 })] },
  // 257 Then a photo slid out: Wren, in a blazer, standing beside the college president in front of the administration building. 258 The caption underneath read, 259 "Wren Alvarez, Chair of the Alvarez Education Trust, assumes controlling ownership of Briarwood College."
  { t0: T(257), t1: E(259), set: 'quad', filter: 'sepia(.25) contrast(1.05)', cam: { p: [0, 5.4, 12], p2: [0, 5.2, 10.6], l: [0, 4.2, 0], fov: 38 },
    acts: { wrenB: st({ x: -1.4, z: 0, ry: .15, poses: [[0, 'cool'], [T(257, .4), 'shakeHand']], faces: [[0, 'smile']] }), pres: st({ x: 1.4, z: 0, ry: -.15, poses: [[0, 'idle'], [T(257, .4), 'shakeHand']], faces: [[0, 'happy']] }) },
    ov: [{ k: 'vig', t0: T(257), t1: E(259) }, L('📸 A PHOTO SLID OUT...', T(257), T(257, .4)), L('👩🏽‍💼 WREN — IN A BLAZER — WITH THE PRESIDENT', T(257, .4), E(257), { size: 60 }),
      CARD(T(258), E(259), [[T(258), 'Wren Alvarez, Chair of the Alvarez Education Trust,'], [T(259, .3), 'assumes CONTROLLING OWNERSHIP of Briarwood College.', { color: '#c0392b' }]], { x: 960, y: 880, w: 1300, size: 38, rot: 0 })], sfx: [[T(257), 'shutter']] },
  // 260 My brain did the math badly and then all at once. 261 The notebook. 262 The steamer. 263 Professor Lang's apology. 264 The scholarship code.
  { t0: T(260), t1: E(264), set: 'dark', cam: DK,
    acts: { eli: st({ x: -3, z: 0, ry: .3, poses: [[0, 'thinkHand'], [T(261), 'point'], [T(262), 'point'], [T(263), 'point'], [T(264), 'grabFace']], move: [[T(261), T(264), { ry: -.2 }]], faces: [[0, 'deadpan'], [T(261), 'shock'], [T(264), 'scream']] }) },
    ov: [L('🧮 BADLY... THEN ALL AT ONCE', T(260), E(260)), CARD(T(261), E(264), [[T(261), '📓 the notebook'], [T(262), '🔧 the steamer'], [T(263), "🍵 Professor Lang's apology"], [T(264), '🚩 the scholarship code (SA-14)']], { x: 1300, y: 420, w: 700, size: 44 })], sfx: [[T(261), 'tick'], [T(262), 'tick'], [T(263), 'tick'], [T(264), 'ding']] },
  // 265 Wren wasn't staff who listened well. 266 Wren was the owner, 267 working the breakfast line in an apron, 268 watching her own college from behind a coffee machine.
  { t0: T(265), t1: E(268), set: 'caf', cam: { p: [2.4, 6.4, 5], p2: [2.6, 6.2, 4], l: [4, 4.4, -7], fov: 38 },
    acts: { wren: WR({ x: 4.4, ry: .2, poses: [[0, 'idle'], [T(266), 'cross'], [T(267), 'scrub'], [T(268), 'paper']], move: [[T(268), E(268), { ry: -.3 }]], faces: [[0, 'smile'], [T(266), 'smug'], [T(268), 'deadpan']] }) },
    items: { bnote: { show: T(268), k: [[0, hand('wren', 'L', [0, -.35, .2])]] }, pen: { show: T(268), k: [[0, hand('wren', 'R', [0, -.3, .1])]] } },
    ov: [L('👂❌ NOT "STAFF WHO LISTENED WELL"', T(265), E(265)), L('👑 WREN WAS THE OWNER.', T(266), E(266), { stamp: 1, color: GOLD }), L('🍳 ...WORKING THE BREAKFAST LINE IN AN APRON', T(267), E(267), { size: 62 }), L('☕👀 WATCHING HER OWN COLLEGE FROM BEHIND A COFFEE MACHINE', T(268), E(268), { size: 52 })], sfx: [[T(266), 'sting']] },
  // 269 I felt proud, betrayed, terrified, 270 and weirdly hungry, 271 which is my default setting.
  { t0: T(269), t1: VEND, set: 'back', cam: DESK,
    acts: { eli: st({ x: -.4, z: -3, ry: 0, poses: [[0, 'cheer'], [T(269, .35), 'sad'], [T(269, .7), 'grabFace'], [T(270), 'eat'], [T(271), 'shrug']], faces: [[0, 'happy'], [T(269, .35), 'annoyed'], [T(269, .7), 'scream'], [T(270), 'chomp'], [T(271), 'deadpan']] }) },
    items: { ...FOLD, photo: { k: [[0, hand('eli', 'L', [0, -.35, .2])]] }, toast: { show: T(270), k: [[0, hand('eli', 'R', [0, -.3, .25])]] } },
    ov: [L('😊 PROUD', T(269), T(269, .35)), L('😠 BETRAYED', T(269, .35), T(269, .7), { color: RED }), L('😱 TERRIFIED', T(269, .7), E(269)), L('🍞 ...AND WEIRDLY HUNGRY', T(270), E(270)), L('⚙️ MY DEFAULT SETTING', T(271), VEND)], sfx: [[T(270, .3), 'crunch']] },
  { t0: VEND, t1: DUR, set: 'caf', cam: { p: [0, 7, 11], p2: [0, 7.6, 14], l: [0, 4, -6], fov: 42 },
    acts: { wren: WR({ poses: [[0, 'paper']], faces: [[0, 'smug']], freezeAt: 0 }) },
    items: { bnote: { k: [[0, hand('wren', 'L', [0, -.35, .2])]] }, pen: { k: [[0, hand('wren', 'R', [0, -.3, .1])]] } },
    ov: [{ k: 'txt', text: 'TO BE CONTINUED...', t0: VEND + .2, t1: DUR, x: 50, y: 84, size: 96, color: GOLD }], sfx: [[VEND + .2, 'rewind']] },
];
