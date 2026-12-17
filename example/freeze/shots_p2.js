// FREEZE — section 2 (37–67): resume, the three rules, the summer before college, grandma's jar
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN, FRZ } from './h.js';
const O = 37;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const DK = { p: [0, 4.8, 12], p2: [0, 4.6, 10.6], l: [0, 3.8, 0], fov: 40 };
const RULES = (a, b, n) => CARD(a, b, [[a, '1. I AGE during the pause ⏳'], ...(n > 1 ? [[a, '2. Objects keep their MOMENTUM ☕'] ] : []), ...(n > 2 ? [[a, '3. Never the same MINUTE twice 🕐']] : [])], { title: '📜 THE RULES', x: 1340, y: 440, w: 820, size: 46 });
// kitchen: shelf (-1, 5.4, -5.6); grandma (-1, 0, -3.4) facing +z; teen Ethan (2.8, 0, -1.4)
const GMA = st({ x: -1, z: -3.6, ry: .2, poses: [[0, 'idle']], faces: [[0, 'smile']] });
const KC = { p: [3, 6, 9], p2: [2.6, 5.8, 8], l: [0, 4, -3], fov: 42 };
const JAR0 = [-1, 5.75, -5.6], JARF = [-1.05, 5.2, -3.9];
export const SHOTS = [
  // 37 When the ten seconds end, everything resumes like nothing happened, 38 except whatever I moved stays moved.
  { t0: T(37), t1: E(38), set: 'quadG', cam: { p: [0, 5.6, 16], p2: [0, 5.4, 14.8], l: [0, 4.2, 4], fov: 44 },
    acts: { ethan: st({ x: 0, z: 5, ry: 0, poses: [[0, 'idle'], [T(38), 'holdUp']], faces: [[0, 'smile'], [T(38), 'smug']] }), jake: st({ x: -3, z: 2, ry: PI / 2, poses: [[0, 'walk']], move: [[T(37), E(38), { x: 2 }]] }), ava: st({ x: 3, z: 1, ry: -PI / 2, poses: [[0, 'run']], move: [[T(37), E(38), { x: -3 }]] }), zoe: st({ x: 5.4, z: 5, ry: -.6, poses: [[0, 'startled']], faces: [[0, 'shock']] }) },
    items: { phone: { k: [[0, hand('ethan', 'R', [0, -.3, .2])]] } },
    ov: [{ k: 'rain', t0: T(37), t1: E(38) }, L('▶️ ...EVERYTHING RESUMES', T(37), E(37)), L('📱 WHATEVER I MOVED — STAYS MOVED', T(38), E(38))], sfx: [[T(37), 'rain']] },
  // 39 Which sounds amazing until you learn the rules, 40 and trust me, 41 the rules are where the universe hides the bill.
  { t0: T(39), t1: E(41), set: 'dark', cam: DK,
    acts: { ethan: st({ x: -2, z: 0, ry: .3, poses: [[0, 'thumbs'], [T(40), 'point'], [T(41), 'shrug']], faces: [[0, 'happy'], [T(41), 'deadpan']] }) },
    ov: [L('🤩 SOUNDS AMAZING...', T(39), E(39)), L('...UNTIL YOU LEARN THE RULES', T(40), E(40)), CARD(T(41), E(41), [[T(41), 'Time pause ............ 10 sec'], [T(41, .3), 'TOTAL DUE: 😬', { color: '#d2343b' }]], { title: '🧾 THE BILL', x: 1340, y: 450, w: 720, size: 48 })] },
  // 42 Rule one: 43 I age during the pause. 44 Ten frozen seconds still count on my body. 45 Do it fifty times a day and I have lived almost ten extra minutes nobody else has.
  { t0: T(42), t1: E(45), set: 'dark', cam: DK,
    acts: { ethan: st({ x: -2, z: 0, ry: .3, poses: [[0, 'present'], [T(43), 'lookDown'], [T(45), 'shrug']], faces: [[0, 'determined'], [T(43), 'worried']] }) },
    ov: [RULES(T(42), E(45), 1), L('1️⃣ RULE ONE', T(42), E(42), { stamp: 1 }), L('👴 I AGE DURING THE PAUSE', T(43), E(43)), L('⏳ 10 FROZEN SECONDS STILL COUNT', T(44), E(44)), { k: 'counter', t0: T(45), t1: E(45), a: 1, b: 50, fmt: '⏸ x{n} A DAY = +10 EXTRA MINUTES', x: 50, y: 14, size: 66, color: GOLD }] },
  // 46 Rule two: 47 objects keep their momentum. 48 A falling cup stays a falling cup. 49 I can slide a tray under it, 50 but I cannot politely cancel gravity.
  { t0: T(46), t1: E(47), set: 'dark', cam: DK, acts: { ethan: st({ x: -2, z: 0, ry: .3, poses: [[0, 'present']], faces: [[0, 'determined']] }) },
    ov: [RULES(T(46), E(47), 2), L('2️⃣ RULE TWO', T(46), E(46), { stamp: 1 }), L('➡️ OBJECTS KEEP THEIR MOMENTUM', T(47), E(47))] },
  { t0: T(48), t1: E(50), set: 'cafe', cam: { p: [2.2, 5.2, .4], l: [1.2, 3, -8], fov: 44 },
    acts: { ethan: st({ x: 2.8, z: -7.2, ry: -.6, poses: [[0, 'idle'], [T(49), 'tray']], faces: [[0, 'shock'], [T(49), 'determined'], [T(50), 'deadpan']] }) },
    items: { latte: { k: [[0, [.6, 4.2, -8.8]], [T(48), [.6, 3.4, -8.8], { r: [.6, 0, 0], lin: 1 }], [T(49), [.6, 3.4, -8.8], { r: [.6, 0, 0] }], [E(50), [.6, 1.7, -8.6], { r: [1.2, 0, 0], lin: 1 }]] }, tray: { k: [[0, [3.4, 2.6, -8]], [T(49), [3.4, 2.6, -8]], [T(49, .7), [.7, 1.5, -8.6]]] } },
    ov: [...FRZ(T(48), E(49)), L('☕⬇️ A FALLING CUP STAYS A FALLING CUP', T(48), E(48), { size: 74 }), L('🍽️ I CAN SLIDE A TRAY UNDER IT...', T(49), E(49)), L('🙅 ...BUT I CANNOT CANCEL GRAVITY', T(50), E(50))], sfx: [[E(50) - .2, 'thump']] },
  // 51 Rule three, 52 the annoying one: I cannot pause the same minute twice. 53 After a freeze, 54 I have to wait until the clock moves into a fresh minute.
  { t0: T(51), t1: E(52), set: 'dark', cam: DK, acts: { ethan: st({ x: -2, z: 0, ry: .3, poses: [[0, 'present'], [T(52), 'cross']], faces: [[0, 'annoyed']] }) },
    ov: [RULES(T(51), E(52), 3), L('3️⃣ RULE THREE — THE ANNOYING ONE', T(51), E(51), { size: 74 }), L('🚫 NEVER THE SAME MINUTE TWICE', T(52), E(52))] },
  { t0: T(53), t1: E(54), set: 'quad', cam: { p: [0, 8, 2], p2: [0, 10, -6], l: [0, 19, -40], fov: 40 },
    acts: {},
    ov: [L('⏸️ AFTER A FREEZE...', T(53), E(53)), L('🕐 ...WAIT FOR A FRESH MINUTE', T(54), E(54)), { k: 'counter', t0: T(54), t1: E(54), a: 10, b: 60, fmt: '⏳ 0:{n}', x: 50, y: 86, size: 80 }], sfx: [[T(54), 'tick']] },
  // 55 Ten seconds of god mode, 56 then at least fifty seconds of being a normal, fragile, 57 coffee-dodging human.
  { t0: T(55), t1: E(55), set: 'dark', cam: DK, acts: { ethan: st({ x: 0, z: 0, ry: 0, poses: [[0, 'cool']], faces: [[0, 'smug']] }) },
    ov: [...FRZ(T(55), E(55)), L('⚡ 10 SECONDS OF GOD MODE', T(55), E(55), { color: GOLD, stamp: 1 }), { k: 'spark', who: 'ethan', t0: T(55), t1: E(55) }] },
  { t0: T(56), t1: E(57), set: 'cafe', cam: { p: [0, 5.6, 19.4], l: [0, 4.2, 10.5], fov: 38 },
    acts: { ethan: st({ x: 0, z: 10.5, ry: 0, poses: [[0, 'nervous'], [T(57), 'stepBack']], faces: [[0, 'worried'], [T(57), 'scream']] }) },
    items: { latte: { show: T(57), k: [[T(57), [.6, 7, 10.8]], [E(57), [.4, 4.6, 11], { r: [PI, 0, 0], lin: 1 }]] } },
    ov: [L('🫠 50 SECONDS OF A NORMAL, FRAGILE...', T(56), E(56)), L('☕🏃 ...COFFEE-DODGING HUMAN', T(57), E(57))] },
  // 58 I got the power three years ago, 59 the summer before college, 60 which is the worst possible time to become a part-time time wizard because nobody gives you a manual.
  { t0: T(58), t1: E(60), set: 'dorm', filter: FB, cam: { p: [0, 5.6, 11], p2: [0, 5.4, 9.8], l: [.6, 4, 0], fov: 42 },
    acts: { ethan: st({ x: .6, z: 0, ry: 0, poses: [[0, 'idle'], [T(59), 'wave'], [T(60), 'magic']], faces: [[0, 'smile'], [T(60), 'nervous']] }) },
    ov: [L('⏪ 3 YEARS AGO', T(58), E(58)), L('☀️ THE SUMMER BEFORE COLLEGE', T(59), E(59)), L('🧙 PART-TIME TIME WIZARD — NO MANUAL 📕❌', T(60), E(60), { size: 70 }), { k: 'spark', who: 'ethan', t0: T(60), t1: E(60) }] },
  // 61 I was seventeen, standing in my grandmother's kitchen, 62 and a glass jar slipped off the shelf toward her head.
  { t0: T(61), t1: E(62), set: 'kitchen', filter: FB, cam: KC,
    acts: { grandma: { ...GMA, poses: [[0, 'idle'], [T(62), 'lookDown']] }, ethan: st({ x: 3, z: -1.4, ry: -.9, poses: [[0, 'idle'], [T(62, .4), 'startled']], faces: [[0, 'smile'], [T(62, .4), 'shock']] }) },
    items: { jarG: { k: [[0, JAR0], [T(62), JAR0], [E(62), [-1, 5.5, -4.6], { r: [.5, 0, .3], lin: 1 }]] } },
    ov: [L('🧑 17 YEARS OLD — GRANDMA\'S KITCHEN', T(61), E(61), { size: 74 }), L('🫙 A GLASS JAR SLIPPED...', T(62), E(62))] },
  // 63 I remember thinking "no, no, no, hold on" — and the jar stopped in mid-air, 64 inches from her hair.
  { t0: T(63), t1: E(64), set: 'kitchen', filter: FB, cam: { p: [1.6, 5.8, 4.6], p2: [1.2, 5.6, 3.8], l: [-1, 4.8, -3.8], fov: 40 },
    acts: { grandma: { ...GMA, poses: [[0, 'lookDown']], freezeAt: 0 }, ethan: st({ x: 3, z: -1.4, ry: -.9, poses: [[0, 'reach']], faces: [[0, 'scream']], talk: [[T(63), T(63, .5)]] }) },
    items: { jarG: { k: [[0, [-1, 5.5, -4.6], { r: [.5, 0, .3] }], [T(63, .5), JARF, { r: [.9, 0, .4], lin: 1 }], [E(64), JARF, { r: [.9, 0, .4] }]] } },
    ov: [B('ethan', 'No, no, no — HOLD ON!', T(63), T(63, .5)), ...FRZ(T(63, .5), E(64)), L('🫙 STOPPED IN MID-AIR...', T(63, .5), E(63)), L('📏 ...INCHES FROM HER HAIR', T(64), E(64))], sfx: [[T(63, .5), 'sting']] },
  // 65 I grabbed it, 66 set it down, and time restarted. 67 Grandma said, "Nice catch."
  { t0: T(65), t1: E(67), set: 'kitchen', filter: FB, cam: KC,
    acts: { grandma: { ...GMA, poses: [[0, 'lookDown'], [T(67), 'thumbs']], freezeAt: 0, thawAt: T(66, .6), faces: [[0, 'smile'], [T(67), 'happy']], talk: [[T(67), E(67)]] },
      ethan: st({ x: 3, z: -1.4, ry: -.9, poses: [[0, 'walk'], [T(65, .5), 'reach'], [T(66), 'give'], [T(67), 'nervous']], move: [[T(65), T(65, .5), { x: .4, z: -2.6 }], [T(66), T(66, .5), { x: 2.4, z: -.8 }]], faces: [[0, 'determined'], [T(67), 'nervous']] } ) },
    items: { jarG: { k: [[0, JARF, { r: [.9, 0, .4] }], [T(65, .5), JARF, { r: [.9, 0, .4] }], [T(65, .8), hand('ethan', 'R', [0, -.4, .2])], [T(66), hand('ethan', 'R', [0, -.4, .2])], [T(66, .5), [.4, 3.1, 0]]] } },
    ov: [...FRZ(T(65), T(66, .6)), L('✋ I GRABBED IT', T(65), E(65)), L('▶️ ...TIME RESTARTED', T(66, .5), E(66)), B('grandma', 'Nice catch! 😊', T(67), E(67))] },
];
