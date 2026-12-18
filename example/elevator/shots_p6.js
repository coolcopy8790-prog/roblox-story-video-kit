// LIFT — section 6 (167–201): Zara is nervous too, "I've noticed", her list, the cupcake card, the sentence behind your teeth
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
import { LA, LZ, SA, SZ, W, W2, S2, CA, CZ, HANDS, BAT, IC, CLOCK } from './lh.js';
const O = 167;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const TOTE = { tote: { k: [[0, [2.9, .5, -2.6]]] } };
const A = (o = {}) => SA({ x: -1.2, ry: .45, ...o }), Z = (o = {}) => SZ({ x: 1.2, ry: -.45, ...o });
const ROW = (x, z, o = {}) => st({ x, z: z + .45, ry: PI, y: 1.1, poses: [[0, 'sit']], ...o });
export const SHOTS = [
  // 167 "I'm not. 168 I just talk fast so nobody notices I'm nervous." 169 I stared at her.
  { t0: T(167), t1: E(169), set: 'liftA', cam: S2,
    acts: { zara: Z({ poses: [[0, 'sitSad'], [T(168), 'sitTalk']], faces: [[0, 'sad'], [T(168), 'nervous']], talk: [[T(167), E(168)]] }), arman: A({ poses: [[0, 'sit'], [T(169), 'sitShiver']], faces: [[0, 'smile'], [T(169), 'shock']], move: [[T(169), T(169, .4), { ry: .8 }]] }) },
    items: TOTE, ov: [B('zara', "I'm not.", T(167), E(167)), B('zara', 'I just talk FAST so nobody notices I\'m nervous. 😬', T(168), E(168)), L('😳 I STARED AT HER', T(169), E(169))] },
  // 170 Zara, 171 who could present to a hall of two hundred people and make the projector feel underdressed, 172 was nervous?
  { t0: T(170), t1: E(171), set: 'lecture', board: 'tour', filter: FB, cam: { p: [0, 9.6, 11], p2: [0, 9.2, 10], l: [0, 4, -5], fov: 50 },
    acts: { zara: st({ x: -2, z: -6, ry: .3, poses: [[0, 'present'], [T(171, .3), 'armsOpen'], [T(171, .7), 'point']], move: [[T(170), E(171), { x: 2 }]], faces: [[0, 'happy']], talk: [[T(170), E(171)]] }), lily: ROW(-5, 0), jake: ROW(0, 3.5), ava: ROW(5, 0), ben: ROW(-5, 3.5), kia: ROW(5, 3.5) },
    ov: [L('🎤 ZARA — PRESENTING TO 200 PEOPLE', T(170), E(170)), L('📽️ ...THE PROJECTOR FELT UNDERDRESSED', T(171), E(171))] },
  { t0: T(172), t1: E(172), set: 'liftA', cam: CZ, acts: { zara: Z({ poses: [[0, 'sitShiver']], faces: [[0, 'nervous']] }), arman: A() }, items: TOTE, ov: [L('😰 ...WAS NERVOUS?', T(172), E(172), { stamp: 1 })] },
  // 173 "You hide it well," 174 I said. 175 "So do you," she said. 176 "You make jokes when you're nervous. 177 I've noticed."
  { t0: T(173), t1: E(177), set: 'liftA', cam: S2,
    acts: { arman: A({ poses: [[0, 'sitTalk'], [T(175), 'sit'], [T(177), 'sitShiver']], faces: [[0, 'smile'], [T(175), 'shock']], talk: [[T(173), E(174)]] }), zara: Z({ poses: [[0, 'sit'], [T(175), 'sitPoint'], [T(177), 'sitFold']], faces: [[0, 'smile'], [T(175), 'smug']], talk: [[T(175), E(177)]] }) },
    items: TOTE, ov: [B('arman', 'You hide it well.', T(173), E(174)), B('zara', 'So do YOU. 😏', T(175), E(175)), B('zara', 'You make JOKES when you\'re nervous...', T(176), E(176)), B('zara', "...I've noticed.", T(177), E(177))] },
  // 178 That sentence rearranged my organs. 179 She had noticed. 180 Not just tonight. 181 She had a whole file on me.
  { t0: T(178), t1: E(181), set: 'liftA', cam: CA,
    acts: { arman: A({ poses: [[0, 'sitCover'], [T(179), 'sitShiver'], [T(181), 'sitHold']], faces: [[0, 'scream'], [T(179), 'shock'], [T(181), 'kiss']] }), zara: Z() },
    items: TOTE, ov: [L('🫀🔀 SHE REARRANGED MY ORGANS', T(178), E(178)), L('👀 SHE HAD NOTICED.', T(179), E(179)), L('🌙❌ NOT JUST TONIGHT', T(180), E(180)), CARD(T(181), E(181), [[T(181), 'Subject: ARMAN 🗂️'], [T(181, .4), 'Status: very noticed']], { title: '📁 A WHOLE FILE ON ME', x: 1350, y: 430, w: 600, size: 48 })] },
  // 182 "What else have you noticed?" 183 I asked, 184 trying to sound casual and failing at a professional level.
  { t0: T(182), t1: E(184), set: 'liftA', cam: S2,
    acts: { arman: A({ poses: [[0, 'sitPresent'], [T(184), 'sitShiver']], faces: [[0, 'smug'], [T(184), 'nervous']], talk: [[T(182), E(183)]] }), zara: Z({ poses: [[0, 'sit']], faces: [[0, 'smile']] }) },
    items: TOTE, ov: [B('arman', 'What ELSE have you noticed? 😎', T(182), E(183)), L('🏆 FAILING AT "CASUAL" — PROFESSIONALLY', T(184), E(184))] },
  // 185 She counted on her fingers. 186 "You always save me the seat near the window. 187 You pretend you don't like the last biscuit so I take it. 188 You rehearse things. 189 I can tell when you've rehearsed because you talk like a news anchor."
  { t0: T(185), t1: E(189), set: 'liftA', cam: { p: [.6, 4.6, 8], p2: [.6, 4.5, 7.2], l: [.6, 3, -2.2], fov: 42 },
    acts: { zara: Z({ poses: [[0, 'sitPresent'], [T(186), 'sitPoint'], [T(188), 'sitTalk'], [T(189), 'sitLaugh']], faces: [[0, 'smile'], [T(189), 'laugh']], talk: [[T(186), E(189)]] }), arman: A({ poses: [[0, 'sit'], [T(188), 'sitCover']], faces: [[0, 'shock'], [T(188), 'nervous']] }) },
    items: TOTE,
    ov: [L('☝️ SHE COUNTED ON HER FINGERS', T(185), E(185)), CARD(T(186), E(189), [[T(186), '1. 🪟 you save me the window seat'], [T(187), '2. 🍪 you "don\'t like" the last biscuit'], [T(188), '3. 🎭 you REHEARSE things'], [T(189), '4. 📺 ...then talk like a news anchor']], { title: "📋 ZARA'S LIST", x: 1340, y: 420, w: 760, size: 42 })] },
  // 190 I wanted the elevator floor to open and drop me into a parallel universe where I was mysterious.
  { t0: T(190), t1: E(190), set: 'dark', cam: { p: [0, 5, 10], p2: [0, 6, 11], l: [0, 3, 0], fov: 44 },
    acts: { arman: st({ x: 0, z: 0, ry: 0, poses: [[0, 'cool']], faces: [[0, 'smug']], move: [[T(190, .3), E(190), { y: -6 }]] }) },
    ov: [L('🕳️ PLEASE, FLOOR — OPEN UP...', T(190), T(190, .5)), L('🕶️ ...A UNIVERSE WHERE I\'M MYSTERIOUS', T(190, .5), E(190), { size: 66 })], sfx: [[T(190, .3), 'slip']] },
  // 191 "And the birthday card," she added. 192 My blood stopped. 193 "Which birthday card?" 194 I asked.
  { t0: T(191), t1: E(194), set: 'liftA', cam: S2,
    acts: { zara: Z({ poses: [[0, 'sitPoint']], faces: [[0, 'smug']], talk: [[T(191), E(191)]] }), arman: A({ poses: [[0, 'sit'], [T(192), 'sitShiver'], [T(193), 'sitPresent']], faces: [[0, 'smile'], [T(192), 'scream'], [T(193), 'nervous']], talk: [[T(193), E(194)]] }) },
    items: TOTE, ov: [B('zara', '...and the BIRTHDAY CARD. 🎂', T(191), E(191)), L('🩸⛔ MY BLOOD STOPPED', T(192), E(192), { color: RED }), B('arman', 'W-which birthday card? 😅', T(193), E(194))], sfx: [[T(192), 'heart']] },
  // 195 "The cupcake one," she said. 196 "You looked like you wanted to say something else. 197 You always look like that. 198 Like there's a sentence stuck behind your teeth."
  { t0: T(195), t1: E(198), set: 'liftA', cam: { p: [.6, 4.4, 7.4], p2: [.6, 4.3, 6.8], l: [.8, 2.9, -2.4], fov: 40 },
    acts: { zara: Z({ ry: -.8, poses: [[0, 'sitTalk'], [T(196), 'sit'], [T(198), 'sitPoint']], faces: [[0, 'smile'], [T(196), 'sad'], [T(198), 'smile']], talk: [[T(195), E(198)]] }), arman: A({ ry: .8 }) },
    items: { cardB: { k: [[T(195), [.8, 5.2, -1], { r: [0, 0, .1] }]], show: T(195), hide: T(196) }, ...TOTE },
    ov: [B('zara', 'The CUPCAKE one. 🧁', T(195), E(195)), B('zara', 'You looked like you wanted to say something ELSE.', T(196), E(196)), B('zara', 'You always look like that...', T(197), E(197)), B('zara', "...like there's a sentence stuck behind your teeth. 🦷", T(198), E(198))] },
  // 199 The emergency light buzzed. 200 My phone battery dropped to 41 percent. 201 Somewhere outside, rain
  { t0: T(199), t1: E(201), set: 'liftA', cam: { ...W, shake: [T(199), T(199, .5)] },
    acts: { arman: A({ poses: [[0, 'sit'], [T(200), 'sitHold']], faces: [[0, 'shock'], [T(200), 'worried']] }), zara: Z({ poses: [[0, 'sit']], faces: [[0, 'smile']] }) },
    items: { phone2: { show: T(200), k: [[0, hand('arman', 'R', [0, -.3, .2])]] }, ...TOTE },
    ov: [L('💡⚡ THE EMERGENCY LIGHT BUZZED', T(199), E(199)), BAT(T(200), E(201), 52, 41), L('🔋 MY PHONE: 41%', T(200), E(200)), { k: 'rain', t0: T(201), t1: E(201) }, L('🌧️ OUTSIDE — RAIN...', T(201), E(201))], sfx: [[T(199), 'hum'], [T(201), 'rain']] },
];
