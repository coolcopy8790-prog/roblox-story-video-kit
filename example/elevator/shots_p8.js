// LIFT — section 8 (236–266): batteries, the lost competition, the scholarship nap, "you don't have to be useful"
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
import { LA, LZ, SA, SZ, W, W2, S2, CA, CZ, HANDS, BAT, IC, CLOCK } from './lh.js';
const O = 236;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const TOTE = { tote: { k: [[0, [2.9, .5, -2.6]]] } };
const A = (o = {}) => SA({ x: -1.1, ry: .5, ...o }), Z = (o = {}) => SZ({ x: 1.1, ry: -.5, ...o });
export const SHOTS = [
  // 236 My phone was at 29 percent. 237 Hers was at 38. 238 The emergency light had developed a flicker that made us look like we were in a low-budget horror film, 239 except the monster was boredom and my unresolved feelings.
  { t0: T(236), t1: E(237), set: 'liftA', cam: { p: [0, 4.6, 6.4], l: [0, 2.6, -2.2], fov: 42 },
    acts: { arman: A({ poses: [[0, 'sitHold']], faces: [[0, 'worried']] }), zara: Z({ poses: [[0, 'sit'], [T(237), 'sitHold']], faces: [[0, 'worried']] }) },
    items: { phone2: { k: [[0, hand('arman', 'R', [0, -.3, .2])]] }, phone: { show: T(237), k: [[0, hand('zara', 'R', [0, -.3, .2])]] }, ...TOTE },
    ov: [BAT(T(236), E(237), 38, 29), L('🔋 MINE: 29%', T(236), E(236)), L('🔋 HERS: 38%', T(237), E(237))] },
  { t0: T(238), t1: T(238, .5), set: 'liftD', cam: W, acts: { arman: A({ poses: [[0, 'sitShiver']], faces: [[0, 'scream']] }), zara: Z({ poses: [[0, 'sitCover']], faces: [[0, 'scream']] }) }, items: TOTE, ov: [L('🎬👻 A LOW-BUDGET HORROR FILM...', T(238), E(238))] },
  { t0: T(238, .5), t1: E(239), set: 'liftA', cam: W, acts: { arman: A({ poses: [[0, 'sitShiver'], [T(239), 'sitSad']], faces: [[0, 'scream'], [T(239), 'deadpan']] }), zara: Z({ poses: [[0, 'sitCover'], [T(239), 'sitFold']], faces: [[0, 'scream'], [T(239), 'deadpan']] }) }, items: TOTE,
    ov: [L('🎬👻 A LOW-BUDGET HORROR FILM...', T(238), E(238)), L('👹 THE MONSTER: BOREDOM + MY UNRESOLVED FEELINGS', T(239), E(239), { size: 60 })], sfx: [[T(238), 'hum']] },
  // 240 Zara told me about the design competition she had secretly entered and lost last year. 241 She had never told anyone.
  { t0: T(240), t1: E(241), set: 'liftA', cam: CZ,
    acts: { zara: Z({ poses: [[0, 'sitTalk'], [T(241), 'sitSad']], faces: [[0, 'sad']], talk: [[T(240), E(241)]] }), arman: A() },
    items: { portfolio: { k: [[0, hand('zara', 'R', [0, -.2, .4]), { r: [-.3, 0, 0] }]] }, ...TOTE },
    ov: [L('🏆❌ A DESIGN COMPETITION — SECRETLY ENTERED, LOST', T(240), E(240), { size: 60 }), L('🤐 SHE HAD NEVER TOLD ANYONE', T(241), E(241))] },
  // 242 She had smiled, said "next time," 243 and cried in a stairwell where the echo made it sound like someone else was crying too.
  { t0: T(242), t1: E(242), set: 'studio', filter: FB, cam: { p: [0, 5.8, 10], p2: [0, 5.6, 9], l: [0, 4.2, 0], fov: 42 },
    acts: { zara: st({ x: 0, z: 1.6, ry: 0, poses: [[0, 'thumbs'], [T(242, .5), 'wave']], faces: [[0, 'happy']], talk: [[T(242, .4), E(242)]] }), lily: st({ x: -4, z: 3, ry: .8, poses: [[0, 'clap']] }), jake: st({ x: 4, z: 3, ry: -.8, poses: [[0, 'clap']] }) },
    ov: [B('zara', 'Next time! 😊', T(242, .4), E(242))] },
  { t0: T(243), t1: E(243), set: 'stairs', filter: FB, cam: { p: [0, 5, 10], p2: [0, 4.8, 9], l: [0, 2.6, -2], fov: 44 },
    acts: { zara: st({ x: -.4, z: -1.3, y: .62, ry: .1, poses: [[0, 'sitCover']], faces: [[0, 'sad']] }) },
    ov: [L('😢 ...AND CRIED IN A STAIRWELL', T(243), T(243, .5)), L('🔁 THE ECHO — LIKE SOMEONE ELSE CRYING TOO', T(243, .5), E(243), { size: 62 })] },
  // 244 "I hate people seeing me fail," she said. 245 "So I only show them the finished version."
  { t0: T(244), t1: E(245), set: 'liftA', cam: CZ,
    acts: { zara: Z({ poses: [[0, 'sitSad'], [T(245), 'sitPresent']], faces: [[0, 'sad'], [T(245), 'smile']], talk: [[T(244), E(245)]] }), arman: A() },
    items: { portfolio: { k: [[0, hand('zara', 'R', [0, -.2, .4]), { r: [-.3, 0, 0] }]] }, ...TOTE },
    ov: [B('zara', 'I HATE people seeing me fail...', T(244), E(244)), B('zara', '...so I only show the FINISHED version. 🗂️✨', T(245), E(245))] },
  // 246 I told her about the scholarship interview I bombed because I spent the whole night before helping Kabir fix his laptop and then fell asleep in the waiting room.
  { t0: T(246), t1: T(246, .45), set: 'dorm', filter: FB, cam: { p: [0, 5.6, 10], l: [0, 3.6, -1], fov: 42 },
    acts: { arman: st({ x: -1.2, z: -1, ry: .4, poses: [[0, 'reach'], [T(246, .2), 'thinkHand']], faces: [[0, 'determined']] }), kabir: st({ x: 1.6, z: -.6, ry: -.6, poses: [[0, 'nervous']], faces: [[0, 'worried']] }) },
    items: { laptop2: { k: [[0, [.2, 2.75, -3.9]]] } },
    ov: [L('🎓 THE SCHOLARSHIP INTERVIEW — THE NIGHT BEFORE...', T(246), E(246), { size: 60 }), L('💻 FIXING KABIR\'S LAPTOP ALL NIGHT', T(246, .1), T(246, .45), { y: 86 })] },
  { t0: T(246, .45), t1: E(248), set: 'dark', filter: FB, cam: { p: [0, 4.8, 10], l: [0, 3.2, 0], fov: 42 },
    acts: { arman: st({ x: -1, z: 0, y: 1.1, ry: .2, poses: [[0, 'sitSleep']], faces: [[0, 'sleep']] }), interviewer: st({ x: 2.4, z: -1, ry: -.6, poses: [[0, 'idle'], [T(247), 'cross']], faces: [[0, 'deadpan']] }) },
    ov: [L('😴 ...FELL ASLEEP IN THE WAITING ROOM', T(246, .45), E(246)), { k: 'zzz', who: 'arman', t0: T(246, .45), t1: E(248) }, B('zara', 'You fell ASLEEP?! 😳', T(247), E(248))] },
  // 249 "Face down," I said. 250 "The interviewer woke me up and I said, 251 'Great question,' 252 before she had asked anything." 253 Zara laughed, 254 then went serious.
  { t0: T(249), t1: E(252), set: 'dark', filter: FB, cam: { p: [0, 4.8, 9.4], p2: [0, 4.6, 8.6], l: [0, 3.2, 0], fov: 42 },
    acts: { arman: st({ x: -1, z: 0, y: 1.1, ry: .2, poses: [[0, 'sitSleep'], [T(250, .6), 'sitPresent']], faces: [[0, 'sleep'], [T(250, .6), 'shock'], [T(251), 'smile']], talk: [[T(251), E(251)]] }), interviewer: st({ x: 2.4, z: -1, ry: -.6, poses: [[0, 'cross'], [T(250), 'pat'], [T(252), 'shrug']], move: [[T(250), T(250, .5), { x: .6 }]], faces: [[0, 'deadpan'], [T(252), 'shock']] }) },
    ov: [L('🫠 FACE DOWN.', T(249), E(249)), B('arman', 'Great question! 👍', T(251), E(251)), L('❓ ...SHE HADN\'T ASKED ANYTHING', T(252), E(252))] },
  { t0: T(253), t1: E(254), set: 'liftA', cam: S2,
    acts: { zara: Z({ poses: [[0, 'sitLaugh'], [T(254), 'sit']], faces: [[0, 'laugh'], [T(254), 'deadpan']] }), arman: A({ poses: [[0, 'sitLaugh'], [T(254), 'sit']], faces: [[0, 'laugh'], [T(254), 'smile']] }) },
    items: TOTE, ov: [L('😂 ZARA LAUGHED...', T(253), E(253)), L('😐 ...THEN WENT SERIOUS', T(254), E(254))], sfx: [[T(253), 'laugh']] },
  // 255 "Why do you do that?" 256 she asked. 257 "Help everyone first and yourself last?" 258 I shrugged. 259 "If I'm useful, 260 people keep me around."
  { t0: T(255), t1: E(257), set: 'liftA', cam: CZ,
    acts: { zara: Z({ ry: -.9, poses: [[0, 'sitTalk'], [T(257), 'sitPoint']], faces: [[0, 'worried']], talk: [[T(255), E(257)]] }), arman: A({ ry: .9 }) },
    items: TOTE, ov: [B('zara', 'Why do you DO that?', T(255), E(256)), B('zara', 'Help everyone first... and yourself LAST? 💭', T(257), E(257))] },
  { t0: T(258), t1: E(260), set: 'liftA', cam: CA,
    acts: { arman: A({ ry: .9, poses: [[0, 'sit'], [T(259), 'sitTalk'], [T(260), 'sitSad']], faces: [[0, 'smile'], [T(260), 'sad']], talk: [[T(259), E(260)]] }), zara: Z({ ry: -.9 }) },
    items: TOTE, ov: [L('🤷 I SHRUGGED', T(258), E(258)), B('arman', "If I'm useful...", T(259), E(259)), B('arman', '...people keep me around.', T(260), E(260))] },
  // 261 The words came out before I could dress them up as a joke. 262 She looked at me for a long moment. 263 "You don't have to be useful to be kept around, 264 Arman."
  { t0: T(261), t1: E(262), set: 'liftA', cam: S2,
    acts: { arman: A({ ry: .9, poses: [[0, 'sitCover'], [T(262), 'sitSad']], faces: [[0, 'sad']] }), zara: Z({ ry: -.9, poses: [[0, 'sit'], [T(262), 'sitHold']], faces: [[0, 'sad'], [T(262), 'smile']], move: [[T(262), E(262), { x: .8 }]] }) },
    items: TOTE, ov: [L('😶 NO JOKE TO HIDE BEHIND THIS TIME', T(261), E(261)), L('👁️ SHE LOOKED AT ME — A LONG MOMENT', T(262), E(262))] },
  { t0: T(263), t1: E(264), set: 'liftA', cam: { p: [.4, 4.4, 7.2], p2: [.4, 4.3, 6.6], l: [.6, 2.9, -2.4], fov: 40 },
    acts: { zara: Z({ x: .8, ry: -.9, poses: [[0, 'sitHold'], [T(264), 'sitReach']], faces: [[0, 'smile']], talk: [[T(263), E(264)]] }), arman: A({ ry: .9, poses: [[0, 'sitSad']], faces: [[0, 'shock']] }) },
    items: TOTE, ov: [B('zara', "You don't have to be USEFUL to be kept around...", T(263), E(263)), B('zara', '...Arman. 💛', T(264), E(264))], sfx: [[T(264), 'heart']] },
  // 265 Nobody had ever said that to me. 266 I tried very hard not to cry in an elevator.
  { t0: T(265), t1: E(266), set: 'liftA', cam: CA,
    acts: { arman: A({ ry: .4, poses: [[0, 'sitSad'], [T(266), 'sitCover']], faces: [[0, 'sad']] }), zara: Z({ x: .8, ry: -.9, poses: [[0, 'sitHold']] }) },
    items: TOTE, ov: [L('🥹 NOBODY HAD EVER SAID THAT TO ME', T(265), E(265)), L('😭🛗 ...TRYING VERY HARD NOT TO CRY IN AN ELEVATOR', T(266), E(266), { size: 58 })] },
];
