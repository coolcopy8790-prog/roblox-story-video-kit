// BRIDGE — section 2 (31–71) v2: more movement, captions only
import { C, PDUR } from './chunks.js';
import { st, hand } from './h.js';
import { PI, BRW, END, BEAST, ROCK, MEGA, busy } from './bh.js';
const O = 31;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const LL = (o = {}) => st({ x: 19, z: 2.6, y: 1.1, ry: -.4, poses: [[0, 'sit']], faces: [[0, 'smile']], ...o });
const CHIPS = { chips: { k: [[0, hand('lloyd', 'L', [0, -.35, .2])]] } };
const LINE = { dino: 17.6, lilyD: 19.3, benson: 21.8, jess: 23.5, maxT: 26, miaT: 27.7, kaiT: 30.2, roseT: 31.9, lloyd: 34.4 };
const lineup = (o = {}) => Object.fromEntries(Object.entries(LINE).map(([n, x], i) => [n, st({ x, z: 2.6, ry: -.15, poses: [[0, 'idle']], faces: [[0, 'smile']], ...(o[n] || {}) })]));
const LCAM = { p: [24.6, 8.6, 26], p2: [24.6, 7.8, 23.4], l: [24.6, 2.8, -1], fov: 44 };
const HOUSE = { p: [0, 8.4, 19], p2: [0, 7, 15.6], l: [0, 2.8, -3], fov: 46 };
export const SHOTS = [
  // 31 one more guy sitting on a rock on the cliff, eating chips.
  { t0: 0, t1: E(31), set: 'bridge', cam: { p: [24, 7, 20], p2: [21, 5.8, 15.6], l: [19, 2.6, 2.4], fov: 40 },
    acts: { lloyd: LL({ poses: busy(0, E(31), ['sitEatFork', 'sit', 'sitEatFork', 'sitLaugh'], .55), faces: [[0, 'chomp'], [T(31, .5), 'happy'], [T(31, .7), 'chomp']] }) },
    items: CHIPS, sfx: [[T(31, .55), 'crinkle']] },
  // 32 "Lloyd? 33 Lloyd? 34 What are you doing here?"
  { t0: T(32), t1: E(34), set: 'bridge', cam: { p: [16.4, 6.2, 16], p2: [17.2, 5.8, 14.4], l: [17.6, 2.6, 2.6], fov: 42 },
    acts: { dino: st({ x: 12.6, z: 5, ry: 1.4, poses: [[0, 'run'], [T(33), 'point'], [T(33, .6), 'startled'], [T(34), 'armsOpen'], [T(34, .5), 'shrug']], move: [[0, T(33), { x: 15.2, z: 3.4, ry: 1.0 }]], talk: [[T(32), E(34)]], faces: [[0, 'shock'], [T(34), 'worried']] }), lloyd: LL({ poses: [[0, 'sitEatFork'], [T(33, .4), 'sit'], [T(34), 'sitTalk'], [T(34, .5), 'sitEatFork']], move: [[T(33), E(33), { ry: -1 }]], faces: [[0, 'chomp'], [T(33, .4), 'happy']] }) },
    items: CHIPS, sfx: [[T(32), 'walkGrass']] },
  // 35 "I put my name in the Love Box, too." 36 "Whose name?" 37 "Mine." 38 "Your name?"
  { t0: T(35), t1: E(38), set: 'bridge', cam: { p: [18.6, 5.8, 15], p2: [18, 5.5, 13.4], l: [17.6, 2.8, 2.6], fov: 40 },
    acts: { dino: st({ x: 15.2, z: 3.4, ry: 1.0, poses: [[0, 'idle'], [T(36), 'thinkHand'], [T(37), 'idle'], [T(38), 'startled'], [T(38, .5), 'grabFace']], talk: [[T(36), E(36)], [T(38), E(38)]], faces: [[0, 'deadpan'], [T(36), 'worried'], [T(38), 'shock']] }), lloyd: LL({ ry: -1, poses: [[0, 'sitPresent'], [T(35, .5), 'sitPoint'], [T(36), 'sit'], [T(37), 'sitPoint'], [T(37, .5), 'sitLaugh'], [T(38), 'sitTalk']], talk: [[T(35), E(35)], [T(37), E(37)]], faces: [[0, 'happy'], [T(37), 'smug']] }) },
    items: { ...CHIPS, lovebox: { show: T(35, .2), hide: T(36), k: [[T(35, .2), [18.4, 7, 3.4], { s: .2 }], [T(35, .4), [18.4, 4.8, 3.4], { s: 1 }]] } } },
  // 39 "I love myself, Dino. 40 Somebody has to." 41 So Lloyd is playing alone with himself.
  { t0: T(39), t1: E(41), set: 'bridge', cam: { p: [21.6, 5.6, 13], p2: [20.6, 5.2, 11.6], l: [18.4, 3, 2.4], fov: 40 },
    acts: { lloyd: LL({ ry: -.5, poses: [[0, 'sitHold'], [T(39, .6), 'sitPresent'], [T(40), 'sitPoint'], [T(40, .5), 'sitFold'], [T(41), 'sitLaugh']], talk: [[T(39), E(40)]], faces: [[0, 'kiss'], [T(40), 'smug'], [T(41), 'laugh']] }), dino: st({ x: 15.2, z: 3.4, ry: 1.0, poses: [[0, 'idle'], [T(40), 'shrug'], [T(41), 'coverFace']], faces: [[0, 'deadpan']] }) },
    items: CHIPS, ov: [{ k: 'hearts', who: 'lloyd', t0: T(39, .3) }] },
  // 42 He grabs the map and walks across the bridge. 43 "Easiest challenge of my life. 44 I trust me!"
  { t0: T(42), t1: E(44), set: 'bridge', cam: { p: [-2, 5.8, 14], p2: [5, 5.4, 13], l: [-3, 2.2, 0], l2: [6, 2.2, 0], fov: 42 },
    acts: { lloyd: st({ x: -8, z: 0, ry: 1.3, poses: [[0, 'paper'], [T(43), 'walk'], [T(44), 'thumbs'], [T(44, .5), 'walk']], move: [[T(42, .5), E(44), { x: 7.4 }]], talk: [[T(43), E(44)]], faces: [[0, 'happy'], [T(44), 'smug']] }) },
    items: { map: { k: [[0, hand('lloyd', 'R', [0, -.3, .2])]], hide: T(43) } }, crackAt: 0, sfx: [[T(42), 'page']] },
  // 45 MrBeast jumps onto a rock. 46 "Congratulations!
  { t0: T(45), t1: E(46), set: 'bridge', cam: { p: [16.4, 5.4, 13], p2: [15.4, 6.2, 11], l: [14.6, 3.6, -2.4], l2: [15, 4.8, -3], fov: 40 }, crowdJump: [T(46), E(46)],
    acts: { beast: st({ x: 12.4, z: 0, ry: 0, poses: [[0, 'run'], [T(45, .45), 'climb'], [T(45, .75), 'armsOpen'], [T(46), 'yell'], [T(46, .5), 'cheer']], move: [[0, T(45, .45), { x: 14.4, z: -2.4 }], [T(45, .45), T(45, .75), { x: 15, z: -3, y: 1.2 }]], talk: [[T(46), E(46)]], faces: [[0, 'happy'], [T(46), 'laugh']] }) },
    items: MEGA(), sfx: [[T(45, .74), 'land']] },
  // 47 five couples... 48 Kai and Rose, 49 and Lloyd and Lloyd!"
  { t0: T(47), t1: E(49), set: 'bridge', cam: { ...LCAM, p2: [22, 7, 20], l2: [28, 2.8, 1] },
    acts: { beast: st({ x: 15, z: -3, y: 1.2, ry: .3, poses: busy(T(47), E(49), ['yell', 'point', 'yell', 'armsOpen'], .6), talk: [[T(47), E(49)]], faces: [[0, 'laugh']] }),
      ...lineup({ dino: { poses: [[0, 'idle'], [T(47, .25), 'wave'], [T(47, .5), 'cheer'], [T(48), 'idle']], faces: [[0, 'happy']] }, lilyD: { poses: [[0, 'cross'], [T(47, .3), 'shrug'], [T(47, .5), 'cross']], faces: [[0, 'deadpan']] }, benson: { poses: [[0, 'cool'], [T(47, .5), 'cheer'], [T(47, .8), 'cool']], faces: [[0, 'smug']] }, jess: { poses: [[0, 'sad'], [T(47, .55), 'wave'], [T(47, .8), 'clap']], faces: [[0, 'sad'], [T(47, .55), 'happy']] }, maxT: { poses: [[0, 'idle'], [T(47, .78), 'thumbs'], [T(48), 'clap']] }, miaT: { poses: [[0, 'idle'], [T(47, .8), 'wave'], [T(48, .3), 'clap']] }, kaiT: { poses: [[0, 'idle'], [T(48), 'cheer'], [T(49), 'point']] }, roseT: { poses: [[0, 'idle'], [T(48), 'clap'], [T(49), 'shrug']] }, lloyd: { poses: [[0, 'idle'], [T(49), 'cheer'], [T(49, .5), 'dance']], faces: [[0, 'smile'], [T(49), 'laugh']] } }) },
    items: MEGA(), sfx: [[T(49, .35), 'banjo']] },
  // 50 "We did it, 51 buddy!" 52 Lloyd high-fives himself.
  { t0: T(50), t1: E(52), set: 'bridge', cam: { p: [34.6, 6, 16], p2: [34, 5.4, 13.4], l: [33.6, 3, 2.6], fov: 40 },
    acts: { lloyd: st({ x: 34.4, z: 2.6, ry: -.2, poses: [[0, 'cheer'], [T(50, .5), 'dance'], [T(51), 'point'], [T(52), 'clap'], [T(52, .5), 'thumbs'], [T(52, .8), 'cheer']], talk: [[T(50), E(51)]], faces: [[0, 'laugh'], [T(52), 'happy']] }), roseT: st({ x: 31.9, z: 2.6, ry: .5, poses: [[0, 'idle'], [T(51), 'lookUp'], [T(52, .5), 'shrug']], faces: [[0, 'smile'], [T(52, .5), 'deadpan']] }) },
    ov: [{ k: 'spark', who: 'lloyd', t0: T(52, .1) }], sfx: [[T(52, .12), 'slap']] },
  // 53 "And now, the real game begins. 54 One hundred days. 55 Every ten days, 56 a new location and a new challenge.
  { t0: T(53), t1: E(56), set: 'bridge', cam: { p: [17, 6.4, 13], p2: [15.4, 6.4, 10], l: [15, 5.2, -3], fov: 40 },
    acts: { beast: st({ x: 15, z: -3, y: 1.2, ry: 0, poses: [[0, 'yell'], [T(53, .5), 'armsOpen'], [T(54), 'holdUp'], [T(54, .6), 'point'], [T(55), 'yell'], [T(55, .5), 'point'], [T(56), 'armsOpen'], [T(56, .5), 'cheer']], move: [[T(55), E(56), { ry: .4 }]], talk: [[T(53), E(56)]], faces: [[0, 'determined'], [T(54), 'smug'], [T(56), 'happy']] }) },
    items: MEGA() },
  // 57 The last couple standing on Day 100 wins $1 million!"
  { t0: T(57), t1: E(57), set: 'bridge', cam: LCAM,
    acts: { beast: st({ x: 15, z: -3, y: 1.2, ry: .3, poses: [[0, 'yell'], [T(57, .6), 'cheer']], talk: [[T(57), E(57)]], faces: [[0, 'laugh']] }), ...lineup({ dino: { poses: [[0, 'idle'], [T(57, .65), 'startled'], [T(57, .85), 'cheer']], faces: [[0, 'smile'], [T(57, .65), 'shock']] }, benson: { poses: [[0, 'cool'], [T(57, .65), 'grabFace']], faces: [[0, 'smug'], [T(57, .65), 'shock']] }, jess: { poses: [[0, 'idle'], [T(57, .65), 'cheer']], faces: [[0, 'smile'], [T(57, .65), 'scream']] }, kaiT: { poses: [[0, 'idle'], [T(57, .7), 'startled']], faces: [[0, 'smile'], [T(57, .7), 'shock']] }, lloyd: { poses: [[0, 'idle'], [T(57, .7), 'dance']] } }) },
    items: MEGA(), sfx: [[T(57, .66), 'coin']] },
  // 58 Fireworks explode over the mountains. 59 Everyone screams.
  { t0: T(58), t1: E(59), set: 'bridge', cam: { p: [25, 6, 26], p2: [25, 7.4, 22], l: [23, 9, -20], l2: [24, 4, -4], fov: 50 }, crowdJump: [T(59), E(59)],
    acts: lineup({ dino: { poses: [[0, 'lookUp'], [T(59), 'cheer']], faces: [[0, 'shock'], [T(59), 'scream']] }, lilyD: { poses: [[0, 'lookUp'], [T(59), 'clap']], faces: [[0, 'shock']] }, benson: { poses: busy(T(58), E(59), ['cheer', 'dance'], .5), faces: [[0, 'scream']] }, maxT: { poses: [[0, 'lookUp'], [T(59), 'cheer']], faces: [[0, 'scream']] }, kaiT: { poses: busy(T(58), E(59), ['cheer', 'clap'], .45), faces: [[0, 'scream']] }, roseT: { poses: [[0, 'lookUp'], [T(59), 'cheer']], faces: [[0, 'scream']] }, lloyd: { poses: busy(T(58), E(59), ['dance', 'cheer'], .5), faces: [[0, 'laugh']] }, miaT: { poses: [[0, 'cheer']], faces: [[0, 'scream']] }, jess: { hide: true } }),
    ov: [{ k: 'fireworks', t0: T(58), t1: E(59), n: 6 }], sfx: [[T(58, .2), 'boom'], [T(58, .65), 'boom'], [T(59, .3), 'boom']] },
  // 60 Even Jess stops crying in the net to scream. 61 "$1 million!"
  { t0: T(60), t1: E(61), set: 'bridge', cam: { p: [-2.6, -.6, 11], p2: [-2.8, -1.6, 9], l: [-3, -5.4, 0], fov: 44 },
    acts: { jess: st({ x: -3, z: 0, y: -5.25, ry: .2, poses: [[0, 'sitGround'], [T(60, .3), 'sitGroundLaugh'], [T(60, .55), 'sitGroundRaise'], [T(61), 'sitGroundRaise']], faces: [[0, 'sad'], [T(60, .55), 'scream']], talk: [[T(61), E(61)]] }) },
    ov: [{ k: 'fireworks', t0: T(60), t1: E(61), n: 3 }] },
  // 62 I look at Lily. 63 Lily looks at me,
  { t0: T(62), t1: E(63), set: 'bridge', cam: { p: [17.6, 5.6, 15], p2: [17.6, 5.2, 12.6], l: [17.6, 3.2, 2.6], fov: 40 },
    acts: { dino: st({ x: 16.3, z: 2.6, ry: -.1, poses: [[0, 'cheer'], [T(62, .5), 'idle']], move: [[T(62), T(62, .5), { ry: 1.1 }]], faces: [[0, 'happy'], [T(62, .5), 'smile']] }), lilyD: st({ x: 18.9, z: 2.6, ry: .1, poses: [[0, 'clap'], [T(63), 'idle']], move: [[T(63), T(63, .5), { ry: -1.1 }]], faces: [[0, 'happy'], [T(63), 'worried']] }) },
    ov: [{ k: 'fireworks', t0: T(62), t1: E(63), n: 3 }] },
  // 64 for one second, 65 she almost smiles. 66 Then she remembers she hates me.
  { t0: T(64), t1: E(66), set: 'bridge', cam: { p: [18.4, 5.4, 13.6], p2: [18.4, 5, 11.4], l: [18.4, 3.4, 2.6], fov: 36 },
    acts: { lilyD: st({ x: 18.9, z: 2.6, ry: -1.1, poses: [[0, 'idle'], [T(65), 'nervous'], [T(66), 'cross'], [T(66, .5), 'walk']], move: [[T(66), T(66, .3), { ry: .4 }], [T(66, .5), E(66), { x: 21, z: 1 }]], faces: [[0, 'worried'], [T(65), 'smile'], [T(66), 'annoyed']] }), dino: st({ x: 16.3, z: 2.6, ry: 1.1, poses: [[0, 'idle'], [T(65), 'smile'], [T(66), 'shrug'], [T(66, .5), 'sad']], faces: [[0, 'smile'], [T(65), 'happy'], [T(66), 'sad']] }) },
    ov: [{ k: 'hearts', who: 'dino', t0: T(65) }], sfx: [[T(66, .1), 'loss']] },
  // 67 They drive us back to the glass house.
  { t0: T(67), t1: E(67), set: 'bridge', cam: { p: [20, 6.4, 20], p2: [26, 6.2, 19.4], l: [20, 1.8, 7], l2: [28, 1.8, 7], fov: 44 },
    items: { van: { k: [[0, [12, 0, 7]], [E(67), [34, 0, 7], { lin: 1 }]] } }, sfx: [[T(67), 'van']] },
  // 68 The walls are back. 69 The kitchen is back. 70 The bathroom is back.
  { t0: T(68), t1: E(68), set: 'house', cam: HOUSE, wallsAt: T(68, .1),
    acts: { dino: st({ x: 1, z: 6, ry: 0, poses: [[0, 'walk'], [T(68, .45), 'startled'], [T(68, .7), 'armsOpen']], move: [[0, T(68, .45), { x: 0, z: 2.6 }]], faces: [[0, 'shock'], [T(68, .45), 'happy']] }), lilyD: st({ x: 3, z: 6.4, ry: -.3, poses: [[0, 'walk'], [T(68, .6), 'cross']], move: [[0, T(68, .6), { x: 2.6, z: 3 }]], faces: [[0, 'deadpan']] }) },
    sfx: [[T(68, .12), 'glassWall']] },
  { t0: T(69), t1: E(69), set: 'house', cam: { p: [2.4, 6.6, 9], p2: [3.6, 6.2, 7.6], l: [6, 2.4, -6], fov: 44 },
    acts: { dino: st({ x: 1.6, z: -2.6, ry: 1.4, poses: [[0, 'run'], [T(69, .5), 'present'], [T(69, .8), 'cheer']], move: [[0, T(69, .5), { x: 4.6, z: -4.4, ry: .3 }]], faces: [[0, 'happy']] }) } },
  { t0: T(70), t1: E(70), set: 'house', cam: { p: [-2.8, 6.2, 8], p2: [-3.6, 6, 6.6], l: [-7, 2.4, -4], fov: 44 },
    acts: { dino: st({ x: -2.4, z: 1, ry: -1.4, poses: [[0, 'run'], [T(70, .55), 'point'], [T(70, .8), 'cheer']], move: [[0, T(70, .55), { x: -5.2, z: -1.4, ry: -.5 }]], faces: [[0, 'happy']] }) },
    sfx: [[T(70, .5), 'doorOpen']] },
  // 71 I've never been so happy to see a toilet.
  { t0: T(71), t1: PDUR, set: 'house', cam: { p: [-3, 5.8, 12.6], p2: [-4.2, 5, 10.6], l: [-7.2, 1.8, 2.6], fov: 42 },
    acts: { dino: st({ x: -2, z: 5, ry: -1.2, poses: [[0, 'run'], [T(71, .3), 'armsOpen'], [T(71, .6), 'kneel'], [T(71, .85), 'cheer']], move: [[0, T(71, .3), { x: -4.8, z: 3.2, ry: -1.0 }]], faces: [[0, 'happy'], [T(71, .35), 'kiss'], [T(71, .85), 'laugh']] }) },
    ov: [{ k: 'hearts', who: 'dino', t0: T(71, .4) }, { k: 'tint', t0: E(71) + .1, t1: PDUR, color: '#000', a: .55, fi: .4, fo: .01 }, { k: 'txt', text: 'TO BE CONTINUED...', x: 50, y: 50, size: 150, t0: E(71) + .2, t1: PDUR }], sfx: [[T(71, .45), 'victory']] },
];
