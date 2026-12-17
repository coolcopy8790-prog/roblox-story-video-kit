// FREEZE — section 4 (95–127): the library "explain", telling her everything, what it feels like, the pen glitch
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN, FRZ } from './h.js';
const O = 95;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
// library table (-4.5, top 2.45, -4.4): Sofia chair z -5.75 facing +z, Ethan opposite z -3 facing -z
const SOF = (o = {}) => st({ x: 5.5, z: -8.5, y: 1.1, ry: 0, poses: [[0, 'sitTalk']], ...o });
const ETH = (o = {}) => st({ x: 5.5, z: -4.5, y: 1.1, ry: PI, poses: [[0, 'sit']], ...o });
const SIDE = { p: [-3.4, 6.6, -2.2], p2: [-3, 6.4, -2.6], l: [5.5, 3.6, -6.5], fov: 44 };
const SIDE2 = { p: [-3, 6.8, -10.4], p2: [-2.6, 6.6, -10], l: [5.5, 3.6, -6.5], fov: 44 };
const SBO = { sbookO: { k: [[0, [5.5, 2.62, -6.9], { s: .8 }]] } };
const ROW = (x, z, o = {}) => st({ x, z: z + .45, ry: PI, y: 1.1, poses: [[0, 'sitWrite']], ...o });
const FRONT = { p: [0, 7.6, -8.2], p2: [0, 7.4, -7.6], l: [0, 3.2, 2.6], fov: 54 };
export const SHOTS = [
  // 95 The next morning she sat across from me in the library, 96 opened her sketchbook, 97 and showed me a drawing of a coffee cup floating upside down with droplets around it.
  { t0: T(95), t1: E(96), set: 'lib', cam: SIDE,
    acts: { sofiaR: SOF({ poses: [[0, 'sit'], [T(96), 'sitPresent']], faces: [[0, 'deadpan']] }), ethan: ETH({ faces: [[0, 'nervous']] }) },
    items: { sbook: { k: [[0, [5.5, 2.6, -7]]] } },
    ov: [L('🌅 THE NEXT MORNING — THE LIBRARY', T(95), E(95)), L('📒 SHE OPENED HER SKETCHBOOK', T(96), E(96))] },
  { t0: T(97), t1: E(97), set: 'lib', cam: SIDE2,
    acts: { sofiaR: SOF({ poses: [[0, 'sitPresent']], faces: [[0, 'smug']] }), ethan: ETH({ faces: [[0, 'shock']] }) }, items: SBO,
    ov: [CARD(T(97), E(97), [[T(97), '☕ — upside down'], [T(97, .3), '💧 🪐 💧 🪐 💧 🪐 💧']], { title: "✏️ SOFIA'S DRAWING", x: 960, y: 420, w: 820, size: 64, align: 'center' })] },
  // 98 "Explain," she said. 99 I said, "Modern art?" 100 She said, "Ethan, 101 I drew it from memory. 102 Your memory, 103 apparently, 104 since you were the only other person awake."
  { t0: T(98), t1: E(104), set: 'lib', cam: SIDE,
    acts: { sofiaR: SOF({ poses: [[0, 'sitFold'], [T(100), 'sitPoint'], [T(102), 'sitTalk']], faces: [[0, 'deadpan'], [T(100), 'smug']], talk: [[T(98), E(98)], [T(100), E(104)]] }), ethan: ETH({ poses: [[0, 'sitPresent'], [T(100), 'sitShiver']], faces: [[0, 'nervous']], talk: [[T(99), E(99)]] }) },
    items: SBO,
    ov: [B('sofiaR', 'Explain. 🤨', T(98), E(98)), B('ethan', '...Modern art? 🎨', T(99), E(99)), B('sofiaR', 'Ethan... I drew it from MEMORY.', T(100), E(101)), B('sofiaR', 'YOUR memory, apparently...', T(102), E(103)), B('sofiaR', '...you were the only other person AWAKE. 👁️', T(104), E(104))] },
  // 105 So I told her everything. 106 The jar, the ten seconds, the rules, 107 the aging, 108 the peas experiment.
  { t0: T(105), t1: E(108), set: 'lib', cam: SIDE2,
    acts: { sofiaR: SOF({ poses: [[0, 'sitFold']], faces: [[0, 'smile']] }), ethan: ETH({ poses: [[0, 'sitTalk']], faces: [[0, 'nervous']], talk: [[T(105), E(108)]] }) },
    ov: [L('🗣️ SO I TOLD HER EVERYTHING', T(105), E(105)), CARD(T(106), E(108), [[T(106), '🫙 the jar'], [T(106, .3), '⏱️ the ten seconds'], [T(106, .6), '📜 the rules'], [T(107), '👴 the aging'], [T(108), '🫛 the peas experiment']], { x: 1360, y: 470, w: 640, size: 50 })] },
  // 109 She listened like a detective hearing a confession, 110 then asked the question nobody had ever asked me: 111 "What does it feel like for you?" 112 Not "can you rob a bank," 113 not "can you win the lottery." 114 Just that.
  { t0: T(109), t1: E(111), set: 'lib', cam: SIDE,
    acts: { sofiaR: SOF({ poses: [[0, 'sitChin'], [T(111), 'sitTalk']], faces: [[0, 'determined'], [T(111), 'smile']], talk: [[T(111), E(111)]] }), ethan: ETH({ faces: [[0, 'nervous']] }) },
    ov: [L('🕵️‍♀️ LIKE A DETECTIVE HEARING A CONFESSION', T(109), E(109), { size: 70 }), L('❓ THE QUESTION NOBODY HAD EVER ASKED ME:', T(110), E(110), { size: 70 }), B('sofiaR', 'What does it feel like... for YOU? 💭', T(111), E(111))] },
  { t0: T(112), t1: E(114), set: 'lib', cam: SIDE2,
    acts: { sofiaR: SOF({ poses: [[0, 'sitTalk']], faces: [[0, 'smile']] }), ethan: ETH({ faces: [[0, 'shock']] }) },
    ov: [L('❌ NOT "CAN YOU ROB A BANK?" 🏦', T(112), E(112)), L('❌ NOT "CAN YOU WIN THE LOTTERY?" 🎰', T(113), E(113)), L('💛 JUST THAT.', T(114), E(114), { stamp: 1 })] },
  // 115 I told her it felt like holding your breath underwater while the whole world waits on the surface.
  { t0: T(115), t1: E(115), set: 'dark', cam: { p: [0, 4.8, 10], p2: [0, 4.6, 8.6], l: [0, 4, 0], fov: 40 },
    acts: { ethan: st({ x: 0, z: 0, ry: 0, poses: [[0, 'coverFace']], faces: [[0, 'deadpan']] }) },
    ov: [{ k: 'tint', t0: T(115), t1: E(115), color: '#1f6fb8', a: .45 }, { k: 'txt', text: '🫧', t0: T(115), t1: E(115), x: 60, y: 40, size: 120 }, L('🌊 HOLDING YOUR BREATH UNDERWATER...', T(115), T(115, .5)), L('...WHILE THE WORLD WAITS ON THE SURFACE', T(115, .5), E(115), { size: 70 })] },
  // 116 She nodded slowly and said, 117 "For me it feels like the world holds its breath, 118 and I am the only one who hears it."
  { t0: T(116), t1: E(118), set: 'lib', cam: SIDE,
    acts: { sofiaR: SOF({ poses: [[0, 'sitNod'], [T(117), 'sitTalk']], faces: [[0, 'smile'], [T(118), 'sad']], talk: [[T(117), E(118)]] }), ethan: ETH({ faces: [[0, 'shock']] }) },
    ov: [L('🙂 SHE NODDED SLOWLY...', T(116), E(116)), B('sofiaR', 'For me... the world holds its breath —', T(117), E(117)), B('sofiaR', "— and I'm the only one who HEARS it.", T(118), E(118))] },
  // 119 That should have been the end of the weirdness. 120 Instead, Sofia started noticing glitches I did not even know I was leaving behind.
  { t0: T(119), t1: E(120), set: 'dark', cam: { p: [0, 4.8, 12], p2: [0, 4.6, 10.4], l: [0, 3.8, 0], fov: 42 },
    acts: { ethan: st({ x: -2, z: 0, ry: .3, poses: [[0, 'thumbs'], [T(120), 'nervous']], faces: [[0, 'smile'], [T(120), 'worried']] }), sofiaR: st({ x: 2.4, z: -1, ry: -.4, showAt: T(120), poses: [[0, 'cross']], faces: [[0, 'smug']] }) },
    items: { notebookR: { show: T(120), k: [[0, hand('sofiaR', 'R', [0, -.3, .2])]] } },
    ov: [L('✅ THE END OF THE WEIRDNESS?', T(119), E(119)), L('🐛 ...SHE STARTED NOTICING MY GLITCHES', T(120), E(120), { size: 70 })] },
  // 121 During a midterm, my pen ran out of ink, so I paused time, 122 swapped it with the spare in my bag, and kept writing. 123 Nobody saw a thing.
  { t0: T(121), t1: E(123), set: 'lecture', board: 'exam', cam: FRONT,
    acts: { ethan: ROW(0, -3.5, { poses: [[0, 'sitWrite'], [T(121, .4), 'sitShiver'], [T(122), 'sitReach'], [T(122, .6), 'sitWrite']], faces: [[0, 'determined'], [T(121, .4), 'shock'], [T(122, .6), 'smug']] }),
      lily: ROW(-5, -3.5, { freezeAt: T(121, .55), thawAt: T(122, .6) }), jake: ROW(5, -3.5, { freezeAt: T(121, .55), thawAt: T(122, .6) }), ava: ROW(-5, 0, { freezeAt: T(121, .55), thawAt: T(122, .6) }), ben: ROW(5, 0, { freezeAt: T(121, .55), thawAt: T(122, .6) }), sofiaR: ROW(0, 3.5, { freezeAt: T(121, .55), thawAt: T(122, .6) }), kia: ROW(5, 3.5) },
    items: { pen: { k: [[0, hand('ethan', 'R', [0, -.3, .1])], [T(122, .3), [.9, .3, -2.4], { r: [1.4, 0, 0] }]] }, pen2: { show: T(122, .3), k: [[0, hand('ethan', 'R', [0, -.3, .1])]] } },
    ov: [L('📝 MIDTERM — MY PEN RAN OUT OF INK', T(121), T(121, .55)), ...FRZ(T(121, .55), T(122, .6)), L('🔄 SWAPPED IT WITH THE SPARE', T(122), E(122)), L('🙈 NOBODY SAW A THING', T(123), E(123))], sfx: [[T(121, .55), 'sting']] },
  // 124 Except Sofia, 125 three rows away, 126 who later asked why my pen changed color mid-sentence.
  { t0: T(124), t1: E(125), set: 'lecture', board: 'exam', cam: { p: [0, 6.8, -4.6], l: [0, 4.2, 4], fov: 44 },
    acts: { sofiaR: ROW(0, 3.5, { poses: [[0, 'sitFold']], faces: [[0, 'smug']] }), ethan: ROW(0, -3.5) },
    ov: [L('👀 ...EXCEPT SOFIA', T(124), E(124)), L('3️⃣ THREE ROWS AWAY', T(125), E(125))] },
  { t0: T(126), t1: E(126), set: 'quad', cam: { p: [0, 5.6, 16], p2: [0, 5.4, 14.8], l: [0, 4.2, 5], fov: 40 },
    acts: { sofiaR: st({ x: -1.8, z: 5, ry: .6, poses: [[0, 'point']], faces: [[0, 'smug']], talk: [[T(126), E(126)]] }), ethan: st({ x: 1.8, z: 5, ry: -.6, poses: [[0, 'nervous']], faces: [[0, 'shock']] }) },
    ov: [B('sofiaR', 'Why did your pen change COLOR mid-sentence? 🖊️🔴➡️🔵', T(126), E(126))] },
  // 127 In the dining hall,
  { t0: T(127), t1: E(127), set: 'dining', cam: { p: [0, 8, 22], p2: [0, 7.6, 20.6], l: [0, 3.6, 2], fov: 46 },
    acts: { ethan: st({ x: 3, z: 6, ry: -.6, poses: [[0, 'walk']], move: [[T(127), E(127), { x: 1.6 }]] }) },
    items: { trays: { k: [[0, [0, 2.6, 4]]] } },
    ov: [L('🍽️ IN THE DINING HALL...', T(127), E(127))] },
];
