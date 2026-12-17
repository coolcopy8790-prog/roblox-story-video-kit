// FREEZE — section 9 (256–287): the rehearsal "like peasants", Sofia defends him, walking home, the roof
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN, FRZ } from './h.js';
const O = 256;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const REH = { p: [0, 7, 9], p2: [0, 6.8, 8], l: [0, 4.2, -5], fov: 46 };
const SOFP = (o = {}) => st({ x: -2, z: -6, ry: .3, poses: [[0, 'present']], faces: [[0, 'determined']], ...o });
const ETHP = (o = {}) => st({ x: 3, z: -4.4, ry: -.7, poses: [[0, 'holdUp']], faces: [[0, 'smile']], ...o });
const STU = { p: [0, 6.4, 14], p2: [0, 6.2, 12.8], l: [0, 4.2, 2], fov: 46 };
const ROOF = { p: [0, 4.8, 5.4], p2: [0, 4.6, 4.6], l: [0, 3.2, -5.3], fov: 44 };
const RS = (x, o = {}) => st({ x, z: -5.3, y: .99, ry: 0, poses: [[0, 'sit']], ...o });
export const SHOTS = [
  // 256 timing every slide with a stopwatch. 257 Halfway through, the projector remote died, 258 and I felt the old reflex rise up.
  { t0: T(256), t1: E(258), set: 'lecture', board: 'rehearse', cam: REH,
    acts: { sofiaR: SOFP({ poses: [[0, 'present'], [T(257), 'holdUp']], faces: [[0, 'determined'], [T(257), 'annoyed']], talk: [[T(256), T(257)]] }), ethan: ETHP({ poses: [[0, 'holdUp'], [T(258), 'thinkHand']], faces: [[0, 'smile'], [T(258), 'determined']] }) },
    items: { stopwatch: { k: [[0, hand('ethan', 'R', [0, -.3, .25])]] }, remote: { show: T(257), k: [[0, hand('sofiaR', 'R', [0, -.3, .2])]] } },
    ov: [L('⏱️ TIMING EVERY SLIDE', T(256), E(256)), L('🔋❌ THE PROJECTOR REMOTE DIED', T(257), E(257)), L('⚡ ...THE OLD REFLEX ROSE UP', T(258), E(258)), { k: 'tint', t0: T(258), t1: E(258), color: '#5a9cff', a: .1 }] },
  // 259 She saw it in my face and shook her head. 260 "Real time," she said. 261 "We fix it like peasants."
  { t0: T(259), t1: E(261), set: 'lecture', board: 'rehearse', cam: { p: [0, 5.8, 3.6], p2: [0, 5.6, 2.6], l: [.4, 4.4, -5.4], fov: 42 },
    acts: { sofiaR: SOFP({ ry: .7, poses: [[0, 'headshake'], [T(260), 'point'], [T(261), 'cross']], faces: [[0, 'deadpan'], [T(261), 'smug']], talk: [[T(260), E(261)]] }), ethan: ETHP({ ry: -1, poses: [[0, 'thinkHand'], [T(261), 'shrug']], faces: [[0, 'nervous'], [T(261), 'laugh']] }) },
    ov: [L('🙅‍♀️ SHE SHOOK HER HEAD', T(259), E(259)), B('sofiaR', 'REAL time.', T(260), E(260)), B('sofiaR', 'We fix it like PEASANTS. 🧑‍🌾', T(261), E(261))] },
  // 262 So we did, crawling under the desk with a flashlight, laughing so hard the janitor asked if we needed medical help.
  { t0: T(262), t1: E(262), set: 'lecture', board: 'rehearse', cam: { p: [2, 4.4, 6], l: [2.4, 1.8, -.4], fov: 42 },
    acts: { ethan: st({ x: 1.4, z: -.2, ry: .2, y: -1.2, poses: [[0, 'laughHold']], faces: [[0, 'laugh']] }), sofiaR: st({ x: 3.4, z: -.4, ry: -.3, y: -1.2, poses: [[0, 'laughHold']], faces: [[0, 'laugh']] }),
      janitor: st({ x: 9, z: 5, ry: -2, showAt: T(262, .5), poses: [[0, 'walk'], [T(262, .7), 'idle']], move: [[T(262, .5), T(262, .7), { x: 6.4, z: 3.2 }]], faces: [[0, 'worried']], talk: [[T(262, .7), E(262)]] }) },
    items: { flash: { k: [[0, hand('sofiaR', 'R', [0, -.3, .2])]] } },
    ov: [L('🔦 CRAWLING UNDER THE DESK — LAUGHING SO HARD...', T(262), T(262, .6), { size: 62 }), B('janitor', 'Uh... do you two need medical help? 🚑', T(262, .7), E(262))], sfx: [[T(262), 'laugh']] },
  // 263 We fixed it in four minutes. 264 It was slower, messier, 265 and somehow the most fun I had ever had failing at technology.
  { t0: T(263), t1: E(265), set: 'lecture', board: 'slideOK', cam: REH,
    acts: { sofiaR: SOFP({ poses: [[0, 'cheer'], [T(265), 'laugh']], faces: [[0, 'happy'], [T(265), 'laugh']] }), ethan: ETHP({ poses: [[0, 'thumbs'], [T(265), 'laughHold']], faces: [[0, 'happy'], [T(265), 'laugh']] }) },
    ov: [L('🛠️ FIXED IN 4 MINUTES', T(263), E(263)), L('🐢 SLOWER. MESSIER.', T(264), E(264)), L('🥳 THE MOST FUN I EVER HAD FAILING AT TECHNOLOGY', T(265), E(265), { size: 58 })] },
  // 266 Sofia defended me before I could even speak. 267 "Ethan is many things," she said, 268 "but a cheater is not one of them. 269 He is just weird under pressure." 270 The whole studio laughed, and Dylan backed off,
  { t0: T(266), t1: E(269), set: 'studio', cam: STU,
    acts: { dylan: st({ x: 2, z: 4, ry: -.4, poses: [[0, 'point'], [T(267), 'cross']], faces: [[0, 'smug'], [T(268), 'annoyed']] }), sofiaR: st({ x: -2, z: 4, ry: .4, poses: [[0, 'walk'], [T(266, .5), 'point'], [T(269), 'shrug']], move: [[T(266), T(266, .5), { x: -1.4 }]], faces: [[0, 'determined'], [T(269), 'smug']], talk: [[T(267), E(269)]] }),
      ethan: st({ x: -5.4, z: 2, ry: .6, poses: [[0, 'nervous']], faces: [[0, 'shock']] }), lily: st({ x: 5, z: 1, ry: -.8 }), jake: st({ x: 6.4, z: 3, ry: -1 }), ben: st({ x: 3.4, z: -.6, ry: -.3 }) },
    ov: [L('🛡️ SOFIA DEFENDED ME — BEFORE I COULD SPEAK', T(266), E(266), { size: 66 }), B('sofiaR', 'Ethan is many things...', T(267), E(267)), B('sofiaR', '...but a CHEATER is not one of them.', T(268), E(268)), B('sofiaR', "He's just WEIRD under pressure. 🤷‍♀️", T(269), E(269))] },
  { t0: T(270), t1: E(273), set: 'studio', cam: STU,
    acts: { dylan: st({ x: 2, z: 4, ry: -.4, poses: [[0, 'stepBack'], [T(271), 'cross'], [T(273), 'thinkHand']], move: [[T(270), T(270, .6), { x: 3.6, z: 3 }]], faces: [[0, 'annoyed'], [T(272), 'smug']] }), sofiaR: st({ x: -1.4, z: 4, ry: .4, poses: [[0, 'laugh']], faces: [[0, 'laugh']] }),
      ethan: st({ x: -5.4, z: 2, ry: .6, poses: [[0, 'laugh'], [T(271), 'idle']], faces: [[0, 'laugh'], [T(271), 'worried']] }), lily: st({ x: 5, z: 1, ry: -.8, poses: [[0, 'laughHold']] }), jake: st({ x: 6.4, z: 3, ry: -1, poses: [[0, 'laugh']] }), ben: st({ x: 3.4, z: -.6, ry: -.3, poses: [[0, 'laughHold']] }) },
    items: { notebookR: { show: T(273), k: [[0, hand('dylan', 'L', [0, -.3, .2])]] } },
    ov: [L('😂 THE WHOLE STUDIO LAUGHED — DYLAN BACKED OFF', T(270), E(270), { size: 64 }), L('👀 ...BUT I SAW HIS FACE', T(271), E(271)), L('😒 HE WAS NOT CONVINCED', T(272), E(272)), L('🗂️ HE WAS COLLECTING EVIDENCE', T(273), E(273), { color: RED })], sfx: [[T(270), 'laugh'], [T(273), 'sting']] },
  // 274 That night, 275 walking Sofia home, 276 I asked why she had defended me so fast. 277 She shrugged.
  { t0: T(274), t1: E(277), set: 'quadN', cam: { p: [0, 5.8, 17], p2: [0, 5.6, 14], l: [0, 4.2, 2], fov: 42 },
    acts: { sofiaR: st({ x: -1.4, z: -8, ry: 0, poses: [[0, 'walk'], [T(277), 'shrug']], move: [[T(274), T(277), { z: 4 }]], faces: [[0, 'smile']] }), ethan: st({ x: 1.4, z: -8, ry: 0, poses: [[0, 'walk']], move: [[T(274), T(277), { z: 4 }]], faces: [[0, 'smile']], talk: [[T(276), E(276)]] }) },
    ov: [L('🌙 THAT NIGHT — WALKING SOFIA HOME', T(274), E(275)), B('ethan', 'Why did you defend me so fast?', T(276), E(276)), L('🤷‍♀️ SHE SHRUGGED', T(277), E(277))] },
  // 278 "Because I know the truth, 279 and the truth is stranger than cheating. 280 Also, 281 you are a terrible liar. 282 If you were scamming, you would have confessed by now." 283 She was not wrong.
  { t0: T(278), t1: E(283), set: 'quadN', cam: { p: [0, 5.6, 13], p2: [0, 5.4, 12], l: [0, 4.4, 4], fov: 40 },
    acts: { sofiaR: st({ x: -1.6, z: 4, ry: .6, poses: [[0, 'idle'], [T(280), 'point'], [T(282), 'cross']], faces: [[0, 'smile'], [T(281), 'smug']], talk: [[T(278), E(282)]] }), ethan: st({ x: 1.6, z: 4, ry: -.6, poses: [[0, 'idle'], [T(281), 'nervous'], [T(283), 'shrug']], faces: [[0, 'smile'], [T(281), 'shock'], [T(283), 'nervous']] }) },
    ov: [B('sofiaR', 'Because I know the TRUTH...', T(278), E(278)), B('sofiaR', '...and the truth is stranger than cheating. ✨', T(279), E(279)), B('sofiaR', 'Also...', T(280), E(280)), B('sofiaR', 'You are a TERRIBLE liar. 😏', T(281), E(281)), B('sofiaR', "If you were scamming, you'd have confessed by now.", T(282), E(282)), L('😅 SHE WAS NOT WRONG.', T(283), E(283))] },
  // 284 The truth came out on the roof of the architecture building, 285 where Sofia goes to sketch the skyline when she cannot sleep.
  { t0: T(284), t1: E(285), set: 'roof', cam: { p: [0, 7, 14], p2: [0, 6.4, 11], l: [0, 3.4, -6], fov: 46 },
    acts: { sofiaR: RS(-2.1, { poses: [[0, 'sitWrite']], faces: [[0, 'smile']] }), ethan: RS(2.1, { poses: [[0, 'sit']], faces: [[0, 'smile']] }) },
    items: { sbook: { k: [[0, hand('sofiaR', 'R', [-.3, -.25, .3]), { r: [-1, 0, 0] }]] } },
    ov: [L('🌃 THE ROOF OF THE ARCHITECTURE BUILDING', T(284), E(284), { size: 72 }), L('✏️🏙️ WHERE SHE SKETCHES WHEN SHE CAN\'T SLEEP', T(285), E(285), { size: 64 })] },
  // 286 She told me she had been awake in frozen time since she was nine years old. 287 Not because of my pauses.
  { t0: T(286), t1: E(287), set: 'roof', cam: ROOF,
    acts: { sofiaR: RS(-2.1, { ry: .35, poses: [[0, 'sitTalk']], faces: [[0, 'sad']], talk: [[T(286), E(287)]] }), ethan: RS(2.1, { ry: -.35, poses: [[0, 'sit']], faces: [[0, 'shock']] }) },
    ov: [L('❄️ AWAKE IN FROZEN TIME — SINCE SHE WAS NINE', T(286), E(286), { size: 66 }), L('❌ NOT BECAUSE OF MY PAUSES...', T(287), E(287))] },
];
