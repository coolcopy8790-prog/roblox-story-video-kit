// FREEZE — section 1 (0–36): the latte, Sofia can see it, the rule of ten seconds, "hold"
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN, FRZ } from './h.js';
const O = 0;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const F0 = T(0, .45);           // the freeze moment
const FR = (o) => ({ ...o, freezeAt: F0 });
const sitAt = (x, z, ry, o = {}) => st({ x, z, y: 1.1, ry, poses: [[0, 'sit']], ...o });
const CUP = [.6, 2.1, -9.3], CUPR = { r: [PI * .85, 0, .3] };
const HOLD = { latte: { k: [[0, CUP, CUPR]] }, drops: { k: [[0, CUP]] } };
const ETH = st({ x: -.6, z: -8.4, ry: PI / 2 - .2 });
const BAR = st({ x: 2.6, z: -12.1, ry: 0, poses: [[0, 'lookUp']], faces: [[0, 'scream']], freezeAt: 0 });
const SNZ = st({ x: -12.2, z: -1, ry: PI / 2, poses: [[0, 'grabFace']], faces: [[0, 'scream']], freezeAt: 0 });
const SOF = sitAt(5, -1.75, 0, { ry: -.3 });
const CROWD = { lily: sitAt(-5, -4.75, PI, { poses: [[0, 'sitEatFork']], freezeAt: 0 }), ben: sitAt(-6.4, 1.75, PI, { poses: [[0, 'sitTalk']], freezeAt: 0 }), zoe: sitAt(4, -8.25, 0, { poses: [[0, 'sitLaugh']], freezeAt: 0 }) };
const PZ = (a, b) => FRZ(a, b);
export const SHOTS = [
  // 0 The coffee was already falling when I froze time. 1 One second, a full cup of iced latte was tipping off the café counter straight toward my white sneakers.
  { t0: 0, t1: E(1), set: 'cafe', cam: { p: [7.6, 5, -2.2], p2: [7, 4.8, -2.8], l: [.4, 2.8, -9.2], fov: 44 },
    acts: { ethan: { ...ETH, poses: [[0, 'idle'], [T(0, .4), 'startled']], faces: [[0, 'smile'], [T(0, .4), 'shock']], freezeAt: F0, thawAt: T(1) }, barista: BAR },
    items: { latte: { k: [[0, [1.4, 2.95, -10.2]], [T(0, .45), [1, 2.5, -9.6], { r: [PI * .5, 0, .3] }], [T(1), [1, 2.5, -9.6], { r: [PI * .5, 0, .3] }], [E(1), CUP, CUPR]] }, drops: { show: T(1, .3), k: [[0, CUP]] } },
    ov: [L('☕ THE COFFEE WAS ALREADY FALLING...', 0, T(0, .45)), ...PZ(T(0, .45), E(0)), L('🧊 AN ICED LATTE...', T(1), T(1, .5)), L('👟 ...STRAIGHT AT MY WHITE SNEAKERS', T(1, .5), E(1))], sfx: [[T(0, .45), 'sting']] },
  // 2 The next second, it hung in the air, upside down, 3 with a hundred brown droplets floating around it like tiny planets.
  { t0: T(2), t1: E(3), set: 'cafe', cam: { p: [4.4, 3.6, -3.6], p2: [4, 3.4, -4.4], l: [.6, 2.2, -9.3], fov: 38 },
    acts: { ethan: { ...ETH, poses: [[0, 'startled']], faces: [[0, 'shock']], freezeAt: T(2) }, barista: BAR },
    items: HOLD,
    ov: [...PZ(T(2), E(3)), L('🙃 HANGING IN THE AIR — UPSIDE DOWN', T(2), E(2)), L('🪐 100 BROWN DROPLETS, LIKE TINY PLANETS', T(3), E(3), { size: 74 })] },
  // 4 The barista was frozen mid-yawn.
  { t0: T(4), t1: E(4), set: 'cafe', cam: { p: [2.6, 5.4, -3.4], l: [2.6, 4.2, -12], fov: 40 }, acts: { barista: BAR },
    ov: [...PZ(T(4), E(4)), L('🥱 THE BARISTA — FROZEN MID-YAWN', T(4), E(4))] },
  // 5 A guy by the window was frozen mid-sneeze.
  { t0: T(5), t1: E(5), set: 'cafe', cam: { p: [-5, 5.4, 4.4], l: [-12.2, 4.2, -1], fov: 40 }, acts: { sneezer: SNZ },
    ov: [...PZ(T(5), E(5)), L('🤧 A GUY BY THE WINDOW — FROZEN MID-SNEEZE', T(5), E(5), { size: 74 })] },
  // 6 And Sofia Reyes, 7 my crush of two years, 8 blinked.
  { t0: T(6), t1: E(8), set: 'cafe', cam: { p: [3.4, 6, 9.4], p2: [3.6, 5.8, 8.4], l: [5, 4.2, -1.8], fov: 38 },
    acts: { sofiaR: { ...SOF, poses: [[0, 'sitHold']], faces: [[0, 'smile'], [T(8), 'sleep'], [T(8, .3), 'smile'], [T(8, .55), 'sleep'], [T(8, .75), 'shock']] }, ...CROWD },
    items: { sbook: { k: [[0, [5, 2.6, -.8]]] } },
    ov: [...PZ(T(6), E(8)), L('👩🏽 SOFIA REYES', T(6), E(6)), L('💘 MY CRUSH OF TWO YEARS', T(7), E(7)), L('😳 ...BLINKED.', T(8), E(8), { stamp: 1, color: GOLD })], sfx: [[T(8, .1), 'heart']] },
  // 9 Then she looked right at me and said, "Ethan. 10 Why did everything just stop?"
  { t0: T(9), t1: E(10), set: 'cafe', cam: { p: [.4, 5.8, 2], p2: [.4, 5.6, 1], l: [.4, 4, -8.2], fov: 42 },
    acts: { ethan: st({ x: -1.4, z: -8.4, ry: .7, poses: [[0, 'startled']], faces: [[0, 'shock']] }), sofiaR: st({ x: 2.4, z: -7.6, ry: -.8, poses: [[0, 'walk'], [T(9, .5), 'shrug']], move: [[T(9), T(9, .5), { z: -7.8 }]], faces: [[0, 'deadpan'], [T(10), 'worried']], talk: [[T(9, .5), E(10)]] }), barista: BAR },
    items: HOLD,
    ov: [...PZ(T(9), E(10)), B('sofiaR', 'Ethan.', T(9, .5), E(9)), B('sofiaR', 'Why did everything just... STOP? 🤨', T(10), E(10))] },
  // 11 My brain produced exactly one intelligent response: 12 "You can see this?"
  { t0: T(11), t1: E(12), set: 'cafe', cam: { p: [.2, 5.6, -.8], l: [-1.4, 4.4, -8.4], fov: 38 },
    acts: { ethan: st({ x: -1.4, z: -8.4, ry: .7, poses: [[0, 'shrug'], [T(12), 'point']], faces: [[0, 'nervous'], [T(12), 'shock']], talk: [[T(12), E(12)]] }) },
    items: HOLD,
    ov: [...PZ(T(11), E(12)), L('🧠 ONE INTELLIGENT RESPONSE:', T(11), E(11)), QM('ethan', T(11), E(11)), B('ethan', 'You can SEE this?! 😱', T(12), E(12))] },
  // 13 She reached out, 14 tapped a floating droplet, and watched it wobble.
  { t0: T(13), t1: E(14), set: 'cafe', cam: { p: [5.6, 5, -2.6], l: [1, 3, -9], fov: 42 },
    acts: { sofiaR: st({ x: 2.2, z: -8.6, ry: -1.4, poses: [[0, 'idle'], [T(13, .3), 'reach']], faces: [[0, 'smile'], [T(14), 'happy']] }), ethan: st({ x: -1.4, z: -8.4, ry: .9, poses: [[0, 'startled']], faces: [[0, 'shock']] }) },
    items: { latte: { k: [[0, CUP, CUPR]] }, drops: { k: [[0, CUP], [T(14, .2), [.62, 2.13, -9.3]], [T(14, .35), [.57, 2.08, -9.3]], [T(14, .5), [.61, 2.11, -9.3]], [T(14, .7), CUP]] } },
    ov: [...PZ(T(13), E(14)), L('👆 SHE REACHED OUT...', T(13), E(13)), L('💧 TAP... WOBBLE', T(14), E(14))], sfx: [[T(14, .2), 'boing']] },
  // 15 "I can see everything," she said. 16 "I always could."
  { t0: T(15), t1: E(16), set: 'cafe', cam: { p: [1.8, 5.6, -.6], p2: [1.9, 5.4, -1.6], l: [2.2, 4.4, -8.6], fov: 38 },
    acts: { sofiaR: st({ x: 2.2, z: -8.6, ry: -.5, poses: [[0, 'idle'], [T(16), 'cross']], faces: [[0, 'smile'], [T(16), 'smug']], talk: [[T(15), E(16)]] }) },
    items: HOLD,
    ov: [...PZ(T(15), E(16)), B('sofiaR', 'I can see EVERYTHING. 👁️', T(15), E(15)), B('sofiaR', 'I always could.', T(16), E(16))] },
  // 17 That was the moment I realized my secret superpower had one giant problem. 18 It worked on the whole world. 19 It just never worked on her.
  { t0: T(17), t1: E(19), set: 'cafe', cam: { p: [0, 7, 6], p2: [0, 6.6, 4.4], l: [0, 3.6, -7], fov: 50 },
    acts: { ethan: st({ x: -1.4, z: -8.4, ry: .5, poses: [[0, 'coverFace'], [T(18), 'armsOpen'], [T(19), 'point']], faces: [[0, 'worried'], [T(19), 'shock']] }), sofiaR: st({ x: 2.2, z: -8.2, ry: -.5, poses: [[0, 'wave']], faces: [[0, 'happy']] }), barista: BAR, ...CROWD },
    items: HOLD,
    ov: [...PZ(T(17), E(19)), L('⚠️ MY SUPERPOWER HAD ONE GIANT PROBLEM', T(17), E(17), { size: 74 }), L('🌍 IT WORKED ON THE WHOLE WORLD...', T(18), E(18)), L('🙅‍♀️ ...EXCEPT HER.', T(19), E(19), { stamp: 1, color: RED })], sfx: [[T(19), 'sting']] },
  // 20 Okay, 21 quick explanation, 22 because even I barely understand my own life.
  { t0: T(20), t1: E(22), set: 'dark', cam: { p: [0, 4.6, 11], p2: [0, 4.4, 9.6], l: [0, 3.6, 0], fov: 40 },
    acts: { ethan: st({ x: 0, z: 0, ry: 0, poses: [[0, 'idle'], [T(21), 'present'], [T(22), 'shrug']], faces: [[0, 'smile'], [T(22), 'nervous']], talk: [[T(20), E(22)]] }) },
    ov: [L('OKAY — QUICK EXPLANATION', T(20), E(21)), L('🤯 EVEN I BARELY UNDERSTAND MY OWN LIFE', T(22), E(22), { size: 76 })] },
  // 23 I can pause time for ten seconds. 24 Not eleven. 25 Not "about ten." 26 Exactly ten, 27 like the universe installed a kitchen timer in my skull.
  { t0: T(23), t1: E(27), set: 'dark', cam: { p: [1.6, 4.6, 11], p2: [1.4, 4.4, 9.8], l: [1.4, 3.8, 0], fov: 40 },
    acts: { ethan: st({ x: -1.4, z: 0, ry: .3, poses: [[0, 'present'], [T(24), 'headshake'], [T(26), 'point'], [T(27), 'thinkHand']], faces: [[0, 'happy'], [T(24), 'deadpan'], [T(26), 'determined']] }) },
    ov: [L('⏸️ I CAN PAUSE TIME — 10 SECONDS', T(23), E(23)), { k: 'txt', text: '⏱️ 10', t0: T(23), t1: E(27), x: 68, y: 46, size: 210, color: GOLD }, L('❌ NOT 11', T(24), E(24), { color: RED }), L('❌ NOT "ABOUT TEN"', T(25), E(25), { color: RED }), L('✅ EXACTLY TEN', T(26), E(26), { stamp: 1 }), L('⏲️ A KITCHEN TIMER IN MY SKULL', T(27), E(27))], sfx: [[T(26), 'ding']] },
  // 28 I think the word "hold," 29 and everything stops — people, 30 rain, 31 falling phones, 32 angry pigeons, 33 all of it.
  { t0: T(28), t1: E(28), set: 'quadG', cam: { p: [0, 5.4, 15], l: [0, 4.4, 5], fov: 42 },
    acts: { ethan: st({ x: 0, z: 5, ry: 0, poses: [[0, 'thinkHand']], faces: [[0, 'determined']] }), jake: st({ x: -5, z: 2, ry: PI / 2, poses: [[0, 'walk']], move: [[T(28), E(28), { x: -3 }]] }), ava: st({ x: 5, z: 1, ry: -PI / 2, poses: [[0, 'run']], move: [[T(28), E(28), { x: 3 }]] }) },
    ov: [B('ethan', '...HOLD. ✋', T(28, .2), E(28)), { k: 'rain', t0: T(28), t1: E(28) }], sfx: [[T(28), 'rain']] },
  { t0: T(29), t1: E(33), set: 'quadG', cam: { p: [0, 5.6, 16], p2: [0, 5.4, 14.6], l: [0, 4.4, 4], fov: 44 },
    acts: { ethan: st({ x: 0, z: 5, ry: 0, poses: [[0, 'armsOpen']], faces: [[0, 'smug']] }), jake: st({ x: -3, z: 2, ry: PI / 2, poses: [[0, 'walk']], freezeAt: T(29) }), ava: st({ x: 3, z: 1, ry: -PI / 2, poses: [[0, 'run']], freezeAt: T(29) }),
      zoe: st({ x: 5.4, z: 5, ry: -.6, poses: [[0, 'startled']], faces: [[0, 'shock']], freezeAt: T(29) }) },
    items: { raindrops: { show: T(30), k: [[0, [0, 0, 4]]] }, phone: { show: T(31), k: [[0, [4.4, 2.6, 5.6], { r: [.8, .4, .2] }]] } },
    ov: [...PZ(T(29), E(33)), L('🧍 PEOPLE', T(29), E(29)), L('🌧️ RAIN', T(30), E(30)), L('📱 FALLING PHONES', T(31), E(31)), L('🐦😠 ANGRY PIGEONS', T(32), E(32)), { k: 'txt', text: '🐦', t0: T(32), t1: E(33), x: 30, y: 30, size: 120 }, L('ALL OF IT.', T(33), E(33), { stamp: 1 })] },
  // 34 I can move, 35 breathe, 36 and touch things.
  { t0: T(34), t1: E(36), set: 'quadG', cam: { p: [-2.4, 5.6, 14], p2: [-2.6, 5.4, 12.8], l: [-2.6, 4, 3], fov: 40 },
    acts: { ethan: st({ x: 1.6, z: 4, ry: -1.2, poses: [[0, 'walk'], [T(35), 'armsOpen'], [T(36), 'reach']], move: [[T(34), E(34), { x: -1, z: 3.6 }]], faces: [[0, 'happy'], [T(36), 'smug']] }), zoe: st({ x: -4.6, z: 3, ry: .9, poses: [[0, 'phone']], freezeAt: 0 }) },
    items: { raindrops: { k: [[0, [0, 0, 4]]] } },
    ov: [...PZ(T(34), E(36)), L('🚶 I CAN MOVE', T(34), E(34)), L('😮‍💨 BREATHE', T(35), E(35)), L('👉 ...AND TOUCH THINGS', T(36), E(36))], sfx: [[T(36, .5), 'boing']] },
];
