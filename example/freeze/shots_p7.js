// FREEZE — section 7 (189–222): the burst pipe, ten seconds upstairs, the hug, real time together
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN, FRZ } from './h.js';
const O = 189;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const MOD = [0, 2.6, -.3], DRY = [-4.2, 2.6, .2];
const SC = { p: [0, 7, 9.6], p2: [0, 6.8, 8.6], l: [0, 3.6, -1], fov: 44 };
const DRIP = (a, b) => ({ wdrops: { k: [[0, [0, 6.4, -.3]], [a, [0, 6.4, -.3]], [b, [0, 4.2, -.3], { lin: 1 }]] } });
const SOFCH = (o = {}) => st({ x: 1.6, z: -3, y: 1.6, ry: -.3, poses: [[0, 'holdUp']], faces: [[0, 'determined']], ...o });
const PLAS = { plastic: { k: [[0, [.6, 4.6, -.5], { r: [0, 0, .1] }]] } };
const LSIDE = { p: [-3.4, 6.6, -2.2], p2: [-3, 6.4, -2.6], l: [5.5, 3.6, -6.5], fov: 44 };
export const SHOTS = [
  // 189 Foam board, tiny trees, a roof garden, the works.
  { t0: T(189), t1: E(189), set: 'studio', cam: { p: [2.6, 5.4, 4.6], p2: [2.2, 5.2, 4], l: [0, 2.8, -.3], fov: 38 },
    acts: {}, items: { model: { k: [[0, MOD]] } },
    ov: [L('🧱 FOAM BOARD · 🌳 TINY TREES · 🌿 A ROOF GARDEN', T(189), E(189), { size: 62 })] },
  // 190 The night before her presentation, 191 a pipe burst in the studio above hers and water started dripping straight toward the model.
  { t0: T(190), t1: E(191), set: 'studioN', cam: SC,
    acts: {}, items: { model: { k: [[0, MOD]] }, ...DRIP(T(191, .3), E(191)) },
    ov: [L('🌙 THE NIGHT BEFORE HER PRESENTATION', T(190), E(190)), L('💥🚰 A PIPE BURST UPSTAIRS — DRIPPING ON THE MODEL!', T(191), E(191), { size: 58 })], sfx: [[T(191), 'crack'], [T(191, .5), 'drip']] },
  // 192 I found her at midnight, standing on a chair, 193 holding a plastic sheet over her work like a soldier defending a tiny cardboard country.
  { t0: T(192), t1: E(193), set: 'studioN', cam: SC,
    acts: { sofiaR: SOFCH(), ethan: st({ x: 6, z: 6, ry: -2.4, poses: [[0, 'walk'], [T(192, .5), 'startled']], move: [[T(192), T(192, .5), { x: 4.4, z: 3.6 }]], faces: [[0, 'shock']] }) },
    items: { model: { k: [[0, MOD]] }, ...PLAS, wdrops: { k: [[0, [0, 6, -.3]], [E(193), [.2, 4.9, -.3], { lin: 1 }]] } },
    ov: [L('🕛 MIDNIGHT — SHE WAS STANDING ON A CHAIR', T(192), E(192), { size: 70 }), L('🪖 DEFENDING A TINY CARDBOARD COUNTRY', T(193), E(193), { size: 70 })], sfx: [[T(192, .3), 'drip'], [T(193, .3), 'drip']] },
  // 194 I did not think. 195 I paused time, ran upstairs, 196 found the shutoff valve, 197 closed it, 198 came back down, and moved the model to a dry table. 199 Ten seconds. 200 Barely.
  { t0: T(194), t1: E(195), set: 'studioN', cam: SC,
    acts: { sofiaR: SOFCH({ freezeAt: T(195) }), ethan: st({ x: 4.4, z: 3.6, ry: -2.4, poses: [[0, 'idle'], [T(195, .3), 'run']], move: [[T(195, .3), E(195), { x: 9, z: -6, ry: 2.6 }]], faces: [[0, 'determined']] }) },
    items: { model: { k: [[0, MOD]] }, ...PLAS, wdrops: { k: [[0, [.2, 4.9, -.3]]] } },
    ov: [L('🧠❌ I DID NOT THINK', T(194), E(194)), ...FRZ(T(195), E(195), { end: 8 }), L('⏸️ PAUSED TIME — RAN UPSTAIRS', T(195), E(195))], sfx: [[T(195), 'sting']] },
  { t0: T(196), t1: E(197), set: 'pipe', cam: { p: [6.4, 5.6, 4.6], p2: [6, 5.4, 4], l: [1.6, 3.8, -5], fov: 42 },
    acts: { ethan: st({ x: -4, z: 0, ry: .8, poses: [[0, 'run'], [T(196, .5), 'reach'], [T(197), 'pull']], move: [[T(196), T(196, .5), { x: 1.8, z: -3.6, ry: PI }]], faces: [[0, 'determined']] }) },
    items: { wdrops: { k: [[0, [-3, 6, -5.2]]] }, wdrops2: { k: [[0, [3.6, 6.4, -5.2]]] } },
    ov: [...FRZ(T(196), E(197), { end: 4 }), L('🔴 THE SHUTOFF VALVE', T(196), E(196)), L('🔧 CLOSED IT!', T(197), E(197))], sfx: [[T(197), 'creak']] },
  { t0: T(198), t1: E(200), set: 'studioN', cam: SC,
    acts: { sofiaR: SOFCH({ freezeAt: 0 }), ethan: st({ x: 6, z: -4, ry: -2.4, poses: [[0, 'run'], [T(198, .4), 'carry'], [T(199), 'idle']], move: [[T(198), T(198, .4), { x: 1.6, z: 1.6, ry: PI }], [T(198, .5), E(198), { x: -2.6, z: 2, ry: -2.6 }]], faces: [[0, 'determined'], [T(200), 'happy']] }) },
    items: { model: { k: [[0, MOD], [T(198, .4), MOD], [T(198, .5), hand('ethan', 'R', [-.6, -.1, .6])], [E(198) - .05, DRY]] }, ...PLAS, wdrops: { k: [[0, [.2, 4.9, -.3]]] } },
    ov: [...FRZ(T(198), E(200), { end: 0 }), L('🏃 BACK DOWN — MODEL TO A DRY TABLE', T(198), E(198), { size: 70 }), L('⏱️ TEN SECONDS.', T(199), E(199), { stamp: 1 }), L('😮‍💨 BARELY.', T(200), E(200))] },
  // 201 When time resumed, 202 Sofia looked at the dry model, 203 then at me, soaked from the spray that had caught me in real time.
  { t0: T(201), t1: E(203), set: 'studioN', cam: SC,
    acts: { sofiaR: SOFCH({ poses: [[0, 'holdUp'], [T(202), 'lookDown'], [T(203), 'idle']], faces: [[0, 'determined'], [T(202), 'shock']], move: [[T(202, .5), E(202), { ry: .4 }]] }), ethan: st({ x: -2.6, z: 2, ry: -2.6, poses: [[0, 'idle'], [T(203), 'shrug']], move: [[T(203), T(203, .3), { ry: .3 }]], faces: [[0, 'happy'], [T(203), 'nervous']] }) },
    items: { model: { k: [[0, DRY]] }, ...PLAS, wdrops: { k: [[0, [.2, 4.9, -.3]], [E(201), [.2, 2.7, -.3], { lin: 1 }]] } },
    ov: [L('▶️ WHEN TIME RESUMED...', T(201), E(201)), L('🏛️✅ THE MODEL — DRY', T(202), E(202)), L('💦 ...ME — SOAKED', T(203), E(203)), { k: 'rain', t0: T(203), t1: E(203) }], sfx: [[T(201), 'drip']] },
  // 204 "You ran upstairs," she said. 205 "In ten seconds." 206 I said, 207 "I am very motivated by architecture." 208 She laughed,
  { t0: T(204), t1: E(208), set: 'studioN', cam: { p: [0, 5.6, 10.4], p2: [0, 5.4, 9.4], l: [0, 4.2, 2.6], fov: 40 },
    acts: { sofiaR: st({ x: 1.6, z: 2.6, ry: -.6, poses: [[0, 'point'], [T(208), 'laughHold']], faces: [[0, 'shock'], [T(208), 'laugh']], talk: [[T(204), E(205)]] }), ethan: st({ x: -1.6, z: 2.6, ry: .6, poses: [[0, 'shrug'], [T(207), 'present']], faces: [[0, 'nervous'], [T(207), 'smug']], talk: [[T(207), E(207)]] }) },
    ov: [B('sofiaR', 'You ran UPSTAIRS...', T(204), E(204)), B('sofiaR', '...in TEN SECONDS?! 😳', T(205), E(205)), B('ethan', "I'm very motivated by... architecture. 🏛️", T(206), E(207)), L('😂 SHE LAUGHED', T(208), E(208))], sfx: [[T(208), 'laugh']] },
  // 209 and then she did something that nearly ended me. 210 She hugged me. 211 Quick, 212 grateful, 213 completely normal hug. 214 My heart, however, filed it under "life-changing event" and refused to calm down for an hour.
  { t0: T(209), t1: E(213), set: 'studioN', cam: { p: [.4, 5.6, 10], p2: [.2, 5.4, 9], l: [0, 4.2, 2.6], fov: 38 },
    acts: { sofiaR: st({ x: 1.6, z: 2.6, ry: -.6, poses: [[0, 'idle'], [T(210), 'hug']], move: [[T(210), T(210, .4), { x: .5 }]], faces: [[0, 'smile'], [T(210), 'happy']] }), ethan: st({ x: -1.6, z: 2.6, ry: .6, poses: [[0, 'idle'], [T(210), 'hug']], move: [[T(210), T(210, .4), { x: -.5 }]], faces: [[0, 'smile'], [T(210), 'shock']] }) },
    ov: [L('⚠️ ...SOMETHING THAT NEARLY ENDED ME', T(209), E(209)), L('🤗 SHE HUGGED ME.', T(210), E(210), { stamp: 1, color: GOLD }), L('QUICK.', T(211), E(211)), L('GRATEFUL.', T(212), E(212)), L('...COMPLETELY NORMAL. 🙂', T(213), E(213)), { k: 'hearts', who: 'ethan', t0: T(210), t1: E(210) }], sfx: [[T(210), 'heart']] },
  { t0: T(214), t1: E(214), set: 'dark', cam: { p: [0, 4.8, 10], p2: [0, 4.6, 8.6], l: [0, 4, 0], fov: 40 },
    acts: { ethan: st({ x: 0, z: 0, ry: 0, poses: [[0, 'dance']], faces: [[0, 'happy']] }) },
    ov: [L('❤️ MY HEART: "LIFE-CHANGING EVENT"', T(214), T(214, .55)), L('⏰ ...WOULDN\'T CALM DOWN FOR AN HOUR', T(214, .55), E(214)), { k: 'hearts', who: 'ethan', t0: T(214), t1: E(214) }], sfx: [[T(214), 'heart'], [T(214, .3), 'heart']] },
  // 215 After that, 216 we started spending real time together. 217 Not frozen time. 218 Real time. 219 Coffee that stayed in cups.
  { t0: T(215), t1: E(219), set: 'cafe', cam: { p: [5, 6.4, 8.6], p2: [5, 6.2, 7.6], l: [5, 3.8, 0], fov: 42 },
    acts: { ethan: st({ x: 3.8, z: -1.75, y: 1.1, ry: 0, poses: [[0, 'sitTalk'], [T(219), 'sitDrink']], faces: [[0, 'happy']] }), sofiaR: st({ x: 6.2, z: -1.75, y: 1.1, ry: -.4, poses: [[0, 'sitLaugh'], [T(219), 'sitDrink']], faces: [[0, 'laugh'], [T(219), 'smile']] }) },
    items: { latte: { k: [[0, hand('ethan', 'R', [0, -.35, .15])]] }, latte2: { k: [[0, hand('sofiaR', 'R', [0, -.35, .15])]] } },
    ov: [L('⏩ AFTER THAT...', T(215), E(215)), L('🕰️ REAL TIME — TOGETHER', T(216), E(216)), L('❄️❌ NOT FROZEN TIME', T(217), E(217)), L('✅ REAL TIME.', T(218), E(218), { stamp: 1 }), L('☕ COFFEE THAT STAYED IN CUPS', T(219), E(219))] },
  // 220 Library sessions where she quizzed me on thermodynamics and I quizzed her on structural loads, 221 which mostly meant her explaining both subjects to me.
  { t0: T(220), t1: E(221), set: 'lib', cam: LSIDE,
    acts: { sofiaR: st({ x: 5.5, z: -8.5, y: 1.1, ry: 0, poses: [[0, 'sitTalk'], [T(221), 'sitPresent']], faces: [[0, 'happy']], talk: [[T(220), E(221)]] }), ethan: st({ x: 5.5, z: -4.5, y: 1.1, ry: PI, poses: [[0, 'sitHold'], [T(221), 'sitThink']], faces: [[0, 'nervous']] }) },
    items: { book: { k: [[0, [5.2, 2.6, -6.5], { r: [-PI / 2, 0, 0] }]] }, book2: { k: [[0, [6, 2.6, -6.3], { r: [-PI / 2, 0, .4] }]] } },
    ov: [CARD(T(220), E(221), [[T(220), '🔥 She quizzed me: THERMODYNAMICS'], [T(220, .5), '🏗️ I quizzed her: STRUCTURAL LOADS'], [T(221), '👩‍🏫 ...she explained BOTH to me', { color: '#d2343b' }]], { title: '📚 LIBRARY SESSIONS', x: 1340, y: 460, w: 900, size: 44 })] },
  // 222 And slowly, she started testing me.
  { t0: T(222), t1: E(222), set: 'lib', cam: { p: [-3, 6.8, -10.4], l: [5.5, 3.6, -6.5], fov: 44 },
    acts: { sofiaR: st({ x: 5.5, z: -8.5, y: 1.1, ry: 0, poses: [[0, 'sitPresent']], faces: [[0, 'smug']] }), ethan: st({ x: 5.5, z: -4.5, y: 1.1, ry: PI, poses: [[0, 'sit']], faces: [[0, 'shock']] }) },
    items: { pencil: { k: [[0, hand('sofiaR', 'R', [0, -.3, .2])]] } },
    ov: [L('🧪 ...SLOWLY, SHE STARTED TESTING ME', T(222), E(222))] },
];
