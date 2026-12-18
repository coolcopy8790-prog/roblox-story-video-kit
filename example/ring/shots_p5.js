// RING — section 5 (103–131): Marcus produces, the skipping rope, why Noah keeps going, meeting June
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, RH, NO, RING, RINGC, WIDE, RSIDE, GYM, GR, DORM, DK, QD, GL, NF } from './gr.js';
const O = 103;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
export const SHOTS = [
  // 103 Marcus, my roommate, 104 treated the whole thing like a movie he was producing. 105 He made a training calendar, a protein chart, 106 and a group chat called "Operation: Do Not Die."
  { t0: 0, t1: E(106), set: 'dorm', cam: DORM,
    acts: { marcus: st({ x: -2.4, z: .4, ry: .5, poses: [[0, 'wave'], [T(104), 'holdUpCam'], [T(105), 'paper'], [T(105, .5), 'present'], [T(106), 'phone']], move: [[T(105), T(106), { x: -1.4 }]], talk: [[T(104), E(106)]], faces: [[0, 'happy'], [T(104), 'determined'], [T(106), 'smug']] }),
      noahF: st({ x: 2.6, z: .2, ry: -.6, poses: [[0, 'idle'], [T(105), 'thinkHand'], [T(106), 'grabFace']], faces: [[0, 'smile'], [T(106), 'nervous']] }) },
    items: { hcam: { show: T(104), hide: T(105), k: [[0, hand('marcus', 'R', [0, -.3, .3])]] }, paper: { show: T(105), hide: T(106), k: [[0, hand('marcus', 'R', [0, -.3, .2])]] }, phone: { show: T(106), k: [[0, hand('marcus', 'R', [0, -.3, .2])]] } },
    ov: [L('🤓 MARCUS — MY ROOMMATE', 0, E(103)), L('🎬 ...PRODUCING IT LIKE A MOVIE', T(104), E(104)), L('📅 TRAINING CALENDAR · 🥩 PROTEIN CHART', T(105), E(105)), { k: 'txt', text: '💬 "OPERATION: DO NOT DIE" ☠️', t0: T(106), t1: E(106), x: 50, y: 30, size: 76, color: '#ffe14d' }] },
  // 107 He also filmed my first attempt at skipping rope, 108 which lasted four seconds and ended with the rope wrapped around my own ankles. 109 "Great start," he said. 110 "She is going to be terrified."
  { t0: T(107), t1: E(110), set: 'gym', cam: GYM,
    acts: { noahF: st({ x: -3, z: 0, ry: .3, poses: [[0, 'cheer'], [T(108, .3), 'holdUp'], [T(108, .55), 'slipFall']], faces: [[0, 'determined'], [T(108, .55), 'scream']] }),
      marcus: st({ x: 2.4, z: 1, ry: -.7, poses: [[0, 'holdUpCam'], [T(109), 'thumbs'], [T(110), 'laugh']], talk: [[T(109), E(110)]], faces: [[0, 'smile'], [T(109), 'smug'], [T(110), 'laugh']] }) },
    items: { hcam: { hide: T(109), k: [[0, hand('marcus', 'R', [0, -.3, .3])]] }, skip: { k: [[0, hand('noahF', 'R', [0, 1.2, .2]), { r: [0, 1.57, 0] }], [T(108, .5), [-3, .5, .2], { r: [1.57, 0, 0], s: .5 }]] } },
    ov: [L('🎥 MY FIRST SKIPPING ROPE ATTEMPT', T(107), E(107)), { k: 'counter', a: 1, b: 4, t0: T(108), t1: T(108, .5), fmt: '⏱️ {n} SEC', x: 78, y: 30, size: 80 }, L('🪢 ...ROPE AROUND MY OWN ANKLES', T(108, .5), E(108)), B('marcus', 'Great start! 👍', T(109), E(109)), B('marcus', 'She is going to be TERRIFIED. 😂', T(110), E(110))], sfx: [[T(108, .55), 'thump']] },
  // 111 The truth is, 112 I was terrified. 113 I had never been in a fight. 114 I once lost an argument with a revolving door.
  { t0: T(111), t1: E(114), set: 'dark', cam: DK,
    acts: { noahF: st({ x: -2, z: 0, ry: .3, poses: [[0, 'thinkHand'], [T(112), 'nervous'], [T(113), 'headshake'], [T(114), 'walk'], [T(114, .5), 'hurt']], move: [[T(114), T(114, .5), { x: 1 }], [T(114, .5), E(114), { x: -.4, ry: -1 }]], faces: [[0, 'deadpan'], [T(112), 'scream'], [T(114, .5), 'shock']] }) },
    ov: [L('...THE TRUTH IS', T(111), E(111)), L('😱 I WAS TERRIFIED', T(112), E(112), { stamp: 1 }), L('👊❌ NEVER BEEN IN A FIGHT', T(113), E(113)), L('🚪🔄 LOST TO A REVOLVING DOOR', T(114), E(114))], sfx: [[T(114, .5), 'bonk']] },
  // 115 But every time I thought about quitting, 116 I remembered Rhea's face when I picked up that towel — not impressed, 117 not swooning, 118 just... surprised. 119 Like she had been waiting for someone to treat her like a person instead of a trophy or a threat.
  { t0: T(115), t1: E(119), set: 'arena', cam: { p: [-1.6, 6.4, 13], p2: [-1.2, 6.2, 12.2], l: [0, 4.6, 2.6], fov: 32 }, filter: FB,
    acts: { rhea: RH({ x: 0, z: 2.6, ry: -.3, poses: [[0, 'idle'], [T(116), 'cross'], [T(118), 'idle'], [T(119), 'holdHand']], faces: [[0, 'deadpan'], [T(117), 'deadpan'], [T(118), 'shock'], [T(119), 'smile']] }) },
    items: GL('rhea', 'r'),
    ov: [L('🏳️ EVERY TIME I THOUGHT ABOUT QUITTING...', T(115), E(115)), L('😐 NOT IMPRESSED', T(116), E(116)), L('😍❌ NOT SWOONING', T(117), E(117)), L('😮 ...JUST SURPRISED', T(118), E(118), { stamp: 1 }), L('🙂 A PERSON — NOT A 🏆 OR A ⚠️', T(119), E(119))] },
  // 120 I did not want to be challenger number forty-two, 121 another name on her list. 122 I wanted to be the first one who showed up for the right reason.
  { t0: T(120), t1: E(122), set: 'dorm', cam: DORM,
    acts: { noahF: st({ x: -1.4, z: .3, ry: .3, poses: [[0, 'headshake'], [T(121), 'paper'], [T(122), 'salute']], move: [[T(122), E(122), { x: .4, ry: 0 }]], faces: [[0, 'determined'], [T(122), 'happy']] }) },
    items: { wraps: { show: T(122), k: [[0, hand('noahF', 'L', [0, -.3, .2])]] } },
    ov: [L('4️⃣2️⃣❌ NOT CHALLENGER #42', T(120), E(120)), L('📃 ...ANOTHER NAME ON HER LIST', T(121), E(121)), L('✅ THE FIRST ONE — FOR THE RIGHT REASON', T(122), E(122), { color: GOLD })] },
  // 123 So on Monday at six in the morning, 124 in a freezing gym that smelled of leather and determination, I met the woman who would decide whether I survived the month: 125 June Park, senior assistant coach, 126 former regional champion, 127 Rhea's self-appointed big sister.
  { t0: T(123), t1: E(127), set: 'gym', cam: GYM,
    acts: { noahF: st({ x: 6, z: 6, ry: -2.4, poses: [[0, 'walk'], [T(124, .4), 'nervous'], [T(125), 'idle']], move: [[0, T(124, .4), { x: .6, z: 1, ry: -.9 }]], faces: [[0, 'nervous']] }),
      june: st({ x: -3.4, z: -1, ry: .7, poses: [[0, 'cross'], [T(125), 'cool'], [T(126), 'armBack'], [T(127), 'cross']], faces: [[0, 'deadpan'], [T(127), 'smug']] }) },
    ov: [L('🕕 MONDAY — 6:00 AM', T(123), E(123)), L('🥶 FREEZING · LEATHER · DETERMINATION', T(124), E(124)), L('👩‍🏫 JUNE PARK — SENIOR ASSISTANT COACH', T(125), E(125)), L('🏅 FORMER REGIONAL CHAMPION', T(126), E(126)), L('👭 RHEA\'S SELF-APPOINTED BIG SISTER', T(127), E(127))], sfx: [[T(123), 'tick']] },
  // 128 June looked me up and down and said, 129 "You are the towel boy." 130 I said, 131 "I prefer Noah."
  { t0: T(128), t1: PDUR, set: 'gym', cam: { p: [-1.4, 6.4, 10], p2: [-1.4, 6.2, 9.4], l: [-1.4, 4.4, 0], fov: 38 },
    acts: { june: st({ x: -3.4, z: -1, ry: .7, poses: [[0, 'lookUp'], [T(128, .5), 'lookDown'], [T(129), 'point']], talk: [[T(129), E(129)]], faces: [[0, 'deadpan'], [T(129), 'smug']] }),
      noahF: st({ x: .6, z: 1, ry: -.9, poses: [[0, 'nervous'], [T(130), 'shrug'], [T(131), 'holdHand']], talk: [[T(131), PDUR]], faces: [[0, 'nervous'], [T(131), 'smile']] }) },
    ov: [L('👀⬆️⬇️ UP AND DOWN...', T(128), E(128)), B('june', 'You are the TOWEL BOY. 🧻', T(129), E(129)), B('noahF', 'I prefer... Noah. 🙂', T(130, .5), PDUR)] },
];
