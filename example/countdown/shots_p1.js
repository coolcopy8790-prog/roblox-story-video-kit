// COUNTDOWN — section 1 (0–41): café cold open, Caleb's 41 seconds, June, Sofia's reset, the power begins
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
const O = 0;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const sitAt = (x, z, ry, o = {}) => st({ x, z, y: 1.1, ry, poses: [[0, 'sit']], ...o });
// café: counter z -11 (front face -10), June behind it. Front aisle z≈10.5 is free. Sofia: table (5,-6.5) north bench facing +z
const CROWD = { jake: sitAt(-3.8, 8.25, PI, { poses: [[0, 'sitLookDown']] }), ava: sitAt(4, 1.75, PI, { poses: [[0, 'sitEatFork']] }), zoe: sitAt(-5, -1.75, 0, { poses: [[0, 'sitEatFork']] }), lily: sitAt(-6.2, 4.75, 0, { poses: [[0, 'sitTalk']] }) };
const SOF = sitAt(5, -8.25, 0, { poses: [[0, 'sitWrite']] });
const SBK = { sbook: { k: [[0, [5, 2.6, -7.3]]] } };
const NP = { x: 1.7, z: 10.5, ry: -.62 }, CP = { x: -1.7, z: 10.5, ry: .62 };
const CT = (a, b) => TM('caleb', a, b, [[0, 41, 41 / C[14][0]]]);
const ROW = (x, z) => ({ x, z: z + .45, ry: PI, y: 1.1, poses: [[0, 'sit']] });
const TWO = { p: [0, 5.6, 19.5], p2: [0, 5.4, 18.2], l: [0, 4.3, 10.5], fov: 38 };
export const SHOTS = [
  // 0 Forty-one seconds.
  { t0: 0, t1: E(0), set: 'cafe', cam: { p: [-.6, 6.2, 17.6], p2: [-1, 6, 16.8], l: [-6.4, 5.4, 10.8], fov: 38 },
    acts: { caleb: st({ x: -9.5, z: 10.8, ry: PI / 2, poses: [[0, 'walk']], move: [[0, E(0), { x: -6 }]] }), lily: CROWD.lily, zoe: CROWD.zoe },
    ov: [CT(0, E(0)), L('⏳ FORTY-ONE SECONDS', .1, E(0))] },
  // 1 That was the number floating above my best friend's head when he walked into the campus café, 2 and nobody else could see it.
  { t0: T(1), t1: E(2), set: 'cafe', cam: { p: [0, 9, 24], p2: [0, 8.6, 22.6], l: [0, 3.6, 3], fov: 46 },
    acts: { caleb: st({ x: -6, z: 10.8, ry: PI / 2, poses: [[0, 'walk'], [T(2, .2), 'wave']], move: [[T(1), T(2, .2), { x: -1.6, z: 10.5 }]], faces: [[0, 'happy']] }),
      noahE: st({ ...NP, poses: [[0, 'idle'], [T(2), 'lookUp']], faces: [[0, 'smile'], [T(2), 'worried']] }), june: st({ x: 2.4, z: -12.1, ry: 0 }), sofia: SOF, ...CROWD },
    items: { cup: { k: [[0, hand('noahE', 'R', [0, -.35, .1])]] }, ...SBK },
    ov: [CT(T(1), E(2)), L('👦🏾 MY BEST FRIEND — CALEB', T(1), T(1, .55)), L('☕ THE CAMPUS CAFÉ', T(1, .55), E(1)), L('🙈 ...AND NOBODY ELSE COULD SEE IT', T(2), E(2))] },
  // 3 "Caleb," 4 I said very calmly, 5 "whatever you're about to do, 6 do it in the next forty-one seconds."
  { t0: T(3), t1: E(6), set: 'cafe', cam: TWO,
    acts: { caleb: st({ ...CP, poses: [[0, 'idle']], faces: [[0, 'happy'], [T(5), 'deadpan']] }),
      noahE: st({ ...NP, poses: [[0, 'idle'], [T(4), 'present'], [T(6), 'point']], faces: [[0, 'smile'], [T(6), 'determined']], talk: [[T(3), E(3)], [T(5), E(6)]] }), ...CROWD },
    items: { cup: { k: [[0, hand('noahE', 'L', [0, -.35, .1])]] } },
    ov: [CT(T(3), E(6)), B('noahE', 'Caleb.', T(3), E(3)), L('😐 ...VERY CALMLY', T(4), E(4)), B('noahE', "Whatever you're about to do...", T(5), E(5)), B('noahE', '...do it in the next 41 SECONDS!', T(6), E(6))] },
  // 7 He blinked at me. 8 "Do what?" 9 "Confess." 10 "Confess what?" 11 "Your feelings."
  { t0: T(7), t1: E(11), set: 'cafe', cam: { p: [0, 5.4, 17.4], l: [0, 4.4, 10.5], fov: 36 },
    acts: { caleb: st({ ...CP, poses: [[0, 'idle'], [T(8), 'shrug'], [T(10), 'headshake']], faces: [[0, 'deadpan'], [T(9), 'shock']], talk: [[T(8), E(8)], [T(10), E(10)]] }),
      noahE: st({ ...NP, poses: [[0, 'idle'], [T(9), 'point'], [T(11), 'present']], faces: [[0, 'smile'], [T(9), 'determined']], talk: [[T(9), E(9)], [T(11), E(11)]] }) },
    items: { cup: { k: [[0, hand('noahE', 'L', [0, -.35, .1])]] } },
    ov: [CT(T(7), E(11)), L('😑 HE BLINKED AT ME', T(7), E(7)), B('caleb', 'Do what?', T(8), E(8)), B('noahE', 'Confess.', T(9), E(9)), B('caleb', 'Confess WHAT?', T(10), E(10)), B('noahE', 'Your feelings. ❤️', T(11), E(11))] },
  // 12 "To June. 13 She's right there."
  { t0: T(12), t1: E(13), set: 'cafe', cam: { p: [2.4, 5.6, -1.6], p2: [2.4, 5.4, -3.4], l: [2.4, 4.2, -12], fov: 42 },
    acts: { june: st({ x: 2.4, z: -12.1, ry: 0, poses: [[0, 'idle'], [T(13), 'wave']], faces: [[0, 'happy']] }) },
    items: { cupF: { k: [[0, [4.4, 2.95, -10.6]]] } },
    ov: [L('☕ TO JUNE.', T(12), E(12)), L("👉 SHE'S RIGHT THERE.", T(13), E(13)), B('june', 'Next! 😊', T(13), E(13))] },
  // 14 The number hit zero.
  { t0: T(14), t1: E(14), set: 'cafe', cam: { p: [-1, 6.2, 16], p2: [-1.2, 6.1, 15.2], l: [-1.6, 5.6, 10.5], fov: 34 },
    acts: { caleb: st({ ...CP, ry: .2, poses: [[0, 'idle']], faces: [[0, 'shock']] }), noahE: st({ ...NP, faces: [[0, 'shock']] }) },
    ov: [CT(T(14), E(14)), L('🔴 00:00 — THE NUMBER HIT ZERO', T(14), E(14), { color: RED, stamp: 1 })], sfx: [[T(14), 'ding']] },
  // 15 Caleb turned around, 16 walked straight to the counter, and said, "June, I've liked you since September, 17 and I've rehearsed this in the shower forty times."
  { t0: T(15), t1: E(17), set: 'cafe', cam: { p: [-1.2, 8.6, 6], p2: [-.6, 8, 2], l: [1.4, 3.8, -9.4], fov: 46 },
    acts: { caleb: st({ ...CP, ry: PI, poses: [[0, 'walk'], [T(16, .35), 'armsOpen'], [T(17), 'present']], move: [[T(15), T(16, .35), { x: .2, z: -8.4 }]], faces: [[0, 'determined']], talk: [[T(16, .35), E(17)]] }),
      june: st({ x: 2.4, z: -12.1, ry: 0, poses: [[0, 'idle']], faces: [[0, 'smile'], [T(16, .5), 'shock']] }), sofia: SOF, ...CROWD },
    items: { cup2: { k: [[0, hand('june', 'L', [0, -.35, .1])]] }, ...SBK },
    ov: [B('caleb', "June, I've liked you since SEPTEMBER...", T(16, .35), E(16)), L('📅 SINCE SEPTEMBER', T(16, .35), E(16)), B('caleb', "...and I've rehearsed this in the shower 40 times!", T(17), E(17)), L('🚿 x40', T(17), E(17))] },
  // 18 June dropped a cup.
  { t0: T(18), t1: E(18), set: 'cafe', cam: { p: [5, 5.6, -3.8], l: [2.4, 3.8, -11], fov: 42 },
    acts: { caleb: st({ x: .2, z: -8.4, ry: PI - .3, poses: [[0, 'present']] }), june: st({ x: 2.4, z: -12.1, ry: 0, poses: [[0, 'idle'], [T(18, .2), 'startled']], faces: [[0, 'shock']] }) },
    items: { cup2: { k: [[0, hand('june', 'L', [0, -.35, .1])], [T(18, .2), hand('june', 'L', [0, -.35, .1])], [E(18), [3.2, .25, -9.4], { r: [1.5, 0, .4], arc: 1 }]] } },
    ov: [L('☕💥 JUNE DROPPED A CUP', T(18), E(18))], sfx: [[T(18, .75), 'crash']] },
  // 19 And across the room, above Sofia Lane's head, a brand-new countdown appeared.
  { t0: T(19), t1: E(19), set: 'cafe', cam: { p: [5, 7.2, 2.8], p2: [5, 7, 1.6], l: [5, 5, -8.25], fov: 44 },
    acts: { sofia: { ...SOF, poses: [[0, 'sitWrite'], [T(19, .4), 'sitLaugh']], faces: [[0, 'smile'], [T(19, .4), 'happy']] } },
    items: SBK,
    ov: [TM('sofia', T(19, .5), E(19), [[T(19, .5), 9, 0]]), L('🎨 SOFIA LANE', T(19), T(19, .5)), L('✨ A BRAND-NEW COUNTDOWN', T(19, .5), E(19))], sfx: [[T(19, .5), 'magic']] },
  // 20 It ticked down to three seconds, 21 then reset to seven days. 22 Again.
  { t0: T(20), t1: E(22), set: 'cafe', cam: { p: [5, 6.8, -.6], l: [5, 5.6, -8.25], fov: 42 },
    acts: { sofia: { ...SOF, poses: [[0, 'sitWrite'], [T(21), 'sitSad']], faces: [[0, 'nervous'], [T(21), 'sad']] } },
    items: SBK,
    ov: [TM('sofia', T(20), E(22), [[T(20), 9, (9 - 3) / (E(20) - T(20))], [E(20), 3, 0], [T(21), 7 * DAY, 1]], { s: 1.3 }), L('⏳ ...3 SECONDS', T(20), E(20)), L('🔄 RESET: 7 DAYS', T(21), E(21), { color: RED }), L('😩 AGAIN.', T(22), E(22), { stamp: 1 })],
    sfx: [[T(20), 'tick'], [T(21), 'rewind']] },
  // 23 So whose confession was about to happen, 24 and why did my crush's countdown keep restarting?
  { t0: T(23), t1: E(24), set: 'cafe', cam: { p: [2.2, 5.8, 2.4], p2: [2.2, 5.6, 3.4], l: [1.7, 4.6, 10.5], fov: 44 },
    acts: { noahE: st({ ...NP, ry: PI + .2, poses: [[0, 'shrug'], [T(24), 'scratch']], faces: [[0, 'worried']] }), ...CROWD },
    ov: [QM('noahE', T(23), E(24)), L('❓ WHOSE CONFESSION?', T(23), E(23)), L("🔄 WHY DOES MY CRUSH'S TIMER KEEP RESTARTING?", T(24), E(24), { size: 74 })] },
  // 25 Okay. 26 Deep breath. 27 Let me explain the worst superpower in history.
  { t0: T(25), t1: E(27), set: 'dark', cam: { p: [0, 4.4, 11], p2: [0, 4.2, 9.4], l: [0, 3.4, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'idle'], [T(26), 'armsOpen'], [T(27), 'present']], faces: [[0, 'nervous'], [T(26), 'deadpan'], [T(27), 'smile']], talk: [[T(27), E(27)]] }) },
    ov: [L('OKAY.', T(25), E(25)), L('😮‍💨 DEEP BREATH...', T(26), E(26)), L('THE WORST SUPERPOWER IN HISTORY', T(27), E(27), { stamp: 1, color: GOLD, size: 76 })] },
  // 28 Three weeks ago, 29 I woke up,
  { t0: T(28), t1: E(29), set: 'dormN', filter: FB, cam: { p: [-.6, 5.6, 4.6], l: [-5, 2.6, -1.6], fov: 42 },
    acts: { noahE: st({ x: -5, z: -1.2, y: 2.3, ry: 0, poses: [[0, 'sleep'], [T(29), 'sit']], faces: [[0, 'sleep'], [T(29), 'deadpan']], move: [[T(29), T(29, .2), { y: 1.35, ry: .96 }]] }) },
    ov: [L('⏪ THREE WEEKS AGO', T(28), E(29)), { k: 'zzz', who: 'noahE', t0: T(28), t1: T(29) }], sfx: [[T(29), 'tick']] },
  // 30 went to brush my teeth, 31 and saw a glowing gold timer over my roommate's head in the mirror.
  { t0: T(30), t1: E(31), set: 'bath', filter: FB, cam: { p: [1.8, 6.6, 3.8], p2: [1.6, 6.4, 3], l: [-.4, 5, -6], fov: 46 },
    acts: { noahE: st({ x: -1.4, z: -2.6, ry: PI, poses: [[0, 'scrub'], [T(31, .3), 'startled']], faces: [[0, 'deadpan'], [T(31, .3), 'shock']] }), noahM: st({ x: -1.4, z: -7.4, ry: 0, poses: [[0, 'scrub'], [T(31, .3), 'startled']], faces: [[0, 'deadpan'], [T(31, .3), 'shock']] }),
      roomie: st({ x: -4.6, z: .2, ry: PI, poses: [[0, 'walk'], [T(31), 'idle']], move: [[T(30), T(31), { x: -3.6 }]] }), roomieM: st({ x: -4.6, z: -10.2, ry: 0, poses: [[0, 'walk'], [T(31), 'idle']], move: [[T(30), T(31), { x: -3.6 }]] }) },
    items: { brush: { k: [[0, hand('noahE', 'R', [0, -.3, .2])]] } },
    ov: [L('🪥 BRUSHING MY TEETH', T(30), E(30)), TM('roomieM', T(31), E(31), [[T(31), 11 * DAY + 5 * HR, 1]]), L('✨ A GOLD TIMER — OVER MY ROOMMATE, IN THE MIRROR', T(31), E(31), { size: 66 })], sfx: [[T(31), 'magic']] },
  // 32 I assumed I was dying.
  { t0: T(32), t1: E(32), set: 'bath', filter: FB, cam: { p: [0, 5.4, 5.4], l: [0, 4.4, -2.6], fov: 40 },
    acts: { noahE: st({ x: 0, z: -2, ry: 0, poses: [[0, 'grabFace']], faces: [[0, 'scream']] }) },
    ov: [L('💀 I ASSUMED I WAS DYING', T(32), E(32))] },
  // 33 Then I went to class and saw timers over half the lecture hall.
  { t0: T(33), t1: E(33), set: 'lecture', cam: { p: [0, 10, 17], p2: [0, 9.6, 15.4], l: [0, 3, -1], fov: 50 },
    acts: { noahE: st({ x: 9, z: 10, ry: -PI * .8, poses: [[0, 'walk'], [T(33, .4), 'idle']], move: [[T(33), T(33, .4), { x: 8, z: 7.6 }]], faces: [[0, 'smile'], [T(33, .4), 'shock']] }),
      lily: ROW(-5, -3.5), jake: ROW(0, -3.5), ava: ROW(5, -3.5), ben: ROW(-5, 0), zoe: ROW(0, 0), max: ROW(5, 0), kia: ROW(-5, 3.5), histGirl: ROW(0, 3.5), histGuy: ROW(5, 3.5) },
    ov: [L('🏫 THE LECTURE HALL', T(33), T(33, .4)), L('⏳ TIMERS OVER HALF THE ROOM!', T(33, .4), E(33)), TM('lily', T(33, .3), E(33), 2 * DAY + 3 * HR, { s: .8 }), TM('max', T(33, .4), E(33), 9 * DAY, { s: .8 }), TM('kia', T(33, .45), E(33), 3 * HR + 12 * MIN, { s: .8 }), TM('histGirl', T(33, .5), E(33), 6 * MIN, { s: .8 })] },
  // 34 Not everyone. 35 Just some people. 36 The quiet ones. 37 The nervous ones.
  { t0: T(34), t1: E(37), set: 'lecture', cam: { p: [1, 8.4, -8.2], p2: [.8, 8.2, -7.6], l: [0, 3, 3], fov: 56 },
    acts: { jake: { ...ROW(0, -3.5), poses: [[0, 'sitLaugh']] }, ben: { ...ROW(-5, 0), poses: [[0, 'sitTalk']] }, zoe: { ...ROW(0, 0), poses: [[0, 'sitLookDown']], faces: [[0, 'smile']] }, max: { ...ROW(5, 0), poses: [[0, 'sitShiver']], faces: [[0, 'nervous']] }, ava: ROW(5, -3.5), lily: ROW(-5, -3.5) },
    items: { book: { k: [[0, hand('zoe', 'R', [0, -.3, .25]), { r: [-1.2, 0, 0] }]] } },
    ov: [L('❌ NOT EVERYONE', T(34), E(34)), L('👀 JUST SOME PEOPLE', T(35), E(35)), TM('zoe', T(35), E(37), 40 * MIN), TM('max', T(35), E(37), 9 * DAY), L('🤫 THE QUIET ONES', T(36), E(36)), L('😰 THE NERVOUS ONES', T(37), E(37))] },
  // 38 The ones who write three drafts of a text message and then send "haha yeah."
  { t0: T(38), t1: E(38), set: 'lecture', cam: { p: [5.8, 6.4, -5], l: [5, 4.4, .6], fov: 50 },
    acts: { max: { ...ROW(5, 0), poses: [[0, 'sitHold']], faces: [[0, 'nervous']] } },
    items: { phone: { k: [[0, hand('max', 'R', [0, -.3, .2])]] } },
    ov: [TM('max', T(38), E(38), 9 * DAY), CARD(T(38), E(38), [[T(38), 'Draft 1: I really like you and...', { strike: T(38, .25), sw: 95 }], [T(38, .25), 'Draft 2: hey so I was thinking...', { strike: T(38, .5), sw: 95 }], [T(38, .5), 'Draft 3: do u wanna maybe...', { strike: T(38, .7), sw: 95 }], [T(38, .75), 'SENT: "haha yeah." 😐', { color: '#d2343b' }]], { title: '📱 3 DRAFTS...', x: 620, y: 430, w: 900, size: 48 })] },
  // 39 It took me four days of extremely scientific observation, 40 meaning staring at strangers like a raccoon, 41 to work out the rule.
  { t0: T(39), t1: E(41), set: 'quad', cam: { p: [-12, 5.2, 12], p2: [-11.6, 5, 11], l: [-10, 3.6, 3.5], fov: 44 },
    acts: { noahE: st({ x: -10, z: 3.5, y: 1.1, ry: .5, poses: [[0, 'sitWrite'], [T(40), 'sitPoint'], [T(41), 'sitPresent']], faces: [[0, 'determined'], [T(40), 'smug'], [T(41), 'happy']] }),
      ava: st({ x: -4, z: 6, ry: -PI / 2, poses: [[0, 'walk']], move: [[T(39), E(41), { x: -6.5 }]], faces: [[0, 'deadpan']] }) },
    items: { book2: { k: [[0, hand('noahE', 'L', [0, -.3, .25]), { r: [-1, 0, 0] }]] }, pen: { k: [[0, hand('noahE', 'R', [0, -.3, .1])]] } },
    ov: [L('🔬 4 DAYS OF "SCIENTIFIC OBSERVATION"', T(39), E(39), { size: 80 }), L('🦝 STARING AT STRANGERS LIKE A RACCOON', T(40), E(40), { size: 80 }), TM('ava', T(40), E(41), 5 * HR + 20 * MIN), L('📜 ...TO WORK OUT THE RULE', T(41), E(41))] },
];
