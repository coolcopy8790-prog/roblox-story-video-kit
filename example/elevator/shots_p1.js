// LIFT — section 1 (0–29): the jolt, "don't let go", hour zero, why we were there
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
import { LA, LZ, SA, SZ, W, W2, S2, CA, CZ, CSA, CSZ, HANDS, BAT, IC, CLOCK, SAL, SALC } from './lh.js';
const O = 0;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const ZBAG = { portfolio: { k: [[0, hand('zara', 'R', [0, -.3, .3])]] }, tote: { k: [[0, hand('zara', 'L', [0, -.5, .1])]] } };
const LIB = { p: [-3.4, 6.6, -2.2], l: [5.5, 3.8, -6.5], fov: 46 };
export const SHOTS = [
  // 0 The elevator jolted so hard my teeth clicked, 1 the lights died,
  { t0: 0, t1: E(0), set: 'lift', cam: { ...W2, shake: [T(0, .35), E(0)] },
    acts: { arman: LA({ poses: [[0, 'idle'], [T(0, .35), 'stumble']], faces: [[0, 'smile'], [T(0, .35), 'scream']], move: [[T(0, .35), E(0), { x: -2.2, z: .3 }]] }), zara: LZ({ poses: [[0, 'carry'], [T(0, .35), 'startled']], faces: [[0, 'smile'], [T(0, .35), 'shock']], move: [[T(0, .35), E(0), { x: 1.2 }]] }) },
    items: ZBAG, ov: [L('🛗💥 THE ELEVATOR JOLTED', T(0, .35), E(0))], sfx: [[T(0, .35), 'slam']] },
  { t0: T(1), t1: E(1), set: 'liftD', cam: W2,
    acts: { arman: LA({ x: -2.2, z: .3, poses: [[0, 'startled']], faces: [[0, 'scream']] }), zara: LZ({ x: 1.2, poses: [[0, 'startled']], faces: [[0, 'shock']] }) },
    items: ZBAG, ov: [L('💡❌ THE LIGHTS DIED', T(1), E(1)), { k: 'flash', t0: T(1), t1: T(1, .3) }] },
  // 2 and in total darkness a hand grabbed mine and squeezed like I was the last solid thing on Earth.
  { t0: T(2), t1: E(2), set: 'liftD', cam: { p: [0, 4.8, 9.4], p2: [0, 4.6, 8.4], l: [0, 3.4, -.2], fov: 42 },
    acts: { arman: LA({ x: -1.4, z: -.2, ry: .9, poses: [[0, 'startled'], [T(2, .3), 'holdHand']], faces: [[0, 'shock']] }), zara: LZ({ x: 1, z: -.2, ry: -.9, poses: [[0, 'reach'], [T(2, .3), 'holdHand']], move: [[T(2), T(2, .3), { x: .5 }]], faces: [[0, 'scream'], [T(2, .3), 'worried']] }) },
    ov: [L('🖐️ IN TOTAL DARKNESS — A HAND GRABBED MINE', T(2), T(2, .55), { size: 66 }), L('🌍 ...LIKE I WAS THE LAST SOLID THING ON EARTH', T(2, .55), E(2), { size: 60 })], sfx: [[T(2, .3), 'heart']] },
  // 3 Zara whispered, 4 "Don't let go." 5 Not "help." 6 Not "what happened." 7 Just, 8 "Don't let go."
  { t0: T(3), t1: E(8), set: 'liftA', cam: { p: [.6, 4.6, 6.6], p2: [.5, 4.4, 5.8], l: [.4, 4, -.2], fov: 40 },
    acts: { zara: LZ({ x: .7, ry: -.6, poses: [[0, 'holdHand'], [T(5), 'nervous'], [T(8), 'holdHand']], faces: [[0, 'worried'], [T(8), 'sad']], talk: [[T(4), E(4)], [T(8), E(8)]] }), arman: LA({ x: -1.2, ry: .7, poses: [[0, 'holdHand']], faces: [[0, 'shock']] }) },
    ov: [L('🤫 ZARA WHISPERED:', T(3), E(3)), B('zara', "Don't let go.", T(4), E(4)), L('❌ NOT "HELP."', T(5), E(5)), L('❌ NOT "WHAT HAPPENED?"', T(6), E(6)), L('JUST...', T(7), E(7)), B('zara', "...don't let go. 🥺", T(8), E(8))] },
  // 9 I have imagined holding her hand approximately nine thousand times, 10 usually with better lighting and a heroic speech.
  { t0: T(9), t1: E(10), set: 'quad', cam: { p: [0, 5.4, 16], p2: [0, 5.2, 14.4], l: [0, 4.4, 5], fov: 40 },
    acts: { arman: st({ x: -1.6, z: 5, ry: .5, poses: [[0, 'holdHand'], [T(10), 'armsOpen']], faces: [[0, 'kiss'], [T(10), 'determined']], talk: [[T(10), E(10)]] }), zara: st({ x: 1.6, z: 5, ry: -.5, poses: [[0, 'holdHand'], [T(10), 'clap']], faces: [[0, 'happy']] }) },
    ov: [{ k: 'counter', t0: T(9), t1: E(9), a: 1, b: 9000, fmt: '💭 IMAGINED: {n} TIMES', x: 50, y: 14, size: 76, exp: 1 }, L('✨ BETTER LIGHTING + A HEROIC SPEECH', T(10), E(10)), { k: 'spark', who: 'arman', t0: T(10), t1: E(10) }, { k: 'hearts', who: 'zara', t0: T(9), t1: E(9) }] },
  // 11 Reality gave me a metal box, a dying emergency bulb, 12 and a voice on the intercom saying, 13 "Please remain calm, 14 this may take a while." 15 A while. 16 That was hour zero.
  { t0: T(11), t1: E(11), set: 'liftA', cam: W,
    acts: { arman: LA({ x: -1.2, ry: .7, poses: [[0, 'holdHand'], [T(11, .5), 'lookUp']], faces: [[0, 'deadpan']] }), zara: LZ({ x: .9, ry: -.7, poses: [[0, 'holdHand'], [T(11, .5), 'lookUp']], faces: [[0, 'worried']] }) },
    ov: [L('📦 REALITY: A METAL BOX...', T(11), T(11, .5)), L('💡🟠 ...AND A DYING EMERGENCY BULB', T(11, .5), E(11))] },
  { t0: T(12), t1: E(16), set: 'liftA', cam: { p: [2.6, 5, 7.6], p2: [2.4, 4.8, 6.8], l: [2.4, 4.6, -1.4], fov: 44 },
    acts: { arman: LA({ x: -1.2, ry: 1.1, poses: [[0, 'idle'], [T(15), 'shrug']], faces: [[0, 'worried'], [T(15), 'deadpan']] }), zara: LZ({ x: 1.4, ry: 1.2, poses: [[0, 'lookUp'], [T(14), 'coverFace']], faces: [[0, 'worried'], [T(14), 'sad']] }) },
    ov: [L('📢 A VOICE ON THE INTERCOM:', T(12), E(12)), IC('"Please remain calm..."', T(13), E(13)), IC('"...this may take a while."', T(14), E(14)), L('⏳ A WHILE.', T(15), E(15), { stamp: 1 }), L('🕘 HOUR ZERO', T(16), E(16), { color: GOLD })], sfx: [[T(12), 'tick']] },
  // 17 By hour eleven, our phone would be dead, 18 the rescue would still be a rumor, 19 and Zara would ask me the one question I had spent two years running from: 20 why did you never confess?
  { t0: T(17), t1: E(18), set: 'liftA', cam: S2,
    acts: { arman: SA({ poses: [[0, 'sit'], [T(18), 'sitSad']], faces: [[0, 'sad']] }), zara: SZ({ poses: [[0, 'sitHold']], faces: [[0, 'sad']] }) },
    items: { phone: { k: [[0, hand('zara', 'R', [0, -.3, .2])]] } },
    ov: [CLOCK('HOUR 11', T(17), E(18)), L('📱💀 OUR PHONES — DEAD', T(17), E(17)), L('🚒❓ THE RESCUE — STILL A RUMOR', T(18), E(18)), BAT(T(17), E(18), 0, 0)] },
  { t0: T(19), t1: E(20), set: 'liftA', cam: { p: [.8, 3.4, 5.4], p2: [.9, 3.3, 4.8], l: [1.25, 2.6, -2.6], fov: 40 },
    acts: { zara: SZ({ ry: -.6, poses: [[0, 'sitTalk']], faces: [[0, 'determined']], talk: [[T(20), E(20)]] }), arman: SA({ ry: .6, poses: [[0, 'sitShiver']], faces: [[0, 'shock']] }) },
    ov: [L('🏃 THE QUESTION I RAN FROM FOR 2 YEARS:', T(19), E(19), { size: 70 }), B('zara', 'Why did you never CONFESS? 💌', T(20), E(20))], sfx: [[T(20), 'sting']] },
  // 21 Let me explain how two completely normal people end up trapped between the third and fourth floor of the university library at 9:47 on a Friday night.
  { t0: T(21), t1: E(21), set: 'lobby', cam: { p: [0, 6.4, -.6], p2: [0, 6.2, -1.4], l: [0, 4, -9], fov: 50 },
    acts: { arman: st({ x: -1.4, z: -10.4, ry: 0, poses: [[0, 'walk']], move: [[T(21), E(21), { z: -7 }]] }), zara: st({ x: 1.6, z: -10.6, ry: 0, poses: [[0, 'walkCarry']], move: [[T(21), E(21), { z: -7.2 }]] }) },
    items: ZBAG,
    ov: [L('🏛️ THE UNIVERSITY LIBRARY', T(21), T(21, .4)), L('🛗 BETWEEN FLOOR 3 AND 4', T(21, .4), T(21, .7)), L('🕘 9:47 PM — FRIDAY NIGHT', T(21, .7), E(21))] },
  // 22 Zara had stayed late finishing a design portfolio. 23 I had stayed late because I am an idiot with a library card and a crush.
  { t0: T(22), t1: E(22), set: 'lib', cam: LIB,
    acts: { zara: st({ x: 5.5, z: -8.5, y: 1.1, ry: 0, poses: [[0, 'sitWrite'], [T(22, .5), 'sitReach']], faces: [[0, 'determined']] }) },
    items: { portfolio: { k: [[0, [5.5, 2.6, -7], { r: [-PI / 2, 0, 0] }]] }, pen: { k: [[0, hand('zara', 'R', [0, -.3, .1])]] } },
    ov: [L('🎨 ZARA — FINISHING A DESIGN PORTFOLIO', T(22), E(22), { size: 70 })] },
  { t0: T(23), t1: E(23), set: 'lib', cam: { p: [-3, 6.6, -10.4], l: [4, 3.8, -6], fov: 46 },
    acts: { arman: st({ x: 1, z: -6, ry: PI / 2, poses: [[0, 'walk'], [T(23, .5), 'holdUp']], move: [[T(23), T(23, .5), { x: 3 }]], faces: [[0, 'happy'], [T(23, .5), 'kiss']] }), zara: st({ x: 5.5, z: -8.5, y: 1.1, ry: -.3, poses: [[0, 'sitWrite']] }) },
    items: { card: { k: [[0, hand('arman', 'R', [0, -.2, .2])]] } },
    ov: [L('🤓 ME: AN IDIOT WITH A LIBRARY CARD...', T(23), T(23, .5)), L('💘 ...AND A CRUSH', T(23, .5), E(23))] },
  // 24 My official reason was a group presentation. 25 My actual reason was that Zara said, 26 "I might need someone to look at these layouts," 27 and my brain heard a wedding invitation. 28 For two years, 29 that was our whole relationship.
  { t0: T(24), t1: E(24), set: 'lib', cam: LIB,
    acts: { arman: st({ x: 5.5, z: -4.5, y: 1.1, ry: PI, poses: [[0, 'sitPresent']], faces: [[0, 'smug']] }), zara: st({ x: 5.5, z: -8.5, y: 1.1, ry: 0, poses: [[0, 'sitWrite']] }) },
    ov: [L('📋 OFFICIAL REASON: A GROUP PRESENTATION', T(24), E(24), { size: 70 })] },
  { t0: T(25), t1: E(27), set: 'lib', cam: { p: [-3, 6.6, -10.4], p2: [-2.6, 6.4, -10], l: [5.5, 3.8, -6.5], fov: 44 },
    acts: { zara: st({ x: 5.5, z: -8.5, y: 1.1, ry: 0, poses: [[0, 'sitWrite'], [T(26), 'sitPresent']], faces: [[0, 'smile']], talk: [[T(26), E(26)]] }), arman: st({ x: 5.5, z: -4.5, y: 1.1, ry: PI, poses: [[0, 'sit'], [T(27), 'sitShiver']], faces: [[0, 'smile'], [T(27), 'kiss']] }) },
    items: { portfolio: { k: [[0, [5.5, 2.6, -7], { r: [-PI / 2, 0, 0] }]] } },
    ov: [L('💭 ACTUAL REASON — ZARA SAID:', T(25), E(25)), B('zara', 'I might need someone to look at these layouts...', T(26), E(26)), CARD(T(27), E(27), [[T(27), '💍 You are invited... 💒']], { title: '🧠 WHAT MY BRAIN HEARD', x: 960, y: 460, w: 700, size: 60, align: 'center' }), { k: 'hearts', who: 'arman', t0: T(27), t1: E(27) }] },
  { t0: T(28), t1: E(29), set: 'quad', cam: { p: [0, 5.6, 17], p2: [0, 5.4, 15.4], l: [0, 4.2, 4], fov: 42 },
    acts: { zara: st({ x: -6, z: 4, ry: PI / 2, poses: [[0, 'walkCarry']], move: [[T(28), E(29), { x: 1.4 }]], faces: [[0, 'smile']] }), arman: st({ x: -8, z: 5.4, ry: PI / 2, poses: [[0, 'walk']], move: [[T(28), E(29), { x: -.8 }]], faces: [[0, 'kiss']] }) },
    items: ZBAG,
    ov: [L('📅 FOR TWO YEARS...', T(28), E(28)), L('...THAT WAS OUR WHOLE RELATIONSHIP', T(29), E(29))] },
];
