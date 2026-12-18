// WHISPER — section 2 (36–61): rule four, who Serena is, guilt, the first kind thought
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH, WH } from './h.js';
import { NO, SE, LIB2, CN, CS, LIBW, ROW, FRONT, QD, DORM } from './wh.js';
const O = 36;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const BOOKS = { sbook: { k: [[0, [6.7, 2.6, -7.1]]] }, book: { k: [[0, [4.3, 2.6, -7.1], { r: [-PI / 2, 0, 0] }]] } };
const DK = { p: [-1.6, 4.8, 12], p2: [-1.6, 4.6, 10.6], l: [-1.6, 3.8, 0], fov: 40 };
const CLS = { p: [0, 8.4, -7.4], p2: [0, 8.2, -6.9], l: [0, 3.2, 1.5], fov: 46 };
export const SHOTS = [
  // 36 that one sentence can be a half-thought. 37 It can be incomplete, out of context, 38 or the exact opposite of what she decides to say a second later.
  { t0: 0, t1: E(38), set: 'dark', cam: DK,
    acts: { nolan: st({ x: -3, z: 0, ry: .3, poses: [[0, 'thinkHand'], [T(37), 'shrug'], [T(38), 'headshake']], faces: [[0, 'worried'], [T(38), 'nervous']] }), serena: st({ x: 1.6, z: -1, ry: -.4, poses: [[0, 'idle'], [T(38), 'talk']], faces: [[0, 'smile']], talk: [[T(38, .3), E(38)]] }) },
    ov: [L('✂️ ...IT CAN BE A HALF-THOUGHT', 0, E(36)), TH('serena', "I can't keep doing this with... ✂️", T(36, .3), E(37), { dx: -80 }), L('🧩 INCOMPLETE · OUT OF CONTEXT', T(37), E(37), { size: 76, y: 88 }), L('🔄 ...OR THE EXACT OPPOSITE OF WHAT SHE SAYS', T(38), E(38), { size: 70 })] },
  // 39 Serena and I have been in the same Design Theory class since the start of the semester. 40 She sits two seats away from me,
  { t0: T(39), t1: E(40), set: 'lecture', board: 'design', cam: CLS,
    acts: { nolan: ROW(-2.5, 0, { poses: [[0, 'sitWrite'], [T(40), 'sitPoint']], faces: [[0, 'smile']], move: [[T(40), T(40, .4), { ry: PI - .5 }]] }), serena: ROW(2.5, 0, { poses: [[0, 'sitWrite'], [T(40, .3), 'sitHold']], faces: [[0, 'smile']] }), lily: ROW(-5, 3.5), jake: ROW(5, 3.5), ava: ROW(0, 3.5),  prof: st({ x: -5, z: -7, ry: .5, poses: [[0, 'point'], [T(40), 'present']], talk: [[0, E(40)]] }) },
    ov: [L('📐 DESIGN THEORY 210', T(39), E(39)), L('💺 💺 — TWO SEATS AWAY', T(40), E(40))] },
  // 41 always with three pens and a sketchbook covered in stickers, 42 and this habit of whispering people's names when she wanted their attention quietly.
  { t0: T(41), t1: E(42), set: 'lecture', board: 'design', cam: { p: [.8, 8.2, -7.4], p2: [.8, 8, -6.9], l: [.8, 3.2, 1.5], fov: 40 },
    acts: { serena: ROW(2.5, 0, { poses: [[0, 'sitHold'], [T(41, .5), 'sitPresent'], [T(42), 'sitTalk']], faces: [[0, 'happy'], [T(42), 'smile']], talk: [[T(42, .4), E(42)]] }), nolan: ROW(-1, 0, { poses: [[0, 'sitWrite'], [T(42, .4), 'sitLookDown']], faces: [[0, 'smile'], [T(42, .4), 'nervous']] }) },
    items: { pen: { k: [[0, hand('serena', 'R', [0, -.3, .1])]] }, pen2: { k: [[0, hand('serena', 'R', [.12, -.3, .1])]] }, pencil: { k: [[0, hand('serena', 'R', [-.12, -.3, .1])]] }, sbook: { k: [[0, hand('serena', 'L', [0, -.3, .2])]] } },
    ov: [L('🖊️🖊️🖊️ THREE PENS + 📒 A STICKER SKETCHBOOK', T(41), E(41), { size: 66 }), L('🤫 ...WHISPERING PEOPLE\'S NAMES', T(42), E(42))] },
  // 43 In the lecture hall she'd lean over and whisper, "Nolan, page twelve." 44 In the library, "Nolan, your charger." 45 It was just her thing.
  { t0: T(43), t1: E(43), set: 'lecture', board: 'design', cam: CLS,
    acts: { serena: ROW(1.2, 0, { poses: [[0, 'sitWrite'], [T(43, .3), 'sitTalk']], talk: [[T(43, .5), E(43)]], faces: [[0, 'smile']] }), nolan: ROW(-1.4, 0, { poses: [[0, 'sitWrite'], [T(43, .7), 'sitNod']], faces: [[0, 'smile']] }), lily: ROW(-5, 3.5), jake: ROW(5, 3.5) },
    ov: [L('🏛️ IN THE LECTURE HALL...', T(43), T(43, .4)), WH('serena', 'Nolan, page twelve.', T(43, .45), E(43))] },
  { t0: T(44), t1: E(45), set: 'lib', cam: LIB2,
    acts: { serena: SE({ poses: [[0, 'sitWrite'], [T(44), 'sitWhisper'], [T(45), 'sitLaugh']], move: [[T(44), T(44, .3), { x: 6.55, ry: -.35 }], [T(45, .3), T(45, .7), { x: 6.7, ry: -.15 }]], talk: [[T(44, .3), E(44)]], faces: [[0, 'smile']] }), nolan: NO({ poses: [[0, 'sitWrite'], [T(44, .6), 'sitReach'], [T(45), 'sitHold']], faces: [[0, 'smile'], [T(45), 'happy']] }) },
    items: { ...BOOKS, phone: { k: [[0, [5.1, 2.55, -6.6], { r: [-PI / 2, 0, 0] }], [T(44, .8), hand('nolan', 'R', [0, -.3, .2])]] } },
    ov: [L('📚 IN THE LIBRARY...', T(44), T(44, .3)), WH('serena', 'Nolan, your charger. 🔌', T(44, .3), E(44)), L('✨ IT WAS JUST HER THING', T(45), E(45))] },
  // 46 I'd liked her since week two, 47 when she defended my terrible presentation slide in front of the whole class and said, actually, 48 "His idea is the only one that makes sense."
  { t0: T(46), t1: E(48), set: 'lecture', board: 'design', filter: FB, cam: { p: [0, 8.4, 6.6], p2: [0, 8.2, 6], l: [-.5, 3.6, -5], fov: 48 },
    acts: { nolan: st({ x: -2.5, z: -6, ry: .3, poses: [[0, 'present'], [T(47), 'nervous'], [T(48, .3), 'startled']], faces: [[0, 'nervous'], [T(47), 'sad'], [T(48, .3), 'happy']] }),
      serena: ROW(2.5, 0, { poses: [[0, 'sitWrite'], [T(47, .4), 'sitPoint']], faces: [[0, 'smile'], [T(47, .4), 'determined']], talk: [[T(47, .7), E(48)]] }), lily: ROW(-5, 0, { poses: [[0, 'sitLaugh']] }), jake: ROW(-2.5, -3.5, { poses: [[0, 'sitLaugh']] }) },
    ov: [L('📅 WEEK TWO', T(46), E(46), { color: GOLD }), L('🖼️ MY TERRIBLE PRESENTATION SLIDE...', T(47), T(47, .6)), B('serena', 'Actually...', T(47, .7), E(47)), B('serena', "His idea is the only one that makes sense. ✋", T(48), E(48)), { k: 'hearts', who: 'nolan', t0: T(48, .4), t1: E(48) }] },
  // 49 So when the whisper-thought thing started, 50 my first feeling was not excitement. 51 It was guilt. 52 The immediate, stomach-dropping guilt.
  { t0: T(49), t1: E(52), set: 'dorm', cam: DORM,
    acts: { nolan: st({ x: -2, z: 0, ry: .4, poses: [[0, 'walk'], [T(50), 'headshake'], [T(51), 'sad'], [T(52), 'grabFace']], move: [[0, T(50), { x: 1, ry: 0 }]], faces: [[0, 'worried'], [T(51), 'sad'], [T(52), 'scream']] }) },
    ov: [L('💭 THE WHISPER-THOUGHT THING', T(49), E(49)), L('🎉❌ NOT EXCITEMENT', T(50), E(50)), L('😞 IT WAS GUILT', T(51), E(51), { stamp: 1 }), L('🫃⬇️ STOMACH-DROPPING GUILT', T(52), E(52), { color: RED })] },
  // 53 Because hearing someone's thoughts without them knowing is not a superpower. 54 It's eavesdropping inside their head.
  { t0: T(53), t1: E(54), set: 'dark', cam: DK,
    acts: { nolan: st({ x: -3, z: 0, ry: .3, poses: [[0, 'headshake'], [T(53, .5), 'coverFace'], [T(54), 'point']], faces: [[0, 'sad'], [T(54), 'worried']] }), serena: st({ x: 1.6, z: -1, ry: -.3, poses: [[0, 'idle'], [T(54), 'thinkHand']], faces: [[0, 'smile']] }) },
    ov: [L('🦸❌ NOT A SUPERPOWER', T(53), E(53)), L('👂🧠 EAVESDROPPING INSIDE THEIR HEAD', T(54), E(54), { color: RED, size: 72 })] },
  // 55 But then she whispered my name again the next day to ask if I had the reading notes, 56 and I heard: 57 He looks tired today. 58 I hope he's okay.
  { t0: T(55), t1: E(58), set: 'lib', cam: LIB2,
    acts: { serena: SE({ poses: [[0, 'sitWrite'], [T(55, .3), 'sitWhisper'], [T(57), 'sitHold']], move: [[T(55, .2), T(55, .5), { x: 6.55, ry: -.35 }], [T(57), T(57, .5), { x: 6.7, ry: -.15 }]], talk: [[T(55, .5), E(55)]], faces: [[0, 'smile'], [T(57), 'worried']] }), nolan: NO({ poses: [[0, 'sitChin'], [T(56), 'sitShiver'], [T(58), 'sitLookDown']], faces: [[0, 'sleep'], [T(56), 'shock'], [T(58), 'sad']] }) },
    items: { ...BOOKS, paper: { show: T(55, .6), k: [[0, hand('nolan', 'R', [0, -.3, .2])]] } },
    ov: [L('📅 THE NEXT DAY', T(55), T(55, .3)), WH('serena', 'Nolan, do you have the reading notes? 📄', T(55, .35), E(55)), L('...AND I HEARD:', T(56), E(56)), TH('serena', 'He looks tired today. I hope he\'s okay. 🥺', T(57), E(58))], sfx: [[T(57), 'magic']] },
  // 59 And I sat there feeling warm and awful at the same time, 60 because she was being kind in a place she never meant for me to hear.
  { t0: T(59), t1: E(60), set: 'lib', cam: CN,
    acts: { nolan: NO({ poses: [[0, 'sitHold'], [T(59, .5), 'sitCover'], [T(60), 'sitSad']], faces: [[0, 'happy'], [T(59, .5), 'sad'], [T(60), 'worried']] }), serena: SE({ poses: [[0, 'sitWrite'], [T(60), 'sitChin']] }) },
    items: BOOKS, ov: [L('☀️ WARM...', T(59), T(59, .5)), L('☀️ WARM + 😖 AWFUL', T(59, .5), E(59)), L('💛 KIND — IN A PLACE NEVER MEANT FOR ME', T(60), E(60), { size: 68 })] },
  // 61 That night I made a promise to myself.
  { t0: T(61), t1: PDUR, set: 'dormN', cam: DORM,
    acts: { nolan: st({ x: -1.5, z: 0, ry: .3, poses: [[0, 'walk'], [T(61, .4), 'salute']], move: [[0, T(61, .4), { x: .5, ry: 0 }]], faces: [[0, 'determined']] }) },
    ov: [L('🌙 THAT NIGHT — A PROMISE', T(61), PDUR, { color: GOLD })] },
];
