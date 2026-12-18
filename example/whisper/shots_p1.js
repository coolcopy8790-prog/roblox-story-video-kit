// WHISPER — section 1 (0–35): the first whisper-thought, the rules
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH, WH } from './h.js';
import { NO, SE, LIB2, CN, CS, LIBW, ROW, FRONT, QD, DORM } from './wh.js';
const O = 0;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const BOOKS = { sbook: { k: [[0, [6.7, 2.6, -7.1]]] }, book: { k: [[0, [4.3, 2.6, -7.1], { r: [-PI / 2, 0, 0] }]] } };
const RULES = (a, b, n) => CARD(a, b, [[a, '1. Only SERENA\'s voice 👩🏽'], ...(n > 1 ? [[a, '2. She must WHISPER "Nolan" 🤫']] : []), ...(n > 2 ? [[a, '3. Only ONE sentence 💭']] : []), ...(n > 3 ? [[a, '4. ...it can be a HALF-thought ⚠️', { color: '#d2343b' }]] : [])], { title: '📜 THE RULES', x: 1380, y: 420, w: 720, size: 42 });
const DK = { p: [-1.6, 4.8, 12], p2: [-1.6, 4.6, 10.6], l: [-1.6, 3.8, 0], fov: 40 };
export const SHOTS = [
  // 0 The library was so quiet I could hear my own heartbeat doing something stupid.
  { t0: 0, t1: E(0), set: 'lib', cam: LIBW,
    acts: { nolan: NO({ poses: [[0, 'sitWrite'], [T(0, .5), 'sitShiver']], faces: [[0, 'smile'], [T(0, .5), 'nervous']] }), serena: SE({ poses: [[0, 'sitWrite']] }), mrsHart: st({ x: 9.5, z: -10.4, ry: -1.57, poses: [[0, 'walk']], move: [[0, E(0), { x: 1 }]] }) },
    items: BOOKS, ov: [L('🤫 THE LIBRARY — SO QUIET...', 0, T(0, .5)), L('💓 ...MY HEARTBEAT DOING SOMETHING STUPID', T(0, .5), E(0), { size: 66 })], sfx: [[T(0, .5), 'heart']] },
  // 1 Then Serena leaned across the table, 2 cupped her hand near my ear, and whispered, "Nolan." 3 Just my name. 4 One soft word.
  { t0: T(1), t1: E(4), set: 'lib', cam: LIB2,
    acts: { serena: SE({ poses: [[0, 'sitWrite'], [T(1), 'sitWhisper']], move: [[T(1), T(1, .6), { x: 6.55, ry: -.35 }]], faces: [[0, 'smile']], talk: [[T(2, .4), E(2)]] }), nolan: NO({ poses: [[0, 'sitWrite'], [T(3), 'sitShiver']], faces: [[0, 'smile'], [T(3), 'shock']] }) },
    items: BOOKS, ov: [L('👩🏽 SERENA LEANED ACROSS THE TABLE', T(1), E(1)), WH('serena', 'Nolan...', T(2, .4), E(2)), L('JUST MY NAME.', T(3), E(3)), L('🪶 ONE SOFT WORD.', T(4), E(4))] },
  // 5 And inside my head, 6 clear as a second voice, I heard: 7 Please don't let him notice I've been staring at him for ten minutes.
  { t0: T(5), t1: E(7), set: 'lib', cam: { p: [5.3, 6.2, 1.3], p2: [5.3, 6.1, .6], l: [5.3, 4.2, -7.9], fov: 30 },
    acts: { serena: SE({ x: 6.55, ry: -.35, poses: [[0, 'sitWhisper']], faces: [[0, 'smile']] }), nolan: NO({ poses: [[0, 'sitShiver']], faces: [[0, 'shock']] }) },
    items: BOOKS, ov: [L('🧠 ...INSIDE MY HEAD', T(5), E(5)), L('🔊 CLEAR AS A SECOND VOICE:', T(6), E(6)), TH('serena', "Please don't let him notice I've been staring at him for ten minutes. 👀", T(7), E(7))], sfx: [[T(7), 'magic']] },
  // 8 I froze with my pen halfway to the page. 9 Serena was already looking down at her notebook, 10 acting normal, 11 like she had only asked for a highlighter.
  { t0: T(8), t1: E(8), set: 'lib', cam: CN,
    acts: { nolan: NO({ poses: [[0, 'sitWrite']], faces: [[0, 'shock']], freezeAt: T(8, .2) }), serena: SE() },
    items: { ...BOOKS, pen: { k: [[0, hand('nolan', 'R', [0, -.3, .1])]] } }, ov: [L('🖊️❄️ FROZE — PEN HALFWAY TO THE PAGE', T(8), E(8))] },
  { t0: T(9), t1: E(11), set: 'lib', cam: CS,
    acts: { serena: SE({ poses: [[0, 'sitWrite'], [T(11), 'sitHold']], faces: [[0, 'deadpan'], [T(11), 'smile']], move: [[T(9), T(9, .4), { x: 6.7, ry: -.15 }]] }), nolan: NO({ poses: [[0, 'sitWrite']], faces: [[0, 'shock']] }) },
    items: { ...BOOKS, pen2: { show: T(11), k: [[0, hand('serena', 'R', [0, -.3, .1])]] } },
    ov: [L('📓 ...ALREADY LOOKING AT HER NOTEBOOK', T(9), E(9)), L('😐 ACTING NORMAL', T(10), E(10)), L('🖍️ ...LIKE SHE ONLY ASKED FOR A HIGHLIGHTER', T(11), E(11), { size: 66 })] },
  // 12 My mouth opened. 13 Nothing came out. 14 Because the sentence I had just heard? 15 She never said it out loud.
  { t0: T(12), t1: E(15), set: 'lib', cam: CN,
    acts: { nolan: NO({ ry: .6, poses: [[0, 'sitPresent'], [T(13), 'sitShiver'], [T(14), 'sitPoint']], faces: [[0, 'shock'], [T(13), 'nervous']] }), serena: SE() },
    items: BOOKS, ov: [L('😮 MY MOUTH OPENED...', T(12), E(12)), L('...NOTHING CAME OUT', T(13), E(13)), L('💭 THE SENTENCE I JUST HEARD?', T(14), E(14)), L('🤐 SHE NEVER SAID IT OUT LOUD', T(15), E(15), { color: RED })] },
  // 16 And the worst part is, 17 that was only the first time I heard what my crush was really thinking.
  { t0: T(16), t1: E(17), set: 'lib', cam: { ...LIB2, fov: 38 },
    acts: { nolan: NO({ poses: [[0, 'sitCover']], faces: [[0, 'worried']] }), serena: SE({ poses: [[0, 'sitWrite'], [T(17), 'sitHold']], faces: [[0, 'smile']] }) },
    items: BOOKS, ov: [L('😬 AND THE WORST PART...', T(16), E(16)), L('1️⃣ ...THAT WAS ONLY THE FIRST TIME', T(17), E(17))] },
  // 18 Okay, 19 let me back up. 20 Rule one: 21 it only works with Serena's voice. 22 Not my mom, not Caleb whispering my name as a joke, 23 not some random student in the hallway. 24 Just her.
  { t0: T(18), t1: E(21), set: 'dark', cam: DK,
    acts: { nolan: st({ x: -3, z: 0, ry: .3, poses: [[0, 'idle'], [T(19), 'stepBack'], [T(20), 'present'], [T(21), 'point']], faces: [[0, 'nervous'], [T(20), 'determined']] }) },
    ov: [L('⏪ OKAY — LET ME BACK UP', T(18), E(19)), RULES(T(20), E(21), 1), L('1️⃣ RULE ONE', T(20), E(20), { stamp: 1 }), L("👩🏽 ONLY SERENA'S VOICE", T(21), E(21))] },
  { t0: T(22), t1: E(24), set: 'hall', cam: { p: [0, 6, 13], p2: [0, 5.8, 12], l: [0, 4, 0], fov: 42 },
    acts: { caleb: st({ x: -4, z: 1, ry: .5, poses: [[0, 'whisper']], faces: [[0, 'laugh']], talk: [[T(22, .4), E(22)]] }), nolan: st({ x: -1.4, z: 1.4, ry: -1, poses: [[0, 'idle'], [T(23), 'shrug'], [T(24), 'point']], move: [[T(23), T(24), { x: 1.6, ry: .8 }]], faces: [[0, 'deadpan']] }), lily: st({ x: 5, z: 0, ry: -1, showAt: T(23), poses: [[0, 'whisper']] }), serena: st({ x: 4, z: 2.4, ry: -.6, showAt: T(24), poses: [[0, 'wave']], faces: [[0, 'smile']] }) },
    ov: [L('❌ NOT MY MOM', T(22), T(22, .4)), WH('caleb', 'Noooolan~ 😂', T(22, .4), E(22)), L('❌ NOT A RANDOM STUDENT', T(23), E(23)), L('✅ JUST HER.', T(24), E(24), { stamp: 1, color: GOLD })] },
  // 25 Rule two: she has to whisper my actual name. 26 Not say it normally, not shout it across the quad, not text it. 27 Whisper. 28 "Nolan."
  { t0: T(25), t1: E(26), set: 'quad', cam: QD,
    acts: { serena: st({ x: -4, z: 4, ry: .7, poses: [[0, 'wave'], [T(26, .35), 'cheer'], [T(26, .7), 'phone']], faces: [[0, 'happy']], talk: [[T(26), T(26, .7)]] }), nolan: st({ x: 3, z: 5, ry: -.8, poses: [[0, 'idle'], [T(26), 'headshake']], faces: [[0, 'smile']] }) },
    items: { phone: { show: T(26, .7), k: [[0, hand('serena', 'R', [0, -.3, .2])]] } },
    ov: [L('2️⃣ RULE TWO: WHISPER MY NAME', T(25), E(25)), B('serena', 'NOLAN! 👋', T(26), T(26, .35)), L('❌ SAY IT · ❌ SHOUT IT · ❌ TEXT IT', T(26), E(26), { size: 66 })] },
  { t0: T(27), t1: E(28), set: 'lib', cam: CS,
    acts: { serena: SE({ x: 6.55, ry: -.35, poses: [[0, 'sitWhisper']], faces: [[0, 'smile']], talk: [[T(28), E(28)]] }), nolan: NO() },
    items: BOOKS, ov: [L('🤫 WHISPER.', T(27), E(27), { stamp: 1 }), WH('serena', 'Nolan...', T(28), E(28))] },
  // 29 Rule three: 30 I only get one sentence of thought. 31 One. 32 Not her whole brain, 33 not a diary, 34 just a single sentence floating at the front of her mind at that exact second.
  { t0: T(29), t1: E(34), set: 'dark', cam: DK,
    acts: { nolan: st({ x: -3, z: 0, ry: .3, poses: [[0, 'present'], [T(31), 'point'], [T(32), 'headshake'], [T(34), 'armsOpen']], faces: [[0, 'determined']] }), serena: st({ x: 1.4, z: -1, ry: -.3, showAt: T(34), poses: [[0, 'idle']], faces: [[0, 'smile']] }) },
    ov: [RULES(T(29), E(34), 3), L('3️⃣ RULE THREE: ONE SENTENCE', T(29), E(30)), L('☝️ ONE.', T(31), E(31), { stamp: 1 }), L('🧠❌ NOT HER WHOLE BRAIN', T(32), E(32)), L('📔❌ NOT A DIARY', T(33), E(33)), TH('serena', '...one floating sentence...', T(34), E(34), { dx: -60 })] },
  // 35 And rule four, the rule that ruined my life:
  { t0: T(35), t1: E(35), set: 'dark', cam: { ...DK, shake: [T(35), E(35)] },
    acts: { nolan: st({ x: -3, z: 0, ry: .3, poses: [[0, 'grabFace']], faces: [[0, 'scream']] }) },
    ov: [RULES(T(35), E(35), 4), L('4️⃣ RULE FOUR — THE ONE THAT RUINED MY LIFE', T(35), E(35), { color: RED, size: 62 })], sfx: [[T(35), 'sting']] },
];
