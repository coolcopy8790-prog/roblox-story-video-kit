// FREEZE — section 3 (68–94): "nice catch" aftermath, cowardly uses, sister Nina, meeting Sofia, the panic
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN, FRZ } from './h.js';
const O = 68;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const DK = { p: [0, 4.8, 12], p2: [0, 4.6, 10.6], l: [0, 3.8, 0], fov: 40 };
const ROW = (x, z, o = {}) => st({ x, z: z + .45, ry: PI, y: 1.1, poses: [[0, 'sitWrite']], ...o });
const FRONT = { p: [0, 7.6, -8.2], p2: [0, 7.4, -7.6], l: [0, 3.2, 2.6], fov: 54 };
export const SHOTS = [
  // 68 I said nothing, 69 because "actually, 70 I just paused reality" felt like a lot for a Tuesday.
  { t0: T(68), t1: E(70), set: 'kitchen', filter: FB, cam: { p: [3, 6, 9], p2: [2.6, 5.8, 8], l: [.6, 4, -2.4], fov: 42 },
    acts: { grandma: st({ x: -1, z: -3.6, ry: .4, poses: [[0, 'thumbs']], faces: [[0, 'happy']] }), ethan: st({ x: 2.4, z: -.8, ry: -.6, poses: [[0, 'nervous'], [T(70), 'shrug']], faces: [[0, 'nervous']] }) },
    ov: [L('🤐 I SAID NOTHING', T(68), E(68)), L('"ACTUALLY, I JUST PAUSED REALITY..."', T(69), T(70, .4), { size: 72 }), L('📅 ...A LOT FOR A TUESDAY', T(70, .4), E(70))] },
  // 71 For years I used it in tiny, 72 cowardly ways.
  { t0: T(71), t1: E(72), set: 'dark', cam: DK, acts: { ethan: st({ x: 0, z: 0, ry: 0, poses: [[0, 'nervous']], faces: [[0, 'nervous']] }) },
    ov: [L('🐭 FOR YEARS — TINY, COWARDLY WAYS', T(71), E(72))] },
  // 73 Catching my phone before it hit concrete.
  { t0: T(73), t1: E(73), set: 'quad', cam: { p: [0, 4.4, 14], l: [0, 2.6, 5], fov: 40 },
    acts: { ethan: st({ x: 0, z: 5, ry: 0, poses: [[0, 'startled'], [T(73, .55), 'reach']], faces: [[0, 'shock'], [T(73, .7), 'happy']] }) },
    items: { phone: { k: [[0, [.9, 3.4, 5.8]], [T(73, .3), [1, 1.2, 6], { r: [1, .6, 0], lin: 1 }], [T(73, .55), [1, 1.2, 6], { r: [1, .6, 0] }], [T(73, .8), hand('ethan', 'R', [0, -.3, .2])]] } },
    ov: [...FRZ(T(73, .3), T(73, .8)), L('📱 CATCHING MY PHONE BEFORE THE CONCRETE', T(73), E(73), { size: 72 })] },
  // 74 Freezing a sneeze during a silent exam.
  { t0: T(74), t1: E(74), set: 'lecture', board: 'exam', cam: FRONT,
    acts: { ethan: ROW(0, 0, { poses: [[0, 'sitWrite'], [T(74, .3), 'sitCover']], faces: [[0, 'nervous'], [T(74, .3), 'scream']] }), lily: ROW(-5, -3.5), jake: ROW(5, -3.5), ava: ROW(-5, 0), ben: ROW(5, 0), zoe: ROW(0, 3.5), kia: ROW(-5, 3.5) },
    ov: [...FRZ(T(74, .3), E(74)), L('🤧 FREEZING A SNEEZE — IN A SILENT EXAM', T(74), E(74), { size: 72 })] },
  // 75 Pausing a bus door for two extra seconds when I was running late.
  { t0: T(75), t1: E(75), set: 'street', cam: { p: [10, 5, 16], p2: [8, 5, 15], l: [0, 3.4, 3], fov: 44 },
    acts: { ethan: st({ x: 10, z: 1, ry: -PI / 2, poses: [[0, 'run']], move: [[T(75), E(75), { x: 3.4 }]], faces: [[0, 'determined']] }) },
    items: { bus: { k: [[0, [-2, 0, 4.5]]] } },
    ov: [...FRZ(T(75, .2), E(75)), L('🚌 HOLDING THE BUS DOOR — +2 SECONDS', T(75), E(75), { size: 72 })] },
  // 76 I told exactly one person: 77 my sister Nina, 78 who is a physics teaching assistant and responded by making me do experiments with a stopwatch and a bag of frozen peas.
  { t0: T(76), t1: E(78), set: 'lecture', board: 'lab', cam: { p: [0, 6.6, 6], p2: [0, 6.4, 5], l: [0, 4.2, -6], fov: 46 },
    acts: { nina: st({ x: -2.2, z: -6, ry: .45, poses: [[0, 'idle'], [T(78), 'holdUp']], faces: [[0, 'smile'], [T(78), 'determined']] }), ethan: st({ x: 2.2, z: -6, ry: -.45, poses: [[0, 'wave'], [T(78), 'holdUp']], faces: [[0, 'nervous']] }) },
    items: { stopwatch: { show: T(78), k: [[0, hand('nina', 'R', [0, -.3, .25])]] }, peas: { show: T(78, .4), k: [[0, hand('ethan', 'R', [0, -.45, .25])]] } },
    ov: [L('🤫 I TOLD EXACTLY ONE PERSON', T(76), E(76)), L('👩‍🔬 MY SISTER — NINA', T(77), E(77)), L('⏱️ A STOPWATCH + 🫛 FROZEN PEAS', T(78), E(78)), LB('PHYSICS TEACHING ASSISTANT', T(77), E(78), { size: 54 })], sfx: [[T(78, .2), 'tick']] },
  // 79 Nina's official scientific conclusion was, 80 "This should not be possible, 81 so please stop doing it near my lab equipment."
  { t0: T(79), t1: E(81), set: 'lecture', board: 'lab', cam: { p: [-1.4, 5.6, 2.4], l: [-2, 4.2, -6], fov: 40 },
    acts: { nina: st({ x: -2.2, z: -6, ry: .3, poses: [[0, 'thinkHand'], [T(80), 'headshake'], [T(81), 'point']], faces: [[0, 'deadpan'], [T(81), 'annoyed']], talk: [[T(80), E(81)]] }) },
    items: { stopwatch: { k: [[0, hand('nina', 'L', [0, -.3, .25])]] } },
    ov: [L('🔬 OFFICIAL SCIENTIFIC CONCLUSION:', T(79), E(79)), B('nina', 'This should NOT be possible...', T(80), E(80)), B('nina', '...so STOP doing it near my lab equipment! 🧪', T(81), E(81))] },
  // 82 And Sofia? 83 I met Sofia during orientation week, 84 when she beat me at a campus scavenger hunt by finding a clue I had walked past four times.
  { t0: T(82), t1: E(83), set: 'quad', filter: FB, cam: { p: [0, 6, 18], p2: [0, 5.8, 16.6], l: [0, 4.2, 5], fov: 44 },
    acts: { sofiaR: st({ x: -2, z: 5, ry: .4, poses: [[0, 'wave']], faces: [[0, 'happy']] }), ethan: st({ x: 2, z: 5.4, ry: -.4, poses: [[0, 'idle']], faces: [[0, 'kiss']] }), lily: st({ x: -7, z: 2, ry: .6 }), jake: st({ x: 7, z: 2, ry: -.6 }) },
    ov: [L('👩🏽 AND SOFIA?', T(82), E(82)), L('🎉 ORIENTATION WEEK', T(83), E(83))] },
  { t0: T(84), t1: E(84), set: 'quad', filter: FB, cam: { p: [-4, 5.6, 14], p2: [-4.4, 5.4, 12.6], l: [-6, 3.6, 3], fov: 42 },
    acts: { sofiaR: st({ x: -8.6, z: 3.2, ry: .5, poses: [[0, 'idle'], [T(84, .5), 'holdUp']], faces: [[0, 'smile'], [T(84, .5), 'smug']] }), ethan: st({ x: -2, z: 4.4, ry: -PI / 2, poses: [[0, 'walk']], move: [[T(84), T(84, .5), { x: -5.4 }]], faces: [[0, 'deadpan'], [T(84, .6), 'shock']] }) },
    items: { paper: { k: [[0, [-10, 1.7, 3.5], { r: [0, .4, 0] }], [T(84, .4), [-10, 1.7, 3.5], { r: [0, .4, 0] }], [T(84, .5), hand('sofiaR', 'R', [0, -.1, .3])]] } },
    ov: [L('🔎 THE CAMPUS SCAVENGER HUNT', T(84), T(84, .45)), { k: 'counter', t0: T(84), t1: T(84, .5), a: 1, b: 4, fmt: '🚶 WALKED PAST IT: {n}x', x: 50, y: 86, size: 62 }, L('🏆 SHE FOUND THE CLUE', T(84, .5), E(84))] },
  // 85 She is an architecture major who can draw a building from memory and destroy a man with one eyebrow.
  { t0: T(85), t1: E(85), set: 'studio', cam: { p: [0, 5.6, 7], p2: [0, 5.4, 6], l: [0, 4.4, -3], fov: 40 },
    acts: { sofiaR: st({ x: 0, z: -3, y: 1.05, ry: 0, poses: [[0, 'sitWrite'], [T(85, .6), 'sitFold']], faces: [[0, 'smile'], [T(85, .6), 'smug']] }) },
    items: { sbook: { k: [[0, [0, 2.6, -1.7]]] }, pen: { k: [[0, hand('sofiaR', 'R', [0, -.3, .1])]] } },
    ov: [L('🏛️ ARCHITECTURE MAJOR — DRAWS BUILDINGS FROM MEMORY', T(85), T(85, .6), { size: 60 }), L('🤨 ...DESTROYS A MAN WITH ONE EYEBROW', T(85, .6), E(85))] },
  // 86 I have been hopelessly, quietly, embarrassingly in love with her ever since.
  { t0: T(86), t1: E(86), set: 'studio', cam: { p: [3, 5.4, 9], l: [3.4, 4.4, 2], fov: 38 },
    acts: { ethan: st({ x: 3.4, z: 2, ry: -.4, poses: [[0, 'lean']], faces: [[0, 'kiss']] }) },
    ov: [L('💘 HOPELESSLY. QUIETLY. EMBARRASSINGLY.', T(86), E(86), { size: 74 }), { k: 'hearts', who: 'ethan', t0: T(86), t1: E(86) }], sfx: [[T(86), 'heart']] },
  // 87 For two years I told myself the power was my secret advantage. 88 Turns out she had been watching every single pause, 89 waiting for me to notice her noticing.
  { t0: T(87), t1: E(89), set: 'dark', cam: { p: [0, 4.8, 12], p2: [0, 4.6, 10.4], l: [0, 3.8, 0], fov: 42 },
    acts: { ethan: st({ x: -1.6, z: 1, ry: .2, poses: [[0, 'cool'], [T(88), 'idle']], faces: [[0, 'smug'], [T(89), 'shock']] }), sofiaR: st({ x: 2.6, z: -2, ry: -.5, showAt: T(88), poses: [[0, 'cross'], [T(89), 'wave']], faces: [[0, 'smug'], [T(89), 'happy']] }) },
    items: { notebookR: { show: T(88), k: [[0, hand('sofiaR', 'R', [0, -.3, .2])]] } },
    ov: [L('🤫 2 YEARS — MY "SECRET ADVANTAGE"', T(87), E(87)), L('👀 ...SHE WATCHED EVERY SINGLE PAUSE', T(88), E(88)), L('😏 WAITING FOR ME TO NOTICE HER NOTICING', T(89), E(89), { size: 70 })] },
  // 90 After the coffee incident, 91 I did what any mature twenty-year-old would do. 92 I panicked, 93 paid for two lattes, and ran away.
  { t0: T(90), t1: E(91), set: 'cafe', cam: { p: [1.6, 6, 0], p2: [1.6, 5.8, -1], l: [1.6, 4, -9], fov: 44 },
    acts: { ethan: st({ x: .4, z: -8.4, ry: .3, poses: [[0, 'idle'], [T(91), 'present']], faces: [[0, 'nervous'], [T(91), 'smug']] }), barista: st({ x: 2.6, z: -12.1, ry: 0 }) },
    items: { latte: { k: [[0, [.8, .25, -8.2], { r: [PI / 2, 0, .4] }]] } },
    ov: [L('☕ AFTER THE COFFEE INCIDENT...', T(90), E(90)), L('🧑 WHAT ANY MATURE 20-YEAR-OLD WOULD DO:', T(91), E(91), { size: 72 })] },
  { t0: T(92), t1: E(93), set: 'cafe', cam: { p: [1.6, 6, 1.6], l: [1.2, 4, -8], fov: 46 },
    acts: { ethan: st({ x: .4, z: -8.4, ry: .3, poses: [[0, 'grabFace'], [T(93), 'give'], [T(93, .5), 'run']], move: [[T(93, .5), E(93), { x: -6, z: -2, ry: -2.4 }]], faces: [[0, 'scream'], [T(93), 'nervous']] }), barista: st({ x: 2.6, z: -12.1, ry: 0, faces: [[0, 'deadpan']] }) },
    items: { latte: { k: [[0, [2, 2.95, -10.4]]] }, latte2: { k: [[0, [2.6, 2.95, -10.4]]] } },
    ov: [L('😱 I PANICKED', T(92), E(92), { stamp: 1 }), L('💸 PAID FOR TWO LATTES... AND RAN', T(93), E(93))], sfx: [[T(93), 'ding']] },
  // 94 But Sofia is not the kind of person you can outrun with cardio and denial.
  { t0: T(94), t1: E(94), set: 'quad', cam: { p: [0, 5.8, 18], p2: [0, 5.6, 16.4], l: [0, 4.2, 3], fov: 44 },
    acts: { ethan: st({ x: -2, z: -6, ry: 0, poses: [[0, 'run']], move: [[T(94), E(94), { z: 7 }]], faces: [[0, 'scream']] }), sofiaR: st({ x: 2, z: -8, ry: 0, poses: [[0, 'walk']], move: [[T(94), E(94), { z: 2 }]], faces: [[0, 'smug']] }) },
    items: { latte: { k: [[0, hand('ethan', 'R', [0, -.35, .2])]] }, latte2: { k: [[0, hand('ethan', 'L', [0, -.35, .2])]] } },
    ov: [L("🏃 CAN'T OUTRUN SOFIA — WITH CARDIO AND DENIAL", T(94), E(94), { size: 64 })] },
];
