// WHISPER — section 5 (123–151): the full sentence, two lessons, Victor, the lounge project, small kind thoughts
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH, WH } from './h.js';
import { NO, SE, LIB2, CN, CS, LIBW, ROW, FRONT, QD, DORM } from './wh.js';
const O = 123;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const BOOKS = { sbook: { k: [[0, [6.7, 2.6, -7.1]]] }, book: { k: [[0, [4.3, 2.6, -7.1], { r: [-PI / 2, 0, 0] }]] } };
const CLS = { p: [0, 8.4, -7.4], p2: [0, 8.2, -6.9], l: [0, 3.2, 1.5], fov: 46 };
const HALL = { p: [0, 5.8, 12.4], p2: [0, 5.6, 11.6], l: [0, 4.1, 1.4], fov: 40 };
const DK = { p: [-1.6, 4.8, 12], p2: [-1.6, 4.6, 10.6], l: [-1.6, 3.8, 0], fov: 40 };
const MODEL = { lounge: { k: [[0, [5.5, 2.5, -6.6], { s: .8 }]] } };
export const SHOTS = [
  // 123 quieter than usual, 124 and I heard the rest of the thought she had been carrying for days: 125 I can't keep doing this with Nolan without telling him I like working with him more than anyone.
  { t0: 0, t1: E(125), set: 'hall', cam: HALL,
    acts: { serena: st({ x: -.9, z: 1.6, ry: .6, poses: [[0, 'whisper'], [T(124), 'nervous'], [T(125, .5), 'holdHand']], faces: [[0, 'sad'], [T(125), 'smile']], talk: [[0, E(123)]] }),
      nolan: st({ x: 1.4, z: 1.4, ry: -.7, poses: [[0, 'idle'], [T(124), 'startled'], [T(125, .6), 'grabFace']], faces: [[0, 'nervous'], [T(124), 'shock'], [T(125, .6), 'happy']] }) },
    ov: [L('🤫 ...QUIETER THAN USUAL', 0, E(123)), L('...THE REST OF THE THOUGHT:', T(124), E(124)), TH('serena', "I can't keep doing this with Nolan <b>without telling him I like working with him more than anyone.</b> 💛", T(125), E(125))], sfx: [[T(125), 'magic']] },
  // 126 The full sentence had been there all along. 127 I had only heard the first half, 128 and I had built a whole tragedy on it.
  { t0: T(126), t1: E(128), set: 'dark', cam: DK,
    acts: { nolan: st({ x: -3, z: 0, ry: .3, poses: [[0, 'present'], [T(127), 'point'], [T(128), 'coverFace']], faces: [[0, 'shock'], [T(128), 'sad']] }) },
    ov: [CARD(T(126), E(128), [[T(126), "I can't keep doing this with Nolan..."], [T(127), '...without telling him I like working with him more than anyone. 💛', { color: '#2fb36b' }]], { x: 1300, y: 420, w: 780, size: 40 }), L('✂️ I ONLY HEARD THE FIRST HALF', T(127), E(127)), L('🎭 ...AND BUILT A WHOLE TRAGEDY ON IT', T(128), E(128), { color: RED, size: 70 })] },
  // 129 I apologized for being distant, 130 blamed a headache, 131 and she forgave me too easily.
  { t0: T(129), t1: E(131), set: 'hall', cam: HALL,
    acts: { nolan: st({ x: 1.4, z: 1.4, ry: -.7, poses: [[0, 'talk'], [T(130), 'grabFace'], [T(131), 'nervous']], talk: [[T(129), E(130)]], faces: [[0, 'sad'], [T(130), 'worried'], [T(131), 'smile']] }),
      serena: st({ x: -.9, z: 1.6, ry: .6, poses: [[0, 'idle'], [T(131), 'nod'], [T(131, .5), 'pat']], move: [[T(131), T(131, .5), { x: -.2 }]], faces: [[0, 'worried'], [T(131), 'happy']] }) },
    ov: [B('nolan', 'Sorry I was distant... 😔', T(129), E(129)), B('nolan', '...headache. 🤕', T(130), E(130)), L('🤗 SHE FORGAVE ME TOO EASILY', T(131), E(131))] },
  // 132 But I went home knowing two things. 133 One: 134 her thoughts were not a shortcut to understanding her. 135 And two: 136 I was going to keep messing this up if I treated them like one.
  { t0: T(132), t1: E(136), set: 'dormN', cam: DORM,
    acts: { nolan: st({ x: -4.6, z: .2, ry: .6, poses: [[0, 'walk'], [T(133), 'point'], [T(134), 'thinkHand'], [T(135), 'present'], [T(136), 'headshake']], move: [[0, T(133), { x: -3.6, ry: .3 }]], faces: [[0, 'deadpan'], [T(133), 'determined'], [T(136), 'worried']] }) },
    ov: [CARD(T(132), E(136), [[T(132), '🏠 TWO THINGS I KNEW:'], [T(133), '1. Her thoughts ≠ a shortcut to her 🚫'], [T(135), '2. Treat them like one = mess it up 💥']], { x: 1320, y: 420, w: 800, size: 42 })] },
  // 137 Fate, or our professor, 138 decided to make my promise impossible. 139 For the midterm project, 140 we were put in a group of three: me, Serena, 141 and Victor.
  { t0: T(137), t1: E(141), set: 'lecture', board: 'lounge', cam: CLS,
    acts: { prof: st({ x: -4.5, z: -6.4, ry: .5, poses: [[0, 'present'], [T(139), 'point'], [T(140), 'paper']], talk: [[T(137), E(140)]], faces: [[0, 'smile']] }),
      nolan: ROW(-1.4, 0, { poses: [[0, 'sitWrite'], [T(140), 'sitPoint'], [T(141), 'sitSad']], faces: [[0, 'deadpan'], [T(140), 'happy'], [T(141), 'shock']] }), serena: ROW(1.2, 0, { poses: [[0, 'sitWrite'], [T(140, .5), 'sitLaugh']], faces: [[0, 'smile']] }),
      victor: ROW(3.8, 0, { poses: [[0, 'sitFold'], [T(141), 'sitPresent']], faces: [[0, 'smug']], showAt: T(140, .8) }), lily: ROW(-5, 3.5) },
    ov: [L('🎲 FATE... OR OUR PROFESSOR', T(137), E(138)), L('📋 MIDTERM PROJECT — GROUP OF THREE', T(139), E(140), { size: 70 }), L('😎 ...AND VICTOR.', T(141), E(141), { stamp: 1 })] },
  // 142 Victor is the kind of guy who enters a room like it's a stage and leaves like he deserves applause.
  { t0: T(142), t1: E(142), set: 'hall', cam: { p: [0, 6, 13], p2: [0, 5.8, 12], l: [0, 4, 0], fov: 42 },
    acts: { victor: st({ x: -6, z: 1, ry: 1.2, poses: [[0, 'walk'], [T(142, .35), 'armsOpen'], [T(142, .7), 'cool']], move: [[0, T(142, .35), { x: -1, ry: 0 }], [T(142, .7), E(142), { x: 4, ry: 1.3 }]], faces: [[0, 'smug']] }),
      lily: st({ x: 3, z: -1, ry: -.4, poses: [[0, 'idle'], [T(142, .7), 'clap']], faces: [[0, 'smile']] }), jake: st({ x: -3.5, z: -1, ry: .4, poses: [[0, 'idle'], [T(142, .7), 'clap']] }) },
    ov: [L('🎭 ENTERS A ROOM LIKE IT\'S A STAGE...', T(142), T(142, .6), { size: 72 }), L('👏 ...LEAVES LIKE HE DESERVES APPLAUSE', T(142, .6), E(142), { size: 72 })], sfx: [[T(142, .72), 'clap']] },
  // 143 Our project was a redesign proposal for the student lounge, 144 which meant weeks of quiet 145 library sessions, sketching, whispering over blueprints, 146 and Serena leaning close to say, "Nolan, look at this angle." 147 Every session was a minefield of whispers.
  { t0: T(143), t1: E(145), set: 'lib', cam: LIB2,
    acts: { nolan: NO({ poses: [[0, 'sitWrite'], [T(144), 'sitPoint'], [T(145, .5), 'sitWrite']], faces: [[0, 'smile']] }), serena: SE({ poses: [[0, 'sitPresent'], [T(144, .5), 'sitWrite'], [T(145), 'sitHold']], faces: [[0, 'happy']] }) },
    items: { ...MODEL, paper: { k: [[0, [5.5, 2.6, -7.2], { r: [-PI / 2, 0, 0], s: 1.6 }]] } },
    ov: [L('🛋️ STUDENT LOUNGE — REDESIGN PROPOSAL', T(143), E(143), { size: 70 }), L('📅 WEEKS OF QUIET LIBRARY SESSIONS', T(144), E(144)), L('✏️ SKETCHING · 🤫 WHISPERING OVER BLUEPRINTS', T(145), E(145), { size: 64 })] },
  { t0: T(146), t1: E(147), set: 'lib', cam: { ...LIB2, fov: 38 },
    acts: { serena: SE({ poses: [[0, 'sitPoint'], [T(146, .3), 'sitWhisper'], [T(147), 'sitWrite']], move: [[T(146, .2), T(146, .5), { x: 6.55, ry: -.35 }], [T(147), T(147, .4), { x: 6.7, ry: -.15 }]], talk: [[T(146, .4), E(146)]], faces: [[0, 'happy']] }),
      nolan: NO({ poses: [[0, 'sitWrite'], [T(146, .5), 'sitShiver'], [T(147), 'sitCover']], faces: [[0, 'smile'], [T(146, .5), 'nervous']] }) },
    items: MODEL, ov: [WH('serena', 'Nolan, look at this angle. 📐', T(146, .4), E(146)), L('💣 EVERY SESSION — A MINEFIELD OF WHISPERS', T(147), E(147), { color: RED, size: 68 })] },
  // 148 But here's the thing I didn't expect. 149 Her thoughts, when I accidentally heard them, were mostly kind. 150 Not grand romantic confessions. 151 Small things.
  { t0: T(148), t1: PDUR, set: 'lib', cam: LIB2,
    acts: { nolan: NO({ poses: [[0, 'sitThink'], [T(149), 'sitHold'], [T(150), 'sitNod']], faces: [[0, 'deadpan'], [T(149), 'smile'], [T(151), 'happy']] }), serena: SE({ poses: [[0, 'sitWrite'], [T(149, .5), 'sitLaugh'], [T(151), 'sitHold']], faces: [[0, 'smile'], [T(149, .5), 'happy']] }) },
    items: MODEL, ov: [L("❓ HERE'S WHAT I DIDN'T EXPECT...", T(148), E(148)), L('💛 HER THOUGHTS WERE MOSTLY KIND', T(149), E(149)), L('💍❌ NOT GRAND CONFESSIONS', T(150), E(150)), L('🌱 SMALL THINGS.', T(151), PDUR, { stamp: 1 })] },
];
