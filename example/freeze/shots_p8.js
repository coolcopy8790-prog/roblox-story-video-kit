// FREEZE — section 8 (223–255): her tests, the frozen slides + shoe tap, Dylan Cross, "cheating" rumors
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN, FRZ } from './h.js';
const O = 223;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const LSIDE = { p: [-3.4, 6.6, -2.2], p2: [-3, 6.4, -2.6], l: [5.5, 3.6, -6.5], fov: 44 };
const SOFL = (o = {}) => st({ x: 5.5, z: -8.5, y: 1.1, ry: 0, poses: [[0, 'sitPresent']], ...o });
const ETHL = (o = {}) => st({ x: 5.5, z: -4.5, y: 1.1, ry: PI, poses: [[0, 'sit']], ...o });
// presentation: Ethan + Sofia at the front near board, laptop on prof's spot
const PRES = { p: [0, 9.6, 8], p2: [0, 9.2, 7], l: [0, 4, -6], fov: 46 };
const ROW = (x, z, o = {}) => st({ x, z: z + .45, ry: PI, y: 1.1, poses: [[0, 'sitHold']], ...o });
const AUD = { lily: ROW(-5, 0), ava: ROW(5, 0), ben: ROW(-5, 3.5), zoe: ROW(5, 3.5) };
const DYL = (o = {}) => st({ x: 0, z: 3, ry: 0, poses: [[0, 'idle']], faces: [[0, 'smug']], ...o });
export const SHOTS = [
  // 223 Not cruelly. 224 Curiously. 225 She would drop a pencil and watch my eyes.
  { t0: T(223), t1: E(225), set: 'lib', cam: LSIDE,
    acts: { sofiaR: SOFL({ poses: [[0, 'sitPresent'], [T(225), 'sitHold']], faces: [[0, 'smile'], [T(224), 'smug']] }), ethan: ETHL({ poses: [[0, 'sit'], [T(225, .4), 'sitShiver']], faces: [[0, 'smile'], [T(225, .4), 'shock']] }) },
    items: { pencil: { k: [[0, hand('sofiaR', 'R', [0, -.3, .2])], [T(225, .2), hand('sofiaR', 'R', [0, -.3, .2])], [T(225, .6), [5.8, .1, -6.4], { r: [1.4, 0, 0], lin: 1 }]] } },
    ov: [L('❌ NOT CRUELLY...', T(223), E(223)), L('🤔 ...CURIOUSLY', T(224), E(224)), L('✏️⬇️ DROP A PENCIL — WATCH MY EYES 👀', T(225), E(225))] },
  // 226 She would ask, "If you paused right now, 227 what would you change?"
  { t0: T(226), t1: E(227), set: 'lib', cam: { p: [-3, 6.8, -10.4], p2: [-2.6, 6.6, -10], l: [5.5, 3.6, -6.5], fov: 44 },
    acts: { sofiaR: SOFL({ poses: [[0, 'sitTalk']], faces: [[0, 'smile']], talk: [[T(226), E(227)]] }), ethan: ETHL({ poses: [[0, 'sitThink']], faces: [[0, 'nervous']] }) },
    ov: [B('sofiaR', 'If you paused right now...', T(226), E(226)), B('sofiaR', '...what would you CHANGE? 💭', T(227), E(227))] },
  // 228 Once, 229 during a group presentation, our slides froze on the projector, and she glanced at me.
  { t0: T(228), t1: E(229), set: 'lecture', board: 'slideF', cam: PRES,
    acts: { ethan: st({ x: -3, z: -6, ry: .35, poses: [[0, 'present'], [T(229, .5), 'nervous']], faces: [[0, 'smile'], [T(229, .5), 'shock']] }), sofiaR: st({ x: 3, z: -6, ry: -.35, poses: [[0, 'present'], [T(229, .6), 'idle']], faces: [[0, 'smile'], [T(229, .6), 'smug']], move: [[T(229, .6), E(229), { ry: -1 }]] }), prof: st({ x: 8, z: -2, ry: -1.6, poses: [[0, 'cross']] }), ...AUD },
    items: { laptop: { k: [[0, [7.2, 2.5, -7.4], { r: [0, -.6, 0] }]] } },
    ov: [L('👥 A GROUP PRESENTATION...', T(228), E(229) - (E(229) - T(229)) * .5), L('🖥️❄️ THE SLIDES FROZE — SHE GLANCED AT ME', T(229, .5), E(229), { size: 66 })] },
  // 230 I paused, 231 fixed the laptop cable, unpaused, and the slides jumped back to life. 232 Our professor said, "Technology, am I right?"
  { t0: T(230), t1: E(230), set: 'lecture', board: 'slideF', cam: PRES,
    acts: { ethan: st({ x: -3, z: -6, ry: .35, poses: [[0, 'nervous']], faces: [[0, 'determined']] }), sofiaR: st({ x: 3, z: -6, ry: -1, poses: [[0, 'idle']], faces: [[0, 'smug']], freezeAt: 0 }), prof: st({ x: 8, z: -2, ry: -1.6, poses: [[0, 'cross']], freezeAt: 0 }), ...Object.fromEntries(Object.entries(AUD).map(([k, v]) => [k, { ...v, freezeAt: 0 }])) },
    items: { laptop: { k: [[0, [7.2, 2.5, -7.4], { r: [0, -.6, 0] }]] } },
    ov: [...FRZ(T(230), E(230)), L('⏸️ I PAUSED', T(230), E(230))], sfx: [[T(230), 'sting']] },
  { t0: T(231), t1: E(232), set: 'lecture', board: 'slideF', cam: PRES,
    acts: { ethan: st({ x: -3, z: -6, ry: .35, poses: [[0, 'walk'], [T(231, .3), 'reach'], [T(231, .6), 'walk'], [T(231, .9), 'idle']], move: [[T(231), T(231, .3), { x: 6, z: -6.4, ry: -2.2 }], [T(231, .6), T(231, .9), { x: -3, z: -6, ry: .35 }]], faces: [[0, 'determined'], [T(232), 'smile']] }),
      sofiaR: st({ x: 3, z: -6, ry: -1, poses: [[0, 'idle']], faces: [[0, 'smug']], freezeAt: 0, thawAt: T(231, .9) }), prof: st({ x: 8, z: -2, ry: -1.6, poses: [[0, 'cross'], [T(232), 'shrug']], faces: [[0, 'smile']], freezeAt: 0, thawAt: T(231, .9), talk: [[T(232), E(232)]] }), ...AUD },
    items: { laptop: { k: [[0, [7.2, 2.5, -7.4], { r: [0, -.6, 0] }]] } },
    ov: [...FRZ(T(231), T(231, .9)), L('🔌 FIXED THE LAPTOP CABLE', T(231), T(231, .6)), L('▶️ ...SLIDES BACK TO LIFE', T(231, .9), E(231)), B('prof', 'Technology, am I right? 🙄', T(232), E(232))] },
  // 233 Sofia said nothing, 234 but under the table, 235 she tapped my shoe twice. 236 Our signal. 237 I see you.
  { t0: T(233), t1: E(233), set: 'lecture', board: 'slideOK', cam: { p: [2, 5.6, 1], l: [2.6, 4.6, -6], fov: 40 },
    acts: { sofiaR: st({ x: 3, z: -6, ry: -.4, poses: [[0, 'idle']], faces: [[0, 'smug']] }), ethan: st({ x: -3, z: -6, ry: .35 }) },
    ov: [L('🤐 SOFIA SAID NOTHING...', T(233), E(233))] },
  { t0: T(234), t1: E(237), set: 'lecture', board: 'slideOK', cam: { p: [0, 1.6, -1.4], p2: [0, 1.5, -2], l: [0, .6, -6], fov: 40 },
    acts: { sofiaR: st({ x: .9, z: -6, ry: -.4, poses: [[0, 'idle']] }), ethan: st({ x: -.9, z: -6, ry: .35 }) },
    ov: [L('👟 ...UNDER THE TABLE', T(234), E(234)), L('👟👟 TAP. TAP.', T(235), E(235), { stamp: 1 }), { k: 'ring', pt: [-.6, .3, -5.6], r: 120, t0: T(235, .2), t1: E(235) }, L('🤫 OUR SIGNAL...', T(236), E(236)), L('👁️ "I SEE YOU."', T(237), E(237), { color: GOLD, stamp: 1 })], sfx: [[T(235, .2), 'knock']] },
  // 238 The problem was Dylan Cross. 239 Dylan is the kind of guy who wears a blazer to breakfast and treats every group project like a hostile takeover.
  { t0: T(238), t1: E(238), set: 'studio', cam: { p: [0, 5.8, 13], p2: [0, 5.6, 11.6], l: [0, 4.4, 3], fov: 40 },
    acts: { dylan: DYL({ poses: [[0, 'walk'], [T(238, .5), 'cool']], move: [[T(238), T(238, .5), { z: 3 }]], z: -2 }) },
    ov: [L('😠 THE PROBLEM: DYLAN CROSS', T(238), E(238), { color: RED, stamp: 1 })], sfx: [[T(238), 'sting']] },
  { t0: T(239), t1: E(239), set: 'cafe', cam: { p: [5, 6, 8], l: [5, 4, -1.75], fov: 40 },
    acts: { dylan: st({ x: 5, z: -1.75, y: 1.1, ry: 0, poses: [[0, 'sitEatFork'], [T(239, .5), 'sitPoint']], faces: [[0, 'smug'], [T(239, .5), 'annoyed']] }), jake: st({ x: 2.6, z: 1.75, y: 1.1, ry: PI - .4, poses: [[0, 'sitShiver']] }), ava: st({ x: 7.4, z: 1.75, y: 1.1, ry: PI + .4, poses: [[0, 'sitShiver']] }) },
    items: { plate: { k: [[0, [5, 2.55, -.8]]] }, clip: { show: T(239, .5), k: [[0, hand('dylan', 'L', [0, -.3, .2])]] } },
    ov: [L('🧥 A BLAZER... TO BREAKFAST', T(239), T(239, .5)), L('📈 GROUP PROJECT = HOSTILE TAKEOVER', T(239, .5), E(239))] },
  // 240 He had been competing with Sofia for the top architecture showcase spot all semester, 241 and he had started noticing things too.
  { t0: T(240), t1: E(241), set: 'studio', cam: { p: [0, 6, 13.4], p2: [0, 5.8, 12.2], l: [0, 4.4, 3], fov: 42 },
    acts: { dylan: DYL({ x: 3, ry: -.5, poses: [[0, 'cross'], [T(241), 'thinkHand']], faces: [[0, 'annoyed'], [T(241), 'smug']] }), sofiaR: st({ x: -3, z: 3, ry: .5, poses: [[0, 'cross']], faces: [[0, 'determined']] }) },
    items: { trophy: { k: [[0, [0, 2.6, .4], { s: .7 }]] } },
    ov: [L('🏆 COMPETING FOR THE TOP SHOWCASE SPOT', T(240), E(240), { size: 74 }), L('🔍 ...HE STARTED NOTICING THINGS TOO', T(241), E(241))] },
  // 242 Not the pauses. 243 The results. 244 My sudden saves. 245 My impossible timing.
  { t0: T(242), t1: E(245), set: 'dark', cam: { p: [0, 4.8, 12], p2: [0, 4.6, 10.6], l: [0, 3.8, 0], fov: 42 },
    acts: { dylan: st({ x: 2.4, z: -1, ry: -.4, poses: [[0, 'thinkHand'], [T(243), 'point']], faces: [[0, 'smug']] }), ethan: st({ x: -2.6, z: 0, ry: .3, poses: [[0, 'nervous']], faces: [[0, 'worried']] }) },
    items: { notebookR: { k: [[0, hand('dylan', 'L', [0, -.3, .2])]] } },
    ov: [L('❌ NOT THE PAUSES...', T(242), E(242)), L('📊 THE RESULTS', T(243), E(243)), CARD(T(244), E(245), [[T(244), '🦸 sudden saves'], [T(245), '⏱️ impossible timing']], { title: "🕵️ DYLAN'S LIST", x: 1350, y: 470, w: 600, size: 52 })] },
  // 246 The exam where I answered a question I had clearly not known a minute earlier, 247 because I had paused, 248 thought for ten seconds, 249 and come back calm.
  { t0: T(246), t1: E(249), set: 'lecture', board: 'exam', cam: { p: [0, 7.4, -8.2], p2: [0, 7.2, -7.6], l: [0, 3.2, 2.6], fov: 52 },
    acts: { ethan: ROW(0, 0, { poses: [[0, 'sitShiver'], [T(247), 'sitThink'], [T(249), 'sitWrite']], faces: [[0, 'nervous'], [T(247), 'determined'], [T(249), 'smug']] }), dylan: ROW(5, 0, { ry: PI - .6, poses: [[0, 'sitHold']], faces: [[0, 'annoyed']], freezeAt: T(247), thawAt: T(249) }), lily: ROW(-5, 0, { poses: [[0, 'sitWrite']], freezeAt: T(247), thawAt: T(249) }), ava: ROW(-5, 3.5, { poses: [[0, 'sitWrite']], freezeAt: T(247), thawAt: T(249) }) },
    ov: [L('📝 THE EXAM — A QUESTION I CLEARLY DIDN\'T KNOW', T(246), E(246), { size: 64 }), ...FRZ(T(247), T(249)), L('⏸️ I PAUSED...', T(247), E(247)), L('🧠 ...THOUGHT FOR 10 SECONDS', T(248), E(248)), L('😌 ...AND CAME BACK CALM', T(249), E(249))] },
  // 250 Dylan started telling people I was cheating. 251 "Nobody is that lucky," 252 he said in the studio, 253 loud enough for everyone to hear. 254 "Park is running some kind of scam."
  { t0: T(250), t1: E(254), set: 'studio', cam: { p: [0, 6.4, 14], p2: [0, 6.2, 12.6], l: [0, 4.2, 2], fov: 46 },
    acts: { dylan: DYL({ x: 0, z: 4, poses: [[0, 'point'], [T(251), 'armsOpen'], [T(254), 'point']], faces: [[0, 'smug'], [T(254), 'annoyed']], talk: [[T(250), E(250)], [T(251), E(251)], [T(254), E(254)]] }),
      ethan: st({ x: -5, z: 1, ry: .7, poses: [[0, 'nervous']], faces: [[0, 'worried']] }), sofiaR: st({ x: -6.6, z: 2.4, ry: .9, poses: [[0, 'cross']], faces: [[0, 'annoyed']] }),
      lily: st({ x: 4.4, z: 1, ry: -.8, poses: [[0, 'idle'], [T(253), 'shock']] }), jake: st({ x: 6, z: 2.6, ry: -1, poses: [[0, 'idle'], [T(253), 'whisper']] }), ben: st({ x: 2.6, z: -.6, ry: -.3, poses: [[0, 'idle'], [T(253), 'startled']] }) },
    items: { model: { k: [[0, [0, 2.6, -.3]]] } },
    ov: [L('🗣️ "ETHAN IS CHEATING!"', T(250), E(250), { color: RED }), B('dylan', 'Nobody is THAT lucky.', T(251), E(251)), L('🎨 ...IN THE STUDIO', T(252), E(252)), L('📢 LOUD ENOUGH FOR EVERYONE', T(253), E(253)), B('dylan', 'PARK is running some kind of SCAM! 😤', T(254), E(254))] },
  // 255 Before the showcase, Sofia made me rehearse her presentation with her in an empty lecture hall,
  { t0: T(255), t1: E(255), set: 'lecture', board: 'rehearse', cam: { p: [0, 7, 10], p2: [0, 6.8, 8.8], l: [0, 4.2, -5], fov: 48 },
    acts: { sofiaR: st({ x: -2, z: -6, ry: .3, poses: [[0, 'present']], faces: [[0, 'determined']], talk: [[T(255), E(255)]] }), ethan: st({ x: 3, z: -4, ry: -.7, poses: [[0, 'holdUp']], faces: [[0, 'smile']] }) },
    items: { stopwatch: { k: [[0, hand('ethan', 'R', [0, -.3, .25])]] } },
    ov: [L('🎤 REHEARSAL — AN EMPTY LECTURE HALL', T(255), E(255))] },
];
