// COUNTDOWN — section 11 (358–378): the ingredient is me, the storm, Caleb + cereal, "human snooze button", to be continued
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
const O = 358;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
const VEND = C[C.length - 1][1];
export const DUR = PDUR;
const RAIN = (a, b) => ({ k: 'rain', t0: a, t1: b });
// dorm night: Noah on bed edge, Caleb on desk chair side eating cereal
const NOB = st({ x: -3.4, z: 1.6, y: 1.45, ry: .9, poses: [[0, 'sitSad']], faces: [[0, 'sad']] });
const CAL = st({ x: 2.6, z: .8, ry: -.9, poses: [[0, 'eat']], faces: [[0, 'chomp']] });
const DCAM = { p: [-.4, 5.6, 11.4], p2: [-.4, 5.4, 10.2], l: [-.4, 3.8, .8], fov: 42 };
const CER = { cereal: { k: [[0, hand('caleb', 'L', [0, -.5, .25])]] } };
export const SHOTS = [
  // 358 Me, 359 deflecting. 360 Me, 361 joking. 362 Me, 363 changing the subject at the exact moment she got brave.
  { t0: T(358), t1: E(359), set: 'dark', cam: { p: [0, 4.6, 10], l: [0, 3.8, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'point'], [T(359), 'stepBack']], faces: [[0, 'deadpan'], [T(359), 'nervous']] }) },
    ov: [L('🫵 ME —', T(358), E(358)), L('🙃 ME — DEFLECTING', T(359), E(359))] },
  { t0: T(360), t1: E(361), set: 'dark', cam: { p: [0, 4.6, 10], l: [0, 3.8, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'point'], [T(361), 'laughHold']], faces: [[0, 'deadpan'], [T(361), 'laugh']] }) },
    ov: [L('🫵 ME —', T(360), E(360)), L('😂 ME — JOKING', T(361), E(361))] },
  { t0: T(362), t1: E(363), set: 'dark', cam: { p: [0, 4.6, 10], l: [0, 3.8, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'point'], [T(363), 'lookUp']], faces: [[0, 'deadpan'], [T(363), 'nervous']], move: [[T(363), T(363, .3), { ry: 1.3 }]] }) },
    ov: [L('🫵 ME —', T(362), E(362)), L('🔀 CHANGING THE SUBJECT — RIGHT WHEN SHE GOT BRAVE', T(363), E(363), { size: 60 })] },
  // 364 Her countdown was a forecast of her courage, 365 and my cowardice was the storm that kept pushing it back.
  { t0: T(364), t1: E(365), set: 'quadG', cam: { p: [0, 5.6, 17], p2: [0, 5.4, 15.4], l: [0, 4.6, 6], fov: 40 },
    acts: { sofia: st({ x: -1.8, z: 6, ry: .5, poses: [[0, 'idle'], [T(365), 'sad']], faces: [[0, 'smile'], [T(365), 'sad']] }), noahE: st({ x: 1.8, z: 6, ry: -.5, poses: [[0, 'idle'], [T(365), 'sad']], faces: [[0, 'nervous'], [T(365), 'sad']] }) },
    items: { },
    ov: [TM('sofia', T(364), E(365), [[T(364), 40, 4], [T(365, .5), 6 * DAY, 1]], { flick: [T(365), T(365, .5)] }), L('🌤️ HER COUNTDOWN = A FORECAST OF HER COURAGE', T(364), E(364), { size: 64 }), L('⛈️ MY COWARDICE = THE STORM PUSHING IT BACK', T(365), E(365), { size: 64, color: RED }), RAIN(T(365), E(365))], sfx: [[T(365), 'rain'], [T(365, .5), 'rewind']] },
  // 366 The timer wasn't counting down to her confessing to someone better. 367 It was counting down to her confessing to me.
  { t0: T(366), t1: E(367), set: 'quadS', cam: { p: [0, 5.6, 16.4], p2: [0, 5.4, 14.8], l: [0, 4.6, 6], fov: 40 },
    acts: { sofia: st({ x: -1.8, z: 6, ry: .6, poses: [[0, 'idle'], [T(367), 'holdHand']], faces: [[0, 'nervous'], [T(367), 'happy']] }), noahE: st({ x: 1.8, z: 6, ry: -.6, poses: [[0, 'idle'], [T(367), 'holdHand']], faces: [[0, 'sad'], [T(367), 'shock']] }),
      deshawn: st({ x: -6, z: 4, ry: .5, poses: [[0, 'cool']], hideAt: T(366, .6) }) },
    ov: [TM('sofia', T(366), E(367), 2 * DAY + 4 * HR), L('❌ NOT TO SOMEONE BETTER...', T(366), E(366)), L('💘 ...IT WAS COUNTING DOWN TO ME', T(367), E(367), { color: GOLD, stamp: 1 }), { k: 'hearts', who: 'sofia', t0: T(367), t1: E(367) }], sfx: [[T(367), 'heart']] },
  // 368 And I had been personally rescheduling it for three weeks.
  { t0: T(368), t1: E(368), set: 'dark', cam: { p: [0, 4.6, 9.6], p2: [0, 4.4, 8.6], l: [0, 4, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'coverFace']], faces: [[0, 'sad']] }) },
    ov: [L('📅 ...AND I HAD BEEN RESCHEDULING IT. FOR THREE WEEKS.', T(368), E(368), { size: 58 }), { k: 'counter', t0: T(368), t1: E(368), a: 1, b: 21, fmt: '🔄 DAY {n} OF 21', x: 50, y: 86, size: 70 }] },
  // 369 I sat in my dorm room staring at the wall while Caleb ate cereal directly from the box.
  { t0: T(369), t1: E(369), set: 'dormN', cam: DCAM,
    acts: { noahE: NOB, caleb: CAL },
    items: CER,
    ov: [L('🧱 STARING AT THE WALL...', T(369), T(369, .5)), L('🥣 ...CALEB, EATING CEREAL STRAIGHT FROM THE BOX', T(369, .5), E(369), { size: 64 })], sfx: [[T(369, .5), 'crunch']] },
  // 370 "So let me get this straight," 371 he said. 372 "The girl you like has been trying to tell you she likes you, 373 and your strategy has been to discuss weather and flee."
  { t0: T(370), t1: E(373), set: 'dormN', cam: { p: [1, 5.4, 9.6], p2: [1, 5.2, 8.4], l: [.6, 4, .8], fov: 40 },
    acts: { noahE: { ...NOB, faces: [[0, 'sad'], [T(373), 'deadpan']] }, caleb: { ...CAL, poses: [[0, 'eat'], [T(372), 'point'], [T(373), 'shrug']], faces: [[0, 'deadpan'], [T(372), 'smug']], talk: [[T(370), E(370)], [T(372), E(373)]] } },
    items: CER,
    ov: [B('caleb', 'So let me get this straight... 🥣', T(370), E(371)), B('caleb', "She's been TRYING to tell you she likes you...", T(372), E(372)), B('caleb', '...and you talk about WEATHER and FLEE? 🌧️🏃', T(373), E(373))] },
  // 374 "When you say it like that, 375 it sounds bad." 376 "Noah, 377 there is no way to say it that sounds good. 378 You are a human snooze button."
  { t0: T(374), t1: E(377), set: 'dormN', cam: DCAM,
    acts: { noahE: { ...NOB, poses: [[0, 'sitTalk']], faces: [[0, 'nervous']], talk: [[T(374), E(375)]] }, caleb: { ...CAL, poses: [[0, 'eat'], [T(376), 'point']], faces: [[0, 'deadpan']], talk: [[T(376), E(377)]] } },
    items: CER,
    ov: [B('noahE', 'When you say it like that...', T(374), E(374)), B('noahE', '...it sounds bad. 😬', T(375), E(375)), B('caleb', 'Noah.', T(376), E(376)), B('caleb', 'There is NO way to say it that sounds good.', T(377), E(377))] },
  { t0: T(378), t1: VEND, set: 'dormN', cam: { p: [1.6, 5.4, 7], p2: [1.4, 5.2, 6.2], l: [2.4, 4.6, .8], fov: 38 },
    acts: { caleb: { ...CAL, poses: [[0, 'point']], faces: [[0, 'smug']], talk: [[T(378), VEND]] } },
    items: CER,
    ov: [B('caleb', 'You are a HUMAN SNOOZE BUTTON. ⏰💤', T(378), VEND)], sfx: [[T(378, .6), 'alarm']] },
  // end card
  { t0: VEND, t1: DUR, set: 'dark', cam: { p: [0, 4.6, 10], l: [0, 4.4, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'lookUp']], faces: [[0, 'worried']] }) },
    ov: [TM('noahE', VEND, DUR, null, { text: '??:??', flick: [VEND, DUR], color: '#9aa4b8' }), { k: 'txt', text: 'TO BE CONTINUED...', t0: VEND + .2, t1: DUR, x: 50, y: 84, size: 96, color: GOLD }], sfx: [[VEND + .2, 'rewind']] },
];
