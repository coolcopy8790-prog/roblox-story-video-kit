// RING — section 3 (47–72): the spring showcase, "Anyone else?", the muddy towel, "You."
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, RH, NO, RING, RINGC, WIDE, RSIDE, GYM, GR, DORM, DK, QD, GL, NF } from './gr.js';
const O = 47;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const STEPS = { p: [-5, 6.6, 19], p2: [-4.4, 6.4, 18], l: [.4, 3.2, 4.6], fov: 40 }; // in front of the ring apron
const RA = (o = {}) => RH({ x: 0, z: 2.6, ry: 0, ...o });   // Rhea at the front-right of the ring, near the apron
export const SHOTS = [
  // 47 Then came the spring showcase. 48 Rhea had just beaten the ninth challenger of the day — a gym influencer who had spent the whole walk to the ring flexing for his own livestream and spent the whole walk back holding an ice pack.
  { t0: 0, t1: E(48), set: 'arena', cam: RING,
    acts: { rhea: RH({ poses: [[0, 'cheer'], [T(48), 'cross']], faces: [[0, 'happy'], [T(48), 'deadpan']] }),
      infl: st({ x: 7, z: 6, ry: -2.4, poses: [[0, 'cool'], [T(48, .25), 'phone'], [T(48, .55), 'hurt'], [T(48, .7), 'walk']], move: [[T(48), T(48, .5), { x: 2.6, z: -1.6, y: 1.2, ry: -1.2 }], [T(48, .7), E(48), { x: 7, z: 6, y: 0, ry: .8 }]], faces: [[0, 'smug'], [T(48, .55), 'scream'], [T(48, .7), 'sad']] }) },
    items: { ...GL('rhea', 'r'), phone: { hide: T(48, .5), k: [[0, hand('infl', 'R', [0, -.3, .2])]] }, ice: { show: T(48, .6), k: [[0, hand('infl', 'L', [0, .4, .3])]] } },
    ov: [L('🌸 THE SPRING SHOWCASE', 0, E(47), { color: GOLD }), L('💪📱 CHALLENGER #9: A GYM INFLUENCER — LIVESTREAMING', T(48), T(48, .55), { size: 58 }), L('🧊 ...WALKED BACK WITH AN ICE PACK', T(48, .55), E(48))], sfx: [[T(48, .5), 'thump']] },
  // 49 The crowd was chanting her name. 50 She took the microphone, 51 breathing hard, gloves still on, 52 and said the thing she always said: "Anyone else?"
  { t0: T(49), t1: E(52), set: 'arena', cam: RINGC,
    acts: { rhea: RH({ x: 0, z: -.6, ry: 0, poses: [[0, 'cheer'], [T(50), 'mic'], [T(51), 'nervous'], [T(52), 'mic']], talk: [[T(52, .4), E(52)]], faces: [[0, 'happy'], [T(51), 'determined']] }) },
    items: { rgL: { k: [[0, hand('rhea', 'L', [0, -.3, 0])]] }, rgR: { k: [[0, hand('rhea', 'R', [0, -.3, 0])]] }, mic: { show: T(50), k: [[0, hand('rhea', 'R', [0, .2, .3])]] } },
    ov: [{ k: 'txt', text: '📣 RHEA! RHEA! RHEA!', t0: T(49), t1: E(49), x: 50, y: 22, size: 90, color: '#ffe14d' }, L('🎤 SHE TOOK THE MIC — GLOVES STILL ON', T(50), E(51)), B('rhea', 'Anyone else? 🥊', T(52, .4), E(52))], sfx: [[T(49), 'crowd']] },
  // 53 The arena went silent. 54 Forty-one men had failed, 55 and the silence said nobody wanted to be number forty-two.
  { t0: T(53), t1: E(55), set: 'arena', cam: WIDE,
    acts: { rhea: RH({ x: 0, z: -.6, ry: 0, poses: [[0, 'mic'], [T(54), 'cross'], [T(55), 'shrug']], move: [[T(54), E(55), { ry: .6 }]], faces: [[0, 'deadpan']] }) },
    items: { ...GL('rhea', 'r') },
    ov: [L('🤫 THE ARENA WENT SILENT', T(53), E(53)), L('💀 41 MEN HAD FAILED...', T(54), E(54)), L('4️⃣2️⃣❌ NOBODY WANTED TO BE NUMBER 42', T(55), E(55))] },
  // 56 That was when my camera battery died. 57 I was crouched at ringside swapping it when the influencer's friend, 58 trying to be funny for the livestream, shoved past me and knocked Rhea's water bottle and towel off the apron into the mud by the ring steps.
  { t0: T(56), t1: E(56), set: 'arena', cam: RSIDE,
    acts: { noahF: NF({ poses: [[0, 'holdUpCam'], [T(56, .4), 'startled'], [T(56, .7), 'shrug']], faces: [[0, 'smile'], [T(56, .4), 'shock'], [T(56, .7), 'annoyed']] }) },
    items: { hcam: { k: [[0, hand('noahF', 'R', [0, -.3, .3])]] } },
    ov: [{ k: 'txt', text: '🔋 0%', t0: T(56, .3), t1: E(56), x: 70, y: 30, size: 110, color: '#ff3b3b' }, L('🪫 MY CAMERA BATTERY DIED', T(56), E(56))], sfx: [[T(56, .3), 'fail']] },
  { t0: T(57), t1: E(58), set: 'arena', cam: STEPS,
    acts: { noahF: st({ x: -1.8, z: 6.6, y: -.9, ry: .5, poses: [[0, 'sitHold']], faces: [[0, 'deadpan']] }),
      inflF: st({ x: 6, z: 7, ry: -1.6, poses: [[0, 'walk'], [T(58), 'push'], [T(58, .5), 'laugh']], move: [[0, T(58), { x: 1.6, z: 5.8, ry: -.6 }]], talk: [[T(57, .5), E(57)]], faces: [[0, 'smug'], [T(58, .5), 'laugh']] }), rhea: RA({ ry: PI, poses: [[0, 'idle']] }) },
    items: { battery: { k: [[0, hand('noahF', 'R', [0, -.3, .2])]] }, wbottle: { k: [[0, [.8, 1.45, 4.4]], [T(58, .3), [1.2, .15, 6.6], { r: [0, 0, 1.57], arc: .8 }]] }, towel: { k: [[0, [-.2, 1.3, 4.3]], [T(58, .35), [.2, .05, 6.8], { arc: .6 }]] }, puddle: { k: [[0, [.6, .02, 6.8]]] }, ...GL('rhea', 'r') },
    ov: [L('🔋 SWAPPING IT — AT RINGSIDE', T(57), T(57, .5)), L('📱😂 THE INFLUENCER\'S FRIEND — "FOR THE STREAM"', T(57, .5), E(57), { size: 60 }), L('💥 HER BOTTLE + TOWEL → THE MUD', T(58), E(58), { color: RED })], sfx: [[T(58, .4), 'splash']] },
  // 59 He laughed. 60 Some of his friends laughed. 61 And I — me, Noah Bennett, a boy who apologizes to furniture when he bumps into it — stood up, 62 picked up her towel, 63 shook the mud off it,
  { t0: T(59), t1: E(63), set: 'arena', cam: STEPS,
    acts: { inflF: st({ x: 1.6, z: 5.8, ry: -.6, poses: [[0, 'laugh'], [T(61, .6), 'startled']], faces: [[0, 'laugh'], [T(61, .6), 'shock']] }), infl: st({ x: 4, z: 6.4, ry: -.6, poses: [[0, 'laughHold']], faces: [[0, 'laugh']] }),
      noahF: st({ x: -1.8, z: 6.6, y: -.9, ry: .5, poses: [[0, 'sitHold'], [T(61, .5), 'stand'], [T(62), 'reach'], [T(63), 'holdUp']], move: [[T(61, .4), T(61, .8), { y: 0 }], [T(62), T(62, .5), { x: -.6, z: 7, ry: 1 }]], faces: [[0, 'deadpan'], [T(61, .5), 'determined']] }) },
    items: { wbottle: { k: [[0, [1.2, .15, 6.6], { r: [0, 0, 1.57] }]] }, towel: { k: [[0, [.2, .05, 6.8]], [T(62, .5), hand('noahF', 'R', [0, -.4, .2])]] }, puddle: { k: [[0, [.6, .02, 6.8]]] } },
    ov: [L('😂 HE LAUGHED · 😂 THEY LAUGHED', T(59), E(60)), L('🙇 NOAH BENNETT — APOLOGIZES TO FURNITURE', T(61), E(61), { size: 62 }), L('🧻 ...PICKED UP HER TOWEL', T(62), E(62)), L('💦 SHOOK THE MUD OFF', T(63), E(63))], sfx: [[T(59), 'laugh']] },
  // 64 and said, "Hey. 65 She just fought nine people for charity. 66 The least you can do is not throw her stuff in the dirt." 67 The laughter stopped. 68 The livestream kept rolling.
  { t0: T(64), t1: E(68), set: 'arena', cam: STEPS,
    acts: { noahF: st({ x: -.6, z: 7, ry: .9, poses: [[0, 'holdUp'], [T(65), 'point'], [T(66), 'give']], talk: [[T(64), E(66)]], faces: [[0, 'determined'], [T(66), 'annoyed']] }),
      inflF: st({ x: 1.6, z: 5.8, ry: -.6, poses: [[0, 'startled'], [T(67), 'nervous']], move: [[T(64), T(64, .5), { ry: -1.1 }]], faces: [[0, 'shock'], [T(67), 'nervous']] }), infl: st({ x: 4, z: 6.4, ry: -.6, poses: [[0, 'phone'], [T(67), 'nervous']], faces: [[0, 'shock']] }) },
    items: { towel: { k: [[0, hand('noahF', 'R', [0, -.4, .2])]] }, phone: { k: [[0, hand('infl', 'R', [0, -.3, .2])]] }, puddle: { k: [[0, [.6, .02, 6.8]]] } },
    ov: [B('noahF', 'Hey. ✋', T(64), E(64)), B('noahF', 'She just fought NINE people for charity.', T(65), E(65)), B('noahF', 'The least you can do is not throw her stuff in the dirt. 😠', T(66), E(66)), L('🔇 THE LAUGHTER STOPPED', T(67), E(67)), { k: 'txt', text: '🔴 LIVE', t0: T(68), t1: E(68), x: 12, y: 10, size: 70, color: '#ff3b3b' }, L('📱 ...THE LIVESTREAM KEPT ROLLING', T(68), E(68))] },
  // 69 And Rhea Kapoor turned around, 70 looked at me for a long moment, 71 and pointed one red glove straight at my chest. 72 "You," she said.
  { t0: T(69), t1: PDUR, set: 'arena', cam: { p: [-3.6, 6.4, 16], p2: [-3.2, 6.2, 15], l: [0, 4.4, 4.4], fov: 38 },
    acts: { rhea: RA({ ry: PI, poses: [[0, 'idle'], [T(70), 'cross'], [T(71), 'point']], move: [[T(69), T(69, .6), { ry: -.3 }]], talk: [[T(72), PDUR]], faces: [[0, 'deadpan'], [T(71), 'determined']] }),
      noahF: st({ x: -.6, z: 7, ry: .3, poses: [[0, 'holdUp'], [T(71, .5), 'startled']], faces: [[0, 'determined'], [T(71, .5), 'shock']] }) },
    items: { ...GL('rhea', 'r'), towel: { k: [[0, hand('noahF', 'R', [0, -.4, .2])]] } },
    ov: [L('↩️ RHEA KAPOOR TURNED AROUND...', T(69), E(69)), L('⏳ ...A LONG MOMENT', T(70), E(70)), L('🥊👉 ONE RED GLOVE — AT MY CHEST', T(71), E(71)), B('rhea', 'YOU.', T(72), PDUR)], sfx: [[T(71), 'heart']] },
];
