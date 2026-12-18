// LIFT — section 3 (60–95): into the elevator, the drop, amber light, Mr. Salim, "thirty minutes", Kabir calls
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
import { LA, LZ, SA, SZ, W, W2, S2, CA, CZ, CSA, CSZ, HANDS, BAT, IC, CLOCK, SAL, SALC } from './lh.js';
const O = 60;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const AB = { portfolio: { k: [[0, hand('arman', 'R', [0, -.3, .3])]] }, tote: { k: [[0, hand('zara', 'L', [0, -.5, .1])]] } };
const ABF = { portfolio: { k: [[0, [-2.8, .6, -2.8], { r: [0, .3, 1.4] }]] }, tote: { k: [[0, [2.9, .5, -2.6]]] } };
const HOLD = { x: -1.1, ry: .8, poses: [[0, 'holdHand']] }, HOLDZ = { x: .9, ry: -.8, poses: [[0, 'holdHand']] };
const MIC = { mic: { k: [[0, hand('salim', 'R', [0, -.3, .15])]] } };
export const SHOTS = [
  // 60 We stepped into the elevator. 61 The doors closed.
  { t0: T(60), t1: E(61), set: 'lift', cam: { p: [0, 5.6, 16], p2: [0, 5.2, 11.6], l: [0, 3.8, -1], fov: 44 },
    acts: { arman: LA({ z: 4, ry: PI, poses: [[0, 'walk'], [T(60, .7), 'idle']], move: [[T(60), T(60, .7), { z: -.2, ry: .45 }]] }), zara: LZ({ z: 4.4, ry: PI, poses: [[0, 'walk'], [T(60, .7), 'idle']], move: [[T(60), T(60, .7), { z: -.2, ry: -.45 }]], faces: [[0, 'happy']] }) },
    items: AB, ov: [L('🛗 WE STEPPED INTO THE ELEVATOR', T(60), E(60)), L('🚪 THE DOORS CLOSED', T(61), E(61))], sfx: [[T(61), 'door']] },
  // 62 The elevator rose, sighed, dropped two inches, 63 and stopped with a metallic clunk that sounded expensive.
  { t0: T(62), t1: E(63), set: 'lift', cam: { ...W2, shake: [T(62, .6), E(63)] },
    acts: { arman: LA({ poses: [[0, 'idle'], [T(62, .6), 'startled']], faces: [[0, 'smile'], [T(62, .6), 'shock']], move: [[T(62, .6), T(62, .8), { y: -.3 }], [T(62, .8), E(62), { y: 0 }]] }), zara: LZ({ poses: [[0, 'idle'], [T(62, .6), 'startled']], faces: [[0, 'smile'], [T(62, .6), 'shock']], move: [[T(62, .6), T(62, .8), { y: -.3 }], [T(62, .8), E(62), { y: 0 }]] }) },
    items: AB, ov: [L('⬆️ ROSE... 😮‍💨 SIGHED... ⬇️ DROPPED 2 INCHES', T(62), E(62), { size: 66 }), L('💸 CLUNK. (EXPENSIVE-SOUNDING)', T(63), E(63))], sfx: [[T(62, .6), 'thump'], [T(63), 'slam']] },
  // 64 The lights flickered once. 65 Twice. 66 Then darkness.
  { t0: T(64), t1: T(64, .5), set: 'liftD', cam: W2, acts: { arman: LA({ poses: [[0, 'lookUp']], faces: [[0, 'shock']] }), zara: LZ({ poses: [[0, 'lookUp']], faces: [[0, 'shock']] }) }, items: AB, ov: [L('💡 FLICKER... ONCE', T(64), E(64))] },
  { t0: T(64, .5), t1: T(65), set: 'lift', cam: W2, acts: { arman: LA({ poses: [[0, 'lookUp']], faces: [[0, 'shock']] }), zara: LZ({ poses: [[0, 'lookUp']], faces: [[0, 'shock']] }) }, items: AB, ov: [L('💡 FLICKER... ONCE', T(64), E(64))] },
  { t0: T(65), t1: T(65, .5), set: 'liftD', cam: W2, acts: { arman: LA({ poses: [[0, 'lookUp']], faces: [[0, 'shock']] }), zara: LZ({ poses: [[0, 'lookUp']], faces: [[0, 'shock']] }) }, items: AB, ov: [L('💡 TWICE...', T(65), E(65))] },
  { t0: T(65, .5), t1: T(66), set: 'lift', cam: W2, acts: { arman: LA({ poses: [[0, 'lookUp']], faces: [[0, 'shock']] }), zara: LZ({ poses: [[0, 'lookUp']], faces: [[0, 'shock']] }) }, items: AB, ov: [L('💡 TWICE...', T(65), E(65))] },
  { t0: T(66), t1: E(66), set: 'liftD', cam: W2, acts: { arman: LA({ poses: [[0, 'startled']], faces: [[0, 'scream']] }), zara: LZ({ poses: [[0, 'startled']], faces: [[0, 'scream']] }) }, items: AB, ov: [L('⬛ THEN — DARKNESS.', T(66), E(66), { stamp: 1 })] },
  // 67 The emergency light came on, weak and amber, 68 turning everything the color of old tea.
  { t0: T(67), t1: E(68), set: 'liftA', cam: { p: [0, 5.8, 12], p2: [0, 5.4, 10.6], l: [0, 4.6, -1], fov: 46 },
    acts: { arman: LA({ poses: [[0, 'lookUp'], [T(68), 'idle']], faces: [[0, 'worried']] }), zara: LZ({ poses: [[0, 'lookUp'], [T(68), 'nervous']], faces: [[0, 'worried']] }) },
    items: AB, ov: [L('🟠 THE EMERGENCY LIGHT — WEAK AND AMBER', T(67), E(67), { size: 72 }), L('🍵 ...THE COLOR OF OLD TEA', T(68), E(68))] },
  // 69 Zara's hand found mine in the dark before either of us said a word. 70 "Don't let go," she said. 71 I said, 72 "Wasn't planning to," 73 which was brave for a man whose heart was doing parkour.
  { t0: T(69), t1: E(69), set: 'liftA', cam: HANDS,
    acts: { arman: LA({ ...HOLD, poses: [[0, 'idle'], [T(69, .5), 'holdHand']] }), zara: LZ({ ...HOLDZ, poses: [[0, 'reach'], [T(69, .5), 'holdHand']], move: [[T(69), T(69, .5), { x: .9 }]] }) },
    ov: [L('🤝 HER HAND FOUND MINE — BEFORE A SINGLE WORD', T(69), E(69), { size: 62 })], sfx: [[T(69, .5), 'heart']] },
  { t0: T(70), t1: E(73), set: 'liftA', cam: { p: [0, 5, 7.4], p2: [0, 4.8, 6.6], l: [0, 4.2, -.2], fov: 42 },
    acts: { zara: LZ({ ...HOLDZ, faces: [[0, 'worried']], talk: [[T(70), E(70)]] }), arman: LA({ ...HOLD, poses: [[0, 'holdHand'], [T(73), 'dance']], faces: [[0, 'shock'], [T(72), 'smug'], [T(73), 'nervous']], talk: [[T(72), E(72)]] }) },
    ov: [B('zara', "Don't let go.", T(70), E(70)), B('arman', "Wasn't planning to. 😎", T(71), E(72)), L('🫀🤸 MY HEART — DOING PARKOUR', T(73), E(73)), { k: 'hearts', who: 'arman', t0: T(73), t1: E(73) }], sfx: [[T(73), 'heart']] },
  // 74 Then the intercom crackled. 75 "This is Mr. Salim from maintenance. 76 Is anyone inside?"
  { t0: T(74), t1: E(74), set: 'liftA', cam: { p: [1.6, 5.4, 6], l: [4.9, 5, -1.6], fov: 40 },
    acts: { arman: LA({ ...HOLD, ry: 1.4, poses: [[0, 'startled']] }), zara: LZ({ ...HOLDZ, ry: 1.2, poses: [[0, 'startled']] }) },
    ov: [L('📢 THE INTERCOM CRACKLED...', T(74), E(74)), { k: 'ring', pt: [4.9, 5.3, -1.6], r: 90, t0: T(74), t1: E(74) }], sfx: [[T(74), 'crack']] },
  { t0: T(75), t1: E(76), set: 'pipe', cam: SALC,
    acts: { salim: SAL({ poses: [[0, 'mic'], [T(76), 'phoneEarTalk']], talk: [[T(75), E(76)]] }) },
    items: MIC, ov: [B('salim', 'This is Mr. Salim from maintenance. 🔧', T(75), E(75)), B('salim', 'Is anyone inside?', T(76), E(76))] },
  // 77 I said, "Two people, one portfolio, 78 and a rapidly developing fear of small spaces."
  { t0: T(77), t1: E(78), set: 'liftA', cam: CSA,
    acts: { arman: LA({ ...HOLD, ry: 1, poses: [[0, 'holdUp'], [T(78), 'nervous']], faces: [[0, 'smile'], [T(78), 'worried']], talk: [[T(77), E(78)]] }), zara: LZ({ ...HOLDZ }) },
    items: { portfolio: { k: [[0, hand('arman', 'R', [0, -.3, .3])]] } },
    ov: [B('arman', 'Two people... one portfolio... 🗂️', T(77), E(77)), B('arman', '...and a rapidly developing fear of small spaces. 😰', T(78), E(78))] },
  // 79 Mr. Salim said the rescue team was on the way. 80 "Twenty minutes," he said. 81 "Maybe thirty."
  { t0: T(79), t1: E(81), set: 'pipe', cam: SALC,
    acts: { salim: SAL({ poses: [[0, 'mic'], [T(80), 'present'], [T(81), 'shrug']], faces: [[0, 'smile']], talk: [[T(79), E(81)]] }) },
    items: MIC, ov: [L('🚒 THE RESCUE TEAM IS ON THE WAY', T(79), E(79)), B('salim', 'Twenty minutes.', T(80), E(80)), B('salim', '...maybe thirty. 🤷', T(81), E(81))] },
  // 82 Zara squeezed my hand. 83 "See? 84 Thirty minutes. 85 Easy." 86 I nodded like thirty minutes was nothing.
  { t0: T(82), t1: E(86), set: 'liftA', cam: { p: [0, 5, 7.6], p2: [0, 4.8, 6.8], l: [0, 4.2, -.2], fov: 42 },
    acts: { zara: LZ({ ...HOLDZ, poses: [[0, 'holdHand'], [T(83), 'thumbs']], faces: [[0, 'happy']], talk: [[T(83), E(85)]] }), arman: LA({ ...HOLD, poses: [[0, 'holdHand'], [T(86), 'nod']], faces: [[0, 'shock'], [T(86), 'nervous']] }) },
    ov: [L('🤏 SHE SQUEEZED MY HAND', T(82), E(82)), B('zara', 'See? Thirty minutes. EASY. 😊', T(83), E(85)), L('😅 I NODDED — LIKE IT WAS NOTHING', T(86), E(86))] },
  // 87 Thirty minutes in an elevator with my crush? 88 That was either a gift or a trap.
  { t0: T(87), t1: E(88), set: 'liftA', cam: CSA,
    acts: { arman: LA({ ...HOLD, ry: .2, poses: [[0, 'holdHand'], [T(88), 'thinkHand']], faces: [[0, 'kiss'], [T(88), 'worried']] }), zara: LZ({ ...HOLDZ }) },
    ov: [L('⏱️ 30 MINUTES — WITH MY CRUSH?!', T(87), E(87)), L('🎁 A GIFT... OR 🪤 A TRAP?', T(88), E(88))] },
  // 89 Minute ten, Mr. Salim returned. 90 "Small update. 91 The team is stuck in traffic because of the rain. 92 One hour."
  { t0: T(89), t1: E(92), set: 'pipe', cam: SALC,
    acts: { salim: SAL({ poses: [[0, 'mic'], [T(91), 'scratch'], [T(92), 'shrug']], faces: [[0, 'nervous']], talk: [[T(90), E(92)]] }) },
    items: MIC, ov: [CLOCK('MINUTE 10', T(89), E(92)), B('salim', 'Small update...', T(90), E(90)), B('salim', 'The team is stuck in traffic. 🌧️🚗', T(91), E(91)), B('salim', 'ONE HOUR.', T(92), E(92))] },
  // 93 Minute twenty-five, 94 Kabir called. 95 My best friend Kabir has a gift for arriving at the worst moment with maximum confidence.
  { t0: T(93), t1: E(94), set: 'liftA', cam: S2,
    acts: { arman: SA({ poses: [[0, 'sit'], [T(94), 'sitHold']], faces: [[0, 'deadpan'], [T(94), 'shock']] }), zara: SZ({ poses: [[0, 'sitHold']], faces: [[0, 'smile']] }) },
    items: { phone2: { show: T(94), k: [[0, hand('arman', 'R', [0, -.3, .2])]] }, ...ABF },
    ov: [CLOCK('MINUTE 25', T(93), E(94)), L('📱 KABIR CALLED', T(94), E(94))], sfx: [[T(94), 'ding']] },
  { t0: T(95), t1: E(95), set: 'lobby', cam: { p: [0, 6.6, 1], p2: [0, 6.4, .2], l: [0, 4.2, -9], fov: 44 },
    acts: { kabir: st({ x: 0, z: -9, ry: 0, poses: [[0, 'phoneEarTalk'], [T(95, .5), 'cool']], faces: [[0, 'happy'], [T(95, .5), 'smug']] }) },
    items: { phone2: { k: [[0, hand('kabir', 'R', [0, -.3, .2])]] } },
    ov: [L('👦🏽 MY BEST FRIEND — KABIR', T(95), T(95, .4)), L('😎 WORST MOMENT · MAXIMUM CONFIDENCE', T(95, .4), E(95))] },
];
