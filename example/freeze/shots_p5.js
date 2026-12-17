// FREEZE — section 5 (128–157): the trays, intramural soccer goal, "ten seconds", Sofia's experiments
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN, FRZ } from './h.js';
const O = 128;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const DIN = { p: [0, 6.2, 20], p2: [0, 6, 18.8], l: [-1.4, 3.8, 7.6], fov: 42 };
const TR0 = [-3.2, 2.62, 6.5], TRS = [-1.1, 1.6, 7.6];
// soccer: goal mouth at x -26; Ethan near (-20.5, 0, 1)
const FC = { p: [-11, 6.2, 15], p2: [-12, 6, 14], l: [-21.5, 3.2, 1], fov: 46 };
const TEAM = { teamA: st({ x: -14, z: -4, ry: -1.2, poses: [[0, 'run']] }), teamA2: st({ x: -13, z: 9, ry: -1.6, poses: [[0, 'cheer']] }), teamB: st({ x: -24.4, z: -1.2, ry: PI / 2, poses: [[0, 'reach']] }), teamB2: st({ x: -15, z: -6.5, ry: -PI / 2, poses: [[0, 'run']] }) };
const ROW = (x, z, o = {}) => st({ x, z: z + .45, ry: PI, y: 1.1, poses: [[0, 'sitWrite']], ...o });
const FRONT = { p: [2.6, 7, -7.4], p2: [2.6, 6.8, -6.8], l: [2.6, 3.4, 2], fov: 48 };
export const SHOTS = [
  // 128 a stack of trays started sliding off a cart. 129 I froze time, restacked them, and walked away whistling.
  { t0: T(128), t1: E(128), set: 'dining', cam: DIN,
    acts: { ethan: st({ x: .6, z: 10, ry: -.9, poses: [[0, 'walk'], [T(128, .6), 'startled']], move: [[T(128), T(128, .6), { x: -.2, z: 9.4 }]], faces: [[0, 'smile'], [T(128, .6), 'shock']] }) },
    items: { trays: { k: [[0, TR0], [T(128, .3), TR0], [E(128), [-1.6, 2.4, 6.9], { r: [0, 0, -.5], lin: 1 }]] } },
    ov: [L('🍽️ A STACK OF TRAYS — SLIDING OFF!', T(128), E(128))], sfx: [[T(128, .3), 'scrape']] },
  { t0: T(129), t1: E(129), set: 'dining', cam: DIN,
    acts: { ethan: st({ x: -.2, z: 9.4, ry: -.9, poses: [[0, 'reach'], [T(129, .45), 'walk'], [T(129, .6), 'whistle']], move: [[T(129, .45), E(129), { x: 4, z: 11, ry: 1.2 }]], faces: [[0, 'determined'], [T(129, .45), 'smug']] }) },
    items: { trays: { k: [[0, [-1.6, 2.4, 6.9], { r: [0, 0, -.5] }], [T(129, .35), TR0]] } },
    ov: [...FRZ(T(129), T(129, .45)), L('⏸️ FROZE TIME... RESTACKED THEM', T(129), T(129, .45)), L('😙🎶 ...AND WALKED AWAY WHISTLING', T(129, .45), E(129))], sfx: [[T(129, .6), 'whistle']] },
  // 130 Sofia appeared beside me and whispered, "Nice save. 131 The top tray is upside down, though." 132 She was right. 133 It was.
  { t0: T(130), t1: E(131), set: 'dining', cam: { p: [3.4, 5.6, 19.4], l: [3.4, 4.2, 11], fov: 38 },
    acts: { ethan: st({ x: 4.6, z: 11, ry: -.4, poses: [[0, 'idle']], faces: [[0, 'smug'], [T(130, .4), 'shock']] }), sofiaR: st({ x: 2.2, z: 11.2, ry: .5, poses: [[0, 'whisper'], [T(131), 'point']], faces: [[0, 'smug']], talk: [[T(130, .3), E(131)]] }) },
    ov: [B('sofiaR', 'Nice save. 😏', T(130, .3), E(130)), B('sofiaR', 'The top tray is upside down, though.', T(131), E(131))] },
  { t0: T(132), t1: E(133), set: 'dining', cam: { p: [-2.2, 4.4, 10.6], l: [-3.2, 2.8, 6.5], fov: 38 },
    acts: {},
    items: { trays: { k: [[0, TR0]] } },
    ov: [L('😩 SHE WAS RIGHT.', T(132), E(132)), L('🔴 IT WAS. (UPSIDE DOWN)', T(133), E(133)), { k: 'ring', pt: [-3.2, 3.6, 6.5], r: 160, t0: T(133), t1: E(133) }] },
  // 134 My favorite disaster happened at intramural soccer. 135 I am not athletic. 136 I am "enthusiastic" at best, 137 which is code for "please do not pass to me."
  { t0: T(134), t1: E(137), set: 'field', cam: { p: [-6, 7, 22], p2: [-8, 6.6, 20], l: [-16, 3.2, 0], fov: 48 },
    acts: { ethan: st({ x: -20.5, z: 1, ry: .7, poses: [[0, 'cheer'], [T(135), 'stumble'], [T(136), 'wave'], [T(137), 'nervous']], faces: [[0, 'happy'], [T(135), 'nervous'], [T(136), 'happy'], [T(137), 'worried']] }), ...TEAM },
    items: { ball: { k: [[0, [-8, .45, 4]]] } },
    ov: [L('⚽ INTRAMURAL SOCCER', T(134), E(134)), L('🙅 I AM NOT ATHLETIC', T(135), E(135)), L('🙌 "ENTHUSIASTIC" AT BEST', T(136), E(136)), L('🙏 = "PLEASE DO NOT PASS TO ME"', T(137), E(137))] },
  // 138 But in the last minute, 139 the ball came straight at my face, and instinct kicked in. 140 I paused, 141 ducked, repositioned my foot,
  { t0: T(138), t1: E(139), set: 'field', cam: FC,
    acts: { ethan: st({ x: -20.5, z: 1, ry: PI / 2, poses: [[0, 'idle'], [T(139), 'startled']], faces: [[0, 'smile'], [T(139), 'scream']] }), ...TEAM },
    items: { ball: { k: [[0, [-8, .45, 2]], [T(139), [-9, 1.6, 1.4]], [E(139), [-18.2, 4.9, 1.1], { lin: 1 }]] } },
    ov: [L('⏱️ THE LAST MINUTE...', T(138), E(138)), L('😱 THE BALL — STRAIGHT AT MY FACE', T(139), E(139))], sfx: [[T(139), 'kick']] },
  { t0: T(140), t1: E(141), set: 'field', cam: FC,
    acts: { ethan: st({ x: -20.5, z: 1, ry: PI / 2, poses: [[0, 'startled'], [T(141), 'kneel'], [T(141, .5), 'kick']], faces: [[0, 'scream'], [T(141), 'determined']] }), ...Object.fromEntries(Object.entries(TEAM).map(([k, v]) => [k, { ...v, freezeAt: 0 }])) },
    items: { ball: { k: [[0, [-18.2, 4.9, 1.1]]] } },
    ov: [...FRZ(T(140), E(141)), L('⏸️ I PAUSED', T(140), E(140)), L('🦵 DUCKED... REPOSITIONED MY FOOT', T(141), E(141))], sfx: [[T(140), 'sting']] },
  // 142 and when time resumed, the ball bounced off my shoe into the goal. 143 My team went insane.
  { t0: T(142), t1: E(143), set: 'field', cam: FC,
    acts: { ethan: st({ x: -20.5, z: 1, ry: PI / 2, poses: [[0, 'kick'], [T(143), 'cheer']], faces: [[0, 'shock'], [T(143), 'happy']] }), teamA: st({ x: -16, z: -3, ry: -1.2, poses: [[0, 'cheer']] }), teamA2: st({ x: -15, z: 5, ry: -1.6, poses: [[0, 'cheer']] }), teamB: st({ x: -24.4, z: -1.2, ry: PI / 2, poses: [[0, 'dive']] }) },
    items: { ball: { k: [[0, [-18.2, 4.9, 1.1]], [T(142, .4), [-20, 1, 1.3], { lin: 1 }], [E(142), [-27.4, 1.6, .6], { arc: 1 }]] } },
    ov: [L('▶️ ...THE BALL BOUNCED OFF MY SHOE...', T(142), T(142, .6)), L('⚽🥅 GOAL!!!', T(142, .6), E(142), { stamp: 1, color: GOLD }), L('🎉 MY TEAM WENT INSANE', T(143), E(143))], sfx: [[T(142, .4), 'kick'], [T(142, .7), 'crowd']] },
  // 144 Caleb, 145 my best friend, 146 tackled me like I had won the World Cup.
  { t0: T(144), t1: E(146), set: 'field', cam: { p: [-14, 5.6, 10], l: [-20, 3.6, 1], fov: 42 },
    acts: { caleb: st({ x: -14, z: 3, ry: -2, poses: [[0, 'run'], [T(146), 'hug']], move: [[T(144), T(146), { x: -19.4, z: 1.4 }]], faces: [[0, 'happy']] }), ethan: st({ x: -20.5, z: 1, ry: 1, poses: [[0, 'cheer'], [T(146), 'hug']], faces: [[0, 'happy'], [T(146), 'shock']] }) },
    ov: [L('👦🏾 CALEB —', T(144), E(144)), L('🤝 MY BEST FRIEND', T(145), E(145)), L('🏆 TACKLED ME LIKE I WON THE WORLD CUP', T(146), E(146), { size: 72 })], sfx: [[T(146), 'thump']] },
  // 147 Sofia, watching from the sideline, 148 just folded her arms and mouthed two words at me: "Ten seconds." 149 She had counted. 150 She always counted.
  { t0: T(147), t1: E(150), set: 'field', cam: { p: [-8, 5.4, 6], p2: [-8.4, 5.2, 7], l: [-8, 4.2, 15], fov: 40 },
    acts: { sofiaR: st({ x: -8, z: 15, ry: PI, poses: [[0, 'idle'], [T(148), 'cross']], faces: [[0, 'smile'], [T(148), 'smug']], talk: [[T(148, .4), E(148)]] }), lily: st({ x: -12, z: 16, ry: PI, poses: [[0, 'cheer']] }), jake: st({ x: -4, z: 16, ry: PI, poses: [[0, 'clap']] }) },
    ov: [L('👀 SOFIA — WATCHING FROM THE SIDELINE', T(147), E(147)), B('sofiaR', '"TEN. SECONDS." 🤫', T(148, .4), E(148)), L('🔢 SHE HAD COUNTED.', T(149), E(149)), L('SHE ALWAYS COUNTED.', T(150), E(150), { stamp: 1 })] },
  // 151 Sofia also ran her own experiments, 152 which I did not appreciate until later. 153 She started dropping pencils at random moments just to watch my reflexes. 154 She timed how long I stared at falling objects.
  { t0: T(151), t1: E(152), set: 'lib', cam: { p: [-3.4, 6.6, -2.2], l: [5.5, 3.6, -6.5], fov: 44 },
    acts: { sofiaR: st({ x: 5.5, z: -8.5, y: 1.1, ry: 0, poses: [[0, 'sitWrite']], faces: [[0, 'smug']] }) },
    items: { notebookR: { k: [[0, [5.5, 2.6, -7.2], { r: [-PI / 2, 0, 0] }]] }, pen: { k: [[0, hand('sofiaR', 'R', [0, -.3, .1])]] } },
    ov: [L('🧪 SOFIA RAN HER OWN EXPERIMENTS', T(151), E(151)), L('😅 ...I DIDN\'T APPRECIATE IT UNTIL LATER', T(152), E(152))] },
  { t0: T(153), t1: E(154), set: 'quad', cam: { p: [-10, 5.4, 13], p2: [-10, 5.2, 12], l: [-10, 3.8, 3.5], fov: 40 },
    acts: { ethan: st({ x: -11, z: 3.5, y: 1.1, ry: .2, poses: [[0, 'sitHold'], [T(153, .3), 'sitShiver']], faces: [[0, 'smile'], [T(153, .3), 'shock'], [T(154), 'deadpan']] }), sofiaR: st({ x: -9, z: 3.5, y: 1.1, ry: -.3, poses: [[0, 'sitPresent'], [T(154), 'sitHold']], faces: [[0, 'smug']] }) },
    items: { pencil: { k: [[0, hand('sofiaR', 'R', [0, -.3, .2])], [T(153, .25), hand('sofiaR', 'R', [0, -.3, .2])], [T(153, .6), [-8.8, .1, 4.4], { r: [1.4, 0, 0], lin: 1 }]] }, stopwatch: { show: T(154), k: [[0, hand('sofiaR', 'L', [0, -.3, .25])]] } },
    ov: [L('✏️⬇️ DROPPING PENCILS — TO WATCH MY REFLEXES', T(153), E(153), { size: 66 }), L('⏱️ TIMING HOW LONG I STARE AT FALLING THINGS', T(154), E(154), { size: 62 })], sfx: [[T(154), 'tick']] },
  // 155 Once she whispered, "Pause," in the middle of a lecture just to see if I would flinch. 156 I flinched so hard I knocked my notebook off the desk, 157 and she had to cover her laugh with a cough.
  { t0: T(155), t1: E(157), set: 'lecture', board: 'thermo', cam: FRONT,
    acts: { ethan: ROW(0, 0, { poses: [[0, 'sitWrite'], [T(156), 'sitShiver']], faces: [[0, 'smile'], [T(156), 'scream']] }), sofiaR: ROW(5, 0, { ry: PI - .5, poses: [[0, 'sitWhisper'], [T(157), 'sitCover']], faces: [[0, 'smug'], [T(157), 'laugh']], talk: [[T(155, .4), T(155, .7)]] }), lily: ROW(-5, 0), jake: ROW(0, 3.5), ava: ROW(5, 3.5), prof: st({ x: -3, z: -7, ry: .3, poses: [[0, 'point']] }) },
    items: { notebookR: { k: [[0, [0, 2.55, -.5], { r: [-PI / 2, 0, 0] }], [T(156, .2), [0, 2.55, -.5], { r: [-PI / 2, 0, 0] }], [T(156, .6), [1, .1, -1], { r: [-PI / 2, 0, 1.2], arc: .5 }]] } },
    ov: [B('sofiaR', '...pause. 🤫', T(155, .4), E(155)), L('😱 I FLINCHED SO HARD...', T(156), T(156, .5)), L('📓 ...MY NOTEBOOK FLEW OFF THE DESK', T(156, .5), E(156)), L('🤭 SHE COVERED HER LAUGH WITH A COUGH', T(157), E(157))], sfx: [[T(156, .6), 'thump']] },
];
