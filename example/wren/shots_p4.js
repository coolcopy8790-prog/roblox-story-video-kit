// WREN — section 4 (76–109): the new steamer, Professor Lang's tea and apology
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, WR, CAF, CTR, CTL, DORM, DK, QD, SEAT, TALK, WRT, CUS } from './wr.js';
const O = 76;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const SCAM = { p: [-.6, 6.8, 5.6], p2: [-.4, 6.6, 5], l: [2.6, 3.9, -6.6], fov: 40 };
const OLD = { steamerOld: { k: [[0, [4, 2.8, -6.1]]] } };
const NEW = { steamerNew: { k: [[0, [4, 2.8, -6.1]]] } };
const NOTE = { bnote: { k: [[0, hand('wren', 'L', [0, -.35, .2])]] } };
export const SHOTS = [
  // 76 One Tuesday, Wren stared at the steamer, 77 tapped it twice, 78 and said, 79 "This should have been replaced two budgets ago."
  { t0: 0, t1: E(79), set: 'caf', cam: SCAM,
    acts: { wren: WR({ x: 1.6, ry: .8, poses: [[0, 'cross'], [T(77), 'point'], [T(77, .5), 'reach'], [T(79), 'talk']], talk: [[T(79), E(79)]], faces: [[0, 'deadpan'], [T(79), 'annoyed']] }) },
    items: OLD, ov: [L('📅 ONE TUESDAY...', 0, E(76)), L('👆👆 TAP · TAP', T(77), E(78)), B('wren', 'This should have been replaced TWO BUDGETS ago. 💸', T(79), E(79))], sfx: [[T(77, .3), 'knock']] },
  // 80 The next morning, 81 a brand-new steamer was installed. 82 Not repaired. 83 Replaced. 84 With a warranty sticker and everything.
  { t0: T(80), t1: E(84), set: 'caf', cam: SCAM,
    acts: { ortiz: WR({ x: 1.6, ry: .8, poses: [[0, 'walk'], [T(81), 'startled'], [T(82), 'headshake'], [T(83), 'armsOpen'], [T(84), 'point']], move: [[0, T(81), { x: 2.2 }]], faces: [[0, 'deadpan'], [T(81), 'shock'], [T(83), 'happy']] }) },
    items: NEW, ov: [L('🌅 THE NEXT MORNING...', T(80), E(80)), L('✨ A BRAND-NEW STEAMER', T(81), E(81), { color: GOLD }), L('🔧❌ NOT REPAIRED', T(82), E(82)), L('🔁 REPLACED.', T(83), E(83), { stamp: 1 }), L('✅ WARRANTY STICKER & EVERYTHING', T(84), E(84))], sfx: [[T(81), 'shimmer']] },
  // 85 Mr. Ortiz stood in front of it like he'd seen a miracle with a plug. 86 "Facilities finally listened," he said. 87 Wren poured coffee and said, "Maybe somebody finally read the request." 88 Then she wrote in her notebook.
  { t0: T(85), t1: E(88), set: 'caf', cam: { p: [-.4, 6.8, 6.4], p2: [-.2, 6.6, 5.6], l: [1.6, 4.3, -7.2], fov: 40 },
    acts: { ortiz: WR({ x: 3, ry: -.2, poses: [[0, 'armsOpen'], [T(85, .5), 'cheer'], [T(86), 'talk']], talk: [[T(86), E(86)]], faces: [[0, 'happy']] }),
      wren: WR({ x: -.4, ry: .4, poses: [[0, 'give'], [T(87), 'talk'], [T(88), 'paper']], talk: [[T(87, .3), E(87)]], faces: [[0, 'smile'], [T(88), 'deadpan']] }) },
    items: { ...NEW, cup: { k: [[0, hand('wren', 'R', [0, -.35, .2])]], hide: T(88) }, bnote: { show: T(88), k: [[0, hand('wren', 'L', [0, -.35, .2])]] }, pen: { show: T(88), k: [[0, hand('wren', 'R', [0, -.3, .1])]] } },
    ov: [L('🙏🔌 A MIRACLE — WITH A PLUG', T(85), E(85)), B('ortiz', 'Facilities finally LISTENED! 🎉', T(86), E(86)), B('wren', 'Maybe somebody finally READ the request. ☕', T(87, .3), E(87)), L('📓 ...THEN SHE WROTE IN HER NOTEBOOK', T(88), E(88))] },
  // 89 The second clue was Professor Lang. 90 He was the kind of professor who called cafeteria staff "the help" and once made Wren remake his tea three times because the first two were, 91 quote, 92 "emotionally incorrect."
  { t0: T(89), t1: E(92), set: 'caf', cam: TALK,
    acts: { lang: CUS('lang', { poses: [[0, 'cross'], [T(90), 'point'], [T(90, .5), 'headshake'], [T(92), 'holdUp']], talk: [[T(90), T(90, .4)], [T(92), E(92)]], faces: [[0, 'smug'], [T(90), 'annoyed']] }),
      wren: WRT({ poses: [[0, 'idle'], [T(90, .4), 'give'], [T(90, .7), 'give'], [T(91), 'give']], faces: [[0, 'smile'], [T(90, .7), 'deadpan'], [T(92), 'annoyed']] }) },
    items: { tea: { k: [[0, hand('wren', 'R', [0, -.35, .2])]] } },
    ov: [L('🔎 CLUE #2: PROFESSOR LANG', T(89), E(89), { stamp: 1 }), B('lang', 'You there — "the help." 🫵', T(90), T(90, .4)), { k: 'counter', a: 1, b: 3, t0: T(90, .4), t1: E(91), fmt: '🍵 REMAKE #{n}', x: 82, y: 30, size: 70 }, B('lang', 'This tea is... EMOTIONALLY INCORRECT. 🙄', T(91), E(92))] },
  // 93 The next day, he came into the cafeteria, 94 walked straight to Wren, 95 and apologized in front of a line of students. 96 Not a fake apology either. 97 A real one.
  { t0: T(93), t1: E(97), set: 'caf', cam: CAF,
    acts: { lang: st({ x: 9, z: 4, ry: -2, poses: [[0, 'walk'], [T(95), 'sad'], [T(96), 'nod']], move: [[0, T(95), { x: 2.2, z: -3.8, ry: -.8 }]], faces: [[0, 'deadpan'], [T(95), 'sad']] }),
      wren: WR({ x: .4, ry: .3, poses: [[0, 'idle'], [T(95), 'startled'], [T(97), 'cross']], faces: [[0, 'deadpan'], [T(95), 'shock']] }),
      kia: st({ x: 4.4, z: -2.4, ry: -1.4, poses: [[0, 'idle'], [T(95), 'startled']], faces: [[0, 'smile'], [T(95), 'shock']] }), jake: st({ x: 6, z: -1.4, ry: -1.6, poses: [[0, 'phone'], [T(95), 'startled']], faces: [[0, 'deadpan'], [T(95), 'shock']] }) },
    ov: [L('📅 THE NEXT DAY...', T(93), E(93)), L('🚶 STRAIGHT TO WREN', T(94), E(94)), L('🙇 ...APOLOGIZED — IN FRONT OF THE LINE', T(95), E(95)), L('🎭❌ NOT FAKE', T(96), E(96)), L('💯 A REAL ONE', T(97), E(97), { stamp: 1 })] },
  // 98 "Miss Alvarez," he said, 99 "I was rude yesterday. 100 It won't happen again." 101 Wren nodded and said, 102 "Thank you. 103 Tea's on the house."
  { t0: T(98), t1: E(103), set: 'caf', cam: TALK,
    acts: { lang: CUS('lang', { poses: [[0, 'sad'], [T(99), 'talk'], [T(100), 'nod'], [T(102), 'startled']], talk: [[T(98), E(100)]], faces: [[0, 'sad'], [T(102), 'shock']] }),
      wren: WRT({ poses: [[0, 'cross'], [T(101), 'nod'], [T(102), 'give']], talk: [[T(102), E(103)]], faces: [[0, 'deadpan'], [T(102), 'smile']] }) },
    items: { tea: { show: T(102), k: [[0, hand('wren', 'R', [0, -.35, .2])], [T(103), hand('lang', 'R', [0, -.35, .2])]] } },
    ov: [B('lang', 'Miss Alvarez... I was rude yesterday. 😔', T(98), E(99)), B('lang', "It won't happen again.", T(100), E(100)), B('wren', "Thank you. Tea's on the house. 🍵", T(101, .5), E(103))] },
  // 104 Professor Lang left so fast his tweed jacket nearly filed a complaint. 105 Dev whispered, "Did she just humble a tenured man with Earl Grey?" 106 I said, "Either that, 107 or the tea had legal counsel."
  { t0: T(104), t1: E(107), set: 'caf', cam: CAF,
    acts: { lang: st({ x: 2.6, z: -3.8, ry: 2, poses: [[0, 'run']], move: [[0, E(104), { x: 12, z: 6 }]], faces: [[0, 'nervous']] }),
      dev: SEAT(5, { poses: [[0, 'sitEatFork'], [T(105), 'sitTalk'], [T(106), 'sitLaugh']], move: [[T(105), T(105, .3), { ry: -.5 }]], talk: [[T(105), E(105)]], faces: [[0, 'shock'], [T(105), 'happy'], [T(107), 'laugh']] }),
      eli: SEAT(6.8, { poses: [[0, 'sitEatFork'], [T(106), 'sitTalk'], [T(107), 'sitPoint']], move: [[T(106), T(106, .3), { ry: .5 }]], talk: [[T(106), E(107)]], faces: [[0, 'shock'], [T(106), 'smug']] }), wren: WR({ poses: [[0, 'cross'], [T(105), 'paper']] }) },
    items: { tray: { k: [[0, [5, 2.6, .9]]] }, tray2: { k: [[0, [6.8, 2.6, .9]]] }, bnote: { show: T(105), k: [[0, hand('wren', 'L', [0, -.35, .2])]] } },
    ov: [L('🧥💨 TWEED JACKET NEARLY FILED A COMPLAINT', T(104), E(104), { size: 62 }), B('dev', 'Did she just humble a TENURED man... with Earl Grey? 🍵', T(105), E(105)), B('eli', 'Either that...', T(106), E(106)), B('eli', '...or the tea had LEGAL COUNSEL. ⚖️', T(107), E(107))] },
  // 108 I should have connected the dots, 109 but I was busy trying not to fail statistics.
  { t0: T(108), t1: PDUR, set: 'lecture', board: 'stats', cam: { p: [0, 8.4, -7.4], p2: [0, 8.2, -6.9], l: [0, 3.2, 1.5], fov: 46 },
    acts: { eli: st({ x: -1.4, z: .45, ry: PI, y: 1.1, poses: [[0, 'sitThink'], [T(109), 'sitCover']], faces: [[0, 'deadpan'], [T(109), 'scream']] }) },
    ov: [{ k: 'txt', text: '📓 · 🔧 · 🍵 · ❓', t0: T(108), t1: E(108), x: 50, y: 34, size: 100, color: '#ffe14d' }, L('🔗 I SHOULD HAVE CONNECTED THE DOTS...', T(108), E(108)), L('📊😵 ...NOT FAILING STATISTICS', T(109), PDUR)] },
];
