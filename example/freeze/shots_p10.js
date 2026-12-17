// FREEZE — section 10 (288–316): the first pause at nine, the street fair, it was Sofia, she knew — to be continued
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN, FRZ } from './h.js';
const O = 288;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
const VEND = C[C.length - 1][1];
export const DUR = PDUR;
const ROOF = { p: [0, 4.8, 5.4], p2: [0, 4.6, 4.6], l: [0, 3.2, -5.3], fov: 44 };
const RS = (x, o = {}) => st({ x, z: -5.3, y: .99, ry: 0, poses: [[0, 'sit']], ...o });
// street fair (sunset quad + stage at z -10, light rig at (4.6, 0, -6.6)); crowd near the stage
const FAIRC = { p: [2.4, 4.6, 9.4], p2: [2.4, 4.4, 8.4], l: [2.6, 2.6, -2.4], fov: 46 };
const CROWD = { fairMan: st({ x: -5, z: -5.6, ry: PI - .3, poses: [[0, 'cheer']] }), fairMan2: st({ x: 9.4, z: -5.4, ry: PI + .3, poses: [[0, 'clap']] }), lily: st({ x: -8, z: -3, ry: PI - .3, poses: [[0, 'wave']] }), jake: st({ x: 11, z: -2.6, ry: PI + .3, poses: [[0, 'cheer']] }) };
const KIDS = (o = {}) => ({ ethanK: st({ x: 1.6, z: 1.6, ry: .3, poses: [[0, 'idle']], faces: [[0, 'happy']], ...(o.e || {}) }), sofiaK: st({ x: 4, z: -3.6, ry: PI, poses: [[0, 'idle']], faces: [[0, 'happy']], ...(o.s || {}) }) });
const RIGFALL = (a, b) => ({ k: [[0, [4.6, 0, -6.6]], [a, [4.6, 0, -6.6]], [b, [4.4, -.4, -5.4], { r: [.55, 0, 0] }]] });
export const SHOTS = [
  // 288 Because of the first one. 289 The jar at my grandmother's house? 290 That was not my first pause.
  { t0: T(288), t1: E(290), set: 'roof', cam: ROOF,
    acts: { sofiaR: RS(-2.1, { ry: .35, poses: [[0, 'sitTalk']], faces: [[0, 'smile']], talk: [[T(288), E(288)]] }), ethan: RS(2.1, { ry: -.35, poses: [[0, 'sit'], [T(289), 'sitThink']], faces: [[0, 'shock'], [T(290), 'worried']] }) },
    ov: [L('☝️ ...BECAUSE OF THE FIRST ONE', T(288), E(288)), L('🫙 THE JAR AT GRANDMA\'S?', T(289), E(289)), L('❌ ...NOT MY FIRST PAUSE', T(290), E(290), { color: RED })], sfx: [[T(290), 'sting']] },
  // 291 My first pause happened when I was nine, 292 at a summer street fair, 293 when a stage light rig started tipping toward the crowd.
  { t0: T(291), t1: E(292), set: 'fair', filter: FB, cam: { p: [0, 7.4, 20], p2: [0, 7, 18], l: [0, 4, -4], fov: 48 },
    acts: { ...KIDS(), ...CROWD },
    items: { icecream: { k: [[0, hand('ethanK', 'R', [0, -.2, .15])]] }, balloon: { k: [[0, hand('sofiaK', 'R', [0, -.2, 0])]] } },
    ov: [L('⏪ AGE NINE — MY REAL FIRST PAUSE', T(291), E(291)), L('🎪 A SUMMER STREET FAIR', T(292), E(292))] },
  { t0: T(293), t1: E(293), set: 'fair', filter: FB, cam: FAIRC,
    acts: { ...KIDS({ e: { poses: [[0, 'idle'], [T(293, .4), 'startled']], faces: [[0, 'happy'], [T(293, .4), 'shock']] }, s: { poses: [[0, 'idle']], faces: [[0, 'happy']] } }), ...CROWD },
    items: { icecream: { k: [[0, hand('ethanK', 'R', [0, -.2, .15])]] }, balloon: { k: [[0, hand('sofiaK', 'R', [0, -.2, 0])]] }, rig: RIGFALL(T(293, .2), E(293)) },
    ov: [L('💡⚠️ A STAGE LIGHT RIG — TIPPING TOWARD THE CROWD', T(293), E(293), { size: 58, color: RED })], sfx: [[T(293, .2), 'creak']] },
  // 294 I was a kid holding a melting ice cream, 295 and I remember the world stopping — banners frozen, a balloon hanging in the air, my ice cream dripping in slow, suspended beads.
  { t0: T(294), t1: E(295), set: 'fair', filter: FB, cam: { p: [1.6, 4.4, 7.4], p2: [1.6, 4.2, 6.6], l: [1.8, 3, 1.4], fov: 40 },
    acts: { ...KIDS({ e: { poses: [[0, 'idle']], faces: [[0, 'shock']] }, s: { freezeAt: 0 } }), ...Object.fromEntries(Object.entries(CROWD).map(([k, v]) => [k, { ...v, freezeAt: 0 }])) },
    items: { icecream: { k: [[0, hand('ethanK', 'R', [0, -.2, .15])]] }, wdrops: { k: [[0, [2.3, 1.6, 2]]] }, balloon: { k: [[0, [3.6, 4, -2]]] }, rig: { k: [[0, [4.4, -.4, -5.4], { r: [.55, 0, 0] }]] } },
    ov: [L('🍦 A KID WITH A MELTING ICE CREAM', T(294), E(294)), ...FRZ(T(295), E(295)), L('🎏 BANNERS FROZEN · 🎈 A BALLOON IN MID-AIR', T(295), T(295, .5), { size: 62 }), L('🍦 ...DRIPPING IN SLOW, SUSPENDED BEADS', T(295, .5), E(295), { size: 62 })], sfx: [[T(295), 'sting']] },
  // 296 I pushed a younger girl out of the way of a falling speaker stand. 297 That girl was Sofia.
  { t0: T(296), t1: E(296), set: 'fair', filter: FB, cam: FAIRC,
    acts: { ethanK: st({ x: 1.6, z: 1.6, ry: PI - .3, poses: [[0, 'run'], [T(296, .5), 'push']], move: [[T(296), T(296, .5), { x: 3.4, z: -2.2 }]], faces: [[0, 'determined']] }), sofiaK: st({ x: 4, z: -3.6, ry: PI, poses: [[0, 'idle'], [T(296, .55), 'stumble']], move: [[T(296, .55), E(296), { x: 1, z: -1.6, ry: .6 }]], faces: [[0, 'happy'], [T(296, .55), 'shock']], freezeAt: T(296), thawAt: T(296, .55) }), ...CROWD },
    items: { rig: { k: [[0, [4.4, -.4, -5.4], { r: [.55, 0, 0] }], [T(296, .6), [4.4, -.4, -5.4], { r: [.55, 0, 0] }], [E(296), [4.2, -.6, -3.6], { r: [1.35, 0, 0] }]] }, balloon: { k: [[0, [3.6, 4, -2]], [E(296), [3.8, 8, -2.4]]] } },
    ov: [...FRZ(T(296), T(296, .55)), L('🙌 I PUSHED A LITTLE GIRL OUT OF THE WAY', T(296), E(296), { size: 66 })], sfx: [[E(296) - .25, 'crash']] },
  { t0: T(297), t1: E(297), set: 'fair', filter: FB, cam: { p: [1.4, 3.6, 4.4], l: [1, 2.6, -1.6], fov: 38 },
    acts: { sofiaK: st({ x: 1, z: -1.6, ry: .2, poses: [[0, 'lookUp']], faces: [[0, 'shock']] }), ethanK: st({ x: 3.4, z: -2.2, ry: -.8, poses: [[0, 'idle']], faces: [[0, 'worried']] }) },
    ov: [L('👧 THAT GIRL...', T(297), T(297, .4)), L('...WAS SOFIA.', T(297, .4), E(297), { stamp: 1, color: GOLD, size: 110 })], sfx: [[T(297, .4), 'heart']] },
  // 298 She remembered it. 299 For eleven years, 300 she remembered the boy who moved while the world stood still.
  { t0: T(298), t1: E(300), set: 'roof', cam: ROOF,
    acts: { sofiaR: RS(-2.1, { ry: .35, poses: [[0, 'sitTalk'], [T(300), 'sitHold']], faces: [[0, 'smile'], [T(300), 'happy']] }), ethan: RS(2.1, { ry: -.35, poses: [[0, 'sitShiver']], faces: [[0, 'shock']] }) },
    ov: [L('🧠 SHE REMEMBERED IT', T(298), E(298)), { k: 'counter', t0: T(299), t1: E(299), a: 1, b: 11, fmt: '📅 {n} YEARS', x: 50, y: 14, size: 92, color: GOLD }, L('🧒 THE BOY WHO MOVED WHILE THE WORLD STOOD STILL', T(300), E(300), { size: 58 })] },
  // 301 Her parents told her it was shock, 302 a trick of memory, 303 a dream she had after the scare. 304 She stopped telling people by the time she was twelve.
  { t0: T(301), t1: E(304), set: 'kitchen', filter: FB, cam: { p: [0, 10, 10], p2: [0, 9.6, 9.2], l: [0, 2.4, 2.4], fov: 44 },
    acts: { sofiaK: st({ x: 0, z: 2.4, ry: .2, poses: [[0, 'point'], [T(302), 'idle'], [T(304), 'sad']], faces: [[0, 'happy'], [T(302), 'worried'], [T(304), 'sad']], talk: [[T(301), T(301, .5)]] }), grandma: st({ x: -2.4, z: 1.6, ry: .6, poses: [[0, 'pat'], [T(303), 'shrug']], faces: [[0, 'smile']] }), fairMan: st({ x: 2.6, z: 1.4, ry: -.6, poses: [[0, 'headshake']], faces: [[0, 'smile']] }) },
    ov: [L('😟 HER PARENTS: "IT WAS SHOCK"', T(301), E(301)), L('🌀 "A TRICK OF MEMORY"', T(302), E(302)), L('💭 "A DREAM AFTER THE SCARE"', T(303), E(303)), L('🤐 BY TWELVE, SHE STOPPED TELLING PEOPLE', T(304), E(304), { size: 70 })] },
  // 305 But she never forgot the feeling of frozen time, 306 and when she met me at orientation, 307 something about my face tugged at that memory.
  { t0: T(305), t1: E(305), set: 'roof', cam: ROOF,
    acts: { sofiaR: RS(-2.1, { ry: .35, poses: [[0, 'sitHold']], faces: [[0, 'smile']] }), ethan: RS(2.1, { ry: -.35, poses: [[0, 'sit']], faces: [[0, 'shock']] }) },
    ov: [...FRZ(T(305), E(305)), L('❄️ SHE NEVER FORGOT THE FEELING OF FROZEN TIME', T(305), E(305), { size: 62 })] },
  { t0: T(306), t1: E(307), set: 'quad', filter: FB, cam: { p: [0, 5.6, 14], p2: [0, 5.4, 12.6], l: [0, 4.4, 5], fov: 40 },
    acts: { sofiaR: st({ x: -1.8, z: 5, ry: .6, poses: [[0, 'idle'], [T(307), 'thinkHand']], faces: [[0, 'smile'], [T(307), 'shock']] }), ethan: st({ x: 1.8, z: 5, ry: -.6, poses: [[0, 'wave']], faces: [[0, 'happy']] }) },
    ov: [L('🎉 ORIENTATION...', T(306), E(306)), L('🧲 MY FACE TUGGED AT THAT MEMORY', T(307), E(307)), QM('sofiaR', T(307), E(307))] },
  // 308 Then she started seeing the glitches. 309 The pen. 310 The trays. 311 The rain. 312 And she knew.
  { t0: T(308), t1: E(312), set: 'dark', cam: { p: [0, 4.8, 11], p2: [0, 4.6, 9.4], l: [0, 3.8, 0], fov: 40 },
    acts: { sofiaR: st({ x: 0, z: 0, ry: 0, poses: [[0, 'idle'], [T(312), 'point']], faces: [[0, 'smile'], [T(312), 'smug']] }) },
    items: { pen2: { show: T(309), k: [[0, [-3.2, 4.4, 0], { r: [0, 0, .6] }]] }, trays: { show: T(310), k: [[0, [3, 3.6, 0], { r: [0, 0, -.3], s: .7 }]] }, raindrops: { show: T(311), k: [[0, [0, -2, -6], { s: .6 }]] } },
    ov: [L('🐛 THEN SHE STARTED SEEING THE GLITCHES', T(308), E(308), { size: 70 }), L('🖊️ THE PEN.', T(309), E(309)), L('🍽️ THE TRAYS.', T(310), E(310)), L('🌧️ THE RAIN.', T(311), E(311)), L('💡 ...AND SHE KNEW.', T(312), E(312), { stamp: 1, color: GOLD })], sfx: [[T(312), 'magic']] },
  // 313 "You saved me before you knew my name," she said. 314 "I have been waiting eleven years to ask you how."
  { t0: T(313), t1: E(314), set: 'roof', cam: { p: [0, 4.6, 6.6], p2: [0, 4.4, 5.8], l: [0, 3.8, -5.3], fov: 40 },
    acts: { sofiaR: RS(-2.1, { ry: .35, poses: [[0, 'sitTalk'], [T(314), 'sitHold']], faces: [[0, 'smile'], [T(314), 'happy']], talk: [[T(313), E(314)]] }), ethan: RS(2.1, { ry: -.35, poses: [[0, 'sit']], faces: [[0, 'shock']] }) },
    ov: [B('sofiaR', 'You saved me before you knew my NAME. 💛', T(313), E(313)), B('sofiaR', "I've waited ELEVEN years to ask you... HOW.", T(314), E(314))], sfx: [[T(313), 'heart']] },
  // 315 I sat there on that roof feeling like the floor had politely removed itself. 316 All this time I thought I was hiding a secret from my crush.
  { t0: T(315), t1: VEND, set: 'roof', cam: { p: [0, 6, 13], p2: [0, 7.4, 16], l: [0, 3.4, -5.3], fov: 44 },
    acts: { sofiaR: RS(-2.1, { ry: .35, poses: [[0, 'sitHold']], faces: [[0, 'smile']] }), ethan: RS(2.1, { ry: -.2, poses: [[0, 'sitShiver'], [T(316), 'sitCover']], faces: [[0, 'shock'], [T(316), 'worried']] }) },
    ov: [L('🫠 ...THE FLOOR POLITELY REMOVED ITSELF', T(315), E(315)), L('🤫 I THOUGHT I WAS HIDING A SECRET FROM MY CRUSH...', T(316), VEND, { size: 58 })] },
  // end card
  { t0: VEND, t1: DUR, set: 'roof', cam: { p: [0, 7.4, 16], p2: [0, 8.4, 19], l: [0, 3.4, -5.3], fov: 44 },
    acts: { sofiaR: RS(-2.1, { ry: .35, poses: [[0, 'sitHold']], faces: [[0, 'smile']] }), ethan: RS(2.1, { ry: -.2, poses: [[0, 'sitCover']], faces: [[0, 'worried']] }) },
    ov: [...FRZ(VEND, DUR), { k: 'txt', text: 'TO BE CONTINUED...', t0: VEND + .2, t1: DUR, x: 50, y: 84, size: 96, color: GOLD }], sfx: [[VEND + .2, 'rewind']] },
];
