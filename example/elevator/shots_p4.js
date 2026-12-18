// LIFT — section 4 (96–133): Kabir's call, sweaty hands, "uncertain", the elevator government
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
import { LA, LZ, SA, SZ, W, W2, S2, CA, CZ, CSA, CSZ, HANDS, BAT, IC, CLOCK, SAL, SALC } from './lh.js';
const O = 96;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const ABF = { portfolio: { k: [[0, [-2.8, .6, -2.8], { r: [0, .3, 1.4] }]] }, tote: { k: [[0, [2.9, .5, -2.6]]] } };
const APH = { phone2: { k: [[0, hand('arman', 'R', [0, -.3, .2])]] } };
const KAB = { p: [0, 6.6, 1], p2: [0, 6.4, .2], l: [0, 4.2, -9], fov: 44 };
const KPH = { phone2: { k: [[0, hand('kabir', 'R', [0, -.3, .2])]] } };
const HSA = (o = {}) => SA({ x: -1, ry: .5, poses: [[0, 'sit']], ...o }), HSZ = (o = {}) => SZ({ x: 1, ry: -.5, poses: [[0, 'sit']], ...o });
const MIC = { mic: { k: [[0, hand('salim', 'R', [0, -.3, .15])]] } };
export const SHOTS = [
  // 96 "Bro, 97 are you alive?" 98 he asked. 99 "Yes," I said. 100 "Is Zara there?" he asked, louder.
  { t0: T(96), t1: E(98), set: 'lobby', cam: KAB,
    acts: { kabir: st({ x: 0, z: -9, ry: 0, poses: [[0, 'phoneEarTalk'], [T(97), 'phoneEar']], faces: [[0, 'happy'], [T(97), 'worried']], talk: [[T(96), E(97)]] }) },
    items: KPH, ov: [B('kabir', 'Bro...', T(96), E(96)), B('kabir', '...are you ALIVE? 😮', T(97), E(98))] },
  { t0: T(99), t1: E(99), set: 'liftA', cam: CA, acts: { arman: SA({ poses: [[0, 'sitHold']], faces: [[0, 'deadpan']], talk: [[T(99), E(99)]] }), zara: SZ() }, items: { ...APH, ...ABF }, ov: [B('arman', 'Yes.', T(99), E(99))] },
  { t0: T(100), t1: E(100), set: 'lobby', cam: KAB,
    acts: { kabir: st({ x: 0, z: -9, ry: 0, poses: [[0, 'phoneEarTalk'], [T(100, .3), 'point']], faces: [[0, 'smug']], talk: [[T(100), E(100)]] }) },
    items: KPH, ov: [B('kabir', 'Is ZARA there?! 👀', T(100), E(100))] },
  // 101 Zara was, of course, 102 twelve inches away. 103 "Hi, 104 Kabir," she said sweetly.
  { t0: T(101), t1: E(104), set: 'liftA', cam: S2,
    acts: { arman: SA({ x: -.7, poses: [[0, 'sitHold'], [T(103), 'sitCover']], faces: [[0, 'nervous'], [T(103), 'scream']] }), zara: SZ({ x: .7, ry: -.6, poses: [[0, 'sit'], [T(103), 'sitTalk']], faces: [[0, 'smug'], [T(103), 'happy']], talk: [[T(103), E(104)]], move: [[T(103), T(103, .5), { x: .4 }]] }) },
    items: { ...APH, ...ABF },
    ov: [L('😬 ZARA WAS, OF COURSE...', T(101), E(101)), L('📏 12 INCHES AWAY', T(102), E(102)), B('zara', 'Hi, Kabir! 😊', T(103), E(104))] },
  // 105 There was a silence in which I could hear Kabir smiling. 106 "Interesting," he said. 107 "Very interesting. 108 Stay calm. 109 I will bring snacks to the lobby and emotionally support you from a safe, 110 dry distance."
  { t0: T(105), t1: E(110), set: 'lobby', cam: { p: [0, 5.8, -2], p2: [0, 5.6, -3], l: [0, 4.6, -9], fov: 42 },
    acts: { kabir: st({ x: 0, z: -9, ry: 0, poses: [[0, 'phoneEar'], [T(106), 'phoneEarTalk'], [T(109), 'walk']], move: [[T(109), E(110), { x: 2.6, ry: .6 }]], faces: [[0, 'smug'], [T(106), 'laugh'], [T(108), 'smug']], talk: [[T(106), E(110)]] }) },
    items: { ...KPH, snacks: { show: T(109), k: [[0, hand('kabir', 'L', [0, -.5, .1])]] } },
    ov: [L('🤫 ...I COULD HEAR KABIR SMILING', T(105), E(105)), B('kabir', 'Interesting. 😏', T(106), E(106)), B('kabir', 'VERY interesting.', T(107), E(107)), B('kabir', 'Stay calm.', T(108), E(108)), B('kabir', 'I will bring SNACKS and support you emotionally 🍿', T(109), E(109)), B('kabir', '...from a safe, DRY distance. ☂️', T(110), E(110))] },
  // 111 I hung up before he could say anything else. 112 Zara looked at our hands. 113 We were still holding on. 114 Neither of us mentioned it.
  { t0: T(111), t1: E(111), set: 'liftA', cam: CA, acts: { arman: SA({ poses: [[0, 'sitHold'], [T(111, .4), 'sitSad']], faces: [[0, 'annoyed'], [T(111, .4), 'nervous']] }), zara: SZ() },
    items: { phone2: { k: [[0, hand('arman', 'R', [0, -.3, .2])], [T(111, .4), [-.6, .1, -1.6], { r: [-PI / 2, 0, 0] }]] }, ...ABF }, ov: [L('📵 I HUNG UP — FAST', T(111), E(111))] },
  { t0: T(112), t1: E(114), set: 'liftA', cam: { p: [0, 4, 8.4], p2: [0, 3.8, 7.6], l: [0, 2, -2.2], fov: 40 },
    acts: { arman: HSA({ poses: [[0, 'sit'], [T(113), 'sitHold']] }), zara: HSZ({ poses: [[0, 'sitLookDown'], [T(113), 'sitHold']] }) },
    items: ABF, ov: [L('👀 ZARA LOOKED AT OUR HANDS', T(112), E(112)), L('🤝 ...STILL HOLDING ON', T(113), E(113)), L('🤐 NEITHER OF US MENTIONED IT', T(114), E(114))] },
  // 115 She said, 116 "Your hand is sweaty." 117 I said, 118 "That's premium fear sweat. 119 Limited edition." 120 She laughed,
  { t0: T(115), t1: E(120), set: 'liftA', cam: S2,
    acts: { arman: HSA({ poses: [[0, 'sitHold'], [T(118), 'sitPresent'], [T(120), 'sitLaugh']], faces: [[0, 'nervous'], [T(118), 'smug'], [T(120), 'laugh']], talk: [[T(117), E(119)]] }), zara: HSZ({ poses: [[0, 'sitHold'], [T(116), 'sitPoint'], [T(120), 'sitLaugh']], faces: [[0, 'smile'], [T(116), 'smug'], [T(120), 'laugh']], talk: [[T(116), E(116)]] }) },
    items: ABF, ov: [B('zara', 'Your hand is SWEATY. 💦', T(115), E(116)), B('arman', "That's PREMIUM fear sweat. 💎", T(117), E(118)), B('arman', 'Limited edition. ✨', T(119), E(119)), L('😂 SHE LAUGHED', T(120), E(120))], sfx: [[T(120), 'laugh']] },
  // 121 and the sound filled the little metal box and made it feel less like a trap and more like the strangest date in history.
  { t0: T(121), t1: E(121), set: 'liftA', cam: { p: [0, 6, 13], p2: [0, 5.4, 10], l: [0, 3, -2], fov: 44 },
    acts: { arman: HSA({ poses: [[0, 'sitLaugh']], faces: [[0, 'happy']] }), zara: HSZ({ poses: [[0, 'sitLaugh']], faces: [[0, 'laugh']] }) },
    items: ABF, ov: [L('🪤❌ LESS LIKE A TRAP...', T(121), T(121, .5)), L('💞 ...MORE LIKE THE STRANGEST DATE IN HISTORY', T(121, .5), E(121), { size: 62 }), { k: 'hearts', who: 'zara', t0: T(121, .5), t1: E(121) }] },
  // 122 Then Mr. 123 Salim came back with the update that would define our night. 124 "One hour is now... 125 uncertain." 126 Uncertain. 127 My favorite word. 128 Right after "group project" and "surprise quiz."
  { t0: T(122), t1: E(125), set: 'pipe', cam: SALC,
    acts: { salim: SAL({ poses: [[0, 'mic'], [T(124), 'scratch'], [T(125), 'shrug']], faces: [[0, 'nervous']], talk: [[T(124), E(125)]] }) },
    items: MIC, ov: [L('📢 THE UPDATE THAT DEFINED OUR NIGHT:', T(122), E(123)), B('salim', 'One hour is now...', T(124), E(124)), B('salim', '...UNCERTAIN. 😬', T(125), E(125))] },
  { t0: T(126), t1: E(128), set: 'liftA', cam: CA,
    acts: { arman: HSA({ poses: [[0, 'sitCover'], [T(127), 'sitPresent'], [T(128), 'sitFold']], faces: [[0, 'deadpan'], [T(127), 'annoyed']] }), zara: HSZ() },
    items: ABF, ov: [L('❓ "UNCERTAIN."', T(126), E(126), { stamp: 1 }), CARD(T(127), E(128), [[T(127), '1. Uncertain 😩'], [T(128), '2. "Group project" 👥'], [T(128, .5), '3. "Surprise quiz" 📝']], { title: '🏆 MY FAVORITE WORDS', x: 1350, y: 430, w: 620, size: 48 })] },
  // 129 By hour two, we had established a government. 130 Zara was Minister of Snacks. 131 I was Minister of Pretending Everything Was Fine.
  { t0: T(129), t1: E(131), set: 'liftA', cam: S2,
    acts: { arman: HSA({ x: -1.4, poses: [[0, 'sit'], [T(131), 'sitPresent']], faces: [[0, 'smile'], [T(131), 'smug']] }), zara: HSZ({ x: 1.4, poses: [[0, 'sit'], [T(130), 'sitPresent']], faces: [[0, 'smile'], [T(130), 'happy']] }) },
    items: { ...ABF, biscuits: { show: T(130), k: [[0, hand('zara', 'R', [0, -.3, .2])]] } },
    ov: [CLOCK('HOUR 2', T(129), E(131)), L('🏛️ WE ESTABLISHED A GOVERNMENT', T(129), E(129)), L('🍪 ZARA: MINISTER OF SNACKS', T(130), E(130)), L('🙂👍 ME: MINISTER OF PRETENDING EVERYTHING IS FINE', T(131), E(131), { size: 54 })], sfx: [[T(130), 'stamp']] },
  // 132 Our supplies were: 133 half a packet of biscuits, two mints, one water bottle, Zara's phone at 61 percent,
  { t0: T(132), t1: E(133), set: 'liftA', cam: { p: [0, 5.8, 7.4], l: [0, 1.6, -1.4], fov: 44 },
    acts: { arman: HSA({ x: -1.6, poses: [[0, 'sitPresent']] }), zara: HSZ({ x: 1.6, poses: [[0, 'sitPresent']] }) },
    items: { biscuits: { k: [[0, [-.9, .2, -1]]] }, mint: { show: T(133, .25), k: [[0, [-.2, .05, -.9]]] }, water: { show: T(133, .45), k: [[0, [.5, .4, -1]]] }, phone: { show: T(133, .7), k: [[0, [1, .05, -.8], { r: [-PI / 2, 0, 0] }]] }, ...ABF },
    ov: [L('📦 OUR SUPPLIES:', T(132), E(132)), CARD(T(133), E(133), [[T(133), '🍪 half a packet of biscuits'], [T(133, .25), '🍬 two mints'], [T(133, .45), '💧 one water bottle'], [T(133, .7), '📱 Zara\'s phone: 61%']], { x: 1360, y: 400, w: 640, size: 46 })] },
];
