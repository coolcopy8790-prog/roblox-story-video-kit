// WHISPER — section 7 (182–217): Caleb's question, deciding to tell her, Thursday night, "Does he know?"
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH, WH } from './h.js';
import { NO, SE, LIB2, CN, CS, LIBW, ROW, FRONT, QD, DORM } from './wh.js';
const O = 182;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const MODEL = { lounge: { k: [[0, [5.5, 2.5, -6.6], { s: .8 }]] } };
const DK = { p: [-1.6, 4.8, 12], p2: [-1.6, 4.6, 10.6], l: [-1.6, 3.8, 0], fov: 40 };
export const SHOTS = [
  // 182 and I hated that I missed a thing I had promised myself I didn't want.
  { t0: 0, t1: E(182), set: 'lib', cam: CN, filter: 'saturate(.7)',
    acts: { nolan: NO({ poses: [[0, 'sitCover'], [T(182, .5), 'sitSad']], faces: [[0, 'sad'], [T(182, .5), 'worried']] }), serena: SE({ x: 7.2, ry: -.4, poses: [[0, 'sitWrite']], faces: [[0, 'sad']] }) },
    items: MODEL, ov: [L('💔 I MISSED THE THING I PROMISED I DIDN\'T WANT', 0, E(182), { size: 62 })] },
  // 183 That evening, 184 Caleb asked me the question I had been avoiding. 185 "If she never whispers your name again, 186 would you be relieved, 187 or would you be devastated?"
  { t0: T(183), t1: E(187), set: 'dormN', cam: DORM,
    acts: { caleb: st({ x: -2.2, z: .6, ry: .7, poses: [[0, 'cross'], [T(184), 'thinkHand'], [T(185), 'talk'], [T(186), 'raiseL'], [T(187), 'point']], talk: [[T(185), E(187)]], faces: [[0, 'deadpan'], [T(185), 'determined']] }),
      nolan: st({ x: 3, z: .4, ry: -.6, poses: [[0, 'phone'], [T(184, .5), 'idle'], [T(186), 'nervous'], [T(187), 'startled']], move: [[T(184), T(184, .6), { x: 2.4, ry: -.9 }]], faces: [[0, 'deadpan'], [T(185), 'nervous'], [T(187), 'shock']] }) },
    items: { phone: { hide: T(184, .5), k: [[0, hand('nolan', 'R', [0, -.3, .2])]] } },
    ov: [L('🌆 THAT EVENING...', T(183), E(183)), L('❓ THE QUESTION I\'D BEEN AVOIDING', T(184), E(184)), B('caleb', 'If she never whispers your name again...', T(185), E(185)), B('caleb', '...would you be RELIEVED 😌', T(186), E(186)), B('caleb', '...or DEVASTATED? 💔', T(187), E(187))] },
  // 188 I said relieved, 189 too fast. 190 He just looked at me. 191 We both knew the truth. 192 I was already in too deep,
  { t0: T(188), t1: E(192), set: 'dormN', cam: DORM,
    acts: { nolan: st({ x: 2.4, z: .4, ry: -.9, poses: [[0, 'thumbs'], [T(189), 'nervous'], [T(191), 'sad'], [T(192), 'coverFace']], talk: [[T(188), E(188)]], faces: [[0, 'smile'], [T(189), 'nervous'], [T(191), 'sad']] }),
      caleb: st({ x: -2.2, z: .6, ry: .7, poses: [[0, 'cross'], [T(190), 'thinkHand'], [T(191), 'pat']], move: [[T(191), T(191, .8), { x: .6, ry: .9 }]], faces: [[0, 'deadpan'], [T(190), 'smug'], [T(191), 'sad']] }) },
    ov: [B('nolan', 'Relieved! 👍', T(188), E(188)), L('⚡ ...TOO FAST.', T(189), E(189), { stamp: 1 }), L('😐 HE JUST LOOKED AT ME', T(190), E(190)), L('🫂 WE BOTH KNEW THE TRUTH', T(191), E(191)), L('🌊 ALREADY IN TOO DEEP', T(192), E(192), { color: RED })] },
  // 193 I decided I had to tell her. 194 Soon. 195 Before the rumor, 196 or my own guilt, 197 made the decision for me.
  { t0: T(193), t1: E(197), set: 'quad', cam: { p: [0, 5.6, 16], p2: [0, 5.4, 14.8], l: [0, 4.4, 5], fov: 40 },
    acts: { nolan: st({ x: -4, z: 4, ry: .6, poses: [[0, 'walk'], [T(193, .5), 'salute'], [T(194), 'point'], [T(195), 'walk'], [T(197), 'holdUp']], move: [[0, T(193, .5), { x: -1.4, ry: 0 }], [T(195), T(197), { x: 2.6, ry: -.4 }]], faces: [[0, 'nervous'], [T(193, .5), 'determined']] }) },
    ov: [L('📢 I HAD TO TELL HER', T(193), E(193)), L('⏰ SOON.', T(194), E(194), { stamp: 1 }), L('🗣️ BEFORE THE RUMOR...', T(195), E(195)), L('😖 ...OR MY GUILT...', T(196), E(196)), L('...DECIDED FOR ME', T(197), E(197))] },
  // 198 But before I could, 199 something happened that made telling her feel ten times harder.
  { t0: T(198), t1: E(199), set: 'dark', cam: { ...DK, shake: [T(199, .4), E(199)] },
    acts: { nolan: st({ x: -1.6, z: 0, ry: 0, poses: [[0, 'holdUp'], [T(199), 'startled'], [T(199, .5), 'grabFace']], faces: [[0, 'determined'], [T(199), 'shock']] }) },
    ov: [L('✋ BUT BEFORE I COULD...', T(198), E(198)), L('🔟✖️ TEN TIMES HARDER', T(199), E(199), { color: RED, stamp: 1 })], sfx: [[T(199), 'sting']] },
  // 200 It was a Thursday, late, 201 the library almost empty. 202 Serena and I were finishing the lounge model, and she was tired. 203 You could see it in the way she kept rubbing her eyes and whispering to herself while she worked.
  { t0: T(200), t1: E(201), set: 'libN', cam: LIBW,
    acts: { nolan: NO({ poses: [[0, 'sitWrite'], [T(201), 'sitThink']] }), serena: SE({ poses: [[0, 'sitWrite'], [T(201), 'sitHold']] }),
      mrsHart: st({ x: -2, z: -10.2, ry: 1.57, poses: [[0, 'walk']], move: [[0, E(201), { x: 1.6 }]], faces: [[0, 'deadpan']] }) },
    items: { ...MODEL, cart: { k: [[0, [-1, 0, -10.2], { r: [0, PI / 2, 0] }], [E(201), [2.6, 0, -10.2], { r: [0, PI / 2, 0], lin: 1 }]] } },
    ov: [L('🌙 THURSDAY — LATE', T(200), E(200)), L('📚 THE LIBRARY — ALMOST EMPTY', T(201), E(201))] },
  { t0: T(202), t1: E(203), set: 'libN', cam: LIB2,
    acts: { nolan: NO({ poses: [[0, 'sitWrite'], [T(202, .5), 'sitHold'], [T(203), 'sitWrite']], faces: [[0, 'smile']] }), serena: SE({ poses: [[0, 'sitWrite'], [T(202, .6), 'sitSleep'], [T(203), 'rubEyes'], [T(203, .5), 'sitWrite']], faces: [[0, 'smile'], [T(202, .6), 'sleep'], [T(203), 'deadpan']], talk: [[T(203, .5), E(203)]] }) },
    items: { ...MODEL, glue: { k: [[0, [6.3, 2.6, -6.8]]] } },
    ov: [L('🛋️ FINISHING THE LOUNGE MODEL', T(202), T(202, .6)), L('🥱 ...SHE WAS TIRED', T(202, .6), E(202)), L('👀 RUBBING HER EYES · 🤫 WHISPERING TO HERSELF', T(203), E(203), { size: 62 })] },
  // 204 Then she leaned over, close, and whispered, "Nolan." 205 The thought hit me like a splash of cold water: Does he know?
  { t0: T(204), t1: E(205), set: 'libN', cam: { ...LIB2, fov: 36 },
    acts: { serena: SE({ poses: [[0, 'sitWrite'], [T(204, .3), 'sitWhisper']], move: [[T(204), T(204, .4), { x: 6.55, ry: -.35 }]], talk: [[T(204, .6), E(204)]], faces: [[0, 'deadpan'], [T(205), 'worried']] }),
      nolan: NO({ poses: [[0, 'sitWrite'], [T(205), 'sitShiver']], faces: [[0, 'smile'], [T(205), 'shock']] }) },
    items: { ...MODEL, glue: { k: [[0, [6.3, 2.6, -6.8]]] } },
    ov: [WH('serena', 'Nolan.', T(204, .5), E(204)), L('💦 LIKE A SPLASH OF COLD WATER:', T(205), T(205, .5)), TH('serena', 'Does he know? 😶', T(205, .45), E(205))], sfx: [[T(205, .45), 'sting']] },
  // 206 I went completely still. 207 Does he know. 208 Know what? 209 That I could hear her? 210 That I liked her? 211 That Victor had started the rumor? 212 That she had been staring at me that first day in the library?
  { t0: T(206), t1: E(207), set: 'libN', cam: CN,
    acts: { nolan: NO({ poses: [[0, 'sitShiver']], faces: [[0, 'shock']], freezeAt: T(206, .2) }), serena: SE({ x: 6.55, ry: -.35, poses: [[0, 'sitWhisper']] }) },
    items: MODEL, ov: [L('🧊 I WENT COMPLETELY STILL', T(206), E(206)), L('"DOES HE KNOW."', T(207), E(207), { color: RED, stamp: 1 })] },
  { t0: T(208), t1: E(212), set: 'dark', cam: DK,
    acts: { nolan: st({ x: -3.4, z: 0, ry: .3, poses: [[0, 'thinkHand'], [T(209), 'point'], [T(210), 'coverFace'], [T(211), 'glare'], [T(212), 'grabFace']], faces: [[0, 'worried'], [T(209), 'shock'], [T(210), 'nervous'], [T(211), 'annoyed'], [T(212), 'scream']] }) },
    ov: [L('❓ KNOW WHAT?', T(208), E(208), { stamp: 1 }), CARD(T(209), E(212), [[T(209), '👂 that I can HEAR her?'], [T(210), '💗 that I LIKE her?'], [T(211), '😈 that VICTOR started the rumor?'], [T(212), '👀 that she was STARING that first day?']], { x: 1330, y: 440, w: 780, size: 40 })] },
  // 213 One sentence, 214 and it could mean ten different things, 215 and every single one of them made my heart try to escape through my ribs.
  { t0: T(213), t1: E(215), set: 'libN', cam: CN,
    acts: { nolan: NO({ poses: [[0, 'sitPoint'], [T(214), 'sitThink'], [T(215), 'sitShiver']], faces: [[0, 'worried'], [T(215), 'scream']] }), serena: SE({ x: 6.55, ry: -.35, poses: [[0, 'sitWhisper'], [T(214), 'sitHold']] }) },
    items: MODEL, ov: [L('☝️ ONE SENTENCE...', T(213), E(213)), { k: 'counter', a: 1, b: 10, t0: T(214), t1: E(214), fmt: '{n} MEANINGS 🤯', x: 50, y: 14, size: 80 }, L('💓 HEART TRYING TO ESCAPE THROUGH MY RIBS', T(215), E(215), { color: RED, size: 64 })], sfx: [[T(215), 'heart']] },
  // 216 She was looking at me, 217 waiting for me to answer whatever she had actually said out loud,
  { t0: T(216), t1: PDUR, set: 'libN', cam: LIB2,
    acts: { serena: SE({ poses: [[0, 'sitHold'], [T(217), 'sitChin']], move: [[0, T(216, .5), { ry: -.5 }]], faces: [[0, 'deadpan'], [T(217), 'worried']] }), nolan: NO({ poses: [[0, 'sitShiver'], [T(217), 'sitThink']], faces: [[0, 'shock'], [T(217), 'nervous']] }) },
    items: { ...MODEL, glue: { k: [[0, hand('serena', 'R', [0, -.3, .2])]] } },
    ov: [L('👀 SHE WAS LOOKING AT ME...', T(216), E(216)), L('⏳ WAITING FOR AN ANSWER...', T(217), PDUR, { y: 88 }), QM('nolan', T(217), PDUR)] },
];
