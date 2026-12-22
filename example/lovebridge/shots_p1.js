// BRIDGE — section 1 (0–30) v2: more movement, captions only
import { C, PDUR } from './chunks.js';
import { st, hand } from './h.js';
import { PI, DI, BRW, BRL, FOOT, END, ENDW, BEAST, TALK, MEGA, busy } from './bh.js';
const O = 0;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const BST = (o = {}) => st({ x: 14.2, z: -1.4, ry: -.5, poses: [[0, 'idle']], faces: [[0, 'happy']], ...o });
export const SHOTS = [
  // 0 I freeze. 1 I close my eyes.
  { t0: 0, t1: E(1), set: 'bridge', cam: { p: [5.6, 5.2, 11], p2: [6.4, 4.6, 9], l: [7, 2.8, 0], fov: 40, shake: [0, .45] },
    acts: { dino: DI({ x: 5.6, ry: 1.3, poses: [[0, 'walk'], [T(0, .25), 'startled'], [T(0, .6), 'nervous'], [T(1), 'coverFace'], [T(1, .6), 'nervous']], move: [[0, T(0, .25), { x: 7, ry: .8 }]], faces: [[0, 'shock'], [T(1), 'sleep']] }) },
    sfx: [[T(0, .22), 'crack']] },
  // 2 I wait to fall, 3 but I don't. 4 I open one eye.
  { t0: T(2), t1: E(4), set: 'bridge', cam: { p: [-4, 10, 24], p2: [2, 7, 17], l: [3, -1, -1], l2: [6, 1.4, 0], fov: 46 },
    acts: { dino: DI({ poses: [[0, 'coverFace'], [T(2, .5), 'nervous'], [T(3), 'stepBack'], [T(3, .5), 'nervous'], [T(4), 'lookDown'], [T(4, .6), 'grabFace']], faces: [[0, 'sleep'], [T(3), 'worried'], [T(4), 'shock']], move: [[T(3), T(3, .5), { x: 6.8, ry: .4 }]] }) } },
  // 5 The glass beneath my foot is cracked like a spiderweb, 6 but it's holding.
  { t0: T(5), t1: E(6), set: 'bridge', cam: { p: [11.6, 10, 12], p2: [10.6, 8.6, 10.6], l: [7, .8, 0], fov: 40 }, crackAt: T(5, .1),
    acts: { dino: DI({ x: 6.8, ry: .5, poses: [[0, 'lookDown'], [T(5, .45), 'grabFace'], [T(6), 'nervous'], [T(6, .5), 'thumbs']], faces: [[0, 'scream'], [T(6), 'worried'], [T(6, .5), 'nervous']], move: [[T(5, .4), T(5, .7), { x: 6.4 }]] }) },
    sfx: [[T(5, .1), 'crack']] },
  // 7 MrBeast screams into the megaphone. 8 "The scare panel! 9 It's cracked on purpose.
  { t0: T(7), t1: E(9), set: 'bridge', cam: { p: [17, 5.6, 13], p2: [15.6, 5.2, 11.4], l: [14.6, 3.6, -1.2], fov: 40 },
    acts: { beast: BST({ x: 17, z: -3, ry: -1.2, poses: [[0, 'run'], [T(7, .55), 'yell'], [T(8, .5), 'point'], [T(9), 'yell'], [T(9, .5), 'laughHold']], move: [[0, T(7, .55), { x: 14.6, z: -1, ry: -.4 }]], talk: [[T(8), E(9)]], faces: [[0, 'happy'], [T(8), 'laugh']] }) },
    items: MEGA() },
  // 10 It's solid, 11 just scary!"
  { t0: T(10), t1: E(11), set: 'bridge', cam: { p: [3, 5.6, 14], p2: [4.6, 5.2, 12], l: [7.5, 2.4, 0], fov: 42 }, crackAt: 0,
    acts: { dino: DI({ x: 6.4, ry: .9, poses: [[0, 'lookDown'], [T(10, .4), 'shrug'], [T(11), 'grabFace'], [T(11, .5), 'stepBack']], faces: [[0, 'worried'], [T(10, .4), 'annoyed'], [T(11), 'shock']], move: [[T(11, .5), E(11), { x: 7.6 }]] }), beast: BST({ x: 14.6, z: -1, ry: -1, poses: busy(T(10), E(11), ['yell', 'laughHold', 'point'], .55), talk: [[T(10), E(11)]], faces: [[0, 'laugh']] }) },
    items: MEGA() },
  // 12 The crowd loves it. 13 They go absolutely crazy.
  { t0: T(12), t1: E(13), set: 'bridge', cam: { p: [10, 8.6, 22], p2: [13, 7.6, 18], l: [16, 2.6, -6], fov: 44 }, crowdJump: [T(12), E(13)],
    acts: { beast: BST({ x: 14.6, z: -1, ry: -.3, poses: busy(T(12), E(13), ['cheer', 'clap', 'dance', 'cheer'], .55), faces: [[0, 'laugh']] }), dino: DI({ x: 7.6, ry: 1.2, poses: [[0, 'nervous'], [T(13), 'shrug']], faces: [[0, 'annoyed']] }) },
    items: MEGA() },
  // 14 I run the last two steps and fall face-first onto solid ground.
  { t0: T(14), t1: E(14), set: 'bridge', cam: { p: [7, 6, 16], p2: [10.6, 5.4, 14.6], l: [9, 1.8, 0], l2: [12.4, 1.2, 0], fov: 42 },
    acts: { dino: DI({ x: 7.6, ry: PI / 2, poses: [[0, 'run'], [T(14, .62), 'dive'], [T(14, .8), 'faceDown']], move: [[0, T(14, .62), { x: 10.6 }], [T(14, .62), T(14, .8), { x: 12.6, y: .45 }]], faces: [[0, 'scream'], [T(14, .8), 'shock']] }) },
    sfx: [[T(14, .05), 'runSteps'], [T(14, .8), 'thud']] },
  // 15 I kiss the ground. 16 Then I kiss it again.
  { t0: T(15), t1: E(16), set: 'bridge', cam: { p: [15.6, 5.4, 12.6], p2: [14.6, 4.4, 10.4], l: [12.6, 1.2, 0], fov: 40 },
    acts: { dino: st({ x: 12.6, z: .2, ry: .6, poses: [[0, 'kneel'], [T(15, .3), 'faceDown'], [T(15, .75), 'kneel'], [T(16, .3), 'faceDown'], [T(16, .8), 'cheer']], y: 0, move: [[T(15, .3), T(15, .35), { y: .45 }], [T(15, .7), T(15, .75), { y: 0 }], [T(16, .3), T(16, .35), { y: .45 }], [T(16, .75), T(16, .8), { y: 0 }]], faces: [[0, 'happy'], [T(15, .3), 'kiss'], [T(15, .75), 'happy'], [T(16, .3), 'kiss'], [T(16, .8), 'laugh']] }) },
    ov: [{ k: 'hearts', who: 'dino', t0: T(15, .35) }, { k: 'hearts', who: 'dino', t0: T(16, .35) }] },
  // 17 Lily walks around the bridge toward me. 18 She's not looking at me.
  { t0: T(17), t1: E(18), set: 'bridge', cam: { p: [20, 7.6, 20], p2: [18, 6.4, 16.4], l: [15.6, 2.4, 1], fov: 44 },
    acts: { dino: st({ x: 12.6, z: .4, ry: .5, poses: [[0, 'kneel'], [T(17, .5), 'idle'], [T(18), 'wave'], [T(18, .6), 'shrug']], faces: [[0, 'happy'], [T(18), 'smile'], [T(18, .6), 'worried']], move: [[T(17, .5), T(18), { x: 13.2, z: .8, ry: .9 }]] }), lilyD: st({ x: 22, z: 4, ry: -1.6, poses: [[0, 'walk'], [T(18, .3), 'cross']], move: [[0, T(18, .3), { x: 17.4, z: 1.4, ry: -1.3 }], [T(18, .3), E(18), { ry: .4 }]], faces: [[0, 'deadpan'], [T(18), 'annoyed']] }) },
    sfx: [[T(17, .1), 'walkGrass']] },
  // 19 "Lily, 20 what were you sorry for?" 21 "Nothing."
  { t0: T(19), t1: E(21), set: 'bridge', cam: { p: [14, 5.8, 16], p2: [15, 5.4, 14.4], l: [15.6, 3, 1], fov: 40 },
    acts: { dino: st({ x: 13.2, z: .8, ry: .9, poses: [[0, 'walk'], [T(19, .5), 'point'], [T(20), 'shrug'], [T(20, .5), 'armsOpen'], [T(21), 'idle']], move: [[0, T(19, .5), { x: 14, ry: 1.1 }]], faces: [[0, 'worried'], [T(20), 'nervous'], [T(21), 'shock']], talk: [[T(19), E(20)]] }), lilyD: st({ x: 17.4, z: 1.4, ry: .4, poses: [[0, 'cross'], [T(20, .5), 'idle'], [T(21), 'headshake'], [T(21, .6), 'cross']], move: [[T(20, .5), T(21), { ry: -.6 }]], faces: [[0, 'annoyed'], [T(21), 'deadpan']], talk: [[T(21), E(21)]] }) } },
  // 22 "You said, 'I'm sorry,' 23 and then I almost died!"
  { t0: T(22), t1: E(23), set: 'bridge', cam: { p: [16.4, 5.4, 12.4], p2: [15.8, 5.2, 11.4], l: [14.4, 3.2, .8], fov: 38 },
    acts: { dino: st({ x: 14, z: .8, ry: 1.1, poses: [[0, 'point'], [T(22, .5), 'armsOpen'], [T(23), 'flail'], [T(23, .6), 'grabFace']], faces: [[0, 'annoyed'], [T(23), 'scream']], talk: [[T(22), E(23)]], move: [[T(23), E(23), { x: 14.4, ry: .7 }]] }), lilyD: st({ x: 17.4, z: 1.4, ry: -.6, poses: [[0, 'cross'], [T(23), 'stepBack'], [T(23, .5), 'cross']], faces: [[0, 'deadpan'], [T(23), 'annoyed']] }) } },
  // 24 "You didn't almost die. 25 There's a net." 26 "I didn't know there was a net!" 27 "Then I'm sorry for that."
  { t0: T(24), t1: E(24), set: 'bridge', cam: { p: [18.4, 5.4, 12.4], p2: [17.8, 5.2, 11.4], l: [17.2, 3.4, 1.4], fov: 36 },
    acts: { lilyD: st({ x: 17.4, z: 1.4, ry: -.4, poses: [[0, 'cross'], [T(24, .4), 'headshake'], [T(24, .8), 'cross']], faces: [[0, 'deadpan']], talk: [[T(24), E(24)]] }), dino: st({ x: 14.4, z: .8, ry: .9, poses: [[0, 'grabFace']], faces: [[0, 'shock']] }) } },
  { t0: T(25), t1: E(25), set: 'bridge', cam: { p: [6, 2, 12], p2: [4, -1, 10], l: [0, -6.6, 0], fov: 46 },
    acts: { lilyD: st({ x: 17.4, z: 1.4, ry: -.4, poses: [[0, 'point']], faces: [[0, 'smug']], talk: [[T(25), E(25)]] }) },
    ov: [{ k: 'ring', pt: [-1, -7, 0], r: 200, t0: T(25, .2), t1: E(25), keep: 1 }] },
  { t0: T(26), t1: E(27), set: 'bridge', cam: { p: [16, 5.8, 15.6], p2: [16, 5.5, 14.2], l: [16, 3, 1], fov: 40 },
    acts: { dino: st({ x: 14.4, z: .8, ry: .9, poses: [[0, 'flail'], [T(26, .5), 'armsOpen'], [T(27), 'shrug'], [T(27, .5), 'idle']], faces: [[0, 'scream'], [T(27), 'deadpan']], talk: [[T(26), E(26)]], move: [[0, T(26, .5), { x: 14.8 }]] }), lilyD: st({ x: 17.4, z: 1.4, ry: -.6, poses: [[0, 'cross'], [T(27), 'shrug'], [T(27, .6), 'smug']], faces: [[0, 'deadpan'], [T(27), 'smug']], talk: [[T(27), E(27)]] }) } },
  // 28 And she walks away. 29 Great. 30 Very helpful.
  { t0: T(28), t1: PDUR, set: 'bridge', cam: { p: [15, 6, 17], p2: [14.4, 5.4, 14.6], l: [15, 2.6, -.4], l2: [14.4, 3, .4], fov: 42 },
    acts: { dino: st({ x: 14.8, z: .8, ry: .9, poses: [[0, 'idle'], [T(28, .5), 'point'], [T(29), 'thumbs'], [T(30), 'coverFace'], [T(30, .6), 'shrug']], move: [[T(28), T(28, .6), { ry: 1.6 }], [T(29), T(29, .3), { ry: .3 }]], faces: [[0, 'shock'], [T(29), 'deadpan'], [T(30), 'annoyed']], talk: [[T(29), PDUR]] }), lilyD: st({ x: 17.4, z: 1.4, ry: 2.4, poses: [[0, 'walk']], move: [[T(28), PDUR, { x: 23, z: -3 }]], faces: [[0, 'deadpan']] }) },
    sfx: [[T(28, .1), 'walkGrass']] },
];
