// COUNTDOWN — section 4 (105–139): test 1 library (Priya), test 2 gym (Deshawn), test 3 Caleb
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
const O = 105;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
// library: table top y2.45 at (-4.5,-4.4), Priya on chair z -5.9 facing +z, page guy opposite z -2.7 facing -z
const PRI = st({ x: -4.5, z: -5.75, y: 1.1, ry: 0, poses: [[0, 'sitHold']], faces: [[0, 'nervous']] });
const PG = st({ x: -4.5, z: -2.9, y: 1.1, ry: PI, poses: [[0, 'sitHold']], faces: [[0, 'deadpan']] });
const LCAM = { p: [-.2, 6.6, 2], p2: [-.6, 6.4, 1.4], l: [-3.2, 4, -3.6], fov: 48 };
const BOOK = { book: { k: [[0, hand('pageGuy', 'R', [-.3, -.25, .3]), { r: [-1, 0, 0] }]] } };
const PT = (a, b, v) => TM('priya', a, b, v);
// gym: desk at (-6, 6), trainer behind facing +z
const TR = st({ x: -6, z: 4.7, ry: 0, poses: [[0, 'idle']] });
const GCAM = { p: [-1.6, 6.4, 17], p2: [-2, 6.2, 15.8], l: [-4.4, 4, 5.4], fov: 40 };
const DK = [[T(126), 30, 30 / (T(128, .55) - T(126))]];
const SH = { shake1: { k: [[0, hand('deshawn', 'L', [0, -.4, .2])]] }, shake2: { k: [[0, hand('deshawn', 'R', [0, -.4, .2])]] } };
// dorm
const CAL = st({ x: -3.4, z: 1.6, y: 1.45, ry: .9, poses: [[0, 'sit']] });
const DCAM = { p: [-1, 5.6, 11.4], p2: [-1, 5.4, 10.2], l: [-1.4, 3.8, .6], fov: 42 };
export const SHOTS = [
  // 105 Test one: 106 the library.
  { t0: T(105), t1: E(106), set: 'lib', cam: { p: [6, 8, -9], p2: [5, 7.6, -8.4], l: [-3, 3, -3], fov: 50 },
    acts: { priya: PRI, pageGuy: PG },
    items: BOOK,
    ov: [L('🧪 TEST #1', T(105), E(106), { stamp: 1 }), L('📚 THE LIBRARY', T(106), E(106), { y: 86 })], sfx: [[T(105), 'stamp']] },
  // 107 A girl named Priya had a timer at nine minutes.
  { t0: T(107), t1: E(107), set: 'lib', cam: { p: [-3, 6.2, 1.8], l: [-4.5, 4.4, -5.8], fov: 44 },
    acts: { priya: PRI },
    ov: [PT(T(107), E(107), [[T(107), 9 * MIN + 12, 1]]), L('👩🏽 PRIYA — ⏳ 9 MINUTES', T(107), E(107))] },
  // 108 She was sitting across from a guy who kept pretending to read the same page.
  { t0: T(108), t1: E(108), set: 'lib', cam: { p: [-9.4, 6.4, .4], p2: [-9, 6.2, 0], l: [-4.5, 3.8, -4.4], fov: 46 },
    acts: { priya: PRI, pageGuy: { ...PG, poses: [[0, 'sitHold']], faces: [[0, 'nervous']] } },
    items: BOOK,
    ov: [L('📖 PRETENDING TO READ THE SAME PAGE', T(108), E(108), { size: 76 }), { k: 'counter', t0: T(108), t1: E(108), a: 12, b: 12, fmt: 'PAGE {n}... AGAIN... AND AGAIN 😅', x: 50, y: 86, size: 60 }] },
  // 109 I watched the number drop. 110 Eight minutes. 111 Five. 112 Two.
  { t0: T(109), t1: E(109), set: 'lib', cam: { p: [2.8, 4.6, -3], l: [2.8, 4.2, 2.6], fov: 40 },
    acts: { noahE: st({ x: 2.8, z: 3.3, ry: PI, poses: [[0, 'lean']], faces: [[0, 'determined']] }) },
    ov: [L('👀 I WATCHED THE NUMBER DROP', T(109), E(109))] },
  { t0: T(110), t1: E(112), set: 'lib', cam: { p: [-3, 6.2, 1.8], p2: [-3.2, 6, 1], l: [-4.5, 4.4, -5.8], fov: 44 },
    acts: { priya: { ...PRI, poses: [[0, 'sitHold'], [T(112), 'sit']], faces: [[0, 'nervous'], [T(112), 'determined']] } },
    ov: [PT(T(110), E(112), [[T(110), 8 * MIN, 0], [T(111), 5 * MIN, 0], [T(112), 2 * MIN, 0]]), L('8 MINUTES', T(110), E(110)), L('5...', T(111), E(111)), L('2...', T(112), E(112))], sfx: [[T(110), 'tick'], [T(111), 'tick'], [T(112), 'tick']] },
  // 113 She stood up, 114 walked over and said, "I like you, 115 and I'm tired of liking you quietly."
  { t0: T(113), t1: E(115), set: 'lib', cam: LCAM,
    acts: { priya: st({ x: -4.5, z: -5.75, y: 1.1, ry: 0, poses: [[0, 'stand'], [T(114), 'walk'], [T(114, .55), 'armsOpen']], move: [[T(113), T(113, .8), { y: 0 }], [T(114), T(114, .55), { x: -1.8, z: -2.4, ry: -PI / 2 }]], faces: [[0, 'determined']], talk: [[T(114, .55), E(115)]] }),
      pageGuy: { ...PG, poses: [[0, 'sitHold'], [T(114, .5), 'sitUp']], faces: [[0, 'deadpan'], [T(114, .6), 'shock']] } },
    items: { book: { k: [[0, hand('pageGuy', 'R', [-.3, -.25, .3]), { r: [-1, 0, 0] }], [T(114, .6), [-4.5, 2.6, -3.6], { r: [-PI / 2, 0, 0] }]] } },
    ov: [PT(T(113), E(115), [[T(113), 3, 3 / (T(114, .55) - T(113))]]), L('🧍‍♀️ SHE STOOD UP', T(113), E(113)), B('priya', 'I like you...', T(114, .55), E(114)), B('priya', "...and I'm TIRED of liking you quietly!", T(115), E(115))] },
  // 116 He said, 117 "I was literally about to say that."
  { t0: T(116), t1: E(117), set: 'lib', cam: { p: [.8, 6.4, 2.8], l: [-3, 4, -3], fov: 48 },
    acts: { priya: st({ x: -1.8, z: -2.4, ry: -PI / 2, poses: [[0, 'idle']], faces: [[0, 'nervous'], [T(117), 'happy']] }), pageGuy: st({ x: -4.5, z: -2.9, y: 1.1, ry: PI / 2, poses: [[0, 'sitPresent']], faces: [[0, 'shock'], [T(117), 'happy']], talk: [[T(117), E(117)]] }) },
    ov: [B('pageGuy', 'I was LITERALLY about to say that! 😳', T(117), E(117)), { k: 'hearts', who: 'priya', t0: T(117, .5), t1: E(117) }] },
  // 118 His timer, 119 by the way, said four days. 120 Hers hit zero first.
  { t0: T(118), t1: E(120), set: 'lib', cam: { p: [.8, 6.6, 3], p2: [.4, 6.4, 2.4], l: [-3, 4.4, -3], fov: 48 },
    acts: { priya: st({ x: -1.8, z: -2.4, ry: -PI / 2, poses: [[0, 'holdHand']], faces: [[0, 'happy']] }), pageGuy: st({ x: -4.5, z: -2.9, y: 1.1, ry: PI / 2, poses: [[0, 'sitLaugh']], faces: [[0, 'happy']] }) },
    ov: [TM('pageGuy', T(118), E(119), 4 * DAY), PT(T(120), E(120), [[T(120), 0, 0]]), L('⏳ HIS TIMER... 4 DAYS', T(118), E(119)), L('🏁 HERS HIT ZERO FIRST', T(120), E(120))] },
  // 121 I learned something important that day: 122 the countdown isn't about who feels more. 123 It's about who gets brave first.
  { t0: T(121), t1: E(123), set: 'lib', cam: { p: [2.8, 4.8, -4.4], p2: [2.8, 4.6, -3.4], l: [2.8, 4.2, 2.6], fov: 40 },
    acts: { noahE: st({ x: 2.8, z: 3.3, ry: PI, poses: [[0, 'lean'], [T(122), 'thinkHand'], [T(123), 'point']], faces: [[0, 'happy'], [T(122), 'determined']] }) },
    ov: [L('💡 I LEARNED SOMETHING THAT DAY', T(121), E(121)), L("❤️❌ IT'S NOT ABOUT WHO FEELS MORE", T(122), E(122)), L("🦁 IT'S ABOUT WHO GETS BRAVE FIRST", T(123), E(123), { color: GOLD })] },
  // 124 Test two: the gym.
  { t0: T(124), t1: E(124), set: 'gym', cam: { p: [4, 9, 20], p2: [3, 8.6, 18.6], l: [-2, 3, 0], fov: 50 },
    acts: { trainer: TR, deshawn: st({ x: 6, z: 2, ry: -PI / 2, poses: [[0, 'idle']] }), noahE: st({ x: 9, z: 9, ry: -PI * .7 }) },
    items: SH,
    ov: [L('🧪 TEST #2', T(124), E(124), { stamp: 1 }), L('🏋️ THE GYM', T(124), E(124), { y: 86 })], sfx: [[T(124), 'stamp']] },
  // 125 A very large man named Deshawn, 126 timer at thirty seconds, 127 holding two protein shakes like wedding rings,
  { t0: T(125), t1: E(127), set: 'gym', cam: { p: [6, 7, 12], p2: [5.6, 6.8, 11], l: [6, 5.6, 2], fov: 42 },
    acts: { deshawn: st({ x: 6, z: 2, ry: .3, poses: [[0, 'idle'], [T(127), 'holdUp']], faces: [[0, 'nervous'], [T(127), 'determined']] }) },
    items: { shake1: { k: [[0, hand('deshawn', 'L', [0, -.45, .2])]] }, shake2: { k: [[0, hand('deshawn', 'R', [0, -.45, .2])]] } },
    ov: [L('💪 A VERY LARGE MAN — DESHAWN', T(125), E(125)), TM('deshawn', T(126), E(127), DK), L('⏳ 30 SECONDS', T(126), E(126)), L('🥤🥤 LIKE WEDDING RINGS 💍', T(127), E(127))] },
  // 128 confessed to the front-desk trainer. 129 She said yes to a smoothie.
  { t0: T(128), t1: E(129), set: 'gym', cam: GCAM,
    acts: { trainer: { ...TR, poses: [[0, 'idle'], [T(129), 'nod']], faces: [[0, 'shock'], [T(129), 'happy']], talk: [[T(129), E(129)]] },
      deshawn: st({ x: 1, z: 5.4, ry: -PI / 2, poses: [[0, 'walk'], [T(128, .4), 'propose']], move: [[T(128), T(128, .4), { x: -2.2 }]], faces: [[0, 'nervous'], [T(129), 'happy']], talk: [[T(128, .4), E(128)]] }) },
    items: { shake1: { k: [[0, hand('deshawn', 'L', [0, -.45, .2])]] }, shake2: { k: [[0, hand('deshawn', 'R', [0, -.45, .2])], [T(129, .3), hand('trainer', 'R', [0, -.45, .2])]] } },
    ov: [TM('deshawn', T(128), E(129), DK), B('deshawn', 'I... I like you! 🥤', T(128, .4), E(128)), L('🏋️‍♀️ THE FRONT-DESK TRAINER', T(128), T(128, .4)), B('trainer', 'Yes... to a smoothie. 😊', T(129), E(129))] },
  // 130 I applauded alone and got asked if I needed help.
  { t0: T(130), t1: E(130), set: 'gym', cam: { p: [6, 5.8, 16], l: [7.4, 4.4, 8], fov: 40 },
    acts: { noahE: st({ x: 7.6, z: 8, ry: -.4, poses: [[0, 'clap'], [T(130, .5), 'idle']], faces: [[0, 'happy'], [T(130, .5), 'nervous']] }), trackBoy: st({ x: 10.4, z: 9, ry: -PI / 2.2, poses: [[0, 'idle']], faces: [[0, 'worried']], talk: [[T(130, .5), E(130)]] }) },
    ov: [L('👏 I APPLAUDED... ALONE', T(130), T(130, .5)), B('trackBoy', 'Sir... do you need help? 😟', T(130, .5), E(130))], sfx: [[T(130), 'clap']] },
  // 131 Test three was Caleb, 132 because Caleb is my best friend, 133 and best friends are legally required to be test subjects.
  { t0: T(131), t1: E(133), set: 'dorm', cam: DCAM,
    acts: { caleb: { ...CAL, poses: [[0, 'sitHold']], faces: [[0, 'deadpan']] }, noahE: st({ x: 2, z: 1.2, ry: -PI / 2 + .5, poses: [[0, 'point'], [T(132), 'armsOpen'], [T(133), 'present']], faces: [[0, 'smug'], [T(132), 'happy']] }) },
    items: { phone: { k: [[0, hand('caleb', 'R', [0, -.3, .2])]] }, clip: { k: [[T(133), hand('noahE', 'L', [0, -.3, .2])]] } },
    ov: [L('🧪 TEST #3: CALEB', T(131), E(131), { stamp: 1 }), L('👦🏾 MY BEST FRIEND', T(132), E(132)), L('⚖️ LEGALLY REQUIRED TO BE A TEST SUBJECT', T(133), E(133), { size: 70 })], sfx: [[T(131), 'stamp']] },
  // 134 Caleb's timer had been sitting at nineteen days for a week, 135 which made no sense,
  { t0: T(134), t1: E(135), set: 'dorm', cam: { p: [-1.4, 5.6, 7.6], l: [-3.4, 5, 1.6], fov: 40 },
    acts: { caleb: { ...CAL, poses: [[0, 'sitHold']], faces: [[0, 'deadpan']] } },
    items: { phone: { k: [[0, hand('caleb', 'R', [0, -.3, .2])]] } },
    ov: [TM('caleb', T(134), E(135), 19 * DAY, { s: 1.2 }), L('📅 19 DAYS — FOR A WHOLE WEEK', T(134), E(134)), L('🤔 ...WHICH MADE NO SENSE', T(135), E(135))] },
  // 136 because Caleb falls in love every time someone holds a door open for him.
  { t0: T(136), t1: E(136), set: 'quad', cam: { p: [-19, 6.4, -1.6], l: [-22, 4.2, -14], fov: 44 },
    acts: { kia: st({ x: -20.6, z: -15.2, y: 2.25, ry: -.3, poses: [[0, 'present']], faces: [[0, 'smile']] }), caleb: st({ x: -24, z: -9, ry: PI - .3, poses: [[0, 'walk'], [T(136, .5), 'idle']], move: [[T(136), T(136, .5), { x: -22.6, z: -11.2 }]], faces: [[0, 'smile'], [T(136, .5), 'kiss']] }) },
    ov: [L('🚪 SOMEONE HOLDS A DOOR...', T(136), T(136, .5)), L('😍 ...AND HE FALLS IN LOVE', T(136, .5), E(136)), { k: 'hearts', who: 'caleb', t0: T(136, .5), t1: E(136) }] },
];
