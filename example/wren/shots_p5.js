// WREN — section 5 (110–138): Preston's soup, "Her name is Wren", the towel
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, WR, CAF, CTR, CTL, DORM, DK, QD, SEAT, TALK, WRT, CUS } from './wr.js';
const O = 110;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const C3 = { p: [1.4, 7, 8.4], p2: [1.2, 6.8, 7.6], l: [1, 4.2, -6], fov: 42 };
export const SHOTS = [
  // 110 Preston, meanwhile, had started noticing me noticing Wren, 111 which in Preston's world made it a sport.
  { t0: 0, t1: E(111), set: 'caf', cam: CAF,
    acts: { preston: SEAT(-5, { poses: [[0, 'sitFold'], [T(110, .5), 'sitPoint'], [T(111), 'sitLaugh']], move: [[0, T(110, .5), { ry: .6 }]], faces: [[0, 'smug']] }), pfB: SEAT(-3.2, { poses: [[0, 'sitTalk'], [T(111), 'sitLaugh']] }),
      eli: SEAT(5, { poses: [[0, 'sitEatFork'], [T(110, .3), 'sitHold']], move: [[0, T(110, .3), { ry: -.6 }]], faces: [[0, 'happy']] }), wren: WR({ poses: [[0, 'idle'], [T(110, .5), 'wave']], faces: [[0, 'smile']] }) },
    items: { tray: { k: [[0, [5, 2.6, .9]]] } },
    ov: [L('👀 PRESTON NOTICED ME NOTICING WREN', 0, E(110)), L('🏆 ...WHICH MADE IT A SPORT', T(111), E(111))] },
  // 112 He'd cut in line, 113 dump his tray near her station, 114 and make little comments like, 115 "Careful, Eli, charity cases stick together."
  { t0: T(112), t1: E(115), set: 'caf', cam: C3,
    acts: { preston: st({ x: 6, z: -1.4, ry: -2, poses: [[0, 'walk'], [T(113), 'give'], [T(114), 'cross'], [T(115), 'point']], move: [[0, T(113), { x: 1.4, z: -4, ry: -.3 }], [T(114), T(115), { ry: .9 }]], talk: [[T(115), E(115)]], faces: [[0, 'smug']] }),
      eli: st({ x: 3.6, z: -3.4, ry: -1.1, poses: [[0, 'idle'], [T(112, .5), 'startled'], [T(115), 'cross']], faces: [[0, 'smile'], [T(112, .5), 'shock'], [T(115), 'annoyed']] }),
      wren: WRT({ poses: [[0, 'idle'], [T(113, .5), 'cross']], faces: [[0, 'deadpan']] }) },
    items: { tray: { k: [[0, hand('preston', 'R', [.3, -.35, .4])], [T(113, .5), [.6, 2.85, -5.6], { r: [0, .8, .2] }]] } },
    ov: [L('🚶 CUT IN LINE', T(112), E(112)), L('🍽️💥 DUMPED HIS TRAY AT HER STATION', T(113), E(113)), B('preston', 'Careful, Eli... charity cases stick together. 😏', T(114, .5), E(115))], sfx: [[T(113, .5), 'thump']] },
  // 116 One afternoon he knocked a cup of soup onto the counter, 117 splashing Wren's apron, 118 then held up his hands and said, "Oops. 119 Guess lunch girl needs a mop."
  { t0: T(116), t1: E(119), set: 'caf', cam: TALK,
    acts: { preston: CUS('preston', { poses: [[0, 'give'], [T(116, .4), 'push'], [T(118), 'holdUp'], [T(119), 'laugh']], talk: [[T(118), E(119)]], faces: [[0, 'smug'], [T(119), 'laugh']] }),
      wren: WRT({ poses: [[0, 'idle'], [T(117), 'startled'], [T(118), 'idle']], faces: [[0, 'deadpan'], [T(117), 'shock'], [T(118), 'deadpan']] }) },
    items: { soup: { k: [[0, [1.4, 2.95, -5.4]], [T(116, .45), [.6, 2.95, -5.8], { r: [0, 0, 1.4] }]] }, spill: { show: T(116, .5), k: [[0, [.4, 2.82, -6.1]]] } },
    ov: [L('🍲 HE KNOCKED A CUP OF SOUP...', T(116), E(116)), L('💦 ...SPLASHING WREN\'S APRON', T(117), E(117)), B('preston', 'Oops. 🙌', T(118), E(118)), B('preston', 'Guess lunch girl needs a MOP. 🧹', T(119), E(119))], sfx: [[T(116, .45), 'splash']] },
  // 120 The cafeteria went quiet in that specific way where everyone knows something is wrong but nobody wants to be the first decent person.
  { t0: T(120), t1: E(120), set: 'caf', cam: CAF,
    acts: { preston: st({ x: 3, z: -3.8, ry: -1.1, poses: [[0, 'laugh'], [T(120, .3), 'cross']], faces: [[0, 'smug']] }), wren: WRT({ poses: [[0, 'idle']], faces: [[0, 'deadpan']] }),
      jake: SEAT(-5, { poses: [[0, 'sitShiver']], faces: [[0, 'shock']] }), ava: SEAT(-6.8, { poses: [[0, 'sitCover']], faces: [[0, 'worried']] }), max: SEAT(6.8, { poses: [[0, 'sitLookDown']], faces: [[0, 'nervous']] }),
      eli: SEAT(5, { poses: [[0, 'sitHold'], [T(120, .6), 'sitShiver']], faces: [[0, 'worried'], [T(120, .6), 'determined']] }) },
    items: { spill: { k: [[0, [.4, 2.82, -6.1]]] } },
    ov: [L('🤫 THE CAFETERIA WENT QUIET...', T(120), T(120, .5)), L('🙈 NOBODY WANTS TO BE THE FIRST DECENT PERSON', T(120, .5), E(120), { size: 58 })] },
  // 121 I heard my own voice before my brain approved it. 122 "Her name is Wren," I said. 123 "And you did that on purpose."
  { t0: T(121), t1: E(123), set: 'caf', cam: C3,
    acts: { eli: st({ x: 5, z: -.25, y: 1.1, ry: 0, poses: [[0, 'sitHold'], [T(121, .4), 'stand'], [T(122), 'point'], [T(123), 'cross']], move: [[T(121, .2), T(121, .5), { y: 0, z: -1.6 }], [T(121, .5), E(121), { x: 4.6, z: -3, ry: -1.5 }]], talk: [[T(122), E(123)]], faces: [[0, 'worried'], [T(122), 'determined'], [T(123), 'annoyed']] }),
      preston: st({ x: 2.6, z: -3.8, ry: -1, poses: [[0, 'cross'], [T(122), 'startled']], move: [[T(121, .6), E(121), { ry: 1.3 }]], faces: [[0, 'smug'], [T(122), 'shock']] }), wren: WRT({ poses: [[0, 'idle'], [T(122), 'startled']], faces: [[0, 'deadpan'], [T(122), 'shock']] }) },
    items: { spill: { k: [[0, [.4, 2.82, -6.1]]] } },
    ov: [L('🗣️ MY VOICE — BEFORE MY BRAIN APPROVED IT', T(121), E(121), { size: 62 }), B('eli', 'Her name is WREN. ☝️', T(122), E(122)), B('eli', 'And you did that ON PURPOSE. 😠', T(123), E(123))], sfx: [[T(122), 'gasp']] },
  // 124 Preston smiled like I'd handed him a microphone. 125 "Relax, scholarship boy. 126 I'm sure the college can afford another apron."
  { t0: T(124), t1: E(126), set: 'caf', cam: C3,
    acts: { preston: st({ x: 2.6, z: -3.8, ry: 1.3, poses: [[0, 'mic'], [T(125), 'cool'], [T(126), 'shrug']], talk: [[T(125), E(126)]], faces: [[0, 'smug']] }), eli: st({ x: 4.6, z: -3, ry: -1.5, poses: [[0, 'cross'], [T(126), 'nervous']], faces: [[0, 'annoyed'], [T(126), 'worried']] }), wren: WRT({ poses: [[0, 'idle']] }) },
    items: { spill: { k: [[0, [.4, 2.82, -6.1]]] } },
    ov: [L('🎤 LIKE I HANDED HIM A MICROPHONE', T(124), E(124)), B('preston', 'Relax, SCHOLARSHIP BOY. 😎', T(125), E(125)), B('preston', "I'm sure the college can afford another apron. 💸", T(126), E(126))] },
  // 127 I picked up a towel and helped Wren wipe the counter. 128 My hands were shaking, not from anger, from math. 129 Preston's family donated money to Briarwood. 130 His dad's name was on a library wing. 131 Guys like me didn't win fights with guys whose last name was architecture.
  { t0: T(127), t1: E(128), set: 'caf', cam: TALK,
    acts: { eli: CUS('eli', { x: 2.2, z: -4.4, ry: -.9, poses: [[0, 'reach'], [T(127, .4), 'scrub'], [T(128), 'nervous']], faces: [[0, 'determined'], [T(128), 'worried']] }), wren: WRT({ poses: [[0, 'scrub'], [T(128), 'idle']], faces: [[0, 'deadpan'], [T(128), 'smile']] }) },
    items: { towel: { k: [[0, hand('eli', 'R', [0, -.35, .2])]] }, spill: { hide: T(128), k: [[0, [.4, 2.82, -6.1]]] } },
    ov: [L('🧻 I GRABBED A TOWEL — HELPED WIPE THE COUNTER', T(127), E(127), { size: 60 }), L('🫨 SHAKING... NOT FROM ANGER — FROM MATH 🧮', T(128), E(128), { size: 62 })] },
  { t0: T(129), t1: E(131), set: 'lib', cam: { p: [0, 7.4, 13], p2: [0, 7, 11.6], l: [0, 6, -12], fov: 46 },
    acts: { eli: st({ x: -4, z: 5, ry: .9, poses: [[0, 'walk'], [T(130), 'lookUp'], [T(131), 'sad']], move: [[0, T(130), { x: -1.4, z: 4, ry: .3 }], [T(130), T(130, .4), { ry: 2.6 }], [T(131), T(131, .3), { ry: .3 }]], faces: [[0, 'worried'], [T(131), 'sad']] }) },
    ov: [L('💰 PRESTON\'S FAMILY — DONORS', T(129), E(129)), { k: 'txt', text: '🏛️ THE HALE LIBRARY WING', t0: T(130), t1: E(131), x: 50, y: 24, size: 90, color: '#d4af37' }, L('🏗️ HIS LAST NAME = ARCHITECTURE', T(131), E(131), { y: 86, color: RED })] },
  // 132 Wren looked at me and said, very quietly, 133 "You didn't have to do that." 134 I said, 135 "Yeah, 136 I did. 137 Otherwise I'd have to eat lunch with myself, 138 and I'm annoying enough already."
  { t0: T(132), t1: PDUR, set: 'caf', cam: TALK,
    acts: { wren: WRT({ poses: [[0, 'idle'], [T(133), 'holdHand'], [T(137), 'laugh']], talk: [[T(133), E(133)]], faces: [[0, 'smile'], [T(137), 'laugh']] }),
      eli: CUS('eli', { x: 2.2, z: -4.4, ry: -.9, poses: [[0, 'scrub'], [T(135), 'shrug'], [T(136), 'nod'], [T(137), 'point'], [T(138), 'laugh']], talk: [[T(135), PDUR]], faces: [[0, 'smile'], [T(137), 'happy']] }) },
    items: { towel: { k: [[0, hand('eli', 'R', [0, -.35, .2])]] } },
    ov: [B('wren', "You didn't have to do that. 💚", T(133), E(133)), B('eli', 'Yeah... I did. 🙂', T(134), E(136)), B('eli', "Otherwise I'd eat lunch with myself — and I'm annoying enough already. 😅", T(137), PDUR)] },
];
