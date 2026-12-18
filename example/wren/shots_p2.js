// WREN — section 2 (29–50): Wren at the breakfast line, rich kids, the declined meal card
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, WR, CAF, CTR, CTL, DORM, DK, QD, SEAT, TALK, WRT, CUS } from './wr.js';
const O = 29;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
export const SHOTS = [
  // 29 Every morning I ate in the cafeteria because it was included in my meal plan and because Wren worked the breakfast line.
  { t0: 0, t1: E(29), set: 'caf', cam: CAF,
    acts: { eli: st({ x: 7, z: 4, ry: -2, poses: [[0, 'walk'], [T(29, .55), 'idle'], [T(29, .75), 'wave']], move: [[0, T(29, .55), { x: 3, z: -3.6, ry: -.6 }]], faces: [[0, 'smile'], [T(29, .7), 'happy']] }),
      wren: WR({ poses: [[0, 'idle'], [T(29, .7), 'wave']], faces: [[0, 'smile']] }), lily: SEAT(-5, { poses: [[0, 'sitEatFork']] }), ben: SEAT(5, { poses: [[0, 'sitTalk']] }) },
    items: { tray: { k: [[0, [5.2, 2.6, 1.2]]] }, tray2: { k: [[0, [-5.2, 2.6, 1.2]]] } },
    ov: [L('🍳 EVERY MORNING — THE CAFETERIA', 0, T(29, .5)), L('👩🏽‍🍳 ...BECAUSE WREN WORKED THE BREAKFAST LINE', T(29, .5), E(29), { size: 64 })] },
  // 30 She was twenty-two, quiet, with dark hair tied back, 31 sleeves always rolled to the elbow, 32 and this calm way of remembering everyone's order before they said it.
  { t0: T(30), t1: E(32), set: 'caf', cam: { p: [0, 6.2, 3.6], p2: [0, 6, 2.8], l: [0, 4.6, -7.6], fov: 38 },
    acts: { wren: WR({ poses: [[0, 'idle'], [T(31), 'cross'], [T(32), 'give']], move: [[T(32), E(32), { x: 1.4, ry: -.3 }]], faces: [[0, 'smile'], [T(32), 'happy']] }), jake: st({ x: 3.6, z: -3.6, ry: -.6, showAt: T(32), poses: [[0, 'startled']], faces: [[0, 'shock']] }) },
    items: { tray: { show: T(32), k: [[0, hand('wren', 'R', [.3, -.35, .4])]] } },
    ov: [L('2️⃣2️⃣ · QUIET · 🖤 DARK HAIR TIED BACK', T(30), E(30), { size: 64 }), L('💪 SLEEVES ROLLED TO THE ELBOW', T(31), E(31)), L('🧠 REMEMBERED EVERY ORDER — BEFORE YOU SAID IT', T(32), E(32), { size: 60 }), B('wren', 'Two eggs, no toast? 🍳', T(32, .3), E(32))] },
  // 33 Students treated her like part of the furniture. 34 They talked over her, left trays everywhere, 35 complained about the eggs like she personally invented chickens.
  { t0: T(33), t1: E(35), set: 'caf', cam: TALK,
    acts: { wren: WR({ poses: [[0, 'idle'], [T(34), 'carry'], [T(35), 'shrug']], move: [[T(34), E(34), { x: -2 }]], faces: [[0, 'deadpan']] }),
      ava: st({ x: 2.4, z: -3.8, ry: -1.1, poses: [[0, 'phone'], [T(34), 'talk']], talk: [[T(34), E(34)]], faces: [[0, 'deadpan']] }), max: st({ x: 4.8, z: -2.8, ry: -1.3, poses: [[0, 'talk'], [T(35), 'point']], talk: [[T(35), E(35)]], faces: [[0, 'annoyed']] }) },
    items: { tray: { k: [[0, [3, 2.6, 1.2]]] }, tray2: { k: [[0, [-6, 2.6, 2]], [T(34), hand('wren', 'R', [.3, -.35, .4])]] }, phone: { k: [[0, hand('ava', 'R', [0, -.3, .2])]] } },
    ov: [L('🪑 LIKE PART OF THE FURNITURE', T(33), E(33)), L('🗣️ TALKED OVER HER · 🍽️ LEFT TRAYS EVERYWHERE', T(34), E(34), { size: 60 }), B('max', 'Ugh, these EGGS. 🥚😒', T(35), E(35)), L('🐔 ...LIKE SHE INVENTED CHICKENS', T(35, .3), E(35), { y: 86 })] },
  // 36 The rich kids were the worst. 37 Preston and his circle acted like the cafeteria was a restaurant that had insulted them by existing.
  { t0: T(36), t1: E(37), set: 'caf', cam: CAF,
    acts: { preston: SEAT(-5, { poses: [[0, 'sitFold'], [T(37), 'sitPoint'], [T(37, .6), 'sitLaugh']], faces: [[0, 'smug'], [T(37, .6), 'laugh']] }), pfA: SEAT(-6.8, { poses: [[0, 'sitTalk'], [T(37, .6), 'sitLaughHide']], faces: [[0, 'smug']] }), pfB: SEAT(-3.2, { poses: [[0, 'sitFold'], [T(37), 'sitGive']], faces: [[0, 'annoyed']] }),
      wren: WR({ poses: [[0, 'idle'], [T(37, .5), 'cross']], faces: [[0, 'deadpan']] }) },
    items: { tray: { k: [[0, [-5, 2.6, .9]], [T(37, .4), [-4, 2.6, 1.6], { r: [0, .6, 0] }]] } },
    ov: [L('💰 THE RICH KIDS WERE THE WORST', T(36), E(36)), L('🍽️😤 A RESTAURANT THAT INSULTED THEM BY EXISTING', T(37), E(37), { size: 58 })] },
  // 38 I wasn't a hero. 39 I just said please and thank you, 40 which apparently made me stand out like a guy wearing a tuxedo to a food fight.
  { t0: T(38), t1: E(40), set: 'caf', cam: TALK,
    acts: { eli: CUS('eli', { poses: [[0, 'shrug'], [T(39), 'talk'], [T(39, .5), 'thumbs'], [T(40), 'cool']], talk: [[T(39), T(39, .5)]], faces: [[0, 'deadpan'], [T(39), 'smile']] }),
      wren: WRT({ poses: [[0, 'give'], [T(39, .5), 'idle'], [T(40), 'laugh']], faces: [[0, 'smile'], [T(40), 'happy']] }) },
    items: { tray: { k: [[0, hand('wren', 'R', [.3, -.35, .4])], [T(39, .4), hand('eli', 'R', [.3, -.35, .4])]] } },
    ov: [L('🦸❌ I WASN\'T A HERO', T(38), E(38)), B('eli', 'Please... and thank you! 🙏', T(39), E(39)), L('🤵 A TUXEDO AT A FOOD FIGHT', T(40), E(40), { stamp: 1 })] },
  // 41 One morning my meal card declined because the system glitched, and I stood there doing mental math on whether embarrassment counted as breakfast.
  { t0: T(41), t1: E(41), set: 'caf', cam: TALK,
    acts: { eli: CUS('eli', { poses: [[0, 'give'], [T(41, .3), 'startled'], [T(41, .55), 'thinkHand'], [T(41, .8), 'nervous']], faces: [[0, 'smile'], [T(41, .3), 'shock'], [T(41, .55), 'worried']] }),
      wren: WRT({ poses: [[0, 'idle'], [T(41, .3), 'lookDown']], faces: [[0, 'smile'], [T(41, .3), 'worried']] }), jake: st({ x: 5.6, z: -2.4, ry: -1.3, poses: [[0, 'idle'], [T(41, .5), 'cross']], faces: [[0, 'annoyed']] }) },
    items: { cardA: { k: [[0, hand('eli', 'R', [0, -.3, .2])]] } },
    ov: [L('💳 MEAL CARD...', T(41), T(41, .3)), { k: 'txt', text: '❌ DECLINED', t0: T(41, .3), t1: E(41), x: 50, y: 34, size: 120, color: '#d2343b' }, L('🧮 EMBARRASSMENT = BREAKFAST?', T(41, .55), E(41), { y: 86 })], sfx: [[T(41, .3), 'fail']] },
  // 42 Wren slid a tray toward me and said, "System's down. 43 Eat first. 44 Paperwork later." 45 I told her I couldn't pay her back until Friday. 46 She said, 47 "Then Friday you'll know my name is Wren, not 'hey.'"
  { t0: T(42), t1: E(47), set: 'caf', cam: TALK,
    acts: { wren: WRT({ poses: [[0, 'give'], [T(43), 'point'], [T(44), 'wave'], [T(46), 'cross'], [T(47), 'point']], talk: [[T(42, .3), E(44)], [T(46), E(47)]], faces: [[0, 'smile'], [T(47), 'smug']] }),
      eli: CUS('eli', { poses: [[0, 'startled'], [T(43), 'carry'], [T(45), 'talk'], [T(45, .6), 'nervous'], [T(47, .5), 'laugh']], talk: [[T(45), E(45)]], faces: [[0, 'shock'], [T(43), 'happy'], [T(45), 'nervous'], [T(47, .5), 'happy']] }) },
    items: { tray: { k: [[0, [-.2, 2.85, -6.2]], [T(42, .4), [1.6, 2.85, -5.4], { lin: 1 }], [T(43), hand('eli', 'R', [.3, -.35, .4])]] } },
    ov: [B('wren', "System's down. 🖥️", T(42, .3), E(42)), B('wren', 'Eat first. 🍳', T(43), E(43)), B('wren', 'Paperwork later.', T(44), E(44)), B('eli', "I can't pay you back until Friday... 😬", T(45), E(45)), B('wren', "Then Friday you'll know my name is WREN — not 'hey.' 😏", T(46, .5), E(47))] },
  // 48 That was it. 49 No big speech. 50 Just kindness with a receipt.
  { t0: T(48), t1: PDUR, set: 'caf', cam: CAF,
    acts: { eli: SEAT(5, { poses: [[0, 'sitEatFork'], [T(49), 'sitLaugh'], [T(50), 'sitHold']], faces: [[0, 'happy']] }), wren: WR({ poses: [[0, 'idle'], [T(49), 'wave'], [T(50), 'paper']], faces: [[0, 'smile']] }) },
    items: { tray: { k: [[0, [5, 2.6, .9]]] }, receipt: { show: T(50), k: [[0, hand('eli', 'R', [0, -.3, .2])]] }, bnote: { show: T(50), k: [[0, hand('wren', 'L', [0, -.35, .2])]] } },
    ov: [L('...THAT WAS IT', T(48), E(48)), L('🎤❌ NO BIG SPEECH', T(49), E(49)), L('🧾💛 KINDNESS — WITH A RECEIPT', T(50), PDUR, { color: GOLD })] },
];
