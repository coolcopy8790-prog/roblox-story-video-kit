// COUNTDOWN — section 9 (292–326): the public disaster, the steps, reset 3, the realization, the sketchbook
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
const O = 292;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const sitAt = (x, z, ry, o = {}) => st({ x, z, y: 1.1, ry, poses: [[0, 'sit']], ...o });
const GP = { x: -1.2, z: 10.5, ry: .35 }, FY = { x: -3.6, z: 10.8, ry: .5 };
const TABLES = { lily: sitAt(-5, -1.75, 0), ava: sitAt(-3.6, -1.75, 0), ben: sitAt(5, -1.75, 0), zoe: sitAt(6.4, -1.75, 0) };
const WIDE = { p: [0, 7.2, 22], p2: [0, 7, 20.8], l: [0, 4, 5], fov: 46 };
const MIC = { mic: { k: [[0, hand('grant', 'R', [0, -.3, .15])]] } };
// steps of University Hall: sit on step 3 (top y .9, z -12.3)
const NS = st({ x: -23.2, z: -12.2, y: .32, ry: .2, poses: [[0, 'sit']] });
const SS = st({ x: -20.8, z: -12.2, y: .35, ry: -.3, poses: [[0, 'sit']] });
const STC = { p: [-22, 4.6, -3.2], p2: [-22, 4.4, -4.4], l: [-22, 2.8, -12.4], fov: 42 };
const SK = (a, b) => ({ k: 'tint', t0: a, t1: b, color: '#ff8a3a', a: .12, fi: 0, fo: 0 });
export const SHOTS = [
  // 292 She looked at me like I was insane, which, 293 fair.
  { t0: T(292), t1: E(293), set: 'dining', cam: { p: [-2, 5.4, 18], l: [-2.4, 4.6, 11], fov: 38 },
    acts: { noahE: st({ x: -.9, z: 11.6, ry: -1.6, poses: [[0, 'nervous']], faces: [[0, 'nervous']] }), fyGirl: st({ ...FY, ry: .9, poses: [[0, 'cross']], faces: [[0, 'annoyed']] }) },
    ov: [TM('fyGirl', T(292), E(293), [[T(292), 9 * MIN + 20, 9 * MIN / (T(294, .3) - T(292))]]), L('🤨 ...LIKE I WAS INSANE', T(292), E(292)), L('...FAIR.', T(293), E(293), { stamp: 1 })] },
  // 294 The timer hit zero. 295 She confessed.
  { t0: T(294), t1: E(295), set: 'dining', cam: { p: [-6.8, 5.6, 18.4], p2: [-6.6, 5.4, 17.6], l: [-2.6, 4.6, 10.6], fov: 40 },
    acts: { fyGirl: st({ ...FY, ry: .9, poses: [[0, 'idle'], [T(295), 'armsOpen']], faces: [[0, 'determined'], [T(295), 'nervous']], talk: [[T(295), E(295)]] }), grant: st({ ...GP, ry: -.6, poses: [[0, 'mic']], faces: [[0, 'smug']] }), noahE: st({ x: 3.4, z: 11, ry: -.8, faces: [[0, 'shock']] }) },
    items: MIC,
    ov: [TM('fyGirl', T(294), E(295), [[T(292), 9 * MIN + 20, 9 * MIN / (T(294, .3) - T(292))]], { s: 1.2 }), L('0️⃣ THE TIMER HIT ZERO', T(294), E(294), { color: RED }), B('fyGirl', 'Grant... I really like you! 💗', T(295), E(295))] },
  // 296 Grant, in front of everyone, said, "Wow. 297 Bold. 298 Let's keep it casual, 299 yeah?" 300 His friends laughed. 301 And she ran out crying.
  { t0: T(296), t1: E(299), set: 'dining', cam: { p: [-6, 5.6, 18.6], l: [-2.2, 4.6, 10.6], fov: 40 },
    acts: { grant: st({ ...GP, ry: -.2, poses: [[0, 'mic'], [T(297), 'shrug'], [T(298), 'cool']], faces: [[0, 'smug'], [T(298), 'laugh']], talk: [[T(296), E(299)]] }), fyGirl: st({ ...FY, ry: .9, poses: [[0, 'armsOpen'], [T(297), 'idle']], faces: [[0, 'nervous'], [T(298), 'sad']] }) },
    items: MIC,
    ov: [L('😬 IN FRONT OF EVERYONE...', T(296), T(296, .5)), B('grant', 'Wow. 😮', T(296, .5), E(296)), B('grant', 'Bold.', T(297), E(297)), B('grant', "Let's keep it CASUAL... 😎", T(298), E(298)), B('grant', '...yeah?', T(299), E(299))] },
  { t0: T(300), t1: E(301), set: 'dining', cam: WIDE,
    acts: { grant: st({ ...GP, poses: [[0, 'laughHold']], faces: [[0, 'laugh']] }), jake: st({ x: -6, z: 9.8, ry: .5, poses: [[0, 'laughHold']], faces: [[0, 'laugh']] }), max: st({ x: 1.4, z: 9, ry: -.2, poses: [[0, 'laugh']], faces: [[0, 'laugh']] }),
      fyGirl: st({ ...FY, poses: [[0, 'coverFace'], [T(301), 'run']], move: [[T(301), E(301), { x: -14, ry: -PI / 2 }]], faces: [[0, 'sad']] }), noahE: st({ x: 3.4, z: 11, ry: -.8, poses: [[0, 'idle']], faces: [[0, 'sad']] }), ...TABLES },
    items: MIC,
    ov: [L('😂 HIS FRIENDS LAUGHED', T(300), E(300)), L('😭 ...AND SHE RAN OUT CRYING', T(301), E(301))], sfx: [[T(300), 'laugh']] },
  // 302 I stood there knowing exactly when it would happen and still failing to stop it.
  { t0: T(302), t1: E(302), set: 'dining', cam: { p: [3.4, 5.6, 17], p2: [3.4, 5.5, 15.6], l: [3.4, 4.6, 11], fov: 38 },
    acts: { noahE: st({ x: 3.4, z: 11, ry: 0, poses: [[0, 'sad']], faces: [[0, 'sad']] }) },
    ov: [L('🧍 I KNEW EXACTLY WHEN — AND STILL FAILED TO STOP IT', T(302), E(302), { size: 60 }), { k: 'tint', t0: T(302), t1: E(302), color: '#1a2440', a: .3 }] },
  // 303 That was the day I learned the countdown doesn't make you powerful. 304 It just makes you early to other people's worst moments.
  { t0: T(303), t1: E(304), set: 'dark', cam: { p: [0, 4.6, 11], p2: [0, 4.4, 9.6], l: [0, 3.6, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'headshake'], [T(304), 'sad']], faces: [[0, 'sad']] }) },
    ov: [L("💪❌ THE COUNTDOWN DOESN'T MAKE YOU POWERFUL", T(303), E(303), { size: 66 }), L("⏰ IT MAKES YOU EARLY — TO OTHER PEOPLE'S WORST MOMENTS", T(304), E(304), { size: 56, color: GOLD })] },
  // 305 Sofia found me on the steps afterward. 306 "You tried to warn her. 307 I saw." 308 Her timer said nine hours.
  { t0: T(305), t1: E(305), set: 'quad', cam: STC,
    acts: { noahE: { ...NS, poses: [[0, 'sitSad']], faces: [[0, 'sad']] }, sofia: st({ x: -16, z: -8, ry: -2.2, poses: [[0, 'walk']], move: [[T(305), E(305), { x: -20.4, z: -10.8 }]], faces: [[0, 'worried']] }) },
    ov: [L('🪜 SOFIA FOUND ME ON THE STEPS', T(305), E(305))] },
  { t0: T(306), t1: E(308), set: 'quad', cam: STC,
    acts: { noahE: { ...NS, poses: [[0, 'sitSad'], [T(308), 'sit']], faces: [[0, 'sad'], [T(308), 'shock']] }, sofia: { ...SS, poses: [[0, 'sitTalk']], faces: [[0, 'smile']], talk: [[T(306), E(307)]] } },
    ov: [B('sofia', 'You tried to warn her.', T(306), E(306)), B('sofia', 'I saw. 🙂', T(307), E(307)), TM('sofia', T(308), E(308), [[T(308), 9 * HR, 1]], { s: 1.2 }), L('⏳ 9 HOURS', T(308), E(308))] },
  // 309 "Sofia, 310 there's something I should tell you about how I—"
  { t0: T(309), t1: E(310), set: 'quad', cam: { p: [-22.2, 4.4, -4.2], l: [-22, 3, -12.3], fov: 44 },
    acts: { noahE: { ...NS, ry: .6, poses: [[0, 'sitTalk']], faces: [[0, 'determined']], talk: [[T(309), E(310)]] }, sofia: { ...SS, ry: -.7, poses: [[0, 'sit']], faces: [[0, 'nervous']] } },
    ov: [TM('sofia', T(309), E(310), [[T(308), 9 * HR, 1]]), B('noahE', 'Sofia...', T(309), E(309)), B('noahE', "There's something I should tell you about how I—", T(310), E(310))] },
  // 311 Grant's voice boomed across the quad, announcing auditions.
  { t0: T(311), t1: E(311), set: 'quad', cam: { p: [0, 5, 14], p2: [0, 4.8, 12.4], l: [0, 4.6, 4], fov: 40, shake: [T(311), E(311)] },
    acts: { grant: st({ x: 0, z: 4, ry: 0, poses: [[0, 'mic']], faces: [[0, 'happy']], talk: [[T(311), E(311)]] }) },
    items: MIC,
    ov: [B('grant', '🎤 WINTER SHOWCASE AUDITIONS!!', T(311), E(311)), L('📢 GRANT — BOOMING ACROSS THE QUAD', T(311), E(311), { y: 86 })], sfx: [[T(311), 'crowd']] },
  // 312 She flinched. 313 Her timer reset to four days. 314 Third time, mid-sentence.
  { t0: T(312), t1: E(314), set: 'quad', cam: { p: [-21.4, 4.4, -4.6], l: [-21.4, 3.2, -12.3], fov: 42 },
    acts: { sofia: { ...SS, poses: [[0, 'sitShiver'], [T(313), 'sitSad']], faces: [[0, 'shock'], [T(313), 'sad']] }, noahE: { ...NS, poses: [[0, 'sit']], faces: [[0, 'shock']] } },
    ov: [L('😣 SHE FLINCHED', T(312), E(312)), TM('sofia', T(312), E(314), [[T(308), 9 * HR, 1], [T(313), 4 * DAY, 1]], { s: 1.2, flick: [T(312), T(313)] }), L('🔄 RESET: 4 DAYS', T(313), E(313), { color: RED }), L('3️⃣ THIRD TIME. MID-SENTENCE.', T(314), E(314), { stamp: 1 })], sfx: [[T(313), 'rewind']] },
  // 315 And a horrible, wonderful thought broke through. 316 What if the timer wasn't resetting because of her courage? 317 What if it was resetting because of mine?
  { t0: T(315), t1: E(317), set: 'dark', cam: { p: [0, 4.8, 10.4], p2: [0, 4.6, 8.6], l: [0, 4, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'lookUp'], [T(316), 'thinkHand'], [T(317), 'grabFace']], faces: [[0, 'shock'], [T(317), 'scream']] }) },
    ov: [L('💡 A HORRIBLE, WONDERFUL THOUGHT...', T(315), E(315)), L("❓ NOT RESETTING BECAUSE OF HER COURAGE...", T(316), E(316), { size: 70 }), L('😱 ...BUT BECAUSE OF MINE?!', T(317), E(317), { color: GOLD, stamp: 1, size: 78 })], sfx: [[T(317), 'sting']] },
  // 318 I need to tell you about the sketchbook, 319 because the sketchbook is where Sofia keeps the truth.
  { t0: T(318), t1: E(319), set: 'sketch', cam: { p: [0, 5.4, 3], p2: [0, 5.2, 2], l: [0, 3.2, -2], fov: 40 },
    acts: {},
    items: { sbook: { k: [[0, [0, 2.6, -1.4]]] } },
    ov: [SK(T(318), E(319)), L('📒 THE SKETCHBOOK', T(318), E(318)), L('🔐 ...WHERE SOFIA KEEPS THE TRUTH', T(319), E(319))] },
  // 320 She draws everything. 321 Buildings, mostly, 322 because she's an architecture student and buildings don't embarrass you back.
  { t0: T(320), t1: E(322), set: 'sketch', cam: { p: [0, 6, 6], p2: [0, 5.8, 5], l: [0, 4.4, -3], fov: 40 },
    acts: { sofia: st({ x: 0, z: -3, y: 1.05, ry: 0, poses: [[0, 'sitWrite']], faces: [[0, 'happy']] }) },
    items: { sbook: { k: [[0, [0, 2.6, -1.7]]] }, pen: { k: [[0, hand('sofia', 'R', [0, -.3, .1])]] } },
    ov: [SK(T(320), E(322)), L('✏️ SHE DRAWS EVERYTHING', T(320), E(320)), CARD(T(321), E(322), [[T(321), '🏛️  🏢  🕰️  🌉  🏠']], { title: 'BUILDINGS, MOSTLY', x: 960, y: 330, w: 760, size: 80, align: 'center' }), L("🏗️ ARCHITECTURE STUDENT — BUILDINGS DON'T EMBARRASS YOU BACK", T(322), E(322), { y: 86, size: 50 })] },
  // 323 But at the back of the book, 324 there's a section she never shows anyone.
  { t0: T(323), t1: E(324), set: 'sketch', cam: { p: [0, 5.2, 1.6], l: [0, 3.2, -2], fov: 40 },
    acts: {},
    items: { sbook: { k: [[0, [0, 2.6, -1.4]]] } },
    ov: [SK(T(323), E(324)), L('📖 AT THE BACK OF THE BOOK...', T(323), E(323)), L('🙈 A SECTION SHE NEVER SHOWS ANYONE', T(324), E(324)), { k: 'vig', t0: T(324), t1: E(324) }] },
  // 325 I know this because during sketch club cleanup, 326 her book fell open,
  { t0: T(325), t1: E(326), set: 'sketch', cam: { p: [-3.4, 6.4, 7.6], p2: [-3.2, 6, 6.6], l: [-.6, 2.6, -1.4], fov: 46 },
    acts: { sofia: st({ x: -2, z: -5, ry: -.6, poses: [[0, 'carry']], faces: [[0, 'smile']] }), noahE: st({ x: 3, z: 2.6, ry: -.6, poses: [[0, 'carry'], [T(326), 'startled']], faces: [[0, 'smile'], [T(326), 'shock']] }) },
    items: { sbook: { k: [[0, [-1.6, 2.6, -1.2]], [T(326), [-1.6, 2.6, -1.2]], [T(326, .3), [-1.2, .1, 1.6], { arc: 1, r: [0, .6, 0] }]] }, book: { k: [[0, hand('noahE', 'R', [-.3, -.2, .3])]] } },
    ov: [SK(T(325), E(326)), L('🧹 SKETCH CLUB CLEANUP', T(325), E(325)), L('📖 ...HER BOOK FELL OPEN', T(326), E(326))], sfx: [[T(326, .3), 'thump']] },
];
