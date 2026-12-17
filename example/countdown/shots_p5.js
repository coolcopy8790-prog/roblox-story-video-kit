// COUNTDOWN — section 5 (137–173): Caleb unavailable, June morning shift, the wizard, Sofia's weird timer
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
const O = 137;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const CAL = st({ x: -3.4, z: 1.6, y: 1.45, ry: .9, poses: [[0, 'sit']] });
const DCAM = { p: [-1, 5.6, 11.4], p2: [-1, 5.4, 10.2], l: [-1.4, 3.8, .6], fov: 42 };
const NP = { x: 1.7, z: 10.5, ry: -.62 }, CP = { x: -1.7, z: 10.5, ry: .62 };
const TWO = { p: [0, 5.6, 19.5], p2: [0, 5.4, 18.4], l: [0, 4.3, 10.5], fov: 38 };
const JUNE = st({ x: 2.4, z: -12.1, ry: 0, poses: [[0, 'idle']] });
const SOFT = 7 * DAY;
export const SHOTS = [
  // 137 "I don't have a crush," 138 he told me. 139 "I'm emotionally unavailable."
  { t0: T(137), t1: E(139), set: 'dorm', cam: DCAM,
    acts: { caleb: { ...CAL, poses: [[0, 'sitHold'], [T(139), 'cool']], faces: [[0, 'deadpan'], [T(139), 'smug']], talk: [[T(137), E(137)], [T(139), E(139)]] }, noahE: st({ x: 2, z: 1.2, ry: -PI / 2 + .5, poses: [[0, 'cross']], faces: [[0, 'deadpan']] }) },
    items: { phone: { k: [[0, hand('caleb', 'R', [0, -.3, .2])]] } },
    ov: [TM('caleb', T(137), E(139), 19 * DAY), B('caleb', "I don't have a crush.", T(137), E(138)), B('caleb', "I'm emotionally UNAVAILABLE. 😎", T(139), E(139))] },

  // 140 "You cried at a dog food commercial yesterday." 141 "That dog had a family, Noah."
  { t0: T(140), t1: E(141), set: 'dorm', cam: DCAM,
    acts: { caleb: { ...CAL, poses: [[0, 'sitHold'], [T(141), 'sitCover']], faces: [[0, 'smug'], [T(141), 'sad']], talk: [[T(141), E(141)]] }, noahE: st({ x: 2, z: 1.2, ry: -PI / 2 + .5, poses: [[0, 'point']], faces: [[0, 'deadpan']], talk: [[T(140), E(140)]] }) },
    items: { phone: { k: [[0, hand('caleb', 'R', [0, -.3, .2])]] } },
    ov: [TM('caleb', T(140), E(141), 19 * DAY), B('noahE', 'You cried at a DOG FOOD ad! 🐶', T(140), E(140)), B('caleb', 'That dog had a FAMILY, Noah. 😭', T(141), E(141))] },
  // 142 Then June started working the morning shift at the café,
  { t0: T(142), t1: E(142), set: 'cafe', cam: { p: [1, 6.2, 1.6], p2: [1.4, 6, 0], l: [2, 4, -11], fov: 44 },
    acts: { june: { ...JUNE, poses: [[0, 'wave']], faces: [[0, 'happy']] }, caleb: st({ x: .4, z: -7.6, ry: PI - .2, poses: [[0, 'idle']], faces: [[0, 'kiss']] }) },
    items: { cup2: { k: [[0, hand('june', 'L', [0, -.35, .1])]] } },
    ov: [L('☀️ JUNE — THE MORNING SHIFT', T(142), E(142)), { k: 'hearts', who: 'caleb', t0: T(142, .4), t1: E(142) }] },
  // 143 and Caleb's timer dropped to two days, 144 then six hours, 145 then, that morning, 146 forty-one seconds.
  { t0: T(143), t1: E(146), set: 'cafe', cam: { p: [-1.4, 6, 16.6], p2: [-1.5, 5.8, 15.6], l: [-1.7, 6.2, 10.5], fov: 36 },
    acts: { caleb: st({ ...CP, poses: [[0, 'idle'], [T(146), 'nervous']], faces: [[0, 'smile'], [T(146), 'nervous']] }) },
    ov: [TM('caleb', T(143), E(146), [[T(143), 2 * DAY, 0], [T(144), 6 * HR, 0], [T(146), 41, 0]], { s: 1.3 }), L('⏬ 2 DAYS', T(143), E(143)), L('⏬ 6 HOURS', T(144), E(144)), L('☀️ THAT MORNING...', T(145), E(145)), L('⏳ 41 SECONDS', T(146), E(146), { color: RED })], sfx: [[T(143), 'tick'], [T(144), 'tick'], [T(146), 'tick']] },
  // 147 You already know how that ended. 148 June dropped a cup, 149 said she'd liked him since October,
  { t0: T(147), t1: E(149), set: 'cafe', cam: { p: [5, 5.8, -3.4], l: [2.2, 4, -10.6], fov: 44 },
    acts: { caleb: st({ x: .2, z: -8.4, ry: PI - .3, poses: [[0, 'present'], [T(149), 'idle']], faces: [[0, 'determined'], [T(149), 'happy']] }),
      june: { ...JUNE, poses: [[0, 'idle'], [T(148), 'startled'], [T(149), 'armsOpen']], faces: [[0, 'smile'], [T(148), 'shock'], [T(149), 'happy']], talk: [[T(149), E(149)]] } },
    items: { cup2: { k: [[0, hand('june', 'L', [0, -.35, .1])], [T(148, .1), hand('june', 'L', [0, -.35, .1])], [E(148), [3.2, .25, -9.4], { r: [1.5, 0, .4], arc: 1 }]] } },
    ov: [L('⏩ YOU ALREADY KNOW HOW THAT ENDED', T(147), E(147)), L('☕💥', T(148), E(148), { size: 120 }), B('june', "I've liked you since OCTOBER! 🥹", T(149), E(149)), { k: 'hearts', who: 'june', t0: T(149, .3), t1: E(149) }], sfx: [[T(148, .6), 'crash']] },
  // 150 and Caleb looked at me like I was a wizard.
  { t0: T(150), t1: E(150), set: 'cafe', cam: { p: [1, 5.8, 16], l: [1.6, 4.6, 10.5], fov: 36 },
    acts: { noahE: st({ ...NP, poses: [[0, 'magic']], faces: [[0, 'smug']] }), caleb: st({ ...CP, x: -3, poses: [[0, 'point']], faces: [[0, 'shock']] }) },
    ov: [L('🧙 ...LIKE I WAS A WIZARD', T(150), E(150)), { k: 'spark', who: 'noahE', t0: T(150), t1: E(150) }], sfx: [[T(150), 'magic']] },
  // 151 "How did you know?" 152 he whispered. 153 "Lucky guess," I said.
  { t0: T(151), t1: E(153), set: 'cafe', cam: TWO,
    acts: { caleb: st({ ...CP, poses: [[0, 'whisper']], faces: [[0, 'shock']], talk: [[T(151), E(151)]] }), noahE: st({ ...NP, poses: [[0, 'idle'], [T(153), 'shrug']], faces: [[0, 'smile'], [T(153), 'smug']], talk: [[T(153), E(153)]] }) },
    ov: [B('caleb', 'How did you KNOW? 😲', T(151), E(151)), L('🤫 ...HE WHISPERED', T(152), E(152)), B('noahE', 'Lucky guess. 🤷', T(153), E(153))] },
  // 154 "Also, 155 you have rehearsed that speech in the shower. 156 Our walls are thin. 157 I know the whole thing. 158 There's a part about destiny." 159 He did not deny it.
  { t0: T(154), t1: E(159), set: 'cafe', cam: { p: [0, 5.4, 17.6], p2: [0, 5.2, 16], l: [0, 4.4, 10.5], fov: 36 },
    acts: { caleb: st({ ...CP, poses: [[0, 'idle'], [T(156), 'coverFace'], [T(159), 'cross']], faces: [[0, 'nervous'], [T(159), 'deadpan']] }),
      noahE: st({ ...NP, poses: [[0, 'point'], [T(156), 'point'], [T(157), 'present'], [T(158), 'armsOpen']], faces: [[0, 'smug'], [T(158), 'happy']], talk: [[T(154), E(158)]] }) },
    ov: [B('noahE', 'Also...', T(154), E(154)), B('noahE', 'You rehearsed that speech in the SHOWER. 🚿', T(155), E(155)), B('noahE', 'Our walls are thin. 🧱', T(156), E(156)), B('noahE', 'I know the WHOLE thing.', T(157), E(157)), B('noahE', "There's a part about DESTINY. ✨", T(158), E(158)), L('🤐 HE DID NOT DENY IT', T(159), E(159))] },
  // 160 That was my first real payoff. 161 The power worked. 162 It worked perfectly.
  { t0: T(160), t1: E(162), set: 'quad', cam: { p: [0, 5.6, 16], p2: [0, 5.4, 14.4], l: [0, 4.4, 6], fov: 40 },
    acts: { noahE: st({ x: 0, z: 6, ry: 0, poses: [[0, 'cheer'], [T(161), 'thumbs'], [T(162), 'dance']], faces: [[0, 'happy']] }) },
    ov: [L('🏆 MY FIRST REAL PAYOFF', T(160), E(160)), L('✅ THE POWER WORKED', T(161), E(161)), L('💯 IT WORKED PERFECTLY', T(162), E(162), { color: GOLD, stamp: 1 }), { k: 'spark', who: 'noahE', t0: T(160), t1: E(160) }] },
  // 163 Which made Sofia's timer the most frustrating object in the universe. 164 Because hers kept doing something no one else's did.
  { t0: T(163), t1: E(164), set: 'sketch', cam: { p: [0, 6.2, 9.4], p2: [0, 6, 8.2], l: [0, 4.4, -3], fov: 42 },
    acts: { sofia: st({ x: 0, z: -3, y: 1.05, ry: 0, poses: [[0, 'sitWrite']], faces: [[0, 'smile']] }), noahE: st({ x: 3.4, z: 3.2, ry: -2.4, poses: [[0, 'cross']], faces: [[0, 'annoyed']] }) },
    items: { sbook: { k: [[0, [0, 2.6, -1.6]]] } },
    ov: [TM('sofia', T(163), E(164), [[T(163), 3 * DAY + 2 * HR, 1]], { flick: [T(164, .3), E(164)] }), L('😤 THE MOST FRUSTRATING OBJECT IN THE UNIVERSE', T(163), E(163), { size: 64 }), L("🤨 IT DID SOMETHING NO ONE ELSE'S DID", T(164), E(164), { size: 72 })] },
  // 165 It would count down normally for days. 166 Six days. 167 Three days. 168 One day.
  { t0: T(165), t1: E(168), set: 'quad', cam: { p: [6, 6, 17], p2: [0, 6, 17], l: [0, 4.4, 5], fov: 42 },
    acts: { sofia: st({ x: 7, z: 5, ry: -PI / 2, poses: [[0, 'walk']], move: [[T(165), E(168), { x: -6 }]], faces: [[0, 'smile']] }) },
    items: { sbook: { k: [[0, hand('sofia', 'R', [-.25, -.25, .3])]] } },
    ov: [TM('sofia', T(165), E(168), [[T(165), 6 * DAY + 20 * HR, 20000], [T(166), 6 * DAY, 400], [T(167), 3 * DAY, 400], [T(168), 1 * DAY, 400]], { s: 1.2 }), L('📉 COUNTING DOWN NORMALLY... FOR DAYS', T(165), E(165), { size: 74 }), L('6 DAYS', T(166), E(166)), L('3 DAYS', T(167), E(167)), L('1 DAY', T(168), E(168))] },
  // 169 Then, in the final minutes, it would speed up, 170 slow down, 171 flicker like a bad neon sign, and reset.
  { t0: T(169), t1: E(171), set: 'quad', cam: { p: [-1.6, 5.8, 13], l: [-1.8, 5.4, 6], fov: 36 },
    acts: { sofia: st({ x: -1.8, z: 6, ry: .3, poses: [[0, 'idle'], [T(171), 'lookDown']], faces: [[0, 'nervous'], [T(171, .6), 'sad']] }) },
    ov: [TM('sofia', T(169), E(171), [[T(169), 4 * MIN, 60], [T(170), 4 * MIN - (E(169) - T(169)) * 60, .15], [T(171, .6), SOFT, 1]], { s: 1.5, flick: [T(171), T(171, .6)] }),
      L('⏩ THE FINAL MINUTES: SPEED UP!', T(169), E(169)), L('🐢 ...SLOW DOWN', T(170), E(170)), L('💡 FLICKER... AND RESET 🔄', T(171), E(171), { color: RED })], sfx: [[T(171, .6), 'rewind']] },
  // 172 Always when she was near me. 173 Always.
  { t0: T(172), t1: E(173), set: 'quad', cam: { p: [0, 5.8, 17], p2: [0, 5.6, 15.4], l: [0, 4.4, 6], fov: 40 },
    acts: { sofia: st({ x: -1.8, z: 6, ry: .5, poses: [[0, 'idle']], faces: [[0, 'sad']] }), noahE: st({ x: 7, z: 6.4, ry: -PI / 2, poses: [[0, 'walk'], [T(172, .6), 'idle']], move: [[T(172), T(172, .6), { x: 1.8, ry: -.6 }]], faces: [[0, 'smile'], [T(173), 'worried']] }) },
    ov: [TM('sofia', T(172), E(173), [[T(172), 2 * MIN, 1]], { flick: [T(172, .5), E(173)] }), L('📍 ALWAYS WHEN SHE WAS NEAR ME', T(172), E(172)), L('ALWAYS.', T(173), E(173), { stamp: 1, color: RED })] },
];
