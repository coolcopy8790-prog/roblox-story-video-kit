// COUNTDOWN — section 8 (254–291): "read this room", Grant Hollis, the dining hall, the first-year's 11 minutes
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
const O = 254;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const SOF = st({ x: 0, z: -3, y: 1.05, ry: .7, poses: [[0, 'sitTalk']], faces: [[0, 'smile']] });
const NOA = st({ x: 3, z: -3, y: 1.07, ry: -.8, poses: [[0, 'sit']], faces: [[0, 'nervous']] });
const SKC = { p: [1.5, 5.2, 4.4], p2: [1.5, 5.1, 3.6], l: [1.5, 4.4, -3], fov: 40 };
const EVE = (a, b) => ({ k: 'tint', t0: a, t1: b, color: '#ff8a3a', a: .14, fi: 0, fo: 0 });
const sitAt = (x, z, ry, o = {}) => st({ x, z, y: 1.1, ry, poses: [[0, 'sit']], ...o });
// dining hall: Grant at front aisle (−1, 10.5) with mic, first-year girl next to him, friends around, Noah at (4.4, 10.8)
const GP = { x: -1.2, z: 10.5, ry: .35 }, FY = { x: -3.6, z: 10.8, ry: .5 }, NP = { x: 4.2, z: 10.8, ry: -.7 };
const FRI = { jake: st({ x: -6, z: 9.8, ry: .5, poses: [[0, 'cross']] }), max: st({ x: 1.4, z: 9, ry: -.2, poses: [[0, 'idle']] }) };
const TABLES = { lily: sitAt(-5, -1.75, 0), ava: sitAt(-3.6, -1.75, 0), ben: sitAt(5, -1.75, 0), zoe: sitAt(6.4, -1.75, 0), kia: sitAt(-5, -8.25, 0), noah: sitAt(5, -8.25, 0) };
const LAUGH = Object.fromEntries(Object.entries(TABLES).map(([k, v]) => [k, { ...v, poses: [[0, 'sitLaugh']], faces: [[0, 'laugh']] }]));
const WIDE = { p: [0, 7.6, 23], p2: [0, 7.2, 21.6], l: [0, 3.8, 4], fov: 46 };
const MIC = { mic: { k: [[0, hand('grant', 'R', [0, -.3, .15])]] } };
const FYT = (a, b, o = {}) => TM('fyGirl', a, b, [[T(282), 11 * MIN, 6]], o);
export const SHOTS = [
  // 254 Her timer, right then, said one day, six hours.
  { t0: T(254), t1: E(254), set: 'sketch', cam: { p: [-.6, 5.6, 3.2], l: [0, 5, -3], fov: 38 },
    acts: { sofia: { ...SOF, poses: [[0, 'sitFold']] } },
    ov: [EVE(T(254), E(254)), TM('sofia', T(254), E(254), 1 * DAY + 6 * HR, { s: 1.3 }), L('⏳ 1 DAY, 6 HOURS', T(254), E(254))] },
  // 255 "I'm reading the room," I said, 256 She held my gaze a second too long, 257 then smiled like she'd decided something.
  { t0: T(255), t1: E(257), set: 'sketch', cam: SKC,
    acts: { sofia: { ...SOF, poses: [[0, 'sitFold'], [T(257), 'sitNod']], faces: [[0, 'deadpan'], [T(257), 'smug']] }, noahE: { ...NOA, poses: [[0, 'sitPresent'], [T(256), 'sitShiver']], faces: [[0, 'smile'], [T(256), 'nervous']], talk: [[T(255), E(255)]] } },
    ov: [EVE(T(255), E(257)), B('noahE', "I'm... reading the room. 😅", T(255), E(255)), L('🧠 TRUE — AND EMOTIONALLY COWARDLY', T(255), E(255), { y: 86, size: 60 }), L('👁️ SHE HELD MY GAZE A SECOND TOO LONG', T(256), E(256), { size: 70 }), L('😏 ...LIKE SHE DECIDED SOMETHING', T(257), E(257))] },
  // 258 "Okay," she said. 259 "Read this room, 260 then. 261 Sketch club. 262 Friday. 263 Don't be late."
  { t0: T(258), t1: E(263), set: 'sketch', cam: { p: [.2, 5.4, 3.4], p2: [.3, 5.3, 2.8], l: [.6, 4.6, -3], fov: 40 },
    acts: { sofia: { ...SOF, poses: [[0, 'sitNod'], [T(259), 'sitPoint'], [T(261), 'sitPresent'], [T(263), 'sitPoint']], faces: [[0, 'smile'], [T(261), 'smug'], [T(263), 'happy']], talk: [[T(258), E(263)]] }, noahE: { ...NOA, faces: [[0, 'shock']] } },
    ov: [EVE(T(258), E(263)), B('sofia', 'Okay.', T(258), E(258)), B('sofia', 'Read THIS room, then.', T(259), E(260)), L('🎨 SKETCH CLUB.', T(261), E(261)), L('📅 FRIDAY.', T(262), E(262), { stamp: 1, color: GOLD }), B('sofia', "Don't be late. 😉", T(263), E(263))], sfx: [[T(262), 'ding']] },
  // 264 Then Grant Hollis entered the story, 265 because every story needs a man who treats feelings like a marketing opportunity.
  { t0: T(264), t1: E(265), set: 'quad', cam: { p: [0, 5.4, 18], p2: [0, 5.2, 15.4], l: [0, 4.6, 6], fov: 40 },
    acts: { grant: st({ x: 0, z: -4, ry: 0, poses: [[0, 'walk'], [T(265), 'armsOpen']], move: [[T(264), T(265), { z: 6 }]], faces: [[0, 'smug'], [T(265), 'happy']] }) },
    items: MIC,
    ov: [L('😎 ENTER: GRANT HOLLIS', T(264), E(264), { stamp: 1 }), L('📢 FEELINGS = A MARKETING OPPORTUNITY', T(265), E(265), { size: 74 }), { k: 'spark', who: 'grant', t0: T(265), t1: E(265) }] },
  // 266 Grant, student-events president, owned a blazer, a microphone, and a mirror-practiced smile. 267 He was organizing the Winter Showcase and had heard the rumors about me.
  { t0: T(266), t1: E(267), set: 'quad', cam: { p: [0, 5.6, 13], p2: [0, 5.4, 12], l: [0, 4.8, 6], fov: 38 },
    acts: { grant: st({ x: 0, z: 6, ry: 0, poses: [[0, 'cool'], [T(266, .4), 'mic'], [T(266, .7), 'thumbs'], [T(267), 'present']], faces: [[0, 'smug'], [T(266, .7), 'happy']] }) },
    items: { mic: { k: [[T(266, .4), hand('grant', 'R', [0, -.3, .15])]] }, clip: { k: [[T(267), hand('grant', 'L', [0, -.3, .2])]] } },
    ov: [L('🎓 STUDENT-EVENTS PRESIDENT', T(266), T(266, .25)), L('🧥 A BLAZER', T(266, .2), T(266, .45), { y: 86 }), L('🎤 A MICROPHONE', T(266, .45), T(266, .7), { y: 86 }), L('😁 A MIRROR-PRACTICED SMILE', T(266, .7), E(266), { y: 86 }),
      L('❄️ THE WINTER SHOWCASE', T(267), T(267, .5)), L('👂 ...AND HE HEARD THE RUMORS ABOUT ME', T(267, .5), E(267), { size: 70 })] },
  // 268 "The confession whisperer," 269 he announced in the dining hall, 270 loud enough for three tables.
  { t0: T(268), t1: E(270), set: 'dining', cam: WIDE,
    acts: { grant: st({ ...GP, poses: [[0, 'mic'], [T(269), 'armsOpen']], faces: [[0, 'happy']], talk: [[T(268), E(270)]] }), fyGirl: st({ ...FY, poses: [[0, 'idle']], faces: [[0, 'smile']] }), noahE: st({ ...NP, poses: [[0, 'idle']], faces: [[0, 'nervous']] }), ...FRI, ...TABLES },
    items: MIC,
    ov: [B('grant', '🎤 THE CONFESSION WHISPERER!', T(268), E(268)), L('🍽️ ...IN THE DINING HALL', T(269), E(269)), L('📢 LOUD ENOUGH FOR THREE TABLES', T(270), E(270))] },
  // 271 "Tell me, Noah, 272 when's my moment? 273 Or do you only read timers for people who tip you in granola bars?"
  { t0: T(271), t1: E(273), set: 'dining', cam: { p: [1.6, 5.6, 19.4], p2: [1.6, 5.4, 18.4], l: [1.6, 4.4, 10.6], fov: 38 },
    acts: { grant: st({ ...GP, ry: .6, poses: [[0, 'mic'], [T(272), 'point'], [T(273), 'laugh']], faces: [[0, 'smug'], [T(273), 'laugh']], talk: [[T(271), E(273)]] }), noahE: st({ ...NP, poses: [[0, 'nervous']], faces: [[0, 'nervous']] }) },
    items: MIC,
    ov: [B('grant', 'Tell me, Noah...', T(271), E(271)), B('grant', "...when's MY moment? 😏", T(272), E(272)), B('grant', 'Or only for people who tip you in GRANOLA BARS? 🍫', T(273), E(273))] },
  // 274 People laughed. 275 I laughed too, because that's what you do.
  { t0: T(274), t1: E(275), set: 'dining', cam: WIDE,
    acts: { grant: st({ ...GP, poses: [[0, 'laughHold']], faces: [[0, 'laugh']] }), fyGirl: st({ ...FY, poses: [[0, 'laughCover']], faces: [[0, 'laugh']] }), noahE: st({ ...NP, poses: [[0, 'idle'], [T(275), 'laugh']], faces: [[0, 'nervous'], [T(275), 'laugh']] }),
      jake: { ...FRI.jake, poses: [[0, 'laughHold']], faces: [[0, 'laugh']] }, max: { ...FRI.max, poses: [[0, 'laugh']], faces: [[0, 'laugh']] }, ...LAUGH },
    items: MIC,
    ov: [L('😂 PEOPLE LAUGHED', T(274), E(274)), L("😅 I LAUGHED TOO — THAT'S WHAT YOU DO", T(275), E(275), { size: 74 })], sfx: [[T(274), 'laugh']] },
  // 276 Then I looked above his head and felt my stomach drop. 277 Grant had no timer. 278 None. 279 Which meant Grant Hollis had confessed before,
  { t0: T(276), t1: E(279), set: 'dining', cam: { p: [-.6, 6.2, 16.4], p2: [-.7, 6.1, 15.6], l: [-1.2, 5.6, 10.5], fov: 36 },
    acts: { grant: st({ ...GP, poses: [[0, 'mic']], faces: [[0, 'smug']] }) },
    items: MIC,
    ov: [L('👀 I LOOKED ABOVE HIS HEAD...', T(276), E(276)), { k: 'txt', text: '⏳ ❌', t0: T(277), t1: E(278), x: 47, y: 30, size: 110 }, L('🚫 GRANT HAD NO TIMER', T(277), E(277), { color: RED }), L('NONE.', T(278), E(278), { stamp: 1 }), L('📜 ...HE HAD CONFESSED BEFORE', T(279), E(279))], sfx: [[T(276), 'gulp']] },
  // 280 But the girl standing next to him, 281 a first-year he'd been stringing along for weeks, 282 had a timer at eleven minutes.
  { t0: T(280), t1: E(282), set: 'dining', cam: { p: [-6.4, 6, 17.4], p2: [-6.2, 5.8, 16.4], l: [-3.6, 5, 10.8], fov: 38 },
    acts: { grant: st({ ...GP, poses: [[0, 'mic']], faces: [[0, 'smug']] }), fyGirl: st({ ...FY, poses: [[0, 'idle'], [T(281), 'nervous']], faces: [[0, 'smile'], [T(281), 'nervous']] }) },
    items: MIC,
    ov: [L('👧 BUT THE GIRL NEXT TO HIM...', T(280), E(280)), L('🧶 A FIRST-YEAR HE STRUNG ALONG FOR WEEKS', T(281), E(281), { size: 70 }), FYT(T(282), E(282), { s: 1.3 }), L('⏳ 11 MINUTES', T(282), E(282), { color: RED })], sfx: [[T(282), 'tick']] },
  // 283 Eleven minutes until she confessed to Grant, in public, 284 in front of his friends, 285 while he was mid-performance.
  { t0: T(283), t1: E(285), set: 'dining', cam: WIDE,
    acts: { grant: st({ ...GP, poses: [[0, 'mic'], [T(285), 'runMic']], faces: [[0, 'happy']], talk: [[T(285), E(285)]] }), fyGirl: st({ ...FY, poses: [[0, 'nervous']], faces: [[0, 'nervous']] }), noahE: st({ ...NP, poses: [[0, 'idle']], faces: [[0, 'worried']] }),
      jake: { ...FRI.jake, poses: [[0, 'laugh']] }, max: { ...FRI.max, poses: [[0, 'clap']] }, ...TABLES },
    items: MIC,
    ov: [FYT(T(283), E(285)), L('📢 IN PUBLIC', T(283), E(283)), L('👬 IN FRONT OF HIS FRIENDS', T(284), E(284)), L('🎤 ...MID-PERFORMANCE', T(285), E(285))] },
  // 286 I saw the whole disaster coming like a slow-motion car crash.
  { t0: T(286), t1: E(286), set: 'dining', cam: { p: [5.4, 5.6, 16], p2: [5.2, 5.5, 15], l: [3.6, 4.6, 10.8], fov: 38 },
    acts: { noahE: st({ ...NP, poses: [[0, 'grabFace']], faces: [[0, 'scream']] }) },
    ov: [L('🚗💥 A SLOW-MOTION CAR CRASH', T(286), E(286), { color: RED }), { k: 'vig', t0: T(286), t1: E(286), color: 'rgba(120,0,0,.6)' }], sfx: [[T(286), 'heart']] },
  // 287 I tried to intercept her. 288 "Hey," 289 I said, 290 "maybe not here? 291 Maybe somewhere quieter?"
  { t0: T(287), t1: E(291), set: 'dining', cam: { p: [-2, 5.6, 19.4], p2: [-2.2, 5.4, 18.4], l: [-2.4, 4.4, 10.6], fov: 38 },
    acts: { noahE: st({ ...NP, poses: [[0, 'walk'], [T(288), 'whisper']], move: [[T(287), E(287), { x: -.9, z: 11.6, ry: -1.6 }]], faces: [[0, 'determined'], [T(288), 'nervous']], talk: [[T(288), E(288)], [T(290), E(291)]] }),
      fyGirl: st({ ...FY, ry: .9, poses: [[0, 'idle'], [T(290), 'cross']], faces: [[0, 'smile'], [T(290), 'deadpan']] }), grant: st({ ...GP, x: 1.4, z: 9.6, ry: -.4, poses: [[0, 'mic']], faces: [[0, 'happy']] }) },
    items: MIC,
    ov: [FYT(T(287), E(291)), L('🏃 I TRIED TO INTERCEPT HER', T(287), E(287)), B('noahE', 'Hey...', T(288), E(289)), B('noahE', 'Maybe not here?', T(290), E(290)), B('noahE', 'Maybe somewhere... quieter? 🤫', T(291), E(291))] },
];
