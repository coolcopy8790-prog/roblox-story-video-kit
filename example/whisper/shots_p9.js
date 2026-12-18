// WHISPER — section 9 (252–285): "spooky", Serena leaves, Mrs. Hart's advice, the rehearsal, the confession thought
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH, WH } from './h.js';
import { NO, SE, LIB2, CN, CS, LIBW, ROW, FRONT, QD, DORM } from './wh.js';
const O = 252;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const MODEL = { lounge: { k: [[0, [5.5, 2.5, -6.6], { s: .8 }]] } };
const CLS = { p: [0, 8.4, -7.4], p2: [0, 8.2, -6.9], l: [0, 3.2, 1.5], fov: 46 };
const AUD = { p: [-.6, 6.8, 5.2], p2: [-.6, 6.6, 4.6], l: [-.6, 4, -5.6], fov: 46 };
const TWO = { p: [-3.2, 7, 4.4], p2: [-3.2, 6.9, 3.8], l: [-3.2, 4.2, -5.4], fov: 40 };
const NOL = (o = {}) => st({ x: -4.4, z: -5.4, ry: .5, poses: [[0, 'carry']], faces: [[0, 'smile']], ...o });
const LAPL = { laptop: { k: [[0, hand('nolan', 'L', [0, -.55, .15]), { r: [0, 0, 1.5] }]] } };
const LAP = { laptop: { k: [[0, hand('nolan', 'R', [-.4, -.5, .35])]] } };
export const SHOTS = [
  // 252 It's kind of spooky." 253 He laughed. 254 Serena didn't. 255 She looked at me, 256 and for the first time, 257 she didn't whisper my name when she left.
  { t0: 0, t1: E(254), set: 'lib', cam: LIBW,
    acts: { victor: st({ x: 7.8, z: -9.8, ry: -.5, poses: [[0, 'smug'], [T(253), 'laugh']], talk: [[0, E(252)]], faces: [[0, 'smug'], [T(253), 'laugh']] }),
      nolan: NO({ poses: [[0, 'sitCover'], [T(254), 'sitShiver']], faces: [[0, 'shock'], [T(254), 'nervous']] }), serena: SE({ poses: [[0, 'sitThink'], [T(254), 'sitFold']], faces: [[0, 'deadpan']] }) },
    items: MODEL, ov: [B('victor', "It's kind of SPOOKY. 👻", 0, E(252)), L('😂 HE LAUGHED.', T(253), E(253)), L('😐 SERENA DIDN\'T.', T(254), E(254), { stamp: 1 })], sfx: [[T(253), 'laugh']] },
  { t0: T(255), t1: E(257), set: 'lib', cam: LIB2,
    acts: { serena: SE({ poses: [[0, 'sitFold'], [T(256, .5), 'stand'], [T(257), 'walk']], move: [[0, T(255, .6), { ry: -.6 }], [T(256, .4), T(256, .6), { y: 0, z: -7.2 }], [T(257), E(257), { x: 9.8, z: -3.6, ry: 2 }]], faces: [[0, 'deadpan'], [T(256), 'sad']] }),
      nolan: NO({ poses: [[0, 'sitShiver'], [T(256), 'sitReach'], [T(257), 'sitSad']], faces: [[0, 'nervous'], [T(257), 'sad']] }) },
    items: MODEL, ov: [L('👀 SHE LOOKED AT ME...', T(255), E(255)), L('1️⃣ FOR THE FIRST TIME...', T(256), E(256)), L('🤫❌ NO WHISPER WHEN SHE LEFT', T(257), E(257), { color: RED })] },
  // 258 She just said, "See you tomorrow," at normal volume, and walked out.
  { t0: T(258), t1: E(258), set: 'lib', cam: LIB2,
    acts: { serena: st({ x: 8.2, z: -6.6, ry: -.6, poses: [[0, 'wave'], [T(258, .45), 'walk']], move: [[T(258, .45), T(258, .5), { ry: 1.57 }], [T(258, .5), E(258), { x: 11.5 }]], talk: [[0, T(258, .45)]], faces: [[0, 'deadpan']] }), nolan: NO({ ry: .6, poses: [[0, 'sitSad'], [T(258, .5), 'sitLookDown']], faces: [[0, 'sad']] }) },
    items: MODEL, ov: [B('serena', 'See you tomorrow. 👋', 0, T(258, .5)), L('🔊 ...AT NORMAL VOLUME', T(258, .5), E(258))] },
  // 259 Mrs. 260 Hart, 261 passing with a cart of books, murmured, "Secrets get heavy, 262 dear. 263 Put them down before they put you down."
  { t0: T(259), t1: E(263), set: 'lib', cam: { p: [4.2, 6.4, 1.3], p2: [4.2, 6.2, .6], l: [4.6, 4, -8], fov: 44 },
    acts: { mrsHart: st({ x: -.4, z: -9.6, ry: 1.57, poses: [[0, 'walk'], [T(261), 'talk'], [T(263), 'pat']], move: [[0, T(261), { x: 2.6, ry: .8 }], [T(263), E(263), { x: 3.2, z: -9.2, ry: .6 }]], talk: [[T(261, .5), E(263)]], faces: [[0, 'deadpan'], [T(261), 'smile']] }),
      nolan: NO({ ry: .1, poses: [[0, 'sitSad'], [T(261), 'sitShiver'], [T(263), 'sitLookDown']], move: [[T(261), T(261, .5), { ry: -.5 }]], faces: [[0, 'sad'], [T(261), 'shock'], [T(263), 'sad']] }) },
    items: { ...MODEL, cart: { k: [[0, [.8, 0, -9.6], { r: [0, PI / 2, 0] }], [T(261), [3.6, 0, -9.6], { r: [0, PI / 2, 0], lin: 1 }]] } },
    ov: [L('👵 MRS. HART — WITH A CART OF BOOKS', T(259), E(260), { size: 72 }), B('mrsHart', 'Secrets get heavy, dear. 📚', T(261, .4), E(262)), B('mrsHart', 'Put them down before they put YOU down.', T(263), E(263))] },
  // 264 I sat alone at the table surrounded by our model lounge, 265 tiny chairs, tiny lamps, 266 and one enormous secret I had carried too long.
  { t0: T(264), t1: E(266), set: 'libN', cam: { p: [4.6, 6, .6], p2: [4.8, 5.4, -.6], l: [4.8, 3.4, -7.4], fov: 42 },
    acts: { nolan: NO({ poses: [[0, 'sitSad'], [T(265), 'sitPoint'], [T(266), 'sitCover']], faces: [[0, 'sad'], [T(266), 'worried']] }) },
    items: MODEL, ov: [L('🪑 ALONE — WITH OUR MODEL LOUNGE', T(264), E(264)), L('🪑 TINY CHAIRS · 💡 TINY LAMPS', T(265), E(265)), L('🧳 ...ONE ENORMOUS SECRET', T(266), E(266), { color: RED })] },
  // 267 I decided that night: 268 I would tell Serena the truth before the presentation rehearsal.
  { t0: T(267), t1: E(268), set: 'dormN', cam: DORM,
    acts: { nolan: st({ x: -2, z: .2, ry: .5, poses: [[0, 'walk'], [T(267, .6), 'holdUp'], [T(268), 'salute']], move: [[0, T(267, .6), { x: 0, ry: 0 }]], faces: [[0, 'determined']] }) },
    ov: [L('🌙 I DECIDED THAT NIGHT:', T(267), E(267)), L('🗣️ TELL HER THE TRUTH — BEFORE THE REHEARSAL', T(268), E(268), { color: GOLD, size: 64 })] },
  // 269 But the rehearsal came first, 270 and Serena had one more whisper waiting for me.
  { t0: T(269), t1: E(270), set: 'dark', cam: { p: [-1.6, 4.8, 12], p2: [-1.6, 4.6, 10.6], l: [-1.6, 3.8, 0], fov: 40 },
    acts: { nolan: st({ x: -3, z: 0, ry: .3, poses: [[0, 'holdUp'], [T(269, .5), 'startled'], [T(270), 'nervous']], faces: [[0, 'determined'], [T(269, .5), 'shock'], [T(270), 'nervous']] }), serena: st({ x: 1.4, z: -1, ry: -.4, showAt: T(270), poses: [[0, 'whisper']], faces: [[0, 'smile']] }) },
    ov: [L('🎬 ...BUT THE REHEARSAL CAME FIRST', T(269), E(269)), L('🤫 ONE MORE WHISPER WAITING...', T(270), E(270))] },
  // 271 The rehearsal was in an empty classroom, 272 just the three of us and a projector that kept flickering like it was nervous too. 273 Victor ran his part first, all confidence and hand gestures.
  { t0: T(271), t1: E(273), set: 'lecture', board: 'lounge', cam: AUD,
    acts: { victor: st({ x: -.6, z: -6.2, ry: .1, poses: [[0, 'idle'], [T(273), 'present'], [T(273, .3), 'armsOpen'], [T(273, .6), 'point'], [T(273, .85), 'cool']], move: [[T(273), E(273), { x: 1.6, ry: -.2 }]], talk: [[T(273), E(273)]], faces: [[0, 'smug']] }),
      serena: ROW(4.6, -3.5, { poses: [[0, 'sitWrite'], [T(273), 'sitHold']] }), nolan: NOL({ poses: [[0, 'carry'], [T(272), 'thinkHand'], [T(273), 'carry']] }) },
    items: LAP, ov: [L('🏫 AN EMPTY CLASSROOM', T(271), E(271)), L('📽️ A FLICKERING PROJECTOR — NERVOUS TOO', T(272), E(272), { size: 68 }), L('🙌 VICTOR — ALL CONFIDENCE & HAND GESTURES', T(273), E(273), { size: 62 })] },
  // 274 Then Serena practiced her section, standing by the screen, 275 her voice steady until she reached the slide I had designed. 276 She paused, looked at me,
  { t0: T(274), t1: E(276), set: 'lecture', board: 'lounge', cam: AUD,
    acts: { serena: st({ x: 2.4, z: -2, ry: PI, poses: [[0, 'walk'], [T(274, .4), 'present'], [T(275, .5), 'point'], [T(276), 'idle']], move: [[0, T(274, .4), { x: 1.4, z: -6.2, ry: 0 }], [T(276), T(276, .4), { ry: -.9 }]], talk: [[T(274, .4), T(275, .8)]], faces: [[0, 'smile'], [T(276), 'nervous']] }),
      nolan: NOL({ poses: [[0, 'carry'], [T(275, .5), 'idle'], [T(276), 'startled']] }), victor: ROW(4.6, -3.5, { poses: [[0, 'sitFold'], [T(275), 'sitLookDown']] }) },
    items: LAP, ov: [L('🎤 SERENA PRACTICED HER SECTION', T(274), E(274)), L('🖼️ ...THE SLIDE I DESIGNED', T(275), E(275)), L('⏸️ SHE PAUSED — LOOKED AT ME', T(276), E(276))] },
  // 277 and whispered my name so Victor wouldn't hear her ask for the backup file. 278 "Nolan." 279 And the thought I heard was a full, 280 clear confession, 281 the clearest one yet: 282 I like him, 283 and after this project I'm going to tell him.
  { t0: T(277), t1: E(278), set: 'lecture', board: 'lounge', cam: AUD,
    acts: { serena: st({ x: 1.4, z: -6.2, ry: -.9, poses: [[0, 'walk'], [T(277, .55), 'whisper']], move: [[0, T(277, .55), { x: -1.9, z: -5.2, ry: -1 }]], talk: [[T(277, .6), E(278)]], faces: [[0, 'nervous'], [T(278), 'smile']] }),
      nolan: NOL({ poses: [[0, 'carry'], [T(278), 'startled']], move: [[T(277, .4), E(277), { ry: 1 }]], faces: [[0, 'nervous'], [T(278), 'shock']] }), victor: ROW(4.6, -3.5, { poses: [[0, 'sitLookDown']] }) },
    items: LAP, ov: [L("🤫 SO VICTOR WOULDN'T HEAR — 💾 THE BACKUP FILE", T(277), E(277), { size: 60 }), WH('serena', 'Nolan.', T(278), E(278))] },
  { t0: T(279), t1: E(283), set: 'lecture', board: 'lounge', cam: TWO,
    acts: { serena: st({ x: -1.9, z: -5.2, ry: -.7, poses: [[0, 'idle'], [T(281), 'thinkHand'], [T(282), 'nervous']], faces: [[0, 'smile'], [T(282), 'happy']] }),
      nolan: NOL({ x: -4.8, ry: .6, poses: [[0, 'startled'], [T(280), 'idle'], [T(282), 'grabFace']], faces: [[0, 'shock'], [T(282), 'happy']] }) },
    items: LAPL, ov: [L('...THE THOUGHT I HEARD:', T(279), E(279)), L('💌 A FULL, CLEAR CONFESSION', T(280), E(280)), L('✨ THE CLEAREST ONE YET', T(281), E(281)), TH('serena', 'I like him, and after this project I\'m going to tell him. 💗', T(282), E(283)), { k: 'hearts', who: 'serena', t0: T(282), t1: E(283) }], sfx: [[T(282), 'magic']] },
  // 284 I swear the room tilted. 285 My hands went numb around my laptop.
  { t0: T(284), t1: PDUR, set: 'lecture', board: 'lounge', cam: { ...TWO, p2: [-3.4, 7.2, 4], shake: [T(284), E(284)] },
    acts: { nolan: NOL({ x: -4.8, ry: .6, poses: [[0, 'grabFace'], [T(285), 'startled']], faces: [[0, 'shock'], [T(285), 'happy']] }), serena: st({ x: -1.9, z: -5.2, ry: -.7, poses: [[0, 'nervous'], [T(285), 'walk']], move: [[T(285), T(285, .3), { ry: 1.2 }], [T(285, .3), PDUR, { x: 1.4, z: -6.2 }]] }) },
    items: LAPL, ov: [L('🌀 THE ROOM TILTED', T(284), E(284), { rot: -6 }), L('🫨 MY HANDS WENT NUMB', T(285), PDUR)] },
];
