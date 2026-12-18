// LIFT — section 2 (30–59): secret codes, the museum of almost-confessions, library closing night
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
import { LA, LZ, SA, SZ, W, W2, S2, CA, CZ, BAT, IC, CLOCK } from './lh.js';
const O = 30;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const Q2 = { p: [0, 5.6, 15], p2: [0, 5.4, 13.6], l: [0, 4.4, 5], fov: 40 };
const MUS = (a, b, n) => CARD(a, b, [[a, '🌳 Exhibit A: complimented a tree'], ...(n > 1 ? [[a, '🧁 Exhibit B: the cupcake card']] : []), ...(n > 2 ? [[a, '🚪 Exhibit C: door-handle history']] : [])], { title: '🏛️ MUSEUM OF ALMOST-CONFESSIONS', x: 1350, y: 420, w: 820, size: 42 });
const ZBAG = { portfolio: { k: [[0, hand('zara', 'R', [0, -.3, .3])]] }, tote: { k: [[0, hand('zara', 'L', [0, -.5, .1])]] } };
const LOBBY = { p: [0, 7, 1.4], p2: [0, 6.8, .6], l: [0, 4, -9], fov: 50 };
export const SHOTS = [
  // 30 She would say something normal. 31 I would hear a secret code. 32 Then I would almost confess, 33 panic, 34 and turn it into a joke about fonts.
  { t0: T(30), t1: E(31), set: 'quad', cam: Q2,
    acts: { zara: st({ x: -1.6, z: 5, ry: .5, poses: [[0, 'talk'], [T(31), 'wave']], faces: [[0, 'smile']], talk: [[T(30), E(30)]] }), arman: st({ x: 1.6, z: 5, ry: -.5, poses: [[0, 'idle'], [T(31), 'thinkHand']], faces: [[0, 'smile'], [T(31), 'shock']] }) },
    ov: [B('zara', 'Nice weather today! ☀️', T(30), E(30)), CARD(T(31), E(31), [[T(31), '🔐 "...she LOVES me?!"']], { title: '🕵️ DECODED', x: 1350, y: 420, w: 600, size: 52 })] },
  { t0: T(32), t1: E(34), set: 'quad', cam: Q2,
    acts: { zara: st({ x: -1.6, z: 5, ry: .5, poses: [[0, 'idle'], [T(34), 'laugh']], faces: [[0, 'smile'], [T(34), 'laugh']] }), arman: st({ x: 1.6, z: 5, ry: -.5, poses: [[0, 'armsOpen'], [T(33), 'grabFace'], [T(34), 'present']], faces: [[0, 'determined'], [T(33), 'scream'], [T(34), 'nervous']], talk: [[T(32), T(32, .6)], [T(34), E(34)]] }) },
    ov: [B('arman', 'Zara, I... I really...', T(32), E(32)), L('😱 PANIC', T(33), E(33), { stamp: 1, color: RED }), B('arman', '...really like... COMIC SANS! 😅', T(34), E(34))] },
  // 35 The almost-confessions deserve their own museum. 36 Freshman year, I tried to tell her during a campus tour and instead complimented a tree for a full minute.
  { t0: T(35), t1: E(35), set: 'dark', cam: { p: [-2, 4.6, 11], l: [-2, 3.8, 0], fov: 40 },
    acts: { arman: st({ x: -3, z: 0, ry: .3, poses: [[0, 'present']], faces: [[0, 'deadpan']] }) },
    ov: [MUS(T(35), E(35), 3), L('🏛️ THEY DESERVE THEIR OWN MUSEUM', T(35), E(35))] },
  { t0: T(36), t1: E(36), set: 'quad', filter: FB, cam: { p: [2, 6, 21], p2: [2.6, 5.8, 19.6], l: [5.4, 4, 8.6], fov: 42 },
    acts: { arman: st({ x: 5.4, z: 9.6, ry: .9, poses: [[0, 'walk'], [T(36, .3), 'present'], [T(36, .6), 'armsOpen']], move: [[T(36), T(36, .3), { x: 6.4 }]], faces: [[0, 'nervous'], [T(36, .3), 'happy']], talk: [[T(36, .3), E(36)]] }), zara: st({ x: 3, z: 9, ry: .4, poses: [[0, 'idle'], [T(36, .6), 'cross']], faces: [[0, 'smile'], [T(36, .6), 'deadpan']] }), lily: st({ x: 1, z: 7, ry: .6, poses: [[0, 'wave']] }) },
    ov: [L('🎓 FRESHMAN YEAR — THE CAMPUS TOUR', T(36), T(36, .3)), B('arman', 'What a... magnificent TREE. 🌳', T(36, .3), E(36)), { k: 'counter', t0: T(36, .3), t1: E(36), a: 1, b: 60, fmt: '⏱️ {n} SECONDS', x: 50, y: 86, size: 60 }] },
  // 37 Sophomore year, I wrote her a birthday card that said, 38 "You make ordinary days feel less ordinary," read it back, 39 felt my soul leave my body, 40 and replaced it with a card that said, 41 "Have a great day!" 42 with a cartoon cupcake.
  { t0: T(37), t1: E(39), set: 'dorm', filter: FB, cam: { p: [1.2, 5.6, 9], p2: [1, 5.4, 8], l: [1.6, 4.2, 0], fov: 40 },
    acts: { arman: st({ x: 1.6, z: 0, ry: -.2, poses: [[0, 'paper'], [T(38, .6), 'holdUp'], [T(39), 'grabFace']], faces: [[0, 'determined'], [T(38), 'kiss'], [T(39), 'scream']] }) },
    items: { cardA: { k: [[0, hand('arman', 'R', [-.3, -.1, .35])]] } },
    ov: [L('🎂 SOPHOMORE YEAR — A BIRTHDAY CARD', T(37), E(37)), CARD(T(38), E(38), [[T(38), 'You make ordinary days'], [T(38, .3), 'feel less ordinary. 💛']], { x: 1300, y: 420, w: 640, size: 52 }), L('👻 ...MY SOUL LEFT MY BODY', T(39), E(39)), { k: 'txt', text: '👻', t0: T(39), t1: E(39), x: 56, y: 30, size: 140 }] },
  { t0: T(40), t1: E(42), set: 'dorm', filter: FB, cam: { p: [1.2, 5.4, 8], l: [1.6, 4.2, 0], fov: 40 },
    acts: { arman: st({ x: 1.6, z: 0, ry: -.2, poses: [[0, 'tear'], [T(41), 'holdUp'], [T(42), 'thumbs']], faces: [[0, 'nervous'], [T(41), 'smile']] }) },
    items: { cardA: { k: [[0, hand('arman', 'L', [0, -.2, .3])]], hide: T(41) }, cardB: { show: T(41), k: [[0, hand('arman', 'R', [-.3, -.1, .35])]] } },
    ov: [L('🔄 REPLACED IT WITH...', T(40), E(40)), CARD(T(41), E(42), [[T(41), 'Have a great day! 🎉'], [T(42), '        🧁', { size: 80 }]], { x: 1300, y: 420, w: 560, size: 54, align: 'center' })], sfx: [[T(40), 'paper']] },
  // 43 Last semester, we got locked out of a classroom together for eleven minutes and I spent all eleven discussing the fascinating history of door handles.
  { t0: T(43), t1: E(43), set: 'lecture', board: 'door', filter: FB, cam: { p: [0, 6, 6], p2: [0, 5.8, 5], l: [0, 4.2, -5], fov: 44 },
    acts: { arman: st({ x: 1.6, z: -5.4, ry: -.5, poses: [[0, 'present'], [T(43, .35), 'armsOpen'], [T(43, .7), 'point']], faces: [[0, 'happy']], talk: [[T(43), E(43)]] }), zara: st({ x: -1.8, z: -5.6, ry: .5, poses: [[0, 'idle'], [T(43, .5), 'nod']], faces: [[0, 'smile'], [T(43, .7), 'deadpan']] }) },
    ov: [L('🔒 LOCKED OUT TOGETHER — 11 MINUTES', T(43), T(43, .4)), CARD(T(43, .4), E(43), [[T(43, .4), '🚪 1st: the knob (1803)'], [T(43, .6), '🚪 2nd: the LEVER handle!'], [T(43, .8), '🚪 3rd: push bars...']], { title: '📚 THE HISTORY OF DOOR HANDLES', x: 1340, y: 430, w: 760, size: 44 })] },
  // 44 Zara listened politely. 45 Zara always listened politely. 46 That was the problem. 47 She was kind to everyone, so I could never tell if I was special or just another person she was being nice to between classes.
  { t0: T(44), t1: E(46), set: 'lecture', board: 'door', filter: FB, cam: { p: [-1.6, 5.4, 1], l: [-1.8, 4.4, -5.6], fov: 40 },
    acts: { zara: st({ x: -1.8, z: -5.6, ry: .3, poses: [[0, 'nod'], [T(46), 'idle']], faces: [[0, 'smile']] }) },
    ov: [L('🙂 ZARA LISTENED POLITELY', T(44), E(44)), L('🙂 ZARA ALWAYS LISTENED POLITELY', T(45), E(45)), L('⚠️ THAT WAS THE PROBLEM', T(46), E(46), { color: RED })] },
  { t0: T(47), t1: E(47), set: 'quad', cam: { p: [0, 6, 18], p2: [0, 5.8, 16.6], l: [0, 4, 4], fov: 44 },
    acts: { zara: st({ x: -6, z: 4, ry: PI / 2, poses: [[0, 'walk'], [T(47, .2), 'wave'], [T(47, .45), 'walk'], [T(47, .6), 'wave']], move: [[T(47), E(47), { x: 5 }]], faces: [[0, 'happy']] }), lily: st({ x: -3, z: 1.6, ry: .3, poses: [[0, 'wave']] }), ben: st({ x: 2, z: 1.6, ry: -.2, poses: [[0, 'wave']] }), ava: st({ x: 6, z: 2, ry: -.4, poses: [[0, 'wave']] }), arman: st({ x: 8.4, z: 6, ry: -1.4, poses: [[0, 'thinkHand']], faces: [[0, 'worried']] }) },
    ov: [L('😊 KIND TO EVERYONE...', T(47), T(47, .5)), L('❓ AM I SPECIAL — OR JUST "NICE"?', T(47, .5), E(47)), QM('arman', T(47, .5), E(47))] },
  // 48 That night, 49 the library was closing. 50 Rain was hammering the windows, 51 the guard was jingling his keys like a final boss,
  { t0: T(48), t1: E(50), set: 'lobby', cam: LOBBY,
    acts: { guard: st({ x: 3, z: -9, ry: -.4, poses: [[0, 'idle']], faces: [[0, 'deadpan']] }) },
    items: { keys: { k: [[0, hand('guard', 'R', [0, -.3, .2])]] } },
    ov: [L('🌙 THAT NIGHT...', T(48), E(48)), L('🏛️ THE LIBRARY WAS CLOSING', T(49), E(49)), { k: 'rain', t0: T(50), t1: E(50) }, L('🌧️ RAIN HAMMERING THE WINDOWS', T(50), E(50))], sfx: [[T(50), 'rain']] },
  { t0: T(51), t1: E(51), set: 'lobby', cam: { p: [2, 6.4, .6], p2: [2.2, 6.2, -.2], l: [3, 4.4, -9], fov: 42 },
    acts: { guard: st({ x: 3, z: -9, ry: 0, poses: [[0, 'wave'], [T(51, .5), 'cross']], faces: [[0, 'smug']] }) },
    items: { keys: { k: [[0, hand('guard', 'R', [0, -.3, .2])]] } },
    ov: [L('🔑 THE GUARD — JINGLING HIS KEYS', T(51), T(51, .5)), L('👹 ...LIKE A FINAL BOSS', T(51, .5), E(51), { color: RED })], sfx: [[T(51), 'ching']] },
  // 52 and Zara was trying to carry a portfolio, 53 a tote bag, 54 a water bottle, 55 and what looked like the entire stationery aisle.
  { t0: T(52), t1: E(55), set: 'lobby', cam: { p: [-.6, 6.4, .6], p2: [-.6, 6.2, -.2], l: [-1, 4, -9], fov: 42 },
    acts: { zara: st({ x: -1, z: -9, ry: 0, poses: [[0, 'carry'], [T(54), 'stumble'], [T(55), 'carry']], faces: [[0, 'determined'], [T(54), 'worried']] }) },
    items: { portfolio: { k: [[0, hand('zara', 'R', [0, -.3, .3])]] }, tote: { show: T(53), k: [[0, hand('zara', 'L', [0, -.5, .1])]] }, water: { show: T(54), k: [[0, hand('zara', 'L', [.2, .1, .35])]] }, pencil: { show: T(55), k: [[0, hand('zara', 'R', [.2, .3, .35]), { r: [0, 0, .6] }]] }, pen2: { show: T(55), k: [[0, hand('zara', 'R', [-.1, .4, .35]), { r: [0, 0, -.5] }]] } },
    ov: [L('🗂️ A PORTFOLIO', T(52), E(52)), L('👜 A TOTE BAG', T(53), E(53)), L('💧 A WATER BOTTLE', T(54), E(54)), L('✏️🖍️📏 ...THE ENTIRE STATIONERY AISLE', T(55), E(55))] },
  // 56 I offered to help. 57 She said, 58 "You're a lifesaver." 59 I said, "I try," in the voice of a man who had absolutely rehearsed being casual.
  { t0: T(56), t1: E(59), set: 'lobby', cam: { p: [0, 6.6, 1], p2: [0, 6.4, .2], l: [0, 4.2, -9], fov: 44 },
    acts: { zara: st({ x: -1.4, z: -9, ry: .4, poses: [[0, 'carry'], [T(57), 'give'], [T(58), 'laugh']], faces: [[0, 'worried'], [T(57), 'happy']], talk: [[T(58), E(58)]] }), arman: st({ x: 3, z: -8.4, ry: -1, poses: [[0, 'walk'], [T(56, .5), 'reach'], [T(59), 'cool']], move: [[T(56), T(56, .5), { x: 1.6, z: -8.8 }]], faces: [[0, 'smile'], [T(59), 'smug']], talk: [[T(56), E(56)], [T(59), E(59)]] }) },
    items: { portfolio: { k: [[0, hand('zara', 'R', [0, -.3, .3])], [T(57, .5), hand('arman', 'R', [0, -.3, .3])]] }, tote: { k: [[0, hand('zara', 'L', [0, -.5, .1])]] } },
    ov: [B('arman', 'Need a hand? 🙋', T(56), E(56)), B('zara', "You're a LIFESAVER! 😊", T(57), E(58)), B('arman', 'I try. 😎', T(59), T(59, .5)), L('🎙️ (100% REHEARSED "CASUAL" VOICE)', T(59, .5), E(59))] },
];
