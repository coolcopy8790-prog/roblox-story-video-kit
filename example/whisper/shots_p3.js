// WHISPER — section 3 (62–91): the promise, chronic whisperer, avoiding her, the system, traffic cone
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH, WH } from './h.js';
import { NO, SE, LIB2, CN, CS, LIBW, ROW, FRONT, QD, DORM } from './wh.js';
const O = 62;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const BOOKS = { sbook: { k: [[0, [6.7, 2.6, -7.1]]] }, book: { k: [[0, [4.3, 2.6, -7.1], { r: [-PI / 2, 0, 0] }]] } };
const CLS = { p: [0, 8.4, -7.4], p2: [0, 8.2, -6.9], l: [0, 3.2, 1.5], fov: 46 };
const HALL = { p: [0, 6, 13], p2: [0, 5.8, 12], l: [0, 4, 0], fov: 42 };
export const SHOTS = [
  // 62 If it happened again, 63 I would not use it. 64 I would not listen on purpose. 65 I would treat every whisper like a door I was not allowed to open.
  { t0: 0, t1: E(65), set: 'dormN', cam: DORM,
    acts: { nolan: st({ x: -2.6, z: 0, ry: .3, poses: [[0, 'salute'], [T(63), 'headshake'], [T(64), 'coverFace'], [T(65), 'stepBack']], faces: [[0, 'determined'], [T(64), 'deadpan'], [T(65), 'nervous']], move: [[T(65), E(65), { x: -3.4, ry: .5 }]] }) },
    ov: [CARD(0, E(65), [[0, '📜 MY PROMISE:'], [T(63), '❌ I will NOT use it'], [T(64), '🙉 I will NOT listen on purpose'], [T(65), '🚪 every whisper = a door I can\'t open']], { x: 1340, y: 420, w: 760, size: 44 })] },
  // 66 I kept that promise for exactly eleven hours.
  { t0: T(66), t1: E(66), set: 'dorm', cam: DORM,
    acts: { nolan: st({ x: -2, z: 0, ry: .3, poses: [[0, 'walk'], [T(66, .6), 'shrug']], move: [[0, T(66, .6), { x: .5, ry: 0 }]], faces: [[0, 'smile'], [T(66, .6), 'nervous']] }) },
    ov: [L('⏰ PROMISE KEPT FOR...', T(66), T(66, .5)), L('1️⃣1️⃣ EXACTLY ELEVEN HOURS', T(66, .5), E(66), { stamp: 1, color: RED })] },
  // 67 The problem with promising not to listen is that whispers are everywhere when your crush is a chronic whisperer.
  { t0: T(67), t1: E(67), set: 'quad', cam: QD,
    acts: { serena: st({ x: -3, z: 4, ry: .5, poses: [[0, 'walk'], [T(67, .4), 'whisper']], move: [[0, T(67, .4), { x: -.6, ry: .7 }]], faces: [[0, 'smile']], talk: [[T(67, .5), E(67)]] }), nolan: st({ x: 2.4, z: 4.4, ry: -.6, poses: [[0, 'idle'], [T(67, .5), 'startled']], faces: [[0, 'smile'], [T(67, .5), 'nervous']] }) },
    ov: [L('🤫🤫🤫 WHISPERS EVERYWHERE', T(67), T(67, .55)), L('🏆 A CHRONIC WHISPERER', T(67, .55), E(67), { stamp: 1 })] },
  // 68 Serena whispers when the professor is talking.
  { t0: T(68), t1: E(68), set: 'lecture', board: 'design', cam: CLS,
    acts: { serena: ROW(1.2, 0, { poses: [[0, 'sitWrite'], [T(68, .3), 'sitTalk']], talk: [[T(68, .3), E(68)]], faces: [[0, 'smile']] }), nolan: ROW(-1.4, 0, { poses: [[0, 'sitWrite'], [T(68, .5), 'sitShiver']], faces: [[0, 'smile'], [T(68, .5), 'nervous']] }), prof: st({ x: -4.5, z: -6.4, ry: .5, poses: [[0, 'present'], [T(68, .5), 'point']], talk: [[0, E(68)]] }), lily: ROW(-5, 3.5), jake: ROW(5, 3.5) },
    ov: [L('👨‍🏫 WHEN THE PROFESSOR IS TALKING', T(68), E(68)), WH('serena', 'Nolan...', T(68, .35), E(68))] },
  // 69 She whispers in the library because Mrs. Hart, our librarian, 70 has hearing like a security camera.
  { t0: T(69), t1: E(70), set: 'lib', cam: LIBW,
    acts: { serena: SE({ poses: [[0, 'sitWrite'], [T(69, .3), 'sitWhisper']], move: [[T(69, .2), T(69, .5), { x: 6.55, ry: -.35 }]], faces: [[0, 'smile']] }), nolan: NO({ poses: [[0, 'sitWrite'], [T(70), 'sitShiver']], faces: [[0, 'smile'], [T(70), 'nervous']] }),
      mrsHart: st({ x: 9.2, z: -9.6, ry: -.9, poses: [[0, 'books'], [T(70), 'glare']], move: [[T(70), T(70, .4), { ry: -1.6 }]], faces: [[0, 'deadpan'], [T(70), 'annoyed']] }) },
    items: BOOKS, ov: [L('📚 IN THE LIBRARY...', T(69), T(69, .45)), L('👵 MRS. HART — OUR LIBRARIAN', T(69, .45), E(69)), L('📹 HEARING LIKE A SECURITY CAMERA', T(70), E(70), { color: RED })] },
  // 71 I started doing ridiculous things to avoid it. 72 I wore headphones with no music playing.
  { t0: T(71), t1: E(72), set: 'quad', cam: QD,
    acts: { nolan: st({ x: -3, z: 4, ry: .4, poses: [[0, 'walk'], [T(72), 'cool'], [T(72, .6), 'dance']], move: [[0, T(72), { x: 0, ry: 0 }]], faces: [[0, 'nervous'], [T(72), 'deadpan']] }) },
    items: { headphones: { k: [[0, hand('nolan', 'H', [0, .6, 0])]] } },
    ov: [L('🤪 RIDICULOUS THINGS TO AVOID IT', T(71), E(71)), L('🎧 HEADPHONES — WITH NO MUSIC 🔇', T(72), E(72))] },
  // 73 I nodded at her from far away like a bobblehead so she wouldn't need to come closer.
  { t0: T(73), t1: E(73), set: 'quad', cam: { p: [0, 6, 18], p2: [0, 5.8, 17], l: [0, 4, 3], fov: 42 },
    acts: { nolan: st({ x: 5, z: 3, ry: -.6, poses: [[0, 'nod'], [T(73, .5), 'nod']], faces: [[0, 'smile']] }), serena: st({ x: -5, z: 3, ry: .6, poses: [[0, 'wave'], [T(73, .6), 'shrug']], faces: [[0, 'happy'], [T(73, .6), 'deadpan']] }) },
    ov: [L('🙂‍↕️ NODDING FROM FAR AWAY — LIKE A BOBBLEHEAD', T(73), E(73), { size: 64 })] },
  // 74 Once, she leaned toward me in the hallway and I actually stepped backward into a potted plant. 75 A whole plant.
  { t0: T(74), t1: E(75), set: 'hall', cam: HALL,
    acts: { serena: st({ x: -2.5, z: 1.4, ry: .8, poses: [[0, 'walk'], [T(74, .3), 'whisper']], move: [[0, T(74, .3), { x: -.8 }]], faces: [[0, 'smile'], [T(75), 'shock']] }),
      nolan: st({ x: 1, z: 1.4, ry: -.8, poses: [[0, 'idle'], [T(74, .45), 'stepBack'], [T(74, .75), 'slipFall']], move: [[T(74, .45), T(74, .75), { x: 2.6, z: 1 }]], faces: [[0, 'smile'], [T(74, .45), 'scream']] }) },
    items: { plant: { k: [[0, [3.4, 0, .6]], [T(74, .7), [3.4, 0, .6]], [T(74, .85), [4.2, .4, .4], { r: [0, 0, -1.4] }]] } },
    ov: [L('🚶‍♀️ SHE LEANED TOWARD ME...', T(74), T(74, .45)), L('🪴 ...STEPPED BACK INTO A POTTED PLANT', T(74, .45), E(74), { size: 68 }), L('🪴 A WHOLE PLANT.', T(75), E(75), { stamp: 1 })], sfx: [[T(74, .8), 'crash']] },
  // 76 Caleb filmed it. 77 He said, 78 "You're avoiding your crush so hard you're becoming furniture." 79 I told him I was being respectful. 80 He said, 81 "You're being a fern."
  { t0: T(76), t1: E(81), set: 'hall', cam: HALL,
    acts: { caleb: st({ x: -2.2, z: 2, ry: .6, poses: [[0, 'holdUpCam'], [T(77), 'laugh'], [T(79), 'cross'], [T(81), 'point']], faces: [[0, 'laugh'], [T(79), 'smug']], talk: [[T(77), E(78)], [T(80), E(81)]] }),
      nolan: st({ x: 2.6, z: 1, ry: -.6, poses: [[0, 'stand'], [T(79), 'salute'], [T(81, .3), 'coverFace']], move: [[0, T(77), { x: 1.4, ry: -.9 }]], faces: [[0, 'nervous'], [T(79), 'determined'], [T(81, .3), 'sad']], talk: [[T(79), E(79)]] }) },
    items: { phone: { show: 0, hide: T(77), k: [[0, hand('caleb', 'R', [0, -.2, .3])]] }, plant: { k: [[0, [4.2, .4, .4], { r: [0, 0, -1.4] }]] } },
    ov: [L('📱 CALEB FILMED IT', T(76), E(76)), B('caleb', "Avoiding her so hard you're becoming FURNITURE 🪑", T(77), E(78)), B('nolan', "I'm being respectful. 🫡", T(79), E(79)), B('caleb', "You're being a FERN. 🌿", T(80), E(81))], sfx: [[T(76), 'shutter']] },
  // 82 I even tried a system. 83 If Serena needed me, 84 I would point at my notebook, 85 then at her, 86 then give a thumbs-up, 87 like a man communicating with airport ground crew.
  { t0: T(82), t1: E(87), set: 'lib', cam: LIB2,
    acts: { nolan: NO({ poses: [[0, 'sitThink'], [T(83), 'sitWrite'], [T(84), 'sitPoint'], [T(85), 'sitGive'], [T(86), 'sitPresent'], [T(87), 'sitPoint'], [T(87, .5), 'sitPresent']], move: [[T(85), T(85, .5), { ry: -.4 }], [T(87), T(87, .5), { ry: .2 }]], faces: [[0, 'determined']] }),
      serena: SE({ poses: [[0, 'sitWrite'], [T(84), 'sitLookDown'], [T(86), 'sitChin']], faces: [[0, 'smile'], [T(85), 'deadpan']] }) },
    items: { ...BOOKS, notebook: { k: [[0, [4.6, 2.6, -6.9], { r: [-PI / 2, 0, 0] }]] } },
    ov: [L('🛠️ I EVEN TRIED A SYSTEM', T(82), E(83)), L('👉📓 POINT AT MY NOTEBOOK', T(84), E(84)), L('👉👩🏽 ...THEN AT HER', T(85), E(85)), L('👍 ...THEN A THUMBS-UP', T(86), E(86)), L('✈️🦺 AIRPORT GROUND CREW', T(87), E(87), { stamp: 1 })] },
  // 88 She watched this performance once and whispered, "Nolan, are you okay?" 89 and I heard: 90 He is acting like a traffic cone and it is somehow endearing. 91 A traffic cone. 92->next
  { t0: T(88), t1: PDUR, set: 'lib', cam: LIB2,
    acts: { serena: SE({ poses: [[0, 'sitChin'], [T(88, .5), 'sitWhisper'], [T(90), 'sitLaughHide']], move: [[T(88, .4), T(88, .7), { x: 6.55, ry: -.35 }], [T(90), T(90, .4), { x: 6.7, ry: -.15 }]], talk: [[T(88, .6), E(88)]], faces: [[0, 'deadpan'], [T(88, .5), 'worried'], [T(90), 'happy']] }),
      nolan: NO({ poses: [[0, 'sitPresent'], [T(89), 'sitShiver'], [T(91), 'sitCover']], faces: [[0, 'determined'], [T(89), 'shock'], [T(91), 'nervous']] }) },
    items: BOOKS, ov: [WH('serena', 'Nolan, are you okay?', T(88, .55), E(88)), L('...AND I HEARD:', T(89), E(89)), TH('serena', 'He is acting like a traffic cone and it is somehow endearing. 🚧💗', T(90), E(90)), L('🚧 A TRAFFIC CONE.', T(91), PDUR, { stamp: 1 })], sfx: [[T(90), 'magic']] },
];
