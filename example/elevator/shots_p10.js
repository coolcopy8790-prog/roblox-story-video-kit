// LIFT — section 10 (308–359): "because I'm busy", the drop, breathe with me, her laugh on my shoulder — to be continued
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
import { LA, LZ, SA, SZ, W, W2, S2, CA, CZ, HANDS, BAT, IC, CLOCK, SAL, SALC } from './lh.js';
const O = 308;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
const VEND = C[C.length - 1][1];
export const DUR = PDUR;
const TOTE = { tote: { k: [[0, [2.9, .5, -2.6]]] } };
const A = (o = {}) => SA({ x: -1.1, ry: .5, ...o }), Z = (o = {}) => SZ({ x: 1.1, ry: -.5, ...o });
const CL = (o = {}) => ({ arman: A({ x: -.75, ry: .35, poses: [[0, 'sitHold']], ...(o.a || {}) }), zara: Z({ x: .75, ry: -.35, poses: [[0, 'sitHold']], ...(o.z || {}) }) });
const DROP = (a) => ({ p: [0, 5.2, 11], l: [0, 3, -2], fov: 44, shake: [a, a + 1.2] });
const LOOSE = { portfolio: { k: [[0, [1.6, .5, -1.2], { r: [-1.5, 0, 0] }]] }, water: { k: [[0, [-.4, .25, -1.4], { r: [0, 0, PI / 2] }]] }, ...TOTE };
const MIC = { mic: { k: [[0, hand('salim', 'R', [0, -.3, .15])]] } };
export const SHOTS = [
  // 308 "Because I'm busy." 309 It was not an answer. 310 It was a door left open by exactly one inch, 311 and I was too scared to push it.
  { t0: T(308), t1: E(308), set: 'liftA', cam: { p: [.4, 4.4, 7.2], l: [.7, 2.9, -2.4], fov: 40 },
    acts: { zara: Z({ ry: -1, poses: [[0, 'sitTalk']], faces: [[0, 'smug']], talk: [[T(308), E(308)]] }), arman: A({ ry: 1 }) },
    items: TOTE, ov: [B('zara', "Because... I'm BUSY. 😏", T(308), E(308))] },
  { t0: T(309), t1: E(311), set: 'liftA', cam: CA,
    acts: { arman: A({ ry: .9, poses: [[0, 'sitThink'], [T(310), 'sitPresent'], [T(311), 'sitShiver']], faces: [[0, 'shock'], [T(311), 'nervous']] }), zara: Z({ ry: -1 }) },
    items: TOTE, ov: [L('❌ IT WAS NOT AN ANSWER', T(309), E(309)), L('🚪 A DOOR — LEFT OPEN EXACTLY ONE INCH', T(310), E(310)), L('😰 ...TOO SCARED TO PUSH IT', T(311), E(311))] },
  // 312 That is when the elevator dropped. 313 Not far. 314 Maybe three inches. 315 But three inches in the dark, 316 in a metal box hanging in a shaft, 317 feels like the Earth has changed its mind about you.
  { t0: T(312), t1: E(314), set: 'liftD', cam: DROP(T(312)),
    acts: { arman: A({ poses: [[0, 'sitShiver']], faces: [[0, 'scream']], move: [[T(312), T(312, .3), { y: .1 }], [T(312, .3), T(312, .6), { y: .42 }]] }), zara: Z({ poses: [[0, 'sitShiver']], faces: [[0, 'scream']], move: [[T(312), T(312, .3), { y: .1 }], [T(312, .3), T(312, .6), { y: .42 }]] }) },
    items: TOTE, ov: [L('⬇️💥 THE ELEVATOR DROPPED', T(312), E(312), { color: RED, stamp: 1 }), L('...NOT FAR.', T(313), E(313)), L('📏 MAYBE 3 INCHES', T(314), E(314))], sfx: [[T(312), 'slam'], [T(312, .2), 'crash']] },
  { t0: T(315), t1: E(317), set: 'liftD', cam: { p: [0, 7, 15], p2: [0, 8, 18], l: [0, 3.6, -1], fov: 46 },
    acts: { arman: A({ poses: [[0, 'sitShiver']], faces: [[0, 'scream']] }), zara: Z({ poses: [[0, 'sitCover']], faces: [[0, 'scream']] }) },
    items: TOTE, ov: [L('⬛ 3 INCHES IN THE DARK...', T(315), E(315)), L('📦 A METAL BOX — HANGING IN A SHAFT', T(316), E(316)), L('🌍 ...THE EARTH CHANGED ITS MIND ABOUT YOU', T(317), E(317), { size: 62 })], sfx: [[T(316), 'creak']] },
  // 318 Zara screamed. 319 I screamed. 320 The portfolio slid. 321 The water bottle rolled.
  { t0: T(318), t1: E(319), set: 'liftA', cam: { ...S2, shake: [T(318), E(319)] },
    acts: { zara: Z({ poses: [[0, 'sitShiver']], faces: [[0, 'scream']] }), arman: A({ poses: [[0, 'sit'], [T(319), 'sitShiver']], faces: [[0, 'shock'], [T(319), 'scream']] }) },
    items: TOTE, ov: [L('😱 ZARA SCREAMED', T(318), E(318)), L('😱 I SCREAMED', T(319), E(319))], sfx: [[T(318), 'scream'], [T(319), 'scream']] },
  { t0: T(320), t1: E(321), set: 'liftA', cam: { p: [0, 3.6, 5.6], l: [0, .6, -1.4], fov: 44 },
    acts: CL(),
    items: { portfolio: { k: [[0, [1.6, .5, -1.6], { r: [-1.5, 0, 0] }], [E(320), [3.4, .1, -1], { r: [-1.57, 0, .4] }]] }, water: { k: [[0, [-.4, .4, -1.6]], [T(321), [-.4, .25, -1.4], { r: [0, 0, PI / 2] }], [E(321), [-3.4, .25, 1], { r: [0, 0, PI / 2], lin: 1 }]] }, ...TOTE },
    ov: [L('🗂️➡️ THE PORTFOLIO SLID', T(320), E(320)), L('💧🔄 THE WATER BOTTLE ROLLED', T(321), E(321))], sfx: [[T(320), 'scrape']] },
  // 322 And Zara's hand found mine again, 323 except this time it was not an accident of darkness. 324 She grabbed my hand, 325 pulled herself close, 326 and held on with both hands while the cables groaned above us.
  { t0: T(322), t1: E(323), set: 'liftA', cam: HANDS,
    acts: { arman: A({ poses: [[0, 'sitShiver'], [T(322, .4), 'sitHold']] }), zara: Z({ poses: [[0, 'sitReach'], [T(322, .4), 'sitHold']], move: [[T(322), T(322, .4), { x: .8 }]] }) },
    items: LOOSE, ov: [L('🤝 HER HAND FOUND MINE AGAIN...', T(322), E(322)), L('❌🌑 ...NOT AN ACCIDENT OF DARKNESS THIS TIME', T(323), E(323), { size: 62 })], sfx: [[T(322, .4), 'heart']] },
  { t0: T(324), t1: E(326), set: 'liftA', cam: { p: [0, 4.4, 8], p2: [0, 4.2, 7], l: [0, 2.8, -2.2], fov: 40 },
    acts: { zara: Z({ x: .8, poses: [[0, 'sitReach'], [T(325), 'sitHold']], move: [[T(325), E(325), { x: .55, ry: -.2 }]], faces: [[0, 'scream'], [T(326), 'worried']] }), arman: A({ x: -.8, poses: [[0, 'sitHold']], move: [[T(325), E(325), { x: -.6, ry: .2 }]], faces: [[0, 'shock']] }) },
    items: LOOSE, ov: [L('✊ SHE GRABBED MY HAND', T(324), E(324)), L('🫂 PULLED HERSELF CLOSE', T(325), E(325)), L('🙏 BOTH HANDS — WHILE THE CABLES GROANED', T(326), E(326))], sfx: [[T(326), 'groan']] },
  // 327 "Don't let go," she said again, 328 but this time she was shaking. 329 "I won't," 330 I said. 331 "I've got you. 332 Breathe with me. 333 In. 334 Out. 335 In. 336 Out."
  { t0: T(327), t1: E(328), set: 'liftA', cam: CZ,
    acts: { zara: Z({ x: .55, ry: -.2, poses: [[0, 'sitShiver']], faces: [[0, 'sad']], talk: [[T(327), E(327)]] }), arman: A({ x: -.6, ry: .2, poses: [[0, 'sitHold']] }) },
    items: LOOSE, ov: [B('zara', "Don't let go...", T(327), E(327)), L('😰 ...THIS TIME — SHE WAS SHAKING', T(328), E(328))] },
  { t0: T(329), t1: E(336), set: 'liftA', cam: { p: [0, 4.2, 7.4], p2: [0, 4, 6.4], l: [0, 2.9, -2.2], fov: 40 },
    acts: { arman: A({ x: -.6, ry: .3, poses: [[0, 'sitHold'], [T(332), 'sitPresent'], [T(333), 'sitHold'], [T(334), 'sitPresent'], [T(335), 'sitHold'], [T(336), 'sitPresent']], faces: [[0, 'determined'], [T(331), 'smile']], talk: [[T(329), E(332)]] }),
      zara: Z({ x: .55, ry: -.3, poses: [[0, 'sitShiver'], [T(333), 'sitHold']], faces: [[0, 'sad'], [T(335), 'smile']] }) },
    items: LOOSE, ov: [B('arman', "I won't.", T(329), E(330)), B('arman', "I've got you. 💪", T(331), E(331)), B('arman', 'Breathe with me...', T(332), E(332)), L('🌬️ IN...', T(333), E(333)), L('💨 OUT...', T(334), E(334)), L('🌬️ IN...', T(335), E(335)), L('💨 OUT.', T(336), E(336))] },
  // 337 We breathed together until the groaning stopped. 338 The emergency light steadied. 339 Mr. Salim's voice came through, shaky for the first time. 340 "That was the brake settling. 341 You are safe. 342 Please stay seated."
  { t0: T(337), t1: E(338), set: 'liftA', cam: W, acts: CL({ a: { x: -.6, ry: .2 }, z: { x: .55, ry: -.2 } }), items: LOOSE,
    ov: [L('🫁 WE BREATHED TOGETHER — THE GROANING STOPPED', T(337), E(337), { size: 62 }), L('💡 THE EMERGENCY LIGHT STEADIED', T(338), E(338))] },
  { t0: T(339), t1: E(342), set: 'pipe', cam: SALC,
    acts: { salim: SAL({ poses: [[0, 'mic'], [T(341), 'phoneEarTalk']], faces: [[0, 'worried'], [T(341), 'smile']], talk: [[T(340), E(342)]] }) },
    items: MIC, ov: [L('📢 MR. SALIM — SHAKY FOR THE FIRST TIME', T(339), E(339)), B('salim', 'That was the brake settling...', T(340), E(340)), B('salim', 'You are SAFE. 🙏', T(341), E(341)), B('salim', 'Please stay seated.', T(342), E(342))] },
  // 343 Zara did not let go of my hand. 344 I did not let go of hers. 345 We sat there, 346 fingers locked, 347 pretending this was purely a safety procedure.
  { t0: T(343), t1: E(347), set: 'liftA', cam: { p: [0, 3.8, 7.4], p2: [0, 3.6, 6.4], l: [0, 2.4, -2.2], fov: 40 },
    acts: CL({ a: { x: -.6, ry: .2, faces: [[0, 'nervous'], [T(347), 'smug']] }, z: { x: .55, ry: -.2, faces: [[0, 'smile'], [T(347), 'smug']] } }), items: LOOSE,
    ov: [L('🤝 ZARA DIDN\'T LET GO', T(343), E(343)), L('🤝 I DIDN\'T LET GO', T(344), E(344)), L('🔒 FINGERS LOCKED...', T(345), E(346)), L('🦺 ...PURELY A "SAFETY PROCEDURE"', T(347), E(347))] },
  // 348 "Your hand is less sweaty now," she whispered. 349 "Premium fear sweat has levels," I whispered back. 350 She laughed into my shoulder. 351 My shoulder.
  { t0: T(348), t1: E(349), set: 'liftA', cam: S2,
    acts: CL({ a: { x: -.6, ry: .4, poses: [[0, 'sitHold'], [T(349), 'sitWhisper']], faces: [[0, 'smile'], [T(349), 'smug']], talk: [[T(349), E(349)]] }, z: { x: .55, ry: -.4, poses: [[0, 'sitWhisper']], faces: [[0, 'smile']], talk: [[T(348), E(348)]] } }), items: LOOSE,
    ov: [B('zara', 'Your hand is less sweaty now... 🤫', T(348), E(348)), B('arman', 'Premium fear sweat has LEVELS. 💎', T(349), E(349))] },
  { t0: T(350), t1: E(353), set: 'liftA', cam: { p: [0, 4.2, 6.8], p2: [0, 4, 6], l: [0, 3, -2.2], fov: 40 },
    acts: { arman: A({ x: -.6, ry: .2, poses: [[0, 'sitHold']], faces: [[0, 'shock'], [T(352), 'kiss']] }), zara: Z({ x: .2, ry: -.6, poses: [[0, 'sitLaughHide']], move: [[T(350), T(350, .5), { x: -.05, ry: -1 }]], faces: [[0, 'laugh']] }) },
    items: LOOSE, ov: [L('😂 SHE LAUGHED INTO MY SHOULDER', T(350), E(350)), L('MY. SHOULDER.', T(351), E(351), { stamp: 1, color: GOLD }), L('💞 ZARA — LAUGHING INTO MY SHOULDER...', T(352), E(352)), L('🤝 ...HOLDING MY HAND ON PURPOSE', T(353), E(353)), { k: 'hearts', who: 'arman', t0: T(351), t1: E(353) }], sfx: [[T(351), 'heart']] },
  // 354 and somewhere in the lobby Hamza was knowing a guy. 355 The rescue estimate was still a mystery. 356 My phone said 24 percent.
  { t0: T(354), t1: E(354), set: 'lobby', cam: { p: [0, 6.8, 1.6], l: [0, 4.4, -9], fov: 46 },
    acts: { hamza: st({ x: -1.6, z: -9, ry: .4, poses: [[0, 'phoneEarTalk']], faces: [[0, 'smug']], talk: [[T(354), E(354)]] }), kabir: st({ x: 2, z: -9.4, ry: -.5, poses: [[0, 'eat']], faces: [[0, 'deadpan']] }) },
    items: { phone2: { k: [[0, hand('hamza', 'R', [0, -.3, .2])]] }, snacks: { k: [[0, hand('kabir', 'L', [0, -.5, .1])]] } },
    ov: [L('📞😎 ...IN THE LOBBY, HAMZA WAS "KNOWING A GUY"', T(354), E(354), { size: 60 })] },
  { t0: T(355), t1: E(356), set: 'liftA', cam: W2, acts: CL({ a: { x: -.6, ry: .2 }, z: { x: .2, ry: -1, poses: [[0, 'sitHold']], faces: [[0, 'smile']] } }), items: LOOSE,
    ov: [CLOCK('HOUR 5 · ESTIMATE: ???', T(355), E(356)), L('🚒❓ THE RESCUE ESTIMATE — STILL A MYSTERY', T(355), E(355), { size: 62 }), BAT(T(356), E(356), 31, 24), L('🔋 MY PHONE: 24%', T(356), E(356))] },
  // 357 And for the first time in two years, I thought: 358 maybe the sentence behind my teeth was not stuck. 359 Maybe it was just waiting for a room with no exit.
  { t0: T(357), t1: VEND, set: 'liftA', cam: { p: [0, 4.4, 8.4], p2: [0, 4.8, 12], l: [0, 2.8, -2.2], fov: 40 },
    acts: { arman: A({ x: -.6, ry: .2, poses: [[0, 'sitHold'], [T(358), 'sitThink'], [T(359), 'sitHold']], faces: [[0, 'smile'], [T(358), 'determined'], [T(359), 'happy']] }), zara: Z({ x: .2, ry: -1, poses: [[0, 'sitHold']], faces: [[0, 'smile']] }) },
    items: LOOSE, ov: [L('💭 FOR THE FIRST TIME IN TWO YEARS...', T(357), E(357)), L('🦷 MAYBE THE SENTENCE WASN\'T STUCK...', T(358), E(358)), L('🚪❌ ...JUST WAITING FOR A ROOM WITH NO EXIT', T(359), VEND, { size: 62, color: GOLD })], sfx: [[T(359), 'heart']] },
  // end card
  { t0: VEND, t1: DUR, set: 'liftA', cam: { p: [0, 5.2, 12], p2: [0, 5.6, 14], l: [0, 2.8, -2.2], fov: 42 },
    acts: { arman: A({ x: -.6, ry: .2, poses: [[0, 'sitHold']], faces: [[0, 'happy']] }), zara: Z({ x: .2, ry: -1, poses: [[0, 'sitHold']], faces: [[0, 'smile']] }) },
    items: LOOSE, ov: [{ k: 'txt', text: 'TO BE CONTINUED...', t0: VEND + .2, t1: DUR, x: 50, y: 84, size: 96, color: GOLD }], sfx: [[VEND + .2, 'rewind']] },
];
