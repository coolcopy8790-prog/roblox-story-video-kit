// COUNTDOWN — section 2 (42–78): the rules, resets, limits, can't see my own, Noah intro
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
const O = 42;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const QUAD = { p: [0, 6.2, 22], p2: [0, 6, 20.4], l: [0, 4.2, 6], fov: 40 };
const NOWN = (a, b) => TM('noahE', a, b, null, { text: '??:??', flick: [a, b], color: '#9aa4b8' });
export const SHOTS = [
  // 42 The countdown shows how long until a person makes their first real confession of romantic feelings. 43 Their first one. 44 Ever.
  { t0: T(42), t1: E(44), set: 'dark', cam: { p: [0, 4.6, 12], p2: [0, 4.4, 10.6], l: [0, 3.8, 0], fov: 40 },
    acts: { histGirl: st({ x: -2.2, z: 0, ry: .4, poses: [[0, 'nervous']], faces: [[0, 'nervous']] }), noahE: st({ x: 2.6, z: .4, ry: -.5, poses: [[0, 'point'], [T(43), 'present'], [T(44), 'point']], faces: [[0, 'determined']] }) },
    ov: [TM('histGirl', T(42), E(44), [[T(42), 3 * HR + 7 * MIN, 60]]), { k: 'hearts', who: 'histGirl', t0: T(42, .5), t1: E(42) }, L('⏳ = TIME UNTIL YOUR FIRST REAL CONFESSION ❤️', T(42), E(42), { size: 66 }), L('☝️ THEIR FIRST ONE.', T(43), E(43)), L('EVER.', T(44), E(44), { stamp: 1, color: GOLD })] },
  // 45 If you've already confessed to someone once in your life, 46 no timer. 47 You're off the board. 48 Congratulations on your emotional development.
  { t0: T(45), t1: E(48), set: 'quad', cam: QUAD,
    acts: { caleb: st({ x: -2.4, z: 6, ry: .5, poses: [[0, 'holdHand']], faces: [[0, 'happy']] }), june: st({ x: -.6, z: 6, ry: -.5, poses: [[0, 'holdHand']], faces: [[0, 'happy']] }),
      noahE: st({ x: 3.4, z: 7, ry: -.6, poses: [[0, 'point'], [T(47), 'thumbs'], [T(48), 'clap']], faces: [[0, 'smile'], [T(48), 'happy']] }) },
    ov: [L('✅ ALREADY CONFESSED ONCE?', T(45), E(45)), L('🚫 NO TIMER.', T(46), E(46), { stamp: 1 }), L("📋 YOU'RE OFF THE BOARD", T(47), E(47)), L('🎉 CONGRATS ON YOUR EMOTIONAL DEVELOPMENT', T(48), E(48), { size: 66 }), { k: 'hearts', who: 'caleb', t0: T(46), t1: E(46) }] },
  // 49 But if you've never said it out loud to anyone, the clock is ticking, 50 and I can see exactly when it hits zero.
  { t0: T(49), t1: E(50), set: 'quad', cam: { p: [6, 5.8, 18], p2: [5, 5.6, 16.6], l: [0, 4.2, 5], fov: 42 },
    acts: { zoe: st({ x: -6, z: 5, ry: PI / 2, poses: [[0, 'walk']], move: [[T(49), E(50), { x: 1 }]], faces: [[0, 'nervous']] }), noahE: st({ x: 5, z: 8, ry: -.9, poses: [[0, 'idle'], [T(50), 'point']], faces: [[0, 'smile'], [T(50), 'smug']] }) },
    items: { book: { k: [[0, hand('zoe', 'R', [0, -.35, .2])]] } },
    ov: [TM('zoe', T(49), E(50), [[T(49), 2 * HR + 14 * MIN + 9, 400]]), L('🤐 NEVER SAID IT? → THE CLOCK IS TICKING', T(49), E(49), { size: 72 }), L('👀 I SEE EXACTLY WHEN IT HITS ZERO', T(50), E(50))], sfx: [[T(49, .3), 'tick']] },
  // 51 Well, 52 almost exactly. 53 Because the countdown isn't a train schedule. 54 It's more like a weather forecast for courage.
  { t0: T(51), t1: E(54), set: 'dark', cam: { p: [-1.6, 4.6, 11], p2: [-1.4, 4.4, 9.8], l: [-1.4, 3.6, 0], fov: 40 },
    acts: { noahE: st({ x: -3, z: 0, ry: .5, poses: [[0, 'shrug'], [T(53), 'headshake'], [T(54), 'present']], faces: [[0, 'deadpan'], [T(54), 'happy']], talk: [[T(54), E(54)]] }) },
    ov: [L('WELL...', T(51), E(51)), L('🤏 ...ALMOST EXACTLY', T(52), E(52)), L('🚆❌ NOT A TRAIN SCHEDULE', T(53), E(53)), L('🌦️ A WEATHER FORECAST', T(54), E(54), { x: 62, y: 38 }), L('— FOR COURAGE 💪', T(54, .4), E(54), { x: 62, y: 52, color: GOLD })] },
  // 55 If the moment comes and the person chickens out, 56 the timer resets. 57 New number. 58 New chance.
  { t0: T(55), t1: E(58), set: 'quad', cam: { p: [0, 5.8, 17], p2: [0, 5.6, 15.8], l: [0, 4.4, 6], fov: 40 },
    acts: { histGuy: st({ x: -5, z: 6, ry: PI / 2, poses: [[0, 'walk'], [T(55, .45), 'idle'], [T(55, .7), 'run']], move: [[T(55), T(55, .45), { x: -1.4 }], [T(55, .7), E(56), { x: -9, ry: -PI / 2 }]], faces: [[0, 'determined'], [T(55, .45), 'nervous'], [T(55, .7), 'scream']] }),
      histGirl: st({ x: 1.6, z: 6, ry: -.7, poses: [[0, 'phone'], [T(55, .5), 'idle']], faces: [[0, 'smile'], [T(56), 'deadpan']] }) },
    items: { phone: { k: [[0, hand('histGirl', 'R', [0, -.3, .2])]] } },
    ov: [TM('histGuy', T(55), E(58), [[T(55), 9, 6 / (T(55, .45) - T(55))], [T(55, .45), 3, 0], [T(56), 2 * DAY + 5 * HR + 33 * MIN, 1]]), L('🐔 ...AND CHICKENS OUT', T(55, .5), E(55)), L('🔄 THE TIMER RESETS', T(56), E(56), { color: RED }), L('🔢 NEW NUMBER', T(57), E(57)), L('🍀 NEW CHANCE', T(58), E(58))],
    sfx: [[T(56), 'rewind']] },
  // 59 I watched a guy in my history class reset eleven times in one afternoon, approaching the same girl, saying "nice weather," 60 and retreating like she'd deployed a force field.
  { t0: T(59), t1: E(60), set: 'lecture', board: 'hist', cam: { p: [0, 7.4, 9], p2: [0, 7, 7.8], l: [0, 4, -5.4], fov: 46 },
    acts: { histGirl: st({ x: 1.8, z: -5.8, ry: -.4, poses: [[0, 'idle']], faces: [[0, 'smile'], [T(60), 'deadpan']] }),
      histGuy: st({ x: -5, z: -5.2, ry: PI / 2, poses: [[0, 'walk'], [T(59, .55), 'wave'], [T(60), 'stepBack']], move: [[T(59), T(59, .55), { x: -.8 }], [T(60), E(60), { x: -6.5, ry: PI / 2.4 }]], faces: [[0, 'determined'], [T(59, .55), 'nervous'], [T(60), 'shock']], talk: [[T(59, .6), T(59, .9)]] }) },
    ov: [{ k: 'counter', t0: T(59), t1: E(60), a: 1, b: 11, fmt: '🔄 RESETS: {n}', x: 50, y: 86, size: 80, dur: E(59) - T(59) }, B('histGuy', '...nice weather. 🌤️', T(59, .6), E(59)), L('🛡️ ...LIKE SHE DEPLOYED A FORCE FIELD', T(60), E(60), { size: 74 }), { k: 'ring', who: 'histGirl', off: [0, 1.6, 0], r: 240, t0: T(60), t1: E(60) }],
    sfx: [[T(60), 'boing']] },
  // 61 There were limits, obviously, 62 because the universe has a sense of humor.
  { t0: T(61), t1: E(62), set: 'dark', cam: { p: [0, 4.4, 10], l: [0, 3.6, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'cross'], [T(62), 'lookUp']], faces: [[0, 'deadpan'], [T(62), 'annoyed']] }) },
    ov: [L('⚠️ THERE WERE LIMITS', T(61), E(61), { color: RED }), L('😏 THE UNIVERSE HAS A SENSE OF HUMOR', T(62), E(62), { size: 76 })] },
  // 63 I couldn't touch the numbers. 64 I couldn't change them directly. 65 And I could never, ever see my own.
  { t0: T(63), t1: E(64), set: 'quad', cam: { p: [0, 5.8, 16], l: [0, 5, 6], fov: 40 },
    acts: { caleb: st({ x: -1.6, z: 6, ry: .4, poses: [[0, 'phone']], faces: [[0, 'deadpan']] }), noahE: st({ x: 1.8, z: 6.4, ry: -.6, poses: [[0, 'reachUp'], [T(64), 'grabAir']], faces: [[0, 'determined'], [T(64), 'annoyed']] }) },
    items: { phone: { k: [[0, hand('caleb', 'R', [0, -.3, .2])]] } },
    ov: [TM('caleb', T(63), E(64), 19 * DAY), L("✋ I COULDN'T TOUCH THE NUMBERS", T(63), E(63)), L("🔧 COULDN'T CHANGE THEM", T(64), E(64))] },
  { t0: T(65), t1: E(65), set: 'dark', cam: { p: [0, 5, 9], l: [0, 4.6, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'lookUp']], faces: [[0, 'worried']] }) },
    ov: [NOWN(T(65), E(65)), L('🙈 ...AND I COULD NEVER, EVER SEE MY OWN', T(65), E(65), { size: 70 })] },
  // 66 Mirrors? 67 Nothing. 68 Photos? 69 Nothing.
  { t0: T(66), t1: E(67), set: 'bath', cam: { p: [1.6, 6.4, 3.6], l: [-.4, 5.2, -6], fov: 46 },
    acts: { noahE: st({ x: -1, z: -2.6, ry: PI, poses: [[0, 'lookUp']], faces: [[0, 'deadpan']] }), noahM: st({ x: -1, z: -7.4, ry: 0, poses: [[0, 'lookUp']], faces: [[0, 'deadpan']] }) },
    ov: [L('🪞 MIRRORS?', T(66), E(66)), L('...NOTHING. 😐', T(67), E(67))] },
  { t0: T(68), t1: E(69), set: 'quad', cam: { p: [1, 5.6, 14], l: [0, 4.8, 6], fov: 38 },
    acts: { noahE: st({ x: 0, z: 6, ry: .2, poses: [[0, 'phone']], faces: [[0, 'smile'], [T(69), 'deadpan']] }) },
    items: { phone: { k: [[0, hand('noahE', 'R', [0, -.3, .2]), { r: [0, PI, 0] }]] } },
    ov: [L('📸 PHOTOS?', T(68), E(68)), L('...NOTHING. 😐', T(69), E(69)), { k: 'flash', t0: T(68, .5), t1: T(68, .9) }], sfx: [[T(68, .5), 'shutter']] },
  // 70 I asked Caleb to describe my forehead for a week. 71 He said, "Slightly shiny." 72 Helpful.
  { t0: T(70), t1: E(72), set: 'dorm', cam: { p: [1, 5.6, 11], p2: [1, 5.4, 9.8], l: [1, 4.2, 0], fov: 40 },
    acts: { noahE: st({ x: 2.6, z: 0, ry: -.6, poses: [[0, 'point'], [T(72), 'cross']], faces: [[0, 'determined'], [T(72), 'deadpan']] }), caleb: st({ x: -.8, z: .2, ry: .6, poses: [[0, 'thinkHand'], [T(71), 'shrug']], faces: [[0, 'deadpan'], [T(71), 'smile']], talk: [[T(71), E(71)]] }) },
    ov: [L('📅 A WHOLE WEEK OF ASKING ABOUT MY FOREHEAD', T(70), E(70), { size: 66 }), B('caleb', 'Slightly shiny. ✨', T(71), E(71)), L('👍 HELPFUL.', T(72), E(72))] },
  // 73 And me? 74 Noah Ellis, twenty, media studies, 75 campus radio on Thursdays, 76 professional overthinker.
  { t0: T(73), t1: E(76), set: 'radio', cam: { p: [-1, 5.4, 8], p2: [-1.2, 5.2, 6.6], l: [-1.4, 4.2, -3], fov: 42 },
    acts: { noahE: st({ x: -1.4, z: -2.4, ry: 0, poses: [[0, 'idle'], [T(74), 'wave'], [T(75), 'mic'], [T(76), 'thinkHand']], faces: [[0, 'smile'], [T(74), 'happy'], [T(76), 'worried']], talk: [[T(75), E(75)]] }) },
    items: { mic: { k: [[T(75), hand('noahE', 'R', [0, -.3, .15])]] } },
    ov: [L('🙋 AND ME?', T(73), E(73)), L('NOAH ELLIS · 20 · MEDIA STUDIES', T(74), E(74)), L('📻 CAMPUS RADIO — THURSDAYS', T(75), E(75)), L('🌀 PROFESSIONAL OVERTHINKER', T(76), E(76)), QM('noahE', T(76), E(76))] },
  // 77 I had never confessed to anyone either, 78 so my own timer was ticking somewhere, unreadable to me.
  { t0: T(77), t1: E(78), set: 'dark', cam: { p: [0, 5, 10], p2: [0, 4.8, 8.6], l: [0, 4.4, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'shrug'], [T(78), 'lookUp']], faces: [[0, 'nervous'], [T(78), 'worried']] }) },
    ov: [L('❌ NEVER CONFESSED TO ANYONE EITHER', T(77), E(77)), NOWN(T(78), E(78)), L('⏳ MY OWN TIMER — UNREADABLE TO ME', T(78), E(78))], sfx: [[T(78), 'tick']] },
];
