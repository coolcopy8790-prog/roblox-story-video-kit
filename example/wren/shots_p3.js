// WREN — section 3 (51–75): noticing Wren, contracts vs labels, the notebook question, the old steamer
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, WR, CAF, CTR, CTL, DORM, DK, QD, SEAT, TALK, WRT, CUS } from './wr.js';
const O = 51;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const OLD = { steamerOld: { k: [[0, [4, 2.8, -6.1]]] } };
export const SHOTS = [
  // 51 After that, 52 I started noticing her. 53 She remembered that Dev, 54 my roommate, 55 couldn't have peanuts.
  { t0: 0, t1: E(55), set: 'caf', cam: TALK,
    acts: { eli: CUS('eli', { x: 5.2, z: -3, ry: -1.3, poses: [[0, 'carry'], [T(52), 'thinkHand'], [T(53), 'point']], faces: [[0, 'smile'], [T(52), 'happy']] }),
      dev: CUS('dev', { poses: [[0, 'idle'], [T(54), 'wave'], [T(55), 'thumbs']], faces: [[0, 'smile'], [T(55), 'happy']] }),
      wren: WRT({ poses: [[0, 'idle'], [T(55), 'give'], [T(55, .5), 'headshake']], faces: [[0, 'smile']], talk: [[T(55), E(55)]] }) },
    items: { tray: { k: [[0, hand('eli', 'R', [.3, -.35, .4])]] } },
    ov: [L('👀 I STARTED NOTICING HER', T(51), E(52)), L('🧑🏾 DEV — MY ROOMMATE', T(53), E(54)), B('wren', 'No peanuts for you, Dev. 🥜❌', T(55), E(55))] },
  // 56 She knew which students were skipping meals near the end of the month and quietly made their portions bigger.
  { t0: T(56), t1: E(56), set: 'caf', cam: TALK,
    acts: { kia: CUS('kia', { poses: [[0, 'sad'], [T(56, .6), 'startled']], faces: [[0, 'sad'], [T(56, .6), 'happy']] }), wren: WRT({ poses: [[0, 'idle'], [T(56, .3), 'scrub'], [T(56, .6), 'give']], faces: [[0, 'smile']] }) },
    items: { tray: { k: [[0, [1.6, 2.85, -5.4]], [T(56, .7), hand('kia', 'R', [.3, -.35, .4])]] }, toast: { show: T(56, .35), k: [[0, [1.5, 3.0, -5.3]], [T(56, .7), hand('kia', 'R', [.2, -.2, .4])]] } },
    ov: [L('📅 END OF THE MONTH — SKIPPING MEALS', T(56), T(56, .45), { size: 66 }), L('🤫 ...QUIETLY BIGGER PORTIONS 🍳➕', T(56, .45), E(56))] },
  // 57 She fixed the coffee machine with a butter knife and a look of pure disappointment.
  { t0: T(57), t1: E(57), set: 'caf', cam: { p: [1.6, 6.6, 3.6], p2: [1.8, 6.5, 3], l: [5, 3.9, -6.8], fov: 40 },
    acts: { wren: WR({ x: 4.6, ry: .7, poses: [[0, 'reach'], [T(57, .4), 'scrub'], [T(57, .75), 'cross']], faces: [[0, 'annoyed'], [T(57, .75), 'deadpan']] }) },
    items: { knife: { k: [[0, hand('wren', 'R', [0, -.35, .2])]] } },
    ov: [L('☕🔧 FIXED WITH A BUTTER KNIFE', T(57), T(57, .6)), L('😒 ...AND PURE DISAPPOINTMENT', T(57, .6), E(57))], sfx: [[T(57, .7), 'ding']] },
  // 58 And sometimes, when the manager talked about food costs, Wren said things no cafeteria worker should know. 59 Like, "If the vendor raised dairy again, 60 the college should renegotiate before the spring contract locks."
  { t0: T(58), t1: E(60), set: 'caf', cam: { p: [-1.2, 6.8, 6.4], p2: [-1.2, 6.6, 5.6], l: [-1.1, 4.3, -7.2], fov: 38 },
    acts: { ortiz: WR({ x: -2.8, ry: .5, poses: [[0, 'paper'], [T(58, .5), 'thinkHand']], talk: [[T(58), T(58, .5)]], faces: [[0, 'worried']] }),
      wren: WR({ x: .4, ry: -.5, poses: [[0, 'scrub'], [T(59), 'point'], [T(60), 'present']], talk: [[T(59), E(60)]], faces: [[0, 'deadpan'], [T(59), 'determined']] }) },
    items: { paper: { k: [[0, hand('ortiz', 'R', [0, -.3, .2])]] } },
    ov: [L('👨🏽‍🍳 MR. ORTIZ — THE MANAGER — 💸 FOOD COSTS', T(58), T(58, .5), { size: 60 }), L('🤨 THINGS NO CAFETERIA WORKER SHOULD KNOW', T(58, .5), E(58), { size: 62 }), B('wren', 'If the vendor raised DAIRY again... 🥛', T(59), E(59)), B('wren', '...renegotiate before the spring contract locks. 📑', T(60), E(60))] },
  // 61 Mr. Ortiz would blink and say, 62 "You read contracts now?" 63 Wren would shrug and say, 64 "I read labels." 65 I laughed,
  { t0: T(61), t1: E(65), set: 'caf', cam: { p: [-.4, 6.8, 6.4], p2: [-.2, 6.6, 5.6], l: [-.6, 4.3, -7.2], fov: 40 },
    acts: { ortiz: WR({ x: -2.8, ry: .5, poses: [[0, 'startled'], [T(62), 'point']], talk: [[T(62), E(62)]], faces: [[0, 'shock'], [T(62), 'deadpan']] }),
      wren: WR({ x: .4, ry: -.5, poses: [[0, 'idle'], [T(63), 'shrug'], [T(64), 'holdUp']], talk: [[T(64), E(64)]], faces: [[0, 'deadpan'], [T(64), 'smug']] }),
      eli: st({ x: 2.8, z: -3.8, ry: -1.1, showAt: T(65), poses: [[0, 'laugh']], faces: [[0, 'laugh']] }) },
    items: { milk: { show: T(64), k: [[0, hand('wren', 'R', [0, -.35, .2])]] } },
    ov: [L('😳 *BLINK*', T(61), E(61)), B('ortiz', 'You read CONTRACTS now? 📑', T(62), E(62)), B('wren', 'I read labels. 🏷️', T(64), E(64)), L('😂 I LAUGHED...', T(65), E(65))] },
  // 66 but I kept thinking about that notebook. 67 Why would a cafeteria girl care who was kind, 68 who was cruel, 69 and who only behaved when somebody important was watching?
  { t0: T(66), t1: E(69), set: 'dorm', cam: DORM,
    acts: { eli: st({ x: -3.6, z: .4, ry: .4, poses: [[0, 'thinkHand'], [T(67), 'present'], [T(68), 'point'], [T(69), 'shrug']], move: [[T(67), T(69), { x: -2.4, ry: .2 }]], faces: [[0, 'deadpan'], [T(67), 'happy'], [T(68), 'annoyed'], [T(69), 'worried']] }) },
    ov: [L('📓 ...THAT NOTEBOOK', T(66), E(66)), CARD(T(67), E(69), [[T(67), '😇 who was KIND'], [T(68), '😈 who was CRUEL', { color: '#c0392b' }], [T(69), '🎭 who behaved only when WATCHED']], { x: 1320, y: 420, w: 740, size: 44 })] },
  // 70 The first clue was the steamer. 71 Our cafeteria had one ancient steamer that sounded like a shopping cart falling down stairs.
  { t0: T(70), t1: E(71), set: 'caf', cam: { p: [1.8, 6.8, 5.4], p2: [2, 6.6, 4.8], l: [3.4, 3.8, -6.4], fov: 40, shake: [T(71, .4), E(71)] },
    acts: { wren: WR({ x: 2, ry: .4, poses: [[0, 'idle'], [T(71, .4), 'startled']], faces: [[0, 'deadpan'], [T(71, .4), 'annoyed']] }), eli: st({ x: 6.6, z: -3, ry: -1.4, poses: [[0, 'idle'], [T(71, .4), 'coverFace']], faces: [[0, 'smile'], [T(71, .4), 'scream']] }) },
    items: OLD, ov: [L('🔎 CLUE #1: THE STEAMER', T(70), E(70), { stamp: 1 }), L('🛒⬇️🪜 LIKE A SHOPPING CART FALLING DOWN STAIRS', T(71), E(71), { size: 58 })], sfx: [[T(71, .4), 'crash']] },
  // 72 For months it leaked, rattled, 73 and occasionally shut off during lunch rush, 74 which meant two hundred hungry students discovered new levels of drama.
  { t0: T(72), t1: E(74), set: 'caf', cam: CAF,
    acts: { wren: WR({ x: 3.2, poses: [[0, 'scrub'], [T(73), 'grabFace']], faces: [[0, 'annoyed'], [T(73), 'shock']] }),
      jake: SEAT(-5, { poses: [[0, 'sitTalk'], [T(74), 'sitShiver']], faces: [[0, 'smile'], [T(74), 'scream']] }), ava: SEAT(-6.8, { poses: [[0, 'sitTalk'], [T(74), 'sitCover']], faces: [[0, 'smile'], [T(74), 'scream']] }), max: SEAT(5, { poses: [[0, 'sitTalk'], [T(74), 'sitPoint']], faces: [[0, 'smile'], [T(74), 'annoyed']] }), ben: SEAT(6.8, { poses: [[0, 'sitTalk'], [T(74), 'sitShiver']], faces: [[0, 'smile'], [T(74), 'scream']] }),
      kia: st({ x: -1, z: -3.6, ry: .3, poses: [[0, 'idle'], [T(74), 'flail']], faces: [[0, 'deadpan'], [T(74), 'scream']] }) },
    items: { ...OLD, puddle: { k: [[0, [4.6, .02, -4.6]]] } },
    ov: [L('💧 LEAKED · 🔊 RATTLED', T(72), E(72)), L('🔌❌ SHUT OFF — DURING LUNCH RUSH', T(73), E(73)), { k: 'counter', a: 1, b: 200, t0: T(74), t1: E(74), fmt: '😫 {n} HUNGRY STUDENTS', x: 50, y: 14, size: 74 }], sfx: [[T(73), 'fail']] },
  // 75 Mr. Ortiz had filed repair requests so many times he joked the forms were dating each other.
  { t0: T(75), t1: PDUR, set: 'back', cam: { p: [0, 6.4, 11], p2: [0, 6.2, 10], l: [0, 4, -2], fov: 42 },
    acts: { ortiz: st({ x: -1.4, z: -3, ry: .2, poses: [[0, 'paper'], [T(75, .5), 'laugh']], talk: [[T(75, .5), PDUR]], faces: [[0, 'deadpan'], [T(75, .5), 'laugh']] }) },
    items: { paper: { k: [[0, hand('ortiz', 'R', [0, -.3, .2])]] }, papers: { k: [[0, [1.4, 2.85, -1.4]]] } },
    ov: [L('📝📝📝 REPAIR REQUESTS... AGAIN', T(75), T(75, .5)), B('ortiz', 'These forms are DATING each other now. 💕📄', T(75, .5), PDUR)] },
];
