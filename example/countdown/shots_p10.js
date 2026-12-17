// COUNTDOWN — section 10 (327–357): the secret drawings, "a year", the list of resets
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
const O = 327;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const PENCIL = 'grayscale(1) contrast(1.35) brightness(1.18) sepia(.25)';
const FRAME = (a, b) => ({ k: 'vig', t0: a, t1: b, color: 'rgba(250,246,232,.95)' });
const SK = (a, b) => ({ k: 'tint', t0: a, t1: b, color: '#ff8a3a', a: .12, fi: 0, fo: 0 });
const NOA = st({ x: 1.6, z: 2.6, ry: PI, poses: [[0, 'sitHold']] });
// the list (dorm, night)
const LIST = (a, b) => CARD(a, b, [[T(345), '1. Sketch club → I invented a "radio shift" 📻'], [T(347), '2. The quad → rain... in a clear sky ☀️'], [T(350), '3. The steps → "how I KNOW things"'], [T(355), '         ...not "how I FEEL" 💔', { color: '#d2343b' }]], { title: '📝 THE RESETS', x: 960, y: 520, w: 1160, size: 48, rot: -1.5 });
const DORM = { p: [-1, 5.6, 9.6], l: [1.6, 4, -1], fov: 42 };
const NOTE = { clip: { k: [[0, hand('noahE', 'L', [0, -.3, .2])]] }, pen: { k: [[0, hand('noahE', 'R', [0, -.3, .1])]] } };
export const SHOTS = [
  // 327 and I saw a page of small drawings.
  { t0: T(327), t1: E(327), set: 'sketch', cam: { p: [1.4, 5.6, 9], l: [1.2, 3.4, 1.6], fov: 40 },
    acts: { noahE: st({ x: 1.2, z: 2.2, ry: 0, poses: [[0, 'holdUp']], faces: [[0, 'shock']] }) },
    items: { sbookO: { k: [[0, hand('noahE', 'R', [-.6, -.1, .5]), { r: [-1.2, PI, 0], s: .7 }]] } },
    ov: [SK(T(327), E(327)), L('✏️ A PAGE OF SMALL DRAWINGS...', T(327), E(327))] },
  // 328 Me, 329 fixing the library-in-the-lake map.
  { t0: T(328), t1: E(329), set: 'quad', filter: PENCIL, cam: { p: [-10, 5.2, 12], l: [-10, 4, 3.5], fov: 38 },
    acts: { noahE: st({ x: -11, z: 3.5, y: 1.1, ry: 0, poses: [[0, 'sitHold']], faces: [[0, 'happy']] }), sofia: st({ x: -9, z: 3.5, y: 1.1, ry: -.3, poses: [[0, 'sitWrite']], faces: [[0, 'happy']] }) },
    items: { map: { k: [[0, hand('noahE', 'R', [-.3, -.35, .35]), { r: [-.5, 0, 0] }]] }, pen: { k: [[0, hand('sofia', 'R', [0, -.3, .1])]] } },
    ov: [FRAME(T(328), E(329)), L('✏️ ME...', T(328), E(328), { color: '#333' }), L('🗺️ ...FIXING THE LIBRARY-IN-THE-LAKE MAP', T(329), E(329), { color: '#333', size: 70 })] },
  // 330 Me, 331 asleep on the radio studio couch.
  { t0: T(330), t1: E(331), set: 'radio', filter: PENCIL, cam: { p: [4, 5.4, 6], l: [6, 2.4, -4.4], fov: 40 },
    acts: { noahE: st({ x: 6, z: -4.4, y: 1.55, ry: PI / 2, poses: [[0, 'sleep']], faces: [[0, 'sleep']] }) },
    ov: [FRAME(T(330), E(331)), L('✏️ ME...', T(330), E(330), { color: '#333' }), L('😴 ...ASLEEP ON THE RADIO STUDIO COUCH', T(331), E(331), { color: '#333', size: 70 }), { k: 'zzz', who: 'noahE', t0: T(331), t1: E(331) }] },
  // 332 Me, laughing, drawn from across the café, 333 dated October. 334 Last October.
  { t0: T(332), t1: E(334), set: 'cafe', filter: PENCIL, cam: { p: [6, 6, 16], p2: [5.4, 5.8, 15], l: [1.6, 4.4, 10.5], fov: 40 },
    acts: { noahE: st({ x: 1.7, z: 10.5, ry: -.4, poses: [[0, 'laughHold']], faces: [[0, 'laugh']] }), caleb: st({ x: -1.6, z: 10.5, ry: .6, poses: [[0, 'talk']], faces: [[0, 'happy']] }) },
    ov: [FRAME(T(332), E(334)), L('✏️ ME — LAUGHING, DRAWN FROM ACROSS THE CAFÉ', T(332), E(332), { color: '#333', size: 64 }), L('📅 DATED: OCTOBER', T(333), E(333), { color: '#c0392b', stamp: 1 }), L('...LAST OCTOBER.', T(334), E(334), { color: '#c0392b', stamp: 1 })], sfx: [[T(333), 'stamp']] },
  // 335 I closed the book so fast I nearly sprained something.
  { t0: T(335), t1: E(335), set: 'sketch', cam: { p: [1.4, 5.4, 7.6], l: [1.2, 4, 1.6], fov: 38, shake: [T(335, .25), T(335, .6)] },
    acts: { noahE: st({ x: 1.2, z: 2.2, ry: 0, poses: [[0, 'holdUp'], [T(335, .3), 'clap']], faces: [[0, 'shock'], [T(335, .3), 'scream']] }) },
    items: { sbookO: { k: [[0, hand('noahE', 'R', [-.6, -.1, .5]), { r: [-1.2, PI, 0], s: .7 }]], hide: T(335, .3) }, sbook: { show: T(335, .3), k: [[T(335, .3), hand('noahE', 'R', [-.2, -.2, .4])]] } },
    ov: [SK(T(335), E(335)), L('📕💨 CLOSED IT SO FAST I NEARLY SPRAINED SOMETHING', T(335), E(335), { size: 62 })], sfx: [[T(335, .3), 'slam']] },
  // 336 She'd drawn me for a year. 337 A year.
  { t0: T(336), t1: E(337), set: 'sketch', cam: { p: [1.2, 5.2, 6.4], p2: [1.2, 5, 5.2], l: [1.2, 4.6, 2.2], fov: 38 },
    acts: { noahE: st({ x: 1.2, z: 2.2, ry: 0, poses: [[0, 'carry']], faces: [[0, 'shock']] }) },
    items: { sbook: { k: [[0, hand('noahE', 'R', [-.2, -.2, .4])]] } },
    ov: [SK(T(336), E(337)), L("✏️ SHE'D DRAWN ME FOR A YEAR.", T(336), E(336)), L('A YEAR.', T(337), E(337), { stamp: 1, color: GOLD, size: 120 }), { k: 'hearts', who: 'noahE', t0: T(337), t1: E(337) }], sfx: [[T(337), 'heart']] },
  // 338 And her timer had appeared three weeks ago, right when my power did,
  { t0: T(338), t1: E(338), set: 'dark', cam: { p: [0, 4.6, 12], l: [0, 3.8, 0], fov: 40 },
    acts: { sofia: st({ x: -2.6, z: 0, ry: .4, poses: [[0, 'idle']], faces: [[0, 'smile']] }), noahE: st({ x: 2.6, z: 0, ry: -.4, poses: [[0, 'lookUp']], faces: [[0, 'shock']] }) },
    ov: [TM('sofia', T(338), E(338), 7 * DAY), L('⏳ HER TIMER: 3 WEEKS AGO', T(338), T(338, .5)), L('👁️ MY POWER: 3 WEEKS AGO', T(338, .5), E(338), { color: GOLD })] },
  // 339 which meant her first confession had been coming for a long time and my power had simply arrived in time to watch it fail. 340 Repeatedly. 341 Because of me.
  { t0: T(339), t1: E(341), set: 'dark', cam: { p: [0, 4.6, 12], p2: [0, 4.4, 10.4], l: [0, 3.8, 0], fov: 40 },
    acts: { sofia: st({ x: -2.6, z: 0, ry: .4, poses: [[0, 'nervous'], [T(340), 'sad']], faces: [[0, 'nervous'], [T(340), 'sad']] }), noahE: st({ x: 2.6, z: 0, ry: -.4, poses: [[0, 'idle'], [T(341), 'coverFace']], faces: [[0, 'worried'], [T(341), 'sad']] }) },
    ov: [TM('sofia', T(339), E(341), [[T(339), 20, 6], [T(339, .45), 7 * DAY, 1], [T(339, .7), 12, 6], [T(340), 5 * DAY, 1], [T(340, .5), 9, 6], [T(341), 4 * DAY, 1]], { flick: [T(339, .3), E(341)] }),
      L('💌 HER CONFESSION HAD BEEN COMING FOR A LONG TIME', T(339), T(339, .5), { size: 62 }), L('👀 ...MY POWER JUST ARRIVED — TO WATCH IT FAIL', T(339, .5), E(339), { size: 62 }), L('🔄 REPEATEDLY.', T(340), E(340), { color: RED }), L('🫵 BECAUSE OF ME.', T(341), E(341), { stamp: 1, color: RED })], sfx: [[T(340), 'rewind'], [T(341), 'sting']] },
  // 342 That night, 343 I made a list, 344 because lists are how I cope.
  { t0: T(342), t1: E(344), set: 'dormN', cam: DORM,
    acts: { noahE: st({ x: 1.6, z: 0, ry: -.3, poses: [[0, 'idle'], [T(343), 'paper']], faces: [[0, 'sad'], [T(343), 'determined']] }) },
    items: NOTE,
    ov: [L('🌙 THAT NIGHT...', T(342), E(342)), L('📝 I MADE A LIST', T(343), E(343)), L('🧘 LISTS ARE HOW I COPE', T(344), E(344))] },
  // 345 Reset one: sketch club. 346 She said, "Noah, there's something I—" and I invented a radio shift.
  { t0: T(345), t1: E(345), set: 'dormN', cam: DORM,
    acts: { noahE: st({ x: 1.6, z: 0, ry: -.3, poses: [[0, 'paper']], faces: [[0, 'determined']] }) },
    items: NOTE, ov: [LIST(T(345), E(345))], sfx: [[T(345), 'paper']] },
  { t0: T(346), t1: E(346), set: 'sketch', filter: FB, cam: { p: [0, 5.8, 5.4], l: [0, 4.4, -4.8], fov: 40 },
    acts: { sofia: st({ x: -1.3, z: -4.8, ry: .55, poses: [[0, 'nervous']], faces: [[0, 'nervous']], talk: [[T(346), T(346, .5)]] }), noahE: st({ x: 1.4, z: -4.6, ry: -.55, poses: [[0, 'idle'], [T(346, .5), 'point']], faces: [[0, 'nervous'], [T(346, .5), 'shock']], talk: [[T(346, .5), E(346)]] }) },
    ov: [B('sofia', "Noah, there's something I—", T(346), T(346, .5)), B('noahE', 'RADIO! 📻', T(346, .5), E(346)), L('⏪ RESET #1', T(346), E(346), { y: 86 })] },
  // 347 Reset two: the quad. 348 She stopped walking, looked at me, 349 and I talked about rain in a clear sky.
  { t0: T(347), t1: E(347), set: 'dormN', cam: DORM,
    acts: { noahE: st({ x: 1.6, z: 0, ry: -.3, poses: [[0, 'paper']], faces: [[0, 'worried']] }) },
    items: NOTE, ov: [LIST(T(347), E(347))], sfx: [[T(347), 'paper']] },
  { t0: T(348), t1: E(349), set: 'quad', filter: FB, cam: { p: [-2.4, 5.8, 9.6], l: [-7, 4.4, 0], fov: 42 },
    acts: { sofia: st({ x: -7, z: -1, ry: .9, poses: [[0, 'nervous']], faces: [[0, 'nervous']] }), noahE: st({ x: -7, z: 1, ry: PI / 1.4, poses: [[0, 'idle'], [T(349), 'lookUp']], faces: [[0, 'nervous']], talk: [[T(349), E(349)]] }) },
    ov: [L('🛑 SHE STOPPED. SHE LOOKED AT ME...', T(348), E(348)), B('noahE', 'It might rain! 🌧️', T(349), E(349)), L('☀️ ...IN A CLEAR SKY', T(349), E(349), { y: 86 })] },
  // 350 Reset three: the steps. 351 I started to tell her my secret. 352 Grant interrupted,
  { t0: T(350), t1: E(350), set: 'dormN', cam: DORM,
    acts: { noahE: st({ x: 1.6, z: 0, ry: -.3, poses: [[0, 'paper']], faces: [[0, 'worried']] }) },
    items: NOTE, ov: [LIST(T(350), E(350))], sfx: [[T(350), 'paper']] },
  { t0: T(351), t1: E(352), set: 'quad', filter: FB, cam: { p: [-22.2, 4.4, -4.2], l: [-22, 3, -12.3], fov: 44 },
    acts: { noahE: st({ x: -23.2, z: -12.2, y: .32, ry: .6, poses: [[0, 'sitTalk']], faces: [[0, 'determined']], talk: [[T(351), E(351)]] }), sofia: st({ x: -20.8, z: -12.2, y: .35, ry: -.7, poses: [[0, 'sit'], [T(352), 'sitShiver']], faces: [[0, 'nervous'], [T(352), 'shock']] }) },
    ov: [L('🤫 I STARTED TO TELL HER MY SECRET...', T(351), E(351)), L('🎤 ...GRANT INTERRUPTED', T(352), E(352))], sfx: [[T(352), 'crowd']] },
  // 353 but even before that, 354 I had hesitated. 355 I'd been about to say "how I know things," not "how I feel." 356 Even my almost-confession was a dodge. 357 Every single reset had the same ingredient.
  { t0: T(353), t1: E(357), set: 'dormN', cam: { p: [-1, 5.6, 9.6], p2: [-.6, 5.4, 8.4], l: [1.6, 4, -1], fov: 42 },
    acts: { noahE: st({ x: 1.6, z: 0, ry: -.3, poses: [[0, 'paper'], [T(354), 'thinkHand'], [T(356), 'coverFace'], [T(357), 'paper']], faces: [[0, 'worried'], [T(356), 'sad'], [T(357), 'determined']] }) },
    items: NOTE,
    ov: [L('...BUT EVEN BEFORE THAT', T(353), E(353)), L('⏸️ I HAD HESITATED', T(354), E(354)), LIST(T(355), E(355)), L('🏃 EVEN MY ALMOST-CONFESSION WAS A DODGE', T(356), E(356), { size: 74 }), L('🧪 EVERY RESET — THE SAME INGREDIENT...', T(357), E(357), { color: GOLD, size: 74 })], sfx: [[T(357), 'sting']] },
];
