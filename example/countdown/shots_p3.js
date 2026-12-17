// COUNTDOWN — section 3 (79–104): Sofia & the map, her timer appears, reset on day six, "science first"
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
const O = 79;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const NP = { x: 1.7, z: 10.5, ry: -.62 }, SP = { x: -1.7, z: 10.5, ry: .62 };
const TWO = { p: [0, 5.6, 19.5], p2: [0, 5.4, 18.4], l: [0, 4.3, 10.5], fov: 38 };
const BN = (x, o = {}) => st({ x, z: 3.5, y: 1.1, ry: 0, poses: [[0, 'sit']], ...o });
const BCAM = { p: [-10, 5.4, 14], p2: [-10, 5.2, 12.8], l: [-10, 3.8, 3.5], fov: 40 };
const SOF6 = 6 * DAY + 4 * HR + 11 * MIN;
export const SHOTS = [
  // 79 As for Sofia Lane, 80 I had liked her since freshman orientation, when she sat next to me, looked at my terrible hand-drawn campus map, and said,
  { t0: T(79), t1: E(80), set: 'quad', filter: FB, cam: BCAM,
    acts: { noahE: BN(-11, { poses: [[0, 'sitHold']], faces: [[0, 'worried']] }), sofia: st({ x: -4, z: 4.4, ry: -PI / 2, poses: [[0, 'walk'], [T(80, .3), 'sit'], [T(80, .6), 'sitPoint']], move: [[T(79), T(80, .3), { x: -9, z: 3.5, ry: -.3 }]], faces: [[0, 'smile'], [T(80, .6), 'happy']] }) },
    items: { map: { k: [[0, hand('noahE', 'R', [-.3, -.35, .35]), { r: [-.5, 0, 0] }]] } },
    ov: [L('🎨 SOFIA LANE', T(79), E(79)), L('⏪ FRESHMAN ORIENTATION', T(80), T(80, .45)), L('🗺️ MY TERRIBLE HAND-DRAWN MAP', T(80, .45), E(80))] },
  // 81 "You have drawn the library in the lake." 82 She fixed it in red pen.
  { t0: T(81), t1: E(82), set: 'quad', filter: FB, cam: { p: [-10, 5.2, 12], p2: [-10, 5.1, 11.2], l: [-10, 4, 3.5], fov: 36 },
    acts: { noahE: BN(-11, { poses: [[0, 'sitHold']], faces: [[0, 'shock'], [T(82), 'smile']] }), sofia: BN(-9, { ry: -.3, poses: [[0, 'sitPoint'], [T(82), 'sitWrite']], faces: [[0, 'laugh'], [T(82), 'happy']], talk: [[T(81), E(81)]] }) },
    items: { map: { k: [[0, hand('noahE', 'R', [-.3, -.35, .35]), { r: [-.5, 0, 0] }]] }, pen: { k: [[T(82), hand('sofia', 'R', [0, -.3, .1])]] } },
    ov: [B('sofia', 'You drew the library... IN THE LAKE. 📚🌊', T(81), E(81)), L('🖍️ SHE FIXED IT — IN RED PEN', T(82), E(82))] },
  // 83 I kept that map. 84 It's been two years. 85 I have said approximately four hundred normal sentences to her and zero brave ones.
  { t0: T(83), t1: E(84), set: 'dorm', cam: { p: [1.6, 5.2, 9], l: [1.6, 4.4, 0], fov: 38 },
    acts: { noahE: st({ x: 1.6, z: 0, ry: 0, poses: [[0, 'holdUp']], faces: [[0, 'happy'], [T(84), 'worried']] }) },
    items: { map: { k: [[0, hand('noahE', 'R', [-.35, -.1, .3])]] } },
    ov: [L('🗺️ I KEPT THAT MAP.', T(83), E(83)), L('📅 ...IT\'S BEEN TWO YEARS', T(84), E(84))] },
  { t0: T(85), t1: E(85), set: 'cafe', cam: TWO,
    acts: { noahE: st({ ...NP, poses: [[0, 'talk']], faces: [[0, 'smile']], talk: [[T(85), E(85)]] }), sofia: st({ ...SP, poses: [[0, 'nod']], faces: [[0, 'smile']] }) },
    ov: [{ k: 'counter', t0: T(85), t1: E(85), a: 0, b: 400, fmt: '💬 NORMAL SENTENCES: {n}', x: 50, y: 14, size: 76, dur: (E(85) - T(85)) * .6 }, L('🦁 BRAVE ONES: 0', T(85, .6), E(85), { y: 86, color: RED })] },
  // 86 Her timer appeared for the first time on a Tuesday, 87 right as she laughed at something I said,
  { t0: T(86), t1: E(87), set: 'cafe', cam: TWO,
    acts: { noahE: st({ ...NP, poses: [[0, 'talk'], [T(87), 'shrug']], faces: [[0, 'smile']], talk: [[T(86), T(87, .5)]] }), sofia: st({ ...SP, poses: [[0, 'idle'], [T(87), 'laughHold']], faces: [[0, 'smile'], [T(87), 'laugh']] }) },
    items: { cup: { k: [[0, hand('noahE', 'L', [0, -.35, .1])]] } },
    ov: [L('📅 A TUESDAY', T(86), T(86, .5)), TM('sofia', T(86, .5), E(87), SOF6 + 30), L('😂 ...SHE LAUGHED AT SOMETHING I SAID', T(87), E(87))], sfx: [[T(86, .5), 'magic']] },
  // 88 Six days, 89 four hours, eleven minutes.
  { t0: T(88), t1: E(89), set: 'cafe', cam: { p: [-1.4, 5.8, 16.4], p2: [-1.5, 5.7, 15.4], l: [-1.7, 5, 10.5], fov: 36 },
    acts: { sofia: st({ ...SP, poses: [[0, 'laughHold']], faces: [[0, 'laugh']] }) },
    ov: [TM('sofia', T(88), E(89), SOF6, { s: 1.4 }), L('6 DAYS...', T(88), E(88)), L('...4 HOURS, 11 MINUTES', T(89), E(89))], sfx: [[T(88), 'tick']] },
  // 90 I nearly dropped my coffee. 91 Six days until Sofia Lane confessed her feelings to someone.
  { t0: T(90), t1: E(91), set: 'cafe', cam: { p: [1.4, 5.6, 16], l: [1.7, 4.4, 10.5], fov: 36 },
    acts: { noahE: st({ ...NP, poses: [[0, 'startled'], [T(91), 'sad']], faces: [[0, 'shock'], [T(91), 'worried']] }) },
    items: { cup: { k: [[0, hand('noahE', 'L', [0, -.35, .1])], [T(90, .3), [2.6, 1.6, 11.4], { r: [.8, 0, .5] }], [T(90, .6), hand('noahE', 'L', [0, -.35, .1])]] } },
    ov: [L('☕😱 I NEARLY DROPPED MY COFFEE', T(90), E(90)), L('6 DAYS UNTIL SOFIA CONFESSES... TO SOMEONE 💔', T(91), E(91), { size: 70 })] },
  // 92 I spent that week being the most supportive friend in the northern hemisphere while quietly dying inside.
  { t0: T(92), t1: E(92), set: 'quad', cam: { p: [8, 6, 16], p2: [2, 6, 16], l: [0, 4, 5], fov: 44 },
    acts: { noahE: st({ x: 6, z: 6, ry: -PI / 2, poses: [[0, 'walkCarry']], move: [[T(92), E(92), { x: -4 }]], faces: [[0, 'happy'], [T(92, .55), 'sad']] }), sofia: st({ x: 7.6, z: 4.6, ry: -PI / 2, poses: [[0, 'walk']], move: [[T(92), E(92), { x: -2.4 }]], faces: [[0, 'happy']] }) },
    items: { book: { k: [[0, hand('noahE', 'R', [-.3, -.2, .3])]] }, book2: { k: [[0, hand('noahE', 'R', [-.3, .0, .3])]] } },
    ov: [TM('sofia', T(92), E(92), [[T(92), 5 * DAY + 2 * HR, 30000]]), L('🌍 MOST SUPPORTIVE FRIEND IN THE NORTHERN HEMISPHERE', T(92), T(92, .55), { size: 62 }), L('💔 ...QUIETLY DYING INSIDE', T(92, .55), E(92)), { k: 'tint', t0: T(92, .55), t1: E(92), color: '#203050', a: .25 }] },
  // 93 Then, on day six, with three seconds left, 94 standing right in front of me, 95 her timer reset to seven days.
  { t0: T(93), t1: E(95), set: 'quad', cam: { p: [0, 5.6, 16], p2: [0, 5.4, 14.6], l: [0, 4.6, 6], fov: 38 },
    acts: { noahE: st({ x: 1.6, z: 6, ry: -.6, poses: [[0, 'idle'], [T(95), 'shrug']], faces: [[0, 'nervous'], [T(95), 'deadpan']] }), sofia: st({ x: -1.6, z: 6, ry: .6, poses: [[0, 'nervous'], [T(94), 'idle'], [T(95), 'lookDown']], faces: [[0, 'nervous'], [T(95), 'sad']] }) },
    ov: [TM('sofia', T(93), E(95), [[T(93), 9, 6 / (E(94) - T(93))], [E(94), 3, 0], [T(95), 7 * DAY, 1]], { s: 1.2 }), L('📅 DAY SIX — 3 SECONDS LEFT', T(93), E(93)), L('👀 ...RIGHT IN FRONT OF ME', T(94), E(94)), L('🔄 RESET: 7 DAYS', T(95), E(95), { color: RED, stamp: 1 })],
    sfx: [[T(95), 'rewind']] },
  // 96 Like the universe had hit snooze on my life.
  { t0: T(96), t1: E(96), set: 'quad', cam: { p: [1.4, 5.4, 12], l: [1.6, 4.6, 6], fov: 38 },
    acts: { noahE: st({ x: 1.6, z: 6, ry: -.2, poses: [[0, 'coverFace']], faces: [[0, 'sad']] }) },
    ov: [L('⏰💤 THE UNIVERSE HIT SNOOZE ON MY LIFE', T(96), E(96), { size: 76 })], sfx: [[T(96), 'alarm']] },
  // 97 Naturally, 98 I did what any rational person would do. 99 I tested the power on everyone except the one person it mattered for.
  { t0: T(97), t1: E(99), set: 'dark', cam: { p: [0, 4.6, 13], p2: [0, 4.4, 11.6], l: [0, 3.6, 0], fov: 42 },
    acts: { noahE: st({ x: -2.4, z: 0, ry: .3, poses: [[0, 'idle'], [T(98), 'thinkHand'], [T(99), 'present']], faces: [[0, 'smug'], [T(99), 'determined']] }),
      jake: st({ x: 1.6, z: -2.4, ry: -.2, showAt: T(99) }), ava: st({ x: 3.6, z: -2.4, ry: -.3, showAt: T(99, .1) }), ben: st({ x: 5.6, z: -2.4, ry: -.4, showAt: T(99, .2) }),
      sofia: st({ x: 7, z: 1.6, ry: -.6, showAt: T(99, .55), poses: [[0, 'cross']], faces: [[0, 'deadpan']] }) },
    items: { clip: { k: [[0, hand('noahE', 'L', [0, -.3, .2])]] } },
    ov: [L('NATURALLY...', T(97), E(97)), L('🧠 WHAT ANY RATIONAL PERSON WOULD DO', T(98), E(98)), L('🧪 I TESTED EVERYONE...', T(99), T(99, .55)), L('...EXCEPT THE ONE WHO MATTERED ❌', T(99, .55), E(99), { color: RED })] },
  // 100 Science first. 101 Feelings later. 102 That was my motto, 103 and it was going to ruin everything, 104 but at the time it sounded great.
  { t0: T(100), t1: E(104), set: 'dorm', cam: { p: [-.4, 5.4, 9.6], p2: [-.2, 5.2, 8.6], l: [.4, 4.2, 0], fov: 42 },
    acts: { noahE: st({ x: 2, z: 0, ry: -.3, poses: [[0, 'present'], [T(101), 'point'], [T(103), 'nervous'], [T(104), 'thumbs']], faces: [[0, 'determined'], [T(103), 'worried'], [T(104), 'happy']], talk: [[T(100), E(102)]] }) },
    items: { clip: { k: [[0, hand('noahE', 'L', [0, -.3, .2])]] } },
    ov: [CARD(T(100), E(102), [[T(100), '1. SCIENCE FIRST 🔬'], [T(101), '2. FEELINGS LATER ❤️', { strike: T(101, .6), sw: 90 }]], { title: '📜 MY MOTTO', x: 600, y: 400, w: 760, size: 58 }),
      L('⚠️ ...IT WAS GOING TO RUIN EVERYTHING', T(103), E(103), { color: RED }), L('👍 ...BUT IT SOUNDED GREAT AT THE TIME', T(104), E(104))], sfx: [[T(103), 'sting']] },
];
