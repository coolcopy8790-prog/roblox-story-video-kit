// WREN — section 1 (0–28): "lunch girl", the black notebook, who is Eli
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, WR, CAF, CTR, CTL, DORM, DK, QD, SEAT, TALK, WRT, CUS } from './wr.js';
const O = 0;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const NOTE = { bnote: { k: [[0, hand('wren', 'L', [0, -.35, .2])]] } };
export const SHOTS = [
  // 0 The first time I saw Wren write a name in her notebook, 1 a rich kid had just called her "lunch girl" like it was her actual name.
  { t0: 0, t1: E(1), set: 'caf', cam: { ...CAF, p: [1, 7.6, 10.5], p2: [1, 7.4, 9.6], fov: 44 },
    acts: { wren: WR({ poses: [[0, 'paper'], [T(1), 'idle']], faces: [[0, 'deadpan']] }), eli: st({ x: 6, z: -1, ry: -2.2, poses: [[0, 'walk'], [T(0, .5), 'idle'], [T(1), 'startled']], move: [[0, T(0, .5), { x: 3.4, z: -3.4, ry: -.5 }], [T(1), E(1), { ry: -1.4 }]], faces: [[0, 'smile'], [T(1), 'shock']] }),
      preston: st({ x: -3.8, z: -2.6, ry: .9, poses: [[0, 'idle'], [T(1), 'point']], faces: [[0, 'smug']], talk: [[T(1, .3), E(1)]] }) },
    items: { bnote: { k: [[0, hand('wren', 'L', [0, -.35, .2])]], hide: T(1) }, pen: { k: [[0, hand('wren', 'R', [0, -.3, .1])]], hide: T(1) } },
    ov: [L('📓 WREN — WRITING A NAME', 0, E(0)), B('preston', 'Lunch girl! 🫵', T(1, .3), E(1))] },
  // 2 Preston Hale snapped his fingers at her across the cafeteria and said, "Refill, lunch girl. 3 And try not to breathe on it this time." 4 His friends laughed.
  { t0: T(2), t1: E(4), set: 'caf', cam: CAF,
    acts: { preston: SEAT(-5, { poses: [[0, 'sitTalk'], [T(2, .2), 'sitPoint'], [T(3), 'sitGive'], [T(4), 'sitLaugh']], talk: [[T(2, .3), E(3)]], faces: [[0, 'smug'], [T(4), 'laugh']] }),
      pfA: SEAT(-6.8, { poses: [[0, 'sitTalk'], [T(4), 'sitLaugh']], faces: [[0, 'smile'], [T(4), 'laugh']] }), pfB: SEAT(-3.2, { poses: [[0, 'sitHold'], [T(4), 'sitLaugh']], faces: [[0, 'smug'], [T(4), 'laugh']] }),
      wren: WR({ x: -2, poses: [[0, 'idle'], [T(2, .5), 'walk']], move: [[T(2, .5), T(3, .5), { x: -8, z: -4.4, ry: -1.2 }], [T(3, .5), E(4), { x: -2.2, z: .4, ry: -1.4 }]], faces: [[0, 'deadpan']] }), eli: st({ x: 3, z: -4.2, ry: -.3, poses: [[0, 'idle'], [T(4), 'nervous']] }) },
    items: { cup: { k: [[0, [-4.6, 2.75, .6]]] } },
    ov: [L('😏 PRESTON HALE', T(2), T(2, .35)), B('preston', '*snap* 🫰 Refill, lunch girl.', T(2, .3), E(2)), B('preston', 'And try not to BREATHE on it this time. 🙄', T(3), E(3)), L('😂 HIS FRIENDS LAUGHED', T(4), E(4))], sfx: [[T(4), 'laugh']] },
  // 5 Wren didn't flinch. 6 She filled his cup, smiled like he was a weather report, 7 and quietly wrote something in a tiny black notebook she kept in her apron pocket.
  { t0: T(5), t1: E(7), set: 'caf', cam: { p: [-1.2, 7, 11.4], p2: [-1.4, 6.8, 10.6], l: [-3.6, 3.8, 0], fov: 42 },
    acts: { wren: st({ x: -2.2, z: .6, ry: -.8, poses: [[0, 'idle'], [T(6), 'give'], [T(6, .6), 'wave'], [T(7), 'paper']], move: [[T(7), E(7), { ry: -.2 }]], faces: [[0, 'deadpan'], [T(6, .5), 'smile']] }),
      preston: SEAT(-5, { poses: [[0, 'sitHold'], [T(6, .5), 'sitFold']], faces: [[0, 'smug'], [T(7), 'deadpan']] }), pfA: SEAT(-6.8, { poses: [[0, 'sitLaugh']] }) },
    items: { cup: { k: [[0, [-4.6, 2.75, .6]]] }, bnote: { show: T(7), k: [[0, hand('wren', 'L', [0, -.35, .2])]] }, pen: { show: T(7), k: [[0, hand('wren', 'R', [0, -.3, .1])]] } },
    ov: [L('😐 WREN DIDN\'T FLINCH', T(5), E(5)), L('🌤️ SMILED LIKE HE WAS A WEATHER REPORT', T(6), E(6), { size: 70 }), L('📓 A TINY BLACK NOTEBOOK — APRON POCKET', T(7), E(7), { size: 64 })] },
  // 8 Not a complaint. 9 Not a doodle. 10 A name, a time, and one short line.
  { t0: T(8), t1: E(10), set: 'dark', cam: DK,
    acts: { wren: st({ x: -3, z: 0, ry: .3, poses: [[0, 'paper'], [T(10), 'point']], faces: [[0, 'deadpan'], [T(10), 'determined']] }) },
    items: NOTE, ov: [L('❌ NOT A COMPLAINT', T(8), E(8)), L('❌ NOT A DOODLE', T(9), E(9)), CARD(T(10), E(10), [[T(10), '📓 PRESTON HALE'], [T(10, .3), '🕗 8:14 AM'], [T(10, .6), '✏️ "Refill, lunch girl."', { color: '#c0392b' }]], { x: 1300, y: 440, w: 700, size: 46 })] },
  // 11 Then she looked at the next student in line and said, 12 "Who's next?"
  { t0: T(11), t1: E(12), set: 'caf', cam: TALK,
    acts: { wren: WR({ poses: [[0, 'walk'], [T(11, .6), 'idle'], [T(12), 'wave']], move: [[0, T(11, .6), { x: -.4, z: -7.2, ry: .5 }]], x: -3, z: -7.2, ry: 1.5, talk: [[T(12), E(12)]], faces: [[0, 'smile']] }),
      eli: CUS('eli', { poses: [[0, 'idle'], [T(12), 'startled']], faces: [[0, 'smile'], [T(12), 'nervous']] }), lily: st({ x: 5.4, z: -2.6, ry: -1.3, poses: [[0, 'phone']] }) },
    items: NOTE, ov: [B('wren', "Who's next? 🙂", T(12), E(12))] },
  // 13 I remember thinking, 14 who keeps score in a cafeteria? 15 And why did Preston suddenly look like the one being graded?
  { t0: T(13), t1: E(15), set: 'caf', cam: CAF,
    acts: { eli: st({ x: 2, z: -3.4, ry: -.4, poses: [[0, 'thinkHand'], [T(14), 'shrug'], [T(15), 'point']], move: [[T(15), T(15, .3), { ry: -1.2 }]], faces: [[0, 'deadpan'], [T(15), 'shock']] }),
      preston: SEAT(-5, { poses: [[0, 'sitFold'], [T(15), 'sitShiver']], faces: [[0, 'smug'], [T(15), 'nervous']] }), wren: WR({ poses: [[0, 'paper']] }) },
    items: NOTE, ov: [L('🤔 WHO KEEPS SCORE IN A CAFETERIA?', T(13), E(14)), L('📝 ...WHY DID PRESTON LOOK GRADED?', T(15), E(15)), { k: 'txt', text: '📋 F−', t0: T(15, .3), t1: E(15), x: 30, y: 40, size: 110, color: '#d2343b' }] },
  // 16 My name is Eli Mercer, 17 I'm twenty, 18 and my college life ran on scholarship money, 19 cafeteria swipes, 20 and the kind of optimism you develop when your bank account has a negative personality.
  { t0: T(16), t1: E(20), set: 'quad', cam: QD,
    acts: { eli: st({ x: -4, z: 4, ry: .6, poses: [[0, 'walk'], [T(16, .5), 'wave'], [T(17), 'thumbs'], [T(18), 'present'], [T(19), 'holdUp'], [T(20), 'shrug']], move: [[0, T(16, .5), { x: -.5, ry: 0 }]], faces: [[0, 'smile'], [T(20), 'nervous']] }) },
    items: { cardA: { show: T(19), hide: T(20), k: [[0, hand('eli', 'R', [0, -.3, .2])]] } },
    ov: [L('👋 ELI MERCER', T(16), E(16)), L('2️⃣0️⃣', T(17), E(17), { stamp: 1 }), L('🎓 SCHOLARSHIP MONEY', T(18), E(18)), L('💳 CAFETERIA SWIPES', T(19), E(19)), L('🏦 BANK ACCOUNT: −$12.40 😬', T(20), E(20), { color: RED })] },
  // 21 I was a sophomore at Briarwood College on a merit scholarship that covered tuition, 22 which sounded impressive until you added housing, books, laundry, 23 and the fact that I owned exactly one good pair of shoes.
  { t0: T(21), t1: E(23), set: 'dorm', cam: DORM,
    acts: { eli: st({ x: -2, z: .4, ry: .4, poses: [[0, 'present'], [T(22), 'thinkHand'], [T(22, .5), 'books'], [T(23), 'point']], move: [[T(22), T(23), { x: 1.4, ry: -.3 }]], faces: [[0, 'happy'], [T(22), 'worried'], [T(23), 'deadpan']] }) },
    ov: [L('🏫 BRIARWOOD COLLEGE — MERIT SCHOLARSHIP', T(21), E(21), { size: 66 }), CARD(T(22), E(23), [[T(22), '🏠 housing  +$$$'], [T(22, .35), '📚 books  +$$'], [T(22, .7), '🧺 laundry  +$'], [T(23), '👟 shoes: ONE good pair', { color: '#c0392b' }]], { x: 1340, y: 430, w: 700, size: 44 })] },
  // 24 If my grades slipped, 25 the scholarship slipped. 26 If the scholarship slipped, I went home. 27 So I studied like my future was being held hostage by a GPA, 28 because it kind of was.
  { t0: T(24), t1: E(26), set: 'dark', cam: DK,
    acts: { eli: st({ x: -3, z: 0, ry: .3, poses: [[0, 'point'], [T(25), 'startled'], [T(26), 'sad'], [T(26, .5), 'walk']], move: [[T(26, .5), E(26), { x: -6, ry: -1.4 }]], faces: [[0, 'worried'], [T(25), 'shock'], [T(26), 'sad']] }) },
    ov: [L('📉 GRADES SLIP...', T(24), E(24)), L('🎓📉 ...SCHOLARSHIP SLIPS', T(25), E(25)), L('🏠 ...I GO HOME', T(26), E(26), { color: RED })] },
  { t0: T(27), t1: PDUR, set: 'lib', cam: { p: [5.5, 6.8, 1.3], p2: [5.5, 6.6, .6], l: [5.5, 3.9, -7.6], fov: 42 },
    acts: { eli: st({ x: 5.5, z: -7.9, y: 1.1, ry: 0, poses: [[0, 'sitWrite'], [T(27, .5), 'sitCover'], [T(28), 'sitShiver']], faces: [[0, 'determined'], [T(27, .5), 'worried'], [T(28), 'nervous']] }) },
    items: { books: { k: [[0, [6.6, 2.6, -7.1]]] }, book: { k: [[0, [5.2, 2.6, -7.1], { r: [-PI / 2, 0, 0] }]] } },
    ov: [L('🔒 MY FUTURE — HELD HOSTAGE BY A GPA', T(27), E(27), { size: 68 }), L('...BECAUSE IT KIND OF WAS', T(28), PDUR), { k: 'txt', text: 'GPA 3.8 ⛓️', t0: T(27, .3), t1: PDUR, x: 78, y: 40, size: 90, color: '#ffe14d' }] },
];
