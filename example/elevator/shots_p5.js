// LIFT — section 5 (134–166): rationing, the bigger half, four inches, truth or dare
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
import { LA, LZ, SA, SZ, W, W2, S2, CA, CZ, HANDS, BAT, IC, CLOCK } from './lh.js';
const O = 134;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const TOTE = { tote: { k: [[0, [2.9, .5, -2.6]]] } };
const PF = (who) => ({ portfolio: { k: [[0, hand(who, 'R', [0, -.2, .4]), { r: [-.3, 0, 0] }]] } });
const A = (o = {}) => SA({ x: -1.5, ry: .3, ...o }), Z = (o = {}) => SZ({ x: 1.5, ry: -.3, ...o });
export const SHOTS = [
  // 134 my phone at 44 percent, 135 and a portfolio that Zara guarded like it contained state secrets.
  { t0: T(134), t1: E(135), set: 'liftA', cam: S2,
    acts: { arman: A({ poses: [[0, 'sitHold'], [T(135), 'sitPoint']], faces: [[0, 'worried'], [T(135), 'smug']] }), zara: Z({ poses: [[0, 'sit'], [T(135), 'sitHold']], faces: [[0, 'smile'], [T(135), 'determined']], move: [[T(135), T(135, .4), { ry: -.8 }]] }) },
    items: { phone2: { k: [[0, hand('arman', 'R', [0, -.3, .2])]], hide: T(135) }, ...PF('zara'), ...TOTE },
    ov: [BAT(T(134), E(135), 61, 44), L('📱 MY PHONE: 44%', T(134), E(134)), L('🗂️🔒 GUARDED LIKE STATE SECRETS', T(135), E(135))] },
  // 136 "We ration," she announced. 137 "One biscuit each per hour." 138 I said, "This is how civilizations fall. 139 First the biscuits, 140 then democracy."
  { t0: T(136), t1: E(140), set: 'liftA', cam: S2,
    acts: { zara: Z({ poses: [[0, 'sitPresent'], [T(137), 'sitPoint']], faces: [[0, 'determined']], talk: [[T(136), E(137)]] }), arman: A({ poses: [[0, 'sit'], [T(138), 'sitPresent'], [T(140), 'sitCover']], faces: [[0, 'smile'], [T(138), 'deadpan'], [T(140), 'worried']], talk: [[T(138), E(140)]] }) },
    items: { biscuits: { k: [[0, hand('zara', 'R', [0, -.3, .2])]] }, ...TOTE },
    ov: [BAT(T(136), E(140), 60, 43), B('zara', 'We RATION. 📋', T(136), E(136)), B('zara', 'One biscuit each — per HOUR. 🍪', T(137), E(137)), B('arman', 'This is how civilizations fall...', T(138), E(138)), B('arman', 'First the biscuits... 🍪', T(139), E(139)), B('arman', '...then DEMOCRACY. 🏛️💥', T(140), E(140))] },
  // 141 She broke a biscuit in half with surgical precision and gave me the bigger piece. 142 I noticed. 143 Of course I noticed. 144 I notice everything she does. 145 That is my superpower and my curse.
  { t0: T(141), t1: E(141), set: 'liftA', cam: HANDS,
    acts: { zara: Z({ x: 1, poses: [[0, 'sitHold'], [T(141, .5), 'sitGive']], faces: [[0, 'determined'], [T(141, .5), 'smile']] }), arman: A({ x: -1, poses: [[0, 'sit'], [T(141, .6), 'sitReach']], faces: [[0, 'smile'], [T(141, .6), 'kiss']] }) },
    items: { biscuits: { k: [[0, [1.6, .35, -1.6]]] }, granola: { k: [[0, hand('zara', 'R', [0, -.3, .2])], [T(141, .6), hand('arman', 'R', [0, -.3, .2])]] }, ...TOTE },
    ov: [L('🔪🍪 SURGICAL PRECISION...', T(141), T(141, .5)), L('🎁 ...SHE GAVE ME THE BIGGER PIECE', T(141, .5), E(141))] },
  { t0: T(142), t1: E(145), set: 'liftA', cam: CA,
    acts: { arman: A({ poses: [[0, 'sitHold'], [T(143), 'sitPoint'], [T(145), 'sitPresent']], faces: [[0, 'shock'], [T(143), 'smug'], [T(145), 'sad']] }), zara: Z() },
    items: { granola: { k: [[0, hand('arman', 'R', [0, -.3, .2])]] }, ...TOTE },
    ov: [L('👀 I NOTICED.', T(142), E(142)), L('...OF COURSE I NOTICED.', T(143), E(143)), L('🔎 I NOTICE EVERYTHING SHE DOES', T(144), E(144)), L('🦸 MY SUPERPOWER — AND MY CURSE', T(145), E(145))] },
  // 146 We sat on the floor with our backs against the wall, knees up, 147 shoulders almost touching. 148 Almost. 149 The space between us was about four inches and two years of cowardice.
  { t0: T(146), t1: E(149), set: 'liftA', cam: { p: [0, 4.6, 9.4], p2: [0, 4.2, 7.6], l: [0, 2.8, -2.4], fov: 40 },
    acts: { arman: A({ x: -1.4, ry: 0, poses: [[0, 'sitFold'], [T(147), 'sit']], move: [[T(146), T(147), { x: -.95 }]] }), zara: Z({ x: 1.4, ry: 0, poses: [[0, 'sitFold'], [T(147), 'sit']], move: [[T(146), T(147), { x: .95 }]] }) },
    items: TOTE,
    ov: [L('🧱 BACKS AGAINST THE WALL, KNEES UP', T(146), E(146)), L('🤏 SHOULDERS ALMOST TOUCHING...', T(147), E(147)), L('ALMOST.', T(148), E(148), { stamp: 1 }), L('📏 4 INCHES + 2 YEARS OF COWARDICE', T(149), E(149)), { k: 'ring', pt: [0, 2.8, -2.4], r: 70, t0: T(149), t1: E(149) }] },
  // 150 To pass the time, Zara invented a game. 151 "Truth or dare," she said. 152 "But no dares that involve the emergency button."
  { t0: T(150), t1: E(152), set: 'liftA', cam: S2,
    acts: { zara: Z({ poses: [[0, 'sitPresent'], [T(152), 'sitPoint']], faces: [[0, 'happy'], [T(152), 'smug']], talk: [[T(151), E(152)]], move: [[T(152), T(152, .4), { ry: .4 }]] }), arman: A({ poses: [[0, 'sit']], faces: [[0, 'smile']] }) },
    items: TOTE,
    ov: [L('🎲 ZARA INVENTED A GAME', T(150), E(150)), B('zara', 'Truth or dare! 😈', T(151), E(151)), B('zara', 'But NO dares with the emergency button. 🔴', T(152), E(152))] },
  // 153 I said, 154 "Truth." 155 She said, "Coward." 156 I said, "Strategic coward."
  { t0: T(153), t1: E(156), set: 'liftA', cam: S2,
    acts: { arman: A({ poses: [[0, 'sitPresent'], [T(156), 'sitFold']], faces: [[0, 'nervous'], [T(156), 'smug']], talk: [[T(154), E(154)], [T(156), E(156)]] }), zara: Z({ poses: [[0, 'sit'], [T(155), 'sitPoint']], faces: [[0, 'smile'], [T(155), 'smug']], talk: [[T(155), E(155)]] }) },
    items: TOTE,
    ov: [B('arman', 'Truth.', T(153), E(154)), B('zara', 'Coward. 🐔', T(155), E(155)), B('arman', 'STRATEGIC coward. 🧠', T(156), E(156))] },
  // 157 She asked, 158 "What is the most embarrassing thing in your search history?" 159 I told her about the time I searched "how to look confident holding a coffee" and practiced in a mirror. 160 She laughed so hard she had to cover her face.
  { t0: T(157), t1: E(158), set: 'liftA', cam: CZ,
    acts: { zara: Z({ poses: [[0, 'sitTalk']], faces: [[0, 'smug']], talk: [[T(158), E(158)]] }), arman: A() },
    items: TOTE, ov: [B('zara', "What's the most embarrassing thing in your SEARCH HISTORY? 🔍", T(157), E(158))] },
  { t0: T(159), t1: E(159), set: 'dorm', filter: FB, cam: { p: [1, 5.6, 10], p2: [1, 5.4, 9], l: [1.4, 4.2, 0], fov: 40 },
    acts: { arman: st({ x: 1.4, z: 0, ry: 0, poses: [[0, 'cool'], [T(159, .35), 'drink'], [T(159, .65), 'thumbs']], move: [[T(159), T(159, .35), { ry: .5 }], [T(159, .35), T(159, .65), { ry: -.5 }]], faces: [[0, 'smug'], [T(159, .65), 'happy']] }) },
    items: { cup: { k: [[0, hand('arman', 'R', [0, -.35, .1])]] } },
    ov: [{ k: 'txt', text: '🔍 how to look confident holding a coffee', t0: T(159), t1: E(159), x: 50, y: 14, size: 56, color: '#ffffff' }, L('🪞 ...AND PRACTICED IN A MIRROR', T(159, .5), E(159), { y: 86 })] },
  { t0: T(160), t1: E(160), set: 'liftA', cam: S2,
    acts: { zara: Z({ poses: [[0, 'sitLaughHide']], faces: [[0, 'laugh']] }), arman: A({ poses: [[0, 'sitCover']], faces: [[0, 'nervous']] }) },
    items: TOTE, ov: [L('😂 SHE LAUGHED SO HARD SHE COVERED HER FACE', T(160), E(160), { size: 66 })], sfx: [[T(160), 'laugh']] },
  // 161 Then it was her turn. 162 "Truth," she said. 163 I asked, 164 "What is something people always get wrong about you?" 165 She went quiet. 166 "They think I'm confident," she said.
  { t0: T(161), t1: E(164), set: 'liftA', cam: S2,
    acts: { zara: Z({ poses: [[0, 'sit'], [T(162), 'sitPresent']], faces: [[0, 'smile']], talk: [[T(162), E(162)]] }), arman: A({ poses: [[0, 'sit'], [T(164), 'sitTalk']], faces: [[0, 'smile']], talk: [[T(164), E(164)]], move: [[T(163), T(164), { ry: .7 }]] }) },
    items: TOTE, ov: [L('🔄 HER TURN', T(161), E(161)), B('zara', 'Truth.', T(162), E(162)), B('arman', 'What do people always get WRONG about you?', T(163), E(164))] },
  { t0: T(165), t1: E(166), set: 'liftA', cam: CZ,
    acts: { zara: Z({ ry: -.6, poses: [[0, 'sitLookDown'], [T(166), 'sitSad']], faces: [[0, 'sad']], talk: [[T(166), E(166)]] }), arman: A({ ry: .7 }) },
    items: TOTE, ov: [L('🤫 SHE WENT QUIET...', T(165), E(165)), B('zara', "They think I'm confident.", T(166), E(166))] },
];
