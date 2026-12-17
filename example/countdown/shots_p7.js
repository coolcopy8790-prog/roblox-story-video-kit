// COUNTDOWN — section 7 (211–253): Operation Help Everyone Else, granola prophet, sunset bench, Sofia notices, the sketchbook
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
const O = 211;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const sitAt = (x, z, ry, o = {}) => st({ x, z, y: 1.1, ry, poses: [[0, 'sit']], ...o });
// sketch club evening: Sofia stool (0,-3), Noah stool (3,-3) both facing +z
const SOF = st({ x: 0, z: -3, y: 1.05, ry: .25, poses: [[0, 'sitWrite']], faces: [[0, 'smile']] });
const NOA = st({ x: 3, z: -3, y: 1.07, ry: -.35, poses: [[0, 'sit']], faces: [[0, 'smile']] });
const SKC = { p: [1.5, 5.8, 7.4], p2: [1.5, 5.6, 6.4], l: [1.5, 4.2, -3], fov: 40 };
const EVE = (a, b) => ({ k: 'tint', t0: a, t1: b, color: '#ff8a3a', a: .14, fi: 0, fo: 0 });
const SBK = { sbook: { k: [[0, [0, 2.6, -1.7]]] } };
// sunset bench at (16,0,10): seats x 14.8 / 17.2, z 10.1
const BCH = (x, o = {}) => st({ x, z: 10.1, y: 1.1, ry: 0, poses: [[0, 'sit']], ...o });
const BCAM = { p: [16, 5.4, 19], p2: [16, 5.2, 17.6], l: [16, 3.8, 10], fov: 40 };
export const SHOTS = [
  // 211 Operation Help Everyone Else started the next morning, 212 and it was going great, 213 which should have been my first warning.
  { t0: T(211), t1: E(213), set: 'quad', cam: { p: [0, 5.8, 17], p2: [0, 5.6, 15.4], l: [0, 4.4, 6], fov: 40 },
    acts: { noahE: st({ x: 0, z: 6, ry: 0, poses: [[0, 'salute'], [T(212), 'thumbs'], [T(213), 'nervous']], faces: [[0, 'determined'], [T(212), 'happy'], [T(213), 'worried']] }) },
    items: { clip: { k: [[0, hand('noahE', 'L', [0, -.3, .2])]] } },
    ov: [L('🚀 OPERATION: HELP EVERYONE ELSE', T(211), E(211), { stamp: 1, color: GOLD, size: 72 }), L('✅ IT WAS GOING GREAT', T(212), E(212)), L('⚠️ ...MY FIRST WARNING', T(213), E(213), { color: RED })], sfx: [[T(211), 'stamp']] },
  // 214 A first-year hiding in the stairwell, 215 timer at twenty minutes, 216 got a granola bar and my best advice.
  { t0: T(214), t1: E(216), set: 'stairs', cam: { p: [-2.4, 5.6, 8.4], p2: [-2.2, 5.4, 7.4], l: [.4, 2.8, -1.4], fov: 46 },
    acts: { granola: st({ x: -.6, z: -1.3, y: .62, ry: .2, poses: [[0, 'sitShiver']], faces: [[0, 'nervous'], [T(216), 'happy']] }),
      noahE: st({ x: 2.4, z: 4, ry: -2.6, poses: [[0, 'walk'], [T(216), 'give']], move: [[T(214, .3), T(216), { x: 1.4, z: 1.2 }]], faces: [[0, 'smile']] }) },
    items: { granola: { k: [[0, hand('noahE', 'R', [0, -.35, .1])], [T(216, .5), hand('granola', 'R', [0, -.35, .1])]] } },
    ov: [L('🙈 A FIRST-YEAR, HIDING IN THE STAIRWELL', T(214), E(214), { size: 70 }), TM('granola', T(215), E(216), 20 * MIN), L('⏳ 20 MINUTES', T(215), E(215)), L('🍫 A GRANOLA BAR + MY BEST ADVICE', T(216), E(216))] },
  // 217 "Say it before lunch. 218 The waiting is the worst part."
  { t0: T(217), t1: E(218), set: 'stairs', cam: { p: [-2.6, 5, 5.4], l: [.6, 3.2, -.4], fov: 44 },
    acts: { granola: st({ x: -.6, z: -1.3, y: .62, ry: .2, poses: [[0, 'sitHold']], faces: [[0, 'nervous'], [T(218), 'determined']] }), noahE: st({ x: 1.4, z: 1.2, ry: -2.6, poses: [[0, 'point'], [T(218), 'pat']], faces: [[0, 'smile']], talk: [[T(217), E(218)]] }) },
    items: { granola: { k: [[0, hand('granola', 'R', [0, -.35, .1])]] } },
    ov: [TM('granola', T(217), E(218), 20 * MIN - 6), B('noahE', 'Say it before lunch. 🍽️', T(217), E(217)), B('noahE', 'The waiting is the WORST part.', T(218), E(218))] },
  // 219 He confessed in the dining hall. 220 She said yes. 221 He now calls me "the granola prophet."
  { t0: T(219), t1: E(220), set: 'dining', cam: { p: [0, 5.6, 19], p2: [0, 5.4, 17.8], l: [0, 4.2, 10.5], fov: 38 },
    acts: { granola: st({ x: -1.6, z: 10.5, ry: .62, poses: [[0, 'propose']], faces: [[0, 'nervous'], [T(220), 'happy']], talk: [[T(219), E(219)]] }), gdate: st({ x: 1.6, z: 10.5, ry: -.62, poses: [[0, 'idle'], [T(220), 'cheer']], faces: [[0, 'shock'], [T(220), 'happy']], talk: [[T(220), E(220)]] }) },
    ov: [TM('granola', T(219), E(219), [[T(219), 3, 3 / (E(219) - T(219))]]), L('🍽️ HE CONFESSED IN THE DINING HALL', T(219), E(219)), B('gdate', 'YES! 😊', T(220), E(220)), { k: 'hearts', who: 'gdate', t0: T(220), t1: E(220) }] },
  { t0: T(221), t1: E(221), set: 'dining', cam: { p: [2, 5.6, 19], l: [2.4, 4.2, 10.5], fov: 38 },
    acts: { granola: st({ x: 0, z: 10.5, ry: .5, poses: [[0, 'point']], faces: [[0, 'happy']], talk: [[T(221), E(221)]] }), noahE: st({ x: 4, z: 10.8, ry: -.5, poses: [[0, 'shrug']], faces: [[0, 'smug']] }), gdate: st({ x: -2, z: 10.3, ry: .4, poses: [[0, 'holdHand']], faces: [[0, 'happy']] }) },
    items: { granola: { k: [[0, hand('noahE', 'R', [0, -.35, .1])]] } },
    ov: [B('granola', 'THE GRANOLA PROPHET! 🙏🍫', T(221), E(221))] },
  // 222 A track-team girl kept resetting at the same bench, 223 always losing her nerve around teammates,
  { t0: T(222), t1: E(223), set: 'quadS', cam: BCAM,
    acts: { trackGirl: BCH(16, { poses: [[0, 'sitHold'], [T(223), 'sitSad']], faces: [[0, 'nervous'], [T(223), 'sad']] }), ava: st({ x: 12.6, z: 10.8, ry: .7, poses: [[0, 'laugh']], showAt: T(223) }), kia: st({ x: 19.6, z: 10.8, ry: -.7, poses: [[0, 'talk']], showAt: T(223) }) },
    ov: [TM('trackGirl', T(222), E(223), [[T(222), 5, 4 / (E(222) - T(222))], [T(222, .9), 3 * DAY, 1], [T(223), 30, 8], [T(223, .5), 2 * DAY, 1]], { flick: [T(222, .7), T(222, .9)] }), L('🏃‍♀️ A TRACK-TEAM GIRL — SAME BENCH, ALWAYS RESETTING', T(222), E(222), { size: 60 }), L('😖 ...LOSING HER NERVE AROUND TEAMMATES', T(223), E(223))], sfx: [[T(222, .9), 'rewind'], [T(223, .5), 'rewind']] },
  // 224 so I told her crush it was the best sunset spot on campus.
  { t0: T(224), t1: E(224), set: 'quad', cam: { p: [-4, 5.4, 16], l: [-4, 4.2, 6], fov: 38 },
    acts: { noahE: st({ x: -2.4, z: 6, ry: -.6, poses: [[0, 'point']], faces: [[0, 'smug']], talk: [[T(224), E(224)]] }), trackBoy: st({ x: -5.8, z: 6, ry: .6, poses: [[0, 'idle']], faces: [[0, 'smile']] }) },
    ov: [B('noahE', 'Best SUNSET spot on campus. 🌅', T(224), E(224)), L('🏃 HER CRUSH', T(224), E(224), { y: 86 })] },
  // 225 He showed up alone. 226 Zero. 227 Three weeks together.
  { t0: T(225), t1: E(227), set: 'quadS', cam: BCAM,
    acts: { trackGirl: BCH(14.8, { ry: .5, poses: [[0, 'sitHold'], [T(226), 'sitTalk'], [T(227), 'sitLaugh']], faces: [[0, 'shock'], [T(226), 'happy']], talk: [[T(226), E(226)]] }),
      trackBoy: st({ x: 22, z: 12, ry: -PI / 2, poses: [[0, 'walk'], [T(225, .8), 'sit']], move: [[T(225), T(225, .8), { x: 17.2, z: 10.1, y: 1.1, ry: -.5 }]], faces: [[0, 'happy']] }) },
    ov: [L('🚶 HE SHOWED UP — ALONE', T(225), E(225)), TM('trackGirl', T(225), E(226), [[T(225), 6, 6 / (T(226) - T(225))]]), L('0️⃣ ZERO.', T(226), E(226), { stamp: 1 }), L('💑 3 WEEKS TOGETHER', T(227), E(227)), { k: 'hearts', who: 'trackGirl', t0: T(226, .3), t1: E(226) }] },
  // 228 I was a one-man weather service for feelings, 229 and business was booming.
  { t0: T(228), t1: E(229), set: 'radio', cam: { p: [-1, 5.4, 8], p2: [-1.2, 5.2, 6.8], l: [-1.4, 4.2, -3], fov: 42 },
    acts: { noahE: st({ x: -1.4, z: -2.4, ry: 0, poses: [[0, 'present'], [T(229), 'cheer']], faces: [[0, 'happy']], talk: [[T(228), E(228)]] }) },
    ov: [L('🌦️ A ONE-MAN WEATHER SERVICE — FOR FEELINGS', T(228), E(228), { size: 66 }), CARD(T(228), E(229), [[T(228), '☀️ Priya — 0:00 ✅'], [T(228, .3), '🌤️ Deshawn — 0:00 ✅'], [T(228, .6), '⛅ Granola kid — ✅'], [T(229), '🌈 Track girl — ✅']], { title: "TODAY'S FORECAST", x: 1350, y: 460, w: 640, size: 44 }), L('📈 BUSINESS WAS BOOMING', T(229), E(229))] },
  // 230 The problem with helping everyone is that people notice. 231 Sofia noticed first.
  { t0: T(230), t1: E(230), set: 'cafe', cam: { p: [0, 7, 20], p2: [0, 6.8, 18.6], l: [0, 4, 6], fov: 44 },
    acts: { noahE: st({ x: 0, z: 10.5, ry: PI, poses: [[0, 'walk']], move: [[T(230), E(230), { z: 7.8 }]], faces: [[0, 'nervous']] }),
      lily: sitAt(-5, 4.75, PI, { ry: 2.2, poses: [[0, 'sitPoint']] }), jake: sitAt(-3.8, 8.25, PI, { ry: 2.8, poses: [[0, 'sitWhisper']] }), ava: sitAt(5, 4.75, PI, { ry: -2.2, poses: [[0, 'sitPoint']] }), ben: sitAt(4, 8.25, PI, { ry: -2.8, poses: [[0, 'sitWhisper']] }) },
    ov: [L('👀 PEOPLE NOTICE', T(230), E(230))] },
  { t0: T(231), t1: E(231), set: 'sketch', cam: { p: [0, 5.4, 3.4], l: [0, 4.6, -3], fov: 38 },
    acts: { sofia: { ...SOF, poses: [[0, 'sitFold']], faces: [[0, 'smug']] } },
    items: SBK,
    ov: [EVE(T(231), E(231)), L('🔍 SOFIA NOTICED FIRST', T(231), E(231))] },
  // 232 "You knew about Priya," 233 she said one evening in the sketch club, 234 not looking up from her drawing.
  { t0: T(232), t1: E(234), set: 'sketch', cam: SKC,
    acts: { sofia: { ...SOF, talk: [[T(232), E(232)]] }, noahE: { ...NOA, faces: [[0, 'shock']] } },
    items: SBK,
    ov: [EVE(T(232), E(234)), B('sofia', 'You knew about Priya.', T(232), E(232)), L('🌇 ONE EVENING — SKETCH CLUB', T(233), E(233)), L('✏️ ...NOT LOOKING UP FROM HER DRAWING', T(234), E(234))] },
  // 235 "And Deshawn. 236 And Caleb, 237 obviously. 238 And the granola kid. 239 Noah, 240 how do you always know?"
  { t0: T(235), t1: E(240), set: 'sketch', cam: SKC,
    acts: { sofia: { ...SOF, poses: [[0, 'sitWrite'], [T(239), 'sitTalk']], faces: [[0, 'smile'], [T(239), 'smug']], talk: [[T(235), E(240)]], ry: .25 }, noahE: { ...NOA, poses: [[0, 'sit'], [T(237), 'sitShiver']], faces: [[0, 'shock'], [T(237), 'nervous']] } },
    items: SBK,
    ov: [EVE(T(235), E(240)), B('sofia', 'And Deshawn. 💪', T(235), E(235)), B('sofia', 'And Caleb...', T(236), E(236)), B('sofia', '...obviously.', T(237), E(237)), B('sofia', 'And the granola kid. 🍫', T(238), E(238)), B('sofia', 'Noah...', T(239), E(239)), B('sofia', 'how do you ALWAYS know? 🤨', T(240), E(240))] },
  // 241 "I'm observant," I said. 242 "You're not," she said. 243 "You once wore two different shoes for a whole day." 244 "That was a statement." 245 "It was a cry for help."
  { t0: T(241), t1: E(245), set: 'sketch', cam: SKC,
    acts: { sofia: { ...SOF, poses: [[0, 'sitWrite'], [T(242), 'sitPoint'], [T(245), 'sitLaugh']], faces: [[0, 'smile'], [T(242), 'deadpan'], [T(245), 'laugh']], talk: [[T(242), E(243)], [T(245), E(245)]] },
      noahE: { ...NOA, poses: [[0, 'sitPresent'], [T(244), 'sitFold']], faces: [[0, 'smug'], [T(242), 'shock'], [T(244), 'smug']], talk: [[T(241), E(241)], [T(244), E(244)]] } },
    items: SBK,
    ov: [EVE(T(241), E(245)), B('noahE', "I'm observant. 😎", T(241), E(241)), B('sofia', "You're not.", T(242), E(242)), B('sofia', 'You wore two DIFFERENT shoes for a whole day. 👟👞', T(243), E(243)), B('noahE', 'That was a statement.', T(244), E(244)), B('sofia', 'It was a cry for help. 😂', T(245), E(245))] },
  // 246 She turned her sketchbook around. 247 She had drawn the café from that morning, Caleb at the counter, June mid-cup-drop, and me in the corner, 248 staring at a point just above Sofia's head.
  { t0: T(246), t1: E(248), set: 'sketch', cam: SKC,
    acts: { sofia: { ...SOF, poses: [[0, 'sitPresent']], faces: [[0, 'smug']] }, noahE: { ...NOA, poses: [[0, 'sit']], faces: [[0, 'shock']] } },
    items: { sbookO: { k: [[0, hand('sofia', 'R', [-.6, -.1, .5]), { r: [-1.2, 0, 0], s: .7 }]] } },
    ov: [EVE(T(246), E(248)), L('📖 SHE TURNED HER SKETCHBOOK AROUND', T(246), E(246)),
      CARD(T(247), E(248), [[T(247), '☕ The café — that morning'], [T(247, .25), '👦🏾 Caleb at the counter'], [T(247, .5), '☕💥 June, mid-cup-drop'], [T(247, .75), '🧍 ...and ME, in the corner,'], [T(248), "👀 staring just ABOVE SOFIA'S HEAD", { color: '#d2343b' }]], { title: "✏️ SOFIA'S DRAWING", x: 960, y: 520, w: 980, size: 50, rot: 1.5 })] },
  // 249 "You do that a lot," 250 she said quietly. 251 "Look just above my head. 252 Like you're reading something."
  { t0: T(249), t1: E(252), set: 'sketch', cam: { p: [1.5, 5.2, 4.4], p2: [1.5, 5.1, 3.6], l: [1.5, 4.4, -3], fov: 40 },
    acts: { sofia: { ...SOF, ry: .7, poses: [[0, 'sitTalk'], [T(251), 'sitPoint']], faces: [[0, 'smile'], [T(251), 'deadpan']], talk: [[T(249), E(249)], [T(251), E(252)]] }, noahE: { ...NOA, ry: -.8, poses: [[0, 'sitShiver']], faces: [[0, 'nervous']] } },
    items: SBK,
    ov: [EVE(T(249), E(252)), B('sofia', 'You do that a lot.', T(249), E(249)), L('🤫 ...SHE SAID QUIETLY', T(250), E(250)), B('sofia', 'Look just ABOVE my head...', T(251), E(251)), B('sofia', "...like you're READING something.", T(252), E(252))] },
  // 253 My heart did a drum solo.
  { t0: T(253), t1: E(253), set: 'sketch', cam: { p: [3, 5, 2.4], l: [3, 4.6, -3], fov: 36 },
    acts: { noahE: { ...NOA, ry: -.4, poses: [[0, 'sitShiver']], faces: [[0, 'shock']] } },
    ov: [EVE(T(253), E(253)), L('🥁❤️ MY HEART DID A DRUM SOLO', T(253), E(253)), { k: 'hearts', who: 'noahE', t0: T(253), t1: E(253) }], sfx: [[T(253), 'heart'], [T(253, .45), 'heart']] },
];
