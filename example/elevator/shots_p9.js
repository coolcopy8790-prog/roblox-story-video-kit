// LIFT — section 9 (267–307): Hamza calls, "I know a guy", "we should talk", "he likes you", "because?"
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
import { LA, LZ, SA, SZ, W, W2, S2, CA, CZ, HANDS, BAT, IC, CLOCK } from './lh.js';
const O = 267;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const TOTE = { tote: { k: [[0, [2.9, .5, -2.6]]] } };
const A = (o = {}) => SA({ x: -1.1, ry: .5, ...o }), Z = (o = {}) => SZ({ x: 1.1, ry: -.5, ...o });
const ZP = { phone: { k: [[0, [1.5, .45, -1.4], { r: [-PI / 2.4, 0, 0] }]] }, portfolio: { k: [[0, hand('zara', 'R', [0, -.2, .4]), { r: [-.3, 0, 0] }]] }, ...TOTE };
const HAM = (o = {}) => st({ x: 0, z: -9, ry: 0, poses: [[0, 'phoneEarTalk']], faces: [[0, 'smug']], ...o });
const HC = { p: [0, 6.8, 1.6], p2: [0, 6.6, .8], l: [0, 4.6, -9], fov: 44 };
const HPH = { phone2: { k: [[0, hand('hamza', 'R', [0, -.3, .2])]] } };
export const SHOTS = [
  // 267 Then Hamza called. 268 Hamza is a senior, 269 tall, confident, 270 the kind of person who walks into a room like the room was expecting him.
  { t0: T(267), t1: E(267), set: 'liftA', cam: S2, acts: { zara: Z({ poses: [[0, 'sitHold']], faces: [[0, 'shock']] }), arman: A({ faces: [[0, 'worried']] }) }, items: ZP, ov: [L('📱 THEN HAMZA CALLED', T(267), E(267))], sfx: [[T(267), 'ding']] },
  { t0: T(268), t1: E(270), set: 'quad', cam: { p: [0, 5.6, 18], p2: [0, 5.4, 15.6], l: [0, 5, 4], fov: 42 },
    acts: { hamza: st({ x: 0, z: -6, ry: 0, poses: [[0, 'walk'], [T(270, .6), 'cool']], move: [[T(268), T(270, .6), { z: 5 }]], faces: [[0, 'smug']] }), lily: st({ x: -4, z: 3, ry: 1.2, poses: [[0, 'idle'], [T(270), 'wave']] }), ben: st({ x: 4, z: 2, ry: -1.2, poses: [[0, 'idle'], [T(270), 'clap']] }) },
    ov: [L('🎓 HAMZA — A SENIOR', T(268), E(268)), L('📏 TALL · 😎 CONFIDENT', T(269), E(269)), L('🚪 WALKS IN LIKE THE ROOM WAS EXPECTING HIM', T(270), E(270), { size: 62 }), { k: 'spark', who: 'hamza', t0: T(270), t1: E(270) }] },
  // 271 He likes Zara. 272 Everyone knows he likes Zara, 273 including, 274 unfortunately, Zara.
  { t0: T(271), t1: E(274), set: 'quad', cam: { p: [0, 5.6, 16], l: [0, 4.6, 5], fov: 42 },
    acts: { hamza: st({ x: -1.8, z: 5, ry: .6, poses: [[0, 'wave'], [T(272), 'point']], faces: [[0, 'happy']] }), zara: st({ x: 1.8, z: 5, ry: -.6, poses: [[0, 'idle'], [T(274), 'nervous']], faces: [[0, 'smile'], [T(274), 'worried']] }), lily: st({ x: -5, z: 2, ry: .8, poses: [[0, 'whisper']] }), ben: st({ x: 5, z: 2, ry: -.8, poses: [[0, 'point']] }) },
    ov: [L('💘 HE LIKES ZARA', T(271), E(271)), L('📢 EVERYONE KNOWS...', T(272), E(272)), L('...INCLUDING —', T(273), E(273)), L('😬 UNFORTUNATELY — ZARA', T(274), E(274)), { k: 'hearts', who: 'hamza', t0: T(271), t1: E(271) }] },
  // 275 Her phone lit up with his name. 276 She answered on speaker because her hands were full of portfolio.
  { t0: T(275), t1: E(276), set: 'liftA', cam: { p: [1.2, 4.6, 6.6], l: [1.3, 1.4, -1.6], fov: 42 },
    acts: { zara: Z({ poses: [[0, 'sitHold'], [T(276), 'sitReach']], faces: [[0, 'shock'], [T(276), 'nervous']] }), arman: A() },
    items: ZP, ov: [{ k: 'txt', text: '📞 HAMZA 💪', t0: T(275), t1: E(276), x: 64, y: 70, size: 70, color: '#ffffff' }, L('🔊 ON SPEAKER — HANDS FULL OF PORTFOLIO', T(276), E(276), { size: 62 })], sfx: [[T(275), 'ding']] },
  // 277 "Zara, 278 I heard you're stuck," Hamza said. 279 "I'm in the lobby. 280 I'm going to get you out."
  { t0: T(277), t1: E(280), set: 'lobby', cam: HC,
    acts: { hamza: HAM({ poses: [[0, 'phoneEarTalk'], [T(279), 'point'], [T(280), 'cool']], talk: [[T(277), E(280)]] }), kabir: st({ x: 3.4, z: -9.6, ry: -.5, poses: [[0, 'eat']], faces: [[0, 'deadpan']] }) },
    items: { ...HPH, snacks: { k: [[0, hand('kabir', 'L', [0, -.5, .1])]] } },
    ov: [B('hamza', "Zara... I heard you're stuck.", T(277), E(278)), B('hamza', "I'm in the lobby. 🏛️", T(279), E(279)), B('hamza', "I'm going to get you OUT. 💪", T(280), E(280))] },
  // 281 Zara said, "The rescue team is handling it." 282 Hamza said, "Rescue teams are slow. 283 I know a guy in facilities." 284 Of course Hamza knew a guy. 285 Hamza knows a guy for everything.
  { t0: T(281), t1: E(281), set: 'liftA', cam: CZ, acts: { zara: Z({ poses: [[0, 'sitTalk']], faces: [[0, 'deadpan']], talk: [[T(281), E(281)]] }), arman: A() }, items: ZP, ov: [B('zara', 'The rescue team is handling it.', T(281), E(281))] },
  { t0: T(282), t1: E(285), set: 'lobby', cam: HC,
    acts: { hamza: HAM({ poses: [[0, 'phoneEarTalk'], [T(283), 'thumbs'], [T(284), 'cool']], talk: [[T(282), E(283)]] }), kabir: st({ x: 3.4, z: -9.6, ry: -.5, poses: [[0, 'eat'], [T(284), 'shrug']], faces: [[0, 'deadpan']] }) },
    items: { ...HPH, snacks: { k: [[0, hand('kabir', 'L', [0, -.5, .1])]] } },
    ov: [B('hamza', 'Rescue teams are SLOW.', T(282), E(282)), B('hamza', 'I know a guy in facilities. 😎', T(283), E(283)), L('🙄 OF COURSE HAMZA "KNEW A GUY"', T(284), E(284)), CARD(T(285), E(285), [[T(285), '🔧 a guy for facilities'], [T(285, .3), '🍕 a guy for pizza'], [T(285, .6), '🚗 a guy for parking']], { title: "📇 HAMZA'S GUYS", x: 1380, y: 440, w: 560, size: 44 })] },
  // 286 "Stay calm," 287 he said. 288 "I'll handle it. 289 And Zara... when you're out, 290 we should talk. 291 Properly this time."
  { t0: T(286), t1: E(291), set: 'lobby', cam: { p: [0, 6.2, -1.4], p2: [0, 6, -2.4], l: [0, 5, -9], fov: 42 },
    acts: { hamza: HAM({ poses: [[0, 'phoneEarTalk'], [T(288), 'thumbs'], [T(289), 'phoneEar']], faces: [[0, 'smug'], [T(289), 'kiss']], talk: [[T(286), E(291)]] }) },
    items: HPH,
    ov: [B('hamza', 'Stay calm.', T(286), E(287)), B('hamza', "I'll handle it. 👍", T(288), E(288)), B('hamza', "And Zara... when you're out...", T(289), E(289)), B('hamza', '...we should TALK. 💌', T(290), E(290)), B('hamza', 'Properly this time.', T(291), E(291))] },
  // 292 The elevator went very quiet. 293 Zara said, 294 "Let's focus on the elevator first." 295 She hung up. 296 I studied the wall like it had suddenly become a masterpiece.
  { t0: T(292), t1: E(295), set: 'liftA', cam: S2,
    acts: { zara: Z({ poses: [[0, 'sitHold'], [T(294), 'sitTalk'], [T(295), 'sitReach']], faces: [[0, 'nervous'], [T(294), 'deadpan']], talk: [[T(294), E(294)]] }), arman: A({ poses: [[0, 'sitShiver']], faces: [[0, 'sad']] }) },
    items: ZP, ov: [L('🤫 THE ELEVATOR WENT VERY QUIET', T(292), E(292)), B('zara', "Let's focus on the elevator first.", T(293), E(294)), L('📵 SHE HUNG UP', T(295), E(295))] },
  { t0: T(296), t1: E(296), set: 'liftA', cam: { p: [-3.4, 4.6, 5], l: [-5, 3.6, -1], fov: 42 },
    acts: { arman: A({ ry: -1.1, poses: [[0, 'sitThink']], faces: [[0, 'deadpan']] }), zara: Z() },
    items: TOTE, ov: [L('🖼️ I STUDIED THE WALL — LIKE A MASTERPIECE', T(296), E(296), { size: 66 }), { k: 'txt', text: '🖼️✨', t0: T(296), t1: E(296), x: 20, y: 45, size: 120 }] },
  // 297 "He likes you," I said, 298 in the tone of a weather reporter announcing rain. 299 "I know," Zara said. 300 "He's been asking me out since September."
  { t0: T(297), t1: E(298), set: 'liftA', cam: CA,
    acts: { arman: A({ ry: .2, poses: [[0, 'sitPresent'], [T(298), 'sitPoint']], faces: [[0, 'deadpan']], talk: [[T(297), E(297)]] }), zara: Z() },
    items: TOTE, ov: [B('arman', 'He likes you.', T(297), E(297)), L('🌧️📺 ...LIKE A WEATHER REPORTER ANNOUNCING RAIN', T(298), E(298), { size: 60 })] },
  { t0: T(299), t1: E(300), set: 'liftA', cam: CZ,
    acts: { zara: Z({ ry: -.8, poses: [[0, 'sitFold'], [T(300), 'sitTalk']], faces: [[0, 'deadpan']], talk: [[T(299), E(300)]] }), arman: A({ ry: .8 }) },
    items: TOTE, ov: [B('zara', 'I know.', T(299), E(299)), B('zara', "He's been asking me out since SEPTEMBER. 📅", T(300), E(300))] },
  // 301 "And?" 302 I asked. 303 My voice did something embarrassing. 304 "And I keep saying I'm busy," she said. 305 "Because?" 306 I asked. 307 She looked at me.
  { t0: T(301), t1: E(306), set: 'liftA', cam: S2,
    acts: { arman: A({ ry: .9, poses: [[0, 'sitTalk'], [T(303), 'sitCover'], [T(305), 'sitTalk']], faces: [[0, 'nervous'], [T(303), 'scream'], [T(305), 'worried']], talk: [[T(301), E(302)], [T(305), E(306)]] }), zara: Z({ ry: -.9, poses: [[0, 'sit'], [T(304), 'sitTalk']], faces: [[0, 'smile'], [T(304), 'smug']], talk: [[T(304), E(304)]] }) },
    items: TOTE, ov: [B('arman', 'And?', T(301), E(302)), L('🎤😬 MY VOICE DID SOMETHING EMBARRASSING', T(303), E(303), { size: 64 }), B('zara', "And I keep saying I'm BUSY.", T(304), E(304)), B('arman', 'Because?', T(305), E(306))], sfx: [[T(303), 'squeak']] },
  { t0: T(307), t1: E(307), set: 'liftA', cam: { p: [.4, 4.4, 7.2], p2: [.4, 4.3, 6.6], l: [.7, 2.9, -2.4], fov: 40 },
    acts: { zara: Z({ ry: -1, poses: [[0, 'sitHold']], faces: [[0, 'smile']] }), arman: A({ ry: 1 }) },
    items: TOTE, ov: [L('👀 SHE LOOKED AT ME...', T(307), E(307))], sfx: [[T(307), 'heart']] },
];
