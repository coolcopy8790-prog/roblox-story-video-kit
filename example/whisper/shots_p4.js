// WHISPER — section 4 (92–122): endearing, telling Caleb, "please say no", the half-thought, switching seats
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH, WH } from './h.js';
import { NO, SE, LIB2, CN, CS, LIBW, ROW, FRONT, QD, DORM } from './wh.js';
const O = 92;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const BOOKS = { sbook: { k: [[0, [6.7, 2.6, -7.1]]] }, book: { k: [[0, [4.3, 2.6, -7.1], { r: [-PI / 2, 0, 0] }]] } };
const CLS = { p: [0, 8.4, -7.4], p2: [0, 8.2, -6.9], l: [0, 3.2, 1.5], fov: 46 };
const HALL = { p: [0, 6, 13], p2: [0, 5.8, 12], l: [0, 4, 0], fov: 42 };
export const SHOTS = [
  // 92 Endearing.
  { t0: 0, t1: E(92), set: 'lib', cam: CN,
    acts: { nolan: NO({ poses: [[0, 'sitCover'], [T(92, .4), 'sitLaugh']], faces: [[0, 'nervous'], [T(92, .4), 'happy']] }), serena: SE() },
    items: BOOKS, ov: [L('💗 ...ENDEARING.', 0, E(92), { stamp: 1, color: '#ff8fc8' }), { k: 'hearts', who: 'nolan', t0: T(92, .3), t1: E(92) }] },
  // 93 I was not protecting her privacy. 94 I was just hiding from the fact that I had a secret I owed her.
  { t0: T(93), t1: E(94), set: 'dark', cam: { p: [-1.6, 4.8, 12], p2: [-1.6, 4.6, 10.6], l: [-1.6, 3.8, 0], fov: 40 },
    acts: { nolan: st({ x: -1.6, z: 0, ry: 0, poses: [[0, 'headshake'], [T(93, .6), 'sad'], [T(94), 'coverFace'], [T(94, .6), 'lookDown']], move: [[T(94), E(94), { x: -2.4, ry: .5 }]], faces: [[0, 'sad'], [T(94), 'worried']] }) },
    ov: [L('🛡️❌ NOT PROTECTING HER PRIVACY', T(93), E(93)), L('🙈 HIDING A SECRET I OWED HER', T(94), E(94), { color: RED })] },
  // 95 I did tell Caleb eventually, 96 because carrying a secret like that alone makes you start talking to houseplants.
  { t0: T(95), t1: E(96), set: 'dorm', cam: DORM,
    acts: { nolan: st({ x: -1.6, z: .4, ry: .4, poses: [[0, 'talk'], [T(96), 'thinkHand'], [T(96, .5), 'talk']], move: [[T(96), T(96, .4), { x: 1.6, ry: .9 }]], talk: [[T(95), E(95)], [T(96, .5), E(96)]], faces: [[0, 'nervous'], [T(96, .5), 'smile']] }),
      caleb: st({ x: -4.2, z: 1, ry: .7, poses: [[0, 'cross'], [T(95, .5), 'startled'], [T(96, .5), 'laughHold']], faces: [[0, 'deadpan'], [T(95, .5), 'shock'], [T(96, .5), 'laugh']] }) },
    items: { plant: { k: [[0, [3.4, 0, 1.4]]] } },
    ov: [L('🗣️ I TOLD CALEB — EVENTUALLY', T(95), E(95)), L('🪴 ...OR I\'D START TALKING TO HOUSEPLANTS', T(96), E(96), { size: 70 }), B('nolan', 'Hi, Fern. 🌿', T(96, .55), E(96))] },
  // 97 Then, the next day in the library, Serena whispered, "Nolan, is this seat taken?" and I heard: 98 Please say no, 99 I saved my best questions for him.
  { t0: T(97), t1: E(99), set: 'lib', cam: LIB2,
    acts: { serena: st({ x: 9, z: -4, y: 0, ry: -1.2, poses: [[0, 'walk'], [T(97, .3), 'whisper'], [T(98), 'sitHold']], move: [[0, T(97, .3), { x: 7.4, z: -6.6, ry: -.6 }], [T(97, .9), T(98), { x: 6.7, z: -7.9, ry: -.15 }], [T(98, -.01), T(98), { y: 1.1 }]], talk: [[T(97, .3), T(97, .7)]], faces: [[0, 'smile'], [T(98), 'happy']] }),
      nolan: NO({ poses: [[0, 'sitWrite'], [T(97, .7), 'sitShiver'], [T(99), 'sitNod']], faces: [[0, 'smile'], [T(97, .7), 'shock'], [T(99), 'happy']] }) },
    items: { ...BOOKS, sbook: { show: T(98), k: [[0, [6.7, 2.6, -7.1]]] } },
    ov: [L('📅 NEXT DAY — THE LIBRARY', T(97), T(97, .3)), WH('serena', 'Nolan, is this seat taken?', T(97, .3), T(97, .75)), L('...AND I HEARD:', T(97, .75), E(97)), TH('serena', 'Please say no, I saved my best questions for him. 📝', T(98), E(99))], sfx: [[T(98), 'magic']] },
  // 100 I looked at Caleb across the room and mouthed, "It happened." 101 His eyes went huge. 102 He mouthed back, 103 "WHAT DID SHE THINK?" 104 I shook my head so hard Mrs. Hart looked up.
  { t0: T(100), t1: E(103), set: 'lib', cam: LIBW,
    acts: { nolan: NO({ poses: [[0, 'sitPoint'], [T(102), 'sitShiver']], move: [[0, T(100, .3), { ry: .7 }]], talk: [[T(100, .4), E(100)]], faces: [[0, 'shock']] }), serena: SE({ poses: [[0, 'sitWrite']] }),
      caleb: st({ x: -.5, z: -10.4, ry: .5, poses: [[0, 'books'], [T(101), 'grabFace'], [T(102), 'armsOpen']], faces: [[0, 'deadpan'], [T(101), 'shock']], talk: [[T(102), E(103)]] }) },
    items: BOOKS, ov: [B('nolan', '(it... happened 😶)', T(100, .4), E(100)), L('😳 HIS EYES WENT HUGE', T(101), E(101)), B('caleb', '(WHAT DID SHE THINK?!) 😱', T(102), E(103))] },
  { t0: T(104), t1: E(104), set: 'lib', cam: LIBW,
    acts: { nolan: NO({ ry: .7, poses: [[0, 'sitShiver']], move: [[0, E(104), { ry: .4 }]], faces: [[0, 'nervous']] }), serena: SE({ poses: [[0, 'sitWrite'], [T(104, .5), 'sitThink']] }), caleb: st({ x: -.5, z: -10.4, ry: .5, poses: [[0, 'armsOpen'], [T(104, .5), 'books']] }),
      mrsHart: st({ x: 1.5, z: -10, ry: .5, poses: [[0, 'books'], [T(104, .5), 'glare']], faces: [[0, 'deadpan'], [T(104, .5), 'annoyed']], move: [[T(104, .4), T(104, .7), { ry: 1.1 }]] }) },
    items: BOOKS, ov: [L('🙅 I SHOOK MY HEAD SO HARD...', T(104), T(104, .5)), L('👵👀 ...MRS. HART LOOKED UP', T(104, .5), E(104))] },
  // 105 Then came the half-thought that nearly destroyed everything. 106 We were leaving class, 107 and Serena whispered my name to return my pen.
  { t0: T(105), t1: E(105), set: 'dark', cam: { p: [0, 4.8, 12], p2: [0, 4.6, 10.4], l: [0, 3.8, 0], fov: 40, shake: [T(105, .5), E(105)] },
    acts: { nolan: st({ x: 0, z: 0, ry: 0, poses: [[0, 'idle'], [T(105, .4), 'startled']], faces: [[0, 'worried'], [T(105, .4), 'shock']] }) },
    ov: [L('✂️ THE HALF-THOUGHT...', T(105), T(105, .45)), L('💥 ...THAT NEARLY DESTROYED EVERYTHING', T(105, .45), E(105), { color: RED })], sfx: [[T(105, .5), 'sting']] },
  { t0: T(106), t1: E(107), set: 'hall', cam: HALL,
    acts: { nolan: st({ x: -5, z: 1.4, ry: 1.2, poses: [[0, 'walk'], [T(107), 'idle'], [T(107, .5), 'reach']], move: [[0, T(107), { x: -1, ry: .5 }]], faces: [[0, 'smile']] }),
      serena: st({ x: -6.5, z: 1.8, ry: 1.2, poses: [[0, 'walk'], [T(107), 'whisper'], [T(107, .5), 'give']], move: [[0, T(107), { x: 1.4, z: 1.6, ry: -.7 }]], talk: [[T(107, .1), T(107, .5)]], faces: [[0, 'smile']] }) },
    items: { pen: { k: [[0, hand('serena', 'R', [0, -.3, .15])]] } },
    ov: [L('🚪 LEAVING CLASS...', T(106), E(106)), WH('serena', 'Nolan — your pen. 🖊️', T(107, .1), E(107))] },
  // 108 The thought I heard was: 109 I can't keep doing this with Nolan. 110 That was it. 111 One sentence.
  { t0: T(108), t1: E(111), set: 'hall', cam: { p: [0, 5.6, 10.4], p2: [0, 5.4, 9.6], l: [0, 4.2, 1.4], fov: 40 },
    acts: { nolan: st({ x: -1, z: 1.4, ry: .5, poses: [[0, 'idle'], [T(109, .3), 'startled'], [T(110), 'sad']], faces: [[0, 'smile'], [T(109, .3), 'shock'], [T(110), 'sad']] }),
      serena: st({ x: 1.4, z: 1.6, ry: -.5, poses: [[0, 'give'], [T(109), 'idle'], [T(110), 'wave']], move: [[T(110), E(111), { x: 4, ry: 1 }]], faces: [[0, 'smile'], [T(109), 'worried']] }) },
    items: { pen: { k: [[0, hand('nolan', 'R', [0, -.3, .15])]] } },
    ov: [L('THE THOUGHT I HEARD WAS:', T(108), E(108)), TH('serena', "I can't keep doing this with Nolan. ✂️", T(109), E(109)), L('...THAT WAS IT.', T(110), E(110)), L('☝️ ONE SENTENCE.', T(111), E(111), { stamp: 1 })], sfx: [[T(109), 'magic']] },
  // 112 My brain, 113 being a dramatic disaster, 114 filled in the rest instantly.
  { t0: T(112), t1: E(114), set: 'dark', cam: { p: [0, 4.8, 12], p2: [0, 4.6, 10.4], l: [0, 3.8, 0], fov: 40 },
    acts: { nolan: st({ x: 0, z: 0, ry: 0, poses: [[0, 'thinkHand'], [T(113), 'grabFace'], [T(114), 'flail']], faces: [[0, 'worried'], [T(113), 'scream']] }) },
    ov: [L('🧠 MY BRAIN...', T(112), E(112)), L('🎭 A DRAMATIC DISASTER', T(113), E(113)), L('⚡ FILLED IN THE REST — INSTANTLY', T(114), E(114), { color: RED })] },
  // 115 I spent the whole afternoon replaying every conversation we'd ever had, hunting for the moment I became too much.
  { t0: T(115), t1: E(115), set: 'dorm', cam: DORM,
    acts: { nolan: st({ x: -2.5, z: .4, ry: .6, poses: [[0, 'walk'], [T(115, .35), 'thinkHand'], [T(115, .6), 'walk'], [T(115, .85), 'coverFace']], move: [[0, T(115, .35), { x: 2, ry: -.6 }], [T(115, .6), T(115, .85), { x: -1, ry: .5 }]], faces: [[0, 'worried'], [T(115, .85), 'sad']] }) },
    ov: [L('🔁 REPLAYING EVERY CONVERSATION...', T(115), T(115, .5)), L('🔍 HUNTING FOR WHEN I BECAME "TOO MUCH"', T(115, .5), E(115), { size: 68 }), { k: 'counter', a: 1, b: 47, t0: T(115), t1: E(115), fmt: '💬 #{n}', x: 82, y: 30, size: 70 }] },
  // 116 I stopped texting her about the project. 117 I answered her messages with one word.
  { t0: T(116), t1: E(117), set: 'dorm', cam: DORM,
    acts: { nolan: st({ x: -1, z: .4, ry: .2, poses: [[0, 'phone'], [T(116, .5), 'headshake'], [T(117), 'phone']], faces: [[0, 'sad'], [T(117), 'deadpan']] }) },
    items: { phone: { k: [[0, hand('nolan', 'R', [0, -.3, .2])]] } },
    ov: [L('📵 STOPPED TEXTING HER', T(116), E(116)), B('nolan', '📱 "ok."', T(117), E(117)), L('1️⃣ ONE-WORD ANSWERS', T(117), E(117))] },
  // 118 I even switched seats the next day, 119 which, in college, is basically a declaration of war.
  { t0: T(118), t1: E(119), set: 'lecture', board: 'design', cam: CLS,
    acts: { nolan: st({ x: -1.4, z: .45, ry: PI, poses: [[0, 'walk'], [T(118, .6), 'sitLookDown']], move: [[0, T(118, .5), { x: -4.8, z: 3.95 }], [T(118, .5), T(118, .6), { y: 1.1 }]], faces: [[0, 'nervous'], [T(119), 'sad']] }),
      serena: ROW(1.2, 0, { poses: [[0, 'sitHold'], [T(118, .5), 'sitSad'], [T(119), 'sitThink']], faces: [[0, 'smile'], [T(118, .5), 'shock'], [T(119), 'sad']] }), jake: ROW(5, 3.5) },
    ov: [L('💺➡️💺 I SWITCHED SEATS', T(118), E(118)), L('⚔️ ...BASICALLY A DECLARATION OF WAR', T(119), E(119), { color: RED })] },
  // 120 Serena noticed. 121 Of course she noticed. 122 She whispered my name after class,
  { t0: T(120), t1: PDUR, set: 'hall', cam: HALL,
    acts: { serena: st({ x: -4, z: 1.6, ry: .9, poses: [[0, 'sad'], [T(121), 'walk'], [T(122), 'whisper']], move: [[T(121), T(122), { x: -.9 }]], faces: [[0, 'sad']], talk: [[T(122, .3), PDUR]] }),
      nolan: st({ x: 2, z: 1.4, ry: -1.2, poses: [[0, 'walk'], [T(121, .5), 'idle'], [T(122, .3), 'startled']], move: [[0, T(121, .5), { x: 1.4, ry: -.7 }]], faces: [[0, 'sad'], [T(122, .3), 'nervous']] }) },
    ov: [L('👀 SERENA NOTICED.', T(120), E(120)), L('...OF COURSE SHE NOTICED.', T(121), E(121)), WH('serena', 'Nolan...', T(122, .3), PDUR)] },
];
