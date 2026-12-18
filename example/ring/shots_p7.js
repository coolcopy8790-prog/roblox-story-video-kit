// RING — section 7 (166–195): sparring, "gloves lie, shoulders confess", Marcus's highlight reel, Rhea's warning
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, RH, NO, RING, RINGC, WIDE, RSIDE, GYM, GR, DORM, DK, QD, GL, NF } from './gr.js';
const O = 166;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const NR = (o = {}) => st({ x: 3.6, z: -3.4, y: .6, ry: 1.2, poses: [[0, 'idle']], faces: [[0, 'determined']], ...o });
const OR = (who, o = {}) => st({ x: 6.6, z: -4.2, y: .6, ry: -1.1, poses: [[0, 'idle']], faces: [[0, 'determined']], ...o });
const NG = GL('noahB', 'n');
export const SHOTS = [
  // 166 By week two I was sparring lightly with other beginners, 167 and I discovered something nobody had told me: 168 getting hit is not the worst part. 169 The worst part is the second before, 170 when you see the glove coming and your whole body wants to close its eyes and apologize.
  { t0: 0, t1: E(168), set: 'gym', cam: GR,
    acts: { noahB: NR({ poses: [[0, 'armBack'], [T(166, .5), 'kickSide'], [T(167), 'idle'], [T(168), 'hurt']], faces: [[0, 'determined'], [T(168), 'scream']] }), dev: OR('dev', { poses: [[0, 'idle'], [T(166, .5), 'armBack'], [T(168), 'armBack']] }) },
    items: { ...NG, ...GL('dev', 'x') },
    ov: [L('2️⃣ WEEK TWO — LIGHT SPARRING', 0, E(166)), L('💡 SOMETHING NOBODY TOLD ME...', T(167), E(167)), L('👊 GETTING HIT ISN\'T THE WORST PART', T(168), E(168))], sfx: [[T(168, .2), 'thump']] },
  { t0: T(169), t1: E(170), set: 'gym', cam: { p: [2.4, 6, 5.4], p2: [2.6, 5.9, 4.8], l: [4, 4.6, -3.4], fov: 34 },
    acts: { noahB: NR({ poses: [[0, 'idle'], [T(170), 'coverFace'], [T(170, .6), 'nervous']], faces: [[0, 'nervous'], [T(170), 'scream']] }), dev: OR('dev', { poses: [[0, 'armBack']], freezeAt: T(169, .3), thawAt: E(170) }) },
    items: { ...NG, ...GL('dev', 'x') },
    ov: [L('⏸️ THE SECOND BEFORE...', T(169), E(169)), L('🙈 CLOSE YOUR EYES... AND APOLOGIZE', T(170), E(170)), { k: 'vig', t0: T(169), t1: E(170) }], sfx: [[T(169), 'heart']] },
  // 171 June taught me to watch the shoulders, not the gloves. 172 "Gloves lie," she said. 173 "Shoulders confess."
  { t0: T(171), t1: E(173), set: 'gym', cam: GR,
    acts: { june: st({ x: 5.2, z: -6.6, y: .6, ry: .1, poses: [[0, 'point'], [T(172), 'holdUp'], [T(173), 'pat']], talk: [[T(172), E(173)]], faces: [[0, 'determined'], [T(173), 'smug']] }), noahB: NR({ poses: [[0, 'thinkHand'], [T(173), 'nod']] }), dev: OR('dev', { poses: [[0, 'armBack'], [T(172), 'shrug']] }) },
    items: { ...NG, ...GL('dev', 'x') },
    ov: [L('👀 WATCH THE SHOULDERS — NOT THE GLOVES', T(171), E(171)), B('june', 'Gloves LIE. 🥊🤥', T(172), E(172)), B('june', 'Shoulders CONFESS. 🫡', T(173), E(173)), { k: 'ring', who: 'dev', off: [0, 2.6, .3], r: 80, t0: T(173), t1: E(173) }] },
  // 174 Slowly, embarrassingly, I started to improve. 175 I lasted a full round with a second-year named Dev without turning my back once.
  { t0: T(174), t1: E(175), set: 'gym', cam: GR,
    acts: { noahB: NR({ poses: [[0, 'kickSide'], [T(174, .5), 'armBack'], [T(175), 'idle'], [T(175, .5), 'kickSide'], [T(175, .85), 'cheer']], move: [[T(175), T(175, .8), { x: 4.2, z: -2.4 }]], faces: [[0, 'determined'], [T(175, .85), 'happy']] }),
      dev: OR('dev', { poses: [[0, 'armBack'], [T(175), 'kickSide'], [T(175, .85), 'thumbs']], faces: [[0, 'determined'], [T(175, .85), 'smile']] }) },
    items: { ...NG, ...GL('dev', 'x') },
    ov: [L('📈 SLOWLY... EMBARRASSINGLY... IMPROVING', T(174), E(174)), { k: 'counter', a: 120, b: 0, t0: T(175), t1: T(175, .85), fmt: '⏱️ {n}s — vs DEV', x: 50, y: 14, size: 74 }, L('✅ A FULL ROUND — NEVER TURNED MY BACK', T(175, .85), E(175))], sfx: [[T(175, .85), 'ding']] },
  // 176 Marcus filmed it and played it at dinner like a championship highlight. 177 "Look at him," Marcus said, 178 wiping a fake tear. 179 "He got punched in the shoulder only twice. 180 They grow up so fast."
  { t0: T(176), t1: E(180), set: 'dorm', cam: DORM,
    acts: { marcus: st({ x: -2, z: .4, ry: .5, poses: [[0, 'holdUp'], [T(177), 'point'], [T(178), 'rubEyes'], [T(179), 'present'], [T(180), 'sad']], talk: [[T(177), E(177)], [T(179), E(180)]], faces: [[0, 'happy'], [T(178), 'sad'], [T(180), 'happy']] }),
      noahF: st({ x: 2.4, z: .2, ry: -.6, poses: [[0, 'eat'], [T(177), 'coverFace'], [T(180), 'laugh']], faces: [[0, 'smile'], [T(177), 'nervous'], [T(180), 'laugh']] }) },
    items: { laptop: { k: [[0, hand('marcus', 'R', [-.4, -.5, .35])]] } },
    ov: [L('🏆📺 MARCUS\'S "CHAMPIONSHIP HIGHLIGHT"', T(176), E(176)), B('marcus', 'Look at him... 🥲', T(177), E(178)), B('marcus', 'Punched in the shoulder only TWICE.', T(179), E(179)), B('marcus', 'They grow up so fast. 😭', T(180), E(180))] },
  // 181 But the real test came at the end of week two, 182 when Rhea walked into the gym during my session. 183 She did not come to mock me. 184 She came with two bottles of water, 185 sat on the edge of the ring, 186 and watched June run me through defensive drills.
  { t0: T(181), t1: E(186), set: 'gym', cam: { p: [2, 7, 12], p2: [2.2, 6.8, 11.2], l: [3.6, 3.8, -3], fov: 44 },
    acts: { rheaC: st({ x: -6, z: 6, ry: 2.4, poses: [[0, 'walk'], [T(184), 'holdUp'], [T(185), 'sitHold']], move: [[T(182), T(184, .6), { x: 1.6, z: .8, ry: .2 }], [T(185), T(185, .2), { y: .9, z: .4 }]], faces: [[0, 'deadpan'], [T(185), 'smile']] }),
      noahB: NR({ poses: [[0, 'idle'], [T(182, .5), 'startled'], [T(186), 'coverFace'], [T(186, .5), 'kickSide']], faces: [[0, 'determined'], [T(182, .5), 'shock'], [T(186), 'determined']] }), june: OR('june', { poses: [[0, 'holdUp'], [T(186), 'armBack']] }) },
    items: { ...NG, padL: { k: [[0, hand('june', 'L', [0, -.3, .1])]] }, padR: { k: [[0, hand('june', 'R', [0, -.3, .1])]] }, wbottle: { show: T(184), k: [[0, hand('rheaC', 'R', [0, -.35, .2])]] } },
    ov: [L('🧪 THE REAL TEST — END OF WEEK TWO', T(181), E(181)), L('🚪 RHEA WALKED INTO THE GYM', T(182), E(182)), L('😏❌ NOT TO MOCK ME', T(183), E(183)), L('💧💧 TWO BOTTLES OF WATER', T(184), E(184)), L('👀 SHE SAT — AND WATCHED', T(185), E(186))], sfx: [[T(182, .5), 'door']] },
  // 187 When I finished, soaked and shaking, 188 she tossed me a bottle and said, 189 "Your left foot still drags when you pivot." 190 I said, 191 "Thank you?" 192 She almost smiled. 193 "It was not a compliment. 194 It was a warning. 195 I will find that foot in round one."
  { t0: T(187), t1: PDUR, set: 'gym', cam: { p: [3.4, 7, 12], p2: [3.2, 6.8, 11.2], l: [3, 4.1, -1], fov: 40 },
    acts: { rheaC: st({ x: 1.6, z: .4, y: .9, ry: .4, poses: [[0, 'sitHold'], [T(188), 'sitGive'], [T(189), 'sitPoint'], [T(192), 'sitHold'], [T(193), 'sitPoint']], talk: [[T(189), E(189)], [T(193), PDUR]], faces: [[0, 'deadpan'], [T(192), 'smile'], [T(193), 'smug']] }),
      noahB: st({ x: 4.2, z: -1.2, y: .6, ry: -1, poses: [[0, 'nervous'], [T(188, .5), 'reach'], [T(190), 'shrug'], [T(194), 'startled']], talk: [[T(190), E(191)]], faces: [[0, 'scream'], [T(188, .5), 'shock'], [T(191), 'smile'], [T(194), 'shock']] }) },
    items: { ...NG, wbottle: { k: [[0, hand('rheaC', 'R', [0, -.35, .2])], [T(188, .3), [3.4, 4.4, -.6], { arc: .6 }], [T(188, .6), hand('noahB', 'R', [0, -.2, .3])]] } },
    ov: [L('💦 SOAKED · SHAKING', T(187), E(187)), B('rheaC', 'Your LEFT FOOT still drags when you pivot. 🦶', T(189), E(189)), B('noahB', 'Thank you...? 🙃', T(190), E(191)), L('🙂 SHE ALMOST SMILED', T(192), E(192)), B('rheaC', "It wasn't a compliment. It was a WARNING.", T(193), E(194)), B('rheaC', "I'll find that foot in ROUND ONE. 🥊", T(195), PDUR)] },
];
