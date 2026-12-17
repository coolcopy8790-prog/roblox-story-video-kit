// FREEZE — section 6 (158–188): "your dignity, less so", sloppy glitches, the notebook, the loneliest place, the model
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN, FRZ } from './h.js';
const O = 158;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const ROW = (x, z, o = {}) => st({ x, z: z + .45, ry: PI, y: 1.1, poses: [[0, 'sitWrite']], ...o });
const FRONT = { p: [2.6, 6.6, -6.4], p2: [2.6, 6.4, -6], l: [2.6, 3.8, 1], fov: 44 };
const SOFL = (o = {}) => st({ x: 5.5, z: -8.5, y: 1.1, ry: 0, poses: [[0, 'sitPresent']], ...o });
const ETHL = (o = {}) => st({ x: 5.5, z: -4.5, y: 1.1, ry: PI, poses: [[0, 'sit']], ...o });
const LSIDE = { p: [-3.4, 6.6, -2.2], p2: [-3, 6.4, -2.6], l: [5.5, 3.6, -6.5], fov: 44 };
const DK = { p: [0, 4.8, 12], p2: [0, 4.6, 10.6], l: [0, 3.8, 0], fov: 40 };
const NB = (a, b, full) => CARD(a, b, full ? [[a, 'Sep 3 — 9:14 ⏸  Sep 3 — 9:15 ⏸  Sep 4 — 2:02 ⏸'], [a, 'Sep 7 — 11:40 ⏸  Sep 9 — 8:01 ⏸  Sep 9 — 8:03 ⏸'], [a, 'Sep 12 — 4:44 ⏸  Sep 15 — 1:10 ⏸  Sep 15 — 1:12 ⏸'], [a, 'Sep 18 — 7:30 ⏸  Sep 20 — 9:58 ⏸  Sep 21 — 3:33 ⏸'], [a, 'Oct 1 — 10:05 ⏸  Oct 2 — 6:16 ⏸  ...and more ⏸⏸⏸']] : [[a, 'Sep 3 — 9:14 am  ⏸ (café)'], [a + .3, 'Sep 9 — 8:01 am  ⏸ (midterm pen)'], [a + .6, 'Sep 12 — 4:44 pm  ⏸ (trays)'], [a + .9, 'Oct 2 — 6:16 pm  ⏸ (soccer)']], { title: "📓 ETHAN'S PAUSES", x: 1380, y: 450, w: full ? 980 : 720, size: full ? 30 : 42 });
// frozen café crowd for the loneliness beat
const sitAt = (x, z, ry, o = {}) => st({ x, z, y: 1.1, ry, poses: [[0, 'sit']], ...o });
const FROZEN = { lily: sitAt(-5, 1.75, PI, { poses: [[0, 'sitLaugh']], freezeAt: 0 }), ben: sitAt(5, 1.75, PI, { poses: [[0, 'sitTalk']], freezeAt: 0 }), zoe: sitAt(-5, -1.75, 0, { poses: [[0, 'sitEatFork']], freezeAt: 0 }), jake: st({ x: 3, z: 6, ry: -1.4, poses: [[0, 'walk']], freezeAt: 0 }), barista: st({ x: 2.6, z: -12.1, ry: 0, poses: [[0, 'wave']], freezeAt: 0 }) };
export const SHOTS = [
  // 158 "Your secret is safe," 159 she whispered. 160 "Your dignity, 161 less so."
  { t0: T(158), t1: E(161), set: 'lecture', board: 'thermo', cam: FRONT,
    acts: { ethan: ROW(0, 0, { poses: [[0, 'sitCover']], faces: [[0, 'nervous']] }), sofiaR: ROW(5, 0, { ry: PI - .5, poses: [[0, 'sitWhisper'], [T(161), 'sitLaughHide']], faces: [[0, 'smug'], [T(161), 'laugh']], talk: [[T(158), E(158)], [T(160), E(161)]] }) },
    items: { notebookR: { k: [[0, [1, .1, -1], { r: [-PI / 2, 0, 1.2] }]] } },
    ov: [B('sofiaR', 'Your secret is safe. 🤫', T(158), E(158)), L('...SHE WHISPERED', T(159), E(159)), B('sofiaR', 'Your dignity...', T(160), E(160)), B('sofiaR', '...less so. 😂', T(161), E(161))] },
  // 162 The more she noticed, 163 the more I realized how sloppy I had been.
  { t0: T(162), t1: E(163), set: 'dark', cam: DK, acts: { ethan: st({ x: 0, z: 0, ry: 0, poses: [[0, 'thinkHand'], [T(163), 'coverFace']], faces: [[0, 'worried'], [T(163), 'sad']] }) },
    ov: [L('🔍 THE MORE SHE NOTICED...', T(162), E(162)), L('🫣 ...THE MORE SLOPPY I REALIZED I WAS', T(163), E(163), { size: 74 })] },
  // 164 A door that closed too quietly.
  { t0: T(164), t1: E(164), set: 'quad', cam: { p: [-20, 5.6, -2.4], l: [-22, 4, -15], fov: 42 },
    acts: { ethan: st({ x: -22, z: -11.4, y: 1.35, ry: PI, poses: [[0, 'walk']], move: [[T(164), E(164), { z: -14.8, y: 2.25 }]], faces: [[0, 'nervous']] }) },
    ov: [L('🚪🤫 A DOOR THAT CLOSED... TOO QUIETLY', T(164), E(164))] },
  // 165 A professor whose marker changed hands between blinks.
  { t0: T(165), t1: E(165), set: 'lecture', board: 'thermo', cam: { p: [-1, 5.6, 2], l: [-2.4, 4.4, -7], fov: 40 },
    acts: { prof: st({ x: -2.4, z: -7, ry: .2, poses: [[0, 'point'], [T(165, .5), 'present']], faces: [[0, 'smile'], [T(165, .5), 'shock']] }) },
    items: { pen: { k: [[0, hand('prof', 'R', [0, -.3, .1])]], hide: T(165, .5) }, pen2: { show: T(165, .5), k: [[0, hand('prof', 'L', [0, -.3, .1])]] } },
    ov: [L('🖍️ A PROFESSOR — MARKER SWITCHED HANDS BETWEEN BLINKS', T(165), E(165), { size: 58 })] },
  // 166 Me, arriving at lectures dry on rainy days because I froze the rain and ran between the drops like a discount superhero.
  { t0: T(166), t1: E(166), set: 'quadG', cam: { p: [0, 5.4, 16], p2: [0, 5.2, 14], l: [0, 4, 3], fov: 44 },
    acts: { ethan: st({ x: -5, z: 1, ry: .9, poses: [[0, 'run']], move: [[T(166), E(166), { x: 4, z: 5 }]], faces: [[0, 'happy']] }), jake: st({ x: 4, z: 1, ry: -1, poses: [[0, 'walk']], freezeAt: 0 }) },
    items: { raindrops: { k: [[0, [0, 0, 3]]] } },
    ov: [...FRZ(T(166), E(166)), L('🌧️ DRY ON RAINY DAYS — RUNNING BETWEEN THE DROPS', T(166), T(166, .55), { size: 60 }), L('🦸 ...LIKE A DISCOUNT SUPERHERO', T(166, .55), E(166))] },
  // 167 Everyone else filled in the gaps with normal explanations. 168 Sofia never did.
  { t0: T(167), t1: E(168), set: 'quad', cam: { p: [0, 5.8, 18], p2: [0, 5.6, 16.6], l: [0, 4.2, 4], fov: 44 },
    acts: { lily: st({ x: -5, z: 3, ry: .4, poses: [[0, 'shrug']] }), jake: st({ x: -2, z: 2, ry: .2, poses: [[0, 'shrug']] }), ava: st({ x: 5, z: 3, ry: -.4, poses: [[0, 'shrug']] }), sofiaR: st({ x: 1.6, z: 6, ry: -.1, showAt: T(168), poses: [[0, 'cross']], faces: [[0, 'smug']] }) },
    ov: [L('🤷 EVERYONE ELSE: "NORMAL EXPLANATIONS"', T(167), E(167), { size: 74 }), L('🔍 SOFIA NEVER DID.', T(168), E(168), { stamp: 1 })] },
  // 169 She kept a little notebook, 170 and one day she showed me a page with dates and times. 171 "These are your pauses," she said. 172 "At least the ones near me. 173 You do this a lot when you are nervous."
  { t0: T(169), t1: E(173), set: 'lib', cam: LSIDE,
    acts: { sofiaR: SOFL({ poses: [[0, 'sitHold'], [T(170), 'sitPresent'], [T(173), 'sitPoint']], faces: [[0, 'smile'], [T(173), 'smug']], talk: [[T(171), E(173)]] }), ethan: ETHL({ faces: [[0, 'shock']] }) },
    items: { notebookR: { k: [[0, hand('sofiaR', 'R', [0, -.3, .2])], [T(170), [5.5, 2.6, -6.9], { r: [-PI / 2, 0, 0] }]] } },
    ov: [L('📓 SHE KEPT A LITTLE NOTEBOOK', T(169), E(169)), NB(T(170), E(173)), B('sofiaR', 'These are your pauses.', T(171), E(171)), B('sofiaR', 'At least the ones near me...', T(172), E(172)), B('sofiaR', 'You do this a LOT when you\'re nervous. 😏', T(173), E(173))] },
  // 174 I asked how nervous. 175 She turned the page. 176 It was full.
  { t0: T(174), t1: E(176), set: 'lib', cam: LSIDE,
    acts: { sofiaR: SOFL({ poses: [[0, 'sitPresent'], [T(175), 'sitReach']], faces: [[0, 'smug']] }), ethan: ETHL({ poses: [[0, 'sitTalk'], [T(176), 'sitCover']], faces: [[0, 'nervous'], [T(176), 'shock']], talk: [[T(174), E(174)]] }) },
    items: { notebookR: { k: [[0, [5.5, 2.6, -6.9], { r: [-PI / 2, 0, 0] }]] } },
    ov: [B('ethan', '...how nervous? 😬', T(174), E(174)), L('📖 SHE TURNED THE PAGE...', T(175), E(175)), NB(T(176), E(176), true), L('IT WAS FULL.', T(176), E(176), { y: 86, stamp: 1, color: RED })], sfx: [[T(175), 'paper']] },
  // 177 I should have been embarrassed. 178 I was, deeply. 179 But there was something else, 180 too.
  { t0: T(177), t1: E(180), set: 'lib', cam: { p: [-3, 6.6, -10.4], p2: [-2.6, 6.4, -10], l: [5.5, 3.6, -6.5], fov: 44 },
    acts: { ethan: ETHL({ poses: [[0, 'sitCover'], [T(179), 'sit']], faces: [[0, 'sad'], [T(179), 'smile']] }), sofiaR: SOFL({ poses: [[0, 'sitFold']], faces: [[0, 'smile']] }) },
    ov: [L('😳 I SHOULD HAVE BEEN EMBARRASSED', T(177), E(177)), L('...I WAS. DEEPLY.', T(178), E(178)), L('💭 BUT THERE WAS SOMETHING ELSE, TOO...', T(179), E(180))] },
  // 181 For three years, 182 the pause had been the loneliest place in the world. 183 Ten seconds where nobody could hear me, nobody could see me, nobody shared it.
  { t0: T(181), t1: E(183), set: 'cafe', cam: { p: [0, 8, 22], p2: [0, 7.4, 19], l: [0, 3.6, 3], fov: 46 },
    acts: { ethan: st({ x: 0, z: 9.6, ry: 0, poses: [[0, 'sad'], [T(183), 'wave']], faces: [[0, 'sad']] }), ...FROZEN },
    ov: [...FRZ(T(181), E(183)), L('📅 FOR THREE YEARS...', T(181), E(181)), L('😔 THE LONELIEST PLACE IN THE WORLD', T(182), E(182)), L('🔇 NOBODY COULD HEAR ME · SEE ME · SHARE IT', T(183), E(183), { size: 66 })] },
  // 184 And Sofia had been there the whole time, awake, watching, remembering. 185 Every frozen moment I thought was mine alone, 186 she had quietly been standing in it with me.
  { t0: T(184), t1: E(186), set: 'cafe', cam: { p: [0, 5.8, 19.4], p2: [0, 5.6, 18], l: [0, 4.2, 10], fov: 40 },
    acts: { ethan: st({ x: -1.6, z: 10.5, ry: .3, poses: [[0, 'sad'], [T(185), 'lookUp'], [T(186), 'holdHand']], faces: [[0, 'sad'], [T(186), 'happy']] }), sofiaR: st({ x: 1.8, z: 9.6, ry: -.5, showAt: T(184, .2), poses: [[0, 'idle'], [T(186), 'holdHand']], faces: [[0, 'smile']] }), ...FROZEN },
    ov: [...FRZ(T(184), E(186)), L('👁️ SOFIA — AWAKE. WATCHING. REMEMBERING.', T(184), E(184), { size: 72 }), L('❄️ EVERY FROZEN MOMENT I THOUGHT WAS MINE...', T(185), E(185), { size: 66 }), L('💞 ...SHE WAS STANDING IN IT WITH ME', T(186), E(186), { color: GOLD }), { k: 'hearts', who: 'ethan', t0: T(186), t1: E(186) }], sfx: [[T(186), 'heart']] },
  // 187 Sofia's final architecture project was a scale model of a flood-proof community library, 188 and she had been building it for six weeks.
  { t0: T(187), t1: E(188), set: 'studio', cam: { p: [0, 7, 8.6], p2: [0, 6.6, 7.4], l: [0, 3.2, -.4], fov: 42 },
    acts: { sofiaR: st({ x: 0, z: -3, y: 1.05, ry: 0, poses: [[0, 'sitReach'], [T(188), 'sitWrite']], faces: [[0, 'determined'], [T(188), 'happy']] }) },
    items: { model: { k: [[0, [0, 2.6, -.3]]] } },
    ov: [L("🏛️ SOFIA'S FINAL PROJECT — A FLOOD-PROOF LIBRARY", T(187), E(187), { size: 64 }), LB('🌳 FOAM BOARD · TINY TREES · ROOF GARDEN', T(187, .4), E(188), { size: 54 }), { k: 'counter', t0: T(188), t1: E(188), a: 1, b: 6, fmt: '📅 WEEK {n} OF 6', x: 50, y: 14, size: 80, color: GOLD }] },
];
