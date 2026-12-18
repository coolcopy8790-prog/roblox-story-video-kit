// WHISPER — section 10 (286–336): she likes me, the opposite out loud, which Serena is real, the decision, cliffhanger
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH, WH } from './h.js';
import { NO, SE, LIB2, CN, CS, LIBW, ROW, FRONT, QD, DORM } from './wh.js';
const O = 286;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const VEND = C[C.length - 1][1];
const AUD = { p: [-.6, 6.8, 5.2], p2: [-.6, 6.6, 4.6], l: [-.6, 4, -5.6], fov: 46 };
const TWO = { p: [-3.2, 7, 4.4], p2: [-3.2, 6.9, 3.8], l: [-3.2, 4.2, -5.4], fov: 40 };
const NOL = (o = {}) => st({ x: -4.8, z: -5.4, ry: .6, poses: [[0, 'idle']], faces: [[0, 'happy']], ...o });
const LAPL = { laptop: { k: [[0, hand('nolan', 'L', [0, -.55, .15]), { r: [0, 0, 1.5] }]] } };
const DK = { p: [-1.6, 4.8, 12], p2: [-1.6, 4.6, 10.6], l: [-1.6, 3.8, 0], fov: 40 };
const HALL = { p: [0, 6.4, 15], p2: [0, 6, 12.6], l: [0, 4, 0], fov: 44 };
export const SHOTS = [
  // 286 She liked me. 287 Not maybe, not possibly, 288 not a half-thought I had to decode. 289 She liked me, 290 and she planned to tell me.
  { t0: 0, t1: E(290), set: 'lecture', board: 'lounge', cam: TWO,
    acts: { nolan: NOL({ poses: [[0, 'grabFace'], [T(287), 'headshake'], [T(288), 'thinkHand'], [T(289), 'cheer'], [T(290), 'holdHand']], faces: [[0, 'happy'], [T(288), 'deadpan'], [T(289), 'happy']] }),
      serena: st({ x: -1.9, z: -5.2, ry: -.7, poses: [[0, 'walk'], [T(287, .5), 'present']], move: [[0, T(287, .5), { x: 1.4, z: -6.2, ry: .3 }]], faces: [[0, 'smile']] }) },
    items: LAPL, ov: [L('💗 SHE LIKED ME.', 0, E(286), { stamp: 1, color: '#ff8fc8' }), L('❌ NOT MAYBE · ❌ NOT POSSIBLY', T(287), E(287)), L('✂️❌ NOT A HALF-THOUGHT TO DECODE', T(288), E(288)), L('💗 SHE LIKED ME...', T(289), E(289), { color: '#ff8fc8' }), L('🗓️ ...AND PLANNED TO TELL ME', T(290), E(290)), { k: 'hearts', who: 'nolan', t0: 0, t1: E(290) }] },
  // 291 Then she turned back to the screen, smiled at Victor, 292 and said out loud, "Victor, 293 your section is honestly the strongest part. 294 We should lead with yours."
  { t0: T(291), t1: E(294), set: 'lecture', board: 'lounge', cam: AUD,
    acts: { serena: st({ x: 1.4, z: -6.2, ry: .3, poses: [[0, 'idle'], [T(291, .5), 'wave'], [T(292), 'point'], [T(294), 'present']], move: [[0, T(291, .5), { ry: .9 }]], talk: [[T(292), E(294)]], faces: [[0, 'smile'], [T(292), 'happy']] }),
      victor: ROW(4.6, -3.5, { poses: [[0, 'sitFold'], [T(293), 'sitPresent'], [T(294), 'sitLaugh']], faces: [[0, 'deadpan'], [T(293), 'smug']] }),
      nolan: NOL({ poses: [[0, 'idle'], [T(293), 'startled'], [T(294), 'sad']], faces: [[0, 'happy'], [T(293), 'shock'], [T(294), 'sad']] }) },
    items: LAPL, ov: [L('😊 SHE SMILED AT VICTOR...', T(291), E(291)), B('serena', 'Victor, your section is honestly the STRONGEST part. 💪', T(292), E(293)), B('serena', 'We should lead with yours!', T(294), E(294))] },
  // 295 The opposite. 296 The complete opposite of warmth toward me. 297 She praised him, rearranged the order, 298 and acted like I was just the guy with the backup file.
  { t0: T(295), t1: E(298), set: 'lecture', board: 'lounge', cam: AUD,
    acts: { serena: st({ x: 1.4, z: -6.2, ry: .9, poses: [[0, 'clap'], [T(297), 'paper'], [T(298), 'point']], move: [[T(298), E(298), { ry: -.6 }]], faces: [[0, 'happy'], [T(298), 'deadpan']] }),
      victor: ROW(4.6, -3.5, { poses: [[0, 'sitLaugh'], [T(296), 'sitFold']], faces: [[0, 'smug']] }),
      nolan: NOL({ poses: [[0, 'sad'], [T(296), 'shrug'], [T(298), 'carry']], faces: [[0, 'sad'], [T(296), 'deadpan']] }) },
    items: { laptop: { k: [[0, hand('nolan', 'L', [0, -.55, .15]), { r: [0, 0, 1.5] }], [T(298), hand('nolan', 'R', [-.4, -.5, .35]), { r: [0, 0, 0] }]] }, paper: { show: T(297), k: [[0, hand('serena', 'R', [0, -.3, .2])]] } },
    ov: [L('🔄 THE OPPOSITE.', T(295), E(295), { stamp: 1 }), L('🥶 THE COMPLETE OPPOSITE OF WARMTH', T(296), E(296)), L('👏 PRAISED HIM · 🔀 REARRANGED THE ORDER', T(297), E(297), { size: 64 }), L('💾 ...JUST THE GUY WITH THE BACKUP FILE', T(298), E(298), { size: 66 })] },
  // 299 If I had only heard her spoken words, 300 I would have walked out of that room believing she preferred Victor. 301 If I only believed the thought, I would have floated home.
  { t0: T(299), t1: E(301), set: 'dark', cam: DK,
    acts: { nolan: st({ x: -1.6, z: 0, ry: 0, poses: [[0, 'thinkHand'], [T(300), 'sad'], [T(301), 'cheer']], move: [[T(301), E(301), { y: .9 }]], faces: [[0, 'deadpan'], [T(300), 'sad'], [T(301), 'happy']] }) },
    ov: [L('🗣️ ONLY HER SPOKEN WORDS...', T(299), E(299)), L('😞 ...SHE PREFERS VICTOR', T(300), E(300)), L('💭 ONLY THE THOUGHT... 🎈 I\'D FLOAT HOME', T(301), E(301), { size: 66 })] },
  // 302 And that was the trap I had built for myself. 303 Which Serena was real? 304 The one in the thought, 305 or the one who chose her words out loud?
  { t0: T(302), t1: E(305), set: 'dark', cam: DK,
    acts: { nolan: st({ x: -1.6, z: 0, ry: 0, poses: [[0, 'grabFace'], [T(303), 'shrug'], [T(304), 'point'], [T(305), 'point']], move: [[T(303), T(304), { ry: .4 }], [T(305), T(305, .3), { ry: -.4 }]], faces: [[0, 'worried'], [T(303), 'nervous']] }),
      serena: st({ x: -5.4, z: -1, ry: .5, showAt: T(304), poses: [[0, 'idle']], faces: [[0, 'smile']] }) },
    ov: [L('🪤 THE TRAP I BUILT FOR MYSELF', T(302), E(302), { color: RED }), L('❓ WHICH SERENA WAS REAL?', T(303), E(303), { stamp: 1 }), TH('serena', '💭 the one in the thought...', T(304), E(305), { dx: 160 }), L('🗣️ ...OR THE ONE WHO CHOSE HER WORDS OUT LOUD?', T(305), E(305), { y: 86, size: 60 })] },
  // 306 Caleb, when I told him, said, 307 "The thought is real, man. 308 People don't lie in their own heads."
  { t0: T(306), t1: E(308), set: 'dorm', cam: DORM,
    acts: { caleb: st({ x: -2.2, z: .6, ry: .7, poses: [[0, 'eat'], [T(307), 'point'], [T(308), 'thinkHand']], talk: [[T(307), E(308)]], faces: [[0, 'deadpan'], [T(307), 'determined']] }),
      nolan: st({ x: 2.6, z: .4, ry: -.7, poses: [[0, 'talk'], [T(307), 'nod'], [T(308), 'thinkHand']], talk: [[T(306), E(306)]], faces: [[0, 'nervous'], [T(308), 'deadpan']] }) },
    items: { snacks: { k: [[0, hand('caleb', 'L', [0, -.3, .2])]] } },
    ov: [B('caleb', 'The thought is REAL, man. 💯', T(307), E(307)), B('caleb', "People don't lie in their own heads. 🧠", T(308), E(308))] },
  // 309 Serena's spoken words were a choice. 310 Her thought was a feeling. 311 Both were real, 312 but only one of them was hers to give me.
  { t0: T(309), t1: E(312), set: 'dark', cam: { p: [0, 4.8, 12], p2: [0, 4.6, 10.6], l: [0, 3.8, 0], fov: 40 },
    acts: { serena: st({ x: 0, z: 0, ry: 0, poses: [[0, 'talk'], [T(310), 'holdHand'], [T(311), 'armsOpen'], [T(312), 'give']], faces: [[0, 'smile'], [T(310), 'happy']] }) },
    ov: [L('🗣️ HER WORDS = A CHOICE', T(309), E(309)), L('💭 HER THOUGHT = A FEELING', T(310), E(310)), L('✅ BOTH WERE REAL...', T(311), E(311)), L('🎁 ...ONLY ONE WAS HERS TO GIVE ME', T(312), E(312), { color: GOLD })] },
  // 313 The thought was never meant for me. 314 She didn't choose to tell me she liked me in that classroom. 315 She chose to praise Victor's section and keep her feelings private until she was ready. 316 If I acted on the thought, I would be stealing a moment she had planned to give freely.
  { t0: T(313), t1: E(316), set: 'dormN', cam: DORM,
    acts: { nolan: st({ x: -2.4, z: .2, ry: .5, poses: [[0, 'walk'], [T(313, .4), 'headshake'], [T(314), 'thinkHand'], [T(315), 'nod'], [T(316), 'coverFace']], move: [[0, T(313, .4), { x: -.4, ry: 0 }], [T(315), T(316), { x: 1.6, ry: -.4 }]], faces: [[0, 'deadpan'], [T(313, .4), 'sad'], [T(315), 'determined'], [T(316), 'worried']] }) },
    ov: [L('📭 NEVER MEANT FOR ME', T(313), E(313)), L("🏫 SHE DIDN'T CHOOSE TO TELL ME — THERE", T(314), E(314), { size: 66 }), L('🔒 SHE CHOSE TO KEEP IT PRIVATE — UNTIL READY', T(315), E(315), { size: 62 }), L('🦹 ...STEALING A MOMENT SHE PLANNED TO GIVE', T(316), E(316), { color: RED, size: 62 })] },
  // 317 That realization hit me harder than the confession itself. 318 I had spent weeks treating her whispers like clues in a game I was trying to win. 319 But Serena wasn't a puzzle. 320 She was a person, 321 and her privacy wasn't a prize for the guy who happened to hear it.
  { t0: T(317), t1: E(318), set: 'dormN', cam: DORM,
    acts: { nolan: st({ x: 1.6, z: .2, ry: -.4, poses: [[0, 'startled'], [T(317, .5), 'sad'], [T(318), 'thinkHand'], [T(318, .6), 'coverFace']], move: [[T(318), E(318), { x: 0, ry: .2 }]], faces: [[0, 'shock'], [T(317, .5), 'sad'], [T(318), 'worried']] }) },
    ov: [L('💥 HARDER THAN THE CONFESSION ITSELF', T(317), E(317)), L('🔍 WHISPERS = CLUES IN A GAME I WANTED TO WIN', T(318), E(318), { size: 60 })] },
  { t0: T(319), t1: E(321), set: 'dark', cam: { p: [0, 4.8, 12], p2: [0, 4.6, 10.6], l: [0, 3.8, 0], fov: 40 },
    acts: { serena: st({ x: 0, z: 0, ry: 0, poses: [[0, 'idle'], [T(320), 'wave'], [T(321), 'cross']], faces: [[0, 'smile'], [T(320), 'happy'], [T(321), 'determined']] }) },
    ov: [L('🧩❌ NOT A PUZZLE', T(319), E(319), { stamp: 1 }), L('🙂 A PERSON.', T(320), E(320), { stamp: 1, color: GOLD }), L('🏆❌ HER PRIVACY ISN\'T A PRIZE', T(321), E(321), { color: RED })] },
  // 322 I went home and wrote down what I was going to say to her. 323 The truth, 324 all of it. 325 The library, the rules, the guilt, 326 the half-thought I misread, 327 the confession I should never have heard.
  { t0: T(322), t1: E(327), set: 'dormN', cam: DORM,
    acts: { nolan: st({ x: -1.8, z: .4, ry: .3, poses: [[0, 'walk'], [T(322, .5), 'paper'], [T(325), 'paper'], [T(327), 'holdUp']], move: [[0, T(322, .5), { x: -3.4, ry: .5 }]], faces: [[0, 'determined'], [T(326), 'worried'], [T(327), 'determined']] }) },
    items: { paper: { show: T(322, .5), k: [[0, hand('nolan', 'R', [0, -.3, .2])]] }, pen: { show: T(322, .5), k: [[0, hand('nolan', 'L', [0, -.3, .1])]] } },
    ov: [CARD(T(322), E(327), [[T(322), '📝 WHAT I\'LL SAY TO HER:'], [T(323), '✅ the truth — ALL of it'], [T(325), '📚 the library · 📜 the rules · 😞 the guilt'], [T(326), '✂️ the half-thought I misread'], [T(327), '💌 the confession I never should\'ve heard']], { x: 1300, y: 440, w: 820, size: 40 })], sfx: [[T(322, .6), 'paper']] },
  // 328 Tomorrow, 329 I said. 330 Tomorrow I tell her, 331 before the final presentation, 332 whatever it costs. 333 I meant it. 334 I truly meant it.
  { t0: T(328), t1: E(334), set: 'dormN', cam: { p: [0, 5.2, 9.6], p2: [0, 5.1, 8.8], l: [-1.4, 4.2, 0], fov: 40 },
    acts: { nolan: st({ x: -1.4, z: .4, ry: .2, poses: [[0, 'holdUp'], [T(329), 'talk'], [T(330), 'point'], [T(331), 'salute'], [T(332), 'cross'], [T(333), 'nod'], [T(334), 'holdHand']], move: [[T(330), T(332), { x: -.4, ry: 0 }]], talk: [[T(328), E(332)]], faces: [[0, 'determined'], [T(334), 'happy']] }) },
    items: { paper: { k: [[0, hand('nolan', 'R', [0, -.3, .2])]], hide: T(329) } },
    ov: [L('📅 TOMORROW.', T(328), E(329), { stamp: 1, color: GOLD }), B('nolan', 'Tomorrow I tell her...', T(330), E(330)), B('nolan', '...before the final presentation.', T(331), E(331)), B('nolan', 'Whatever it costs. 💪', T(332), E(332)), L('✅ I MEANT IT.', T(333), E(333)), L('💯 I TRULY MEANT IT.', T(334), E(334))] },
  // 335 But tomorrow had a plan of its own, 336 and it started with one whispered name in a crowded hallway.
  { t0: T(335), t1: VEND, set: 'hall', cam: HALL,
    acts: { nolan: st({ x: -5, z: 1.6, ry: 1.2, poses: [[0, 'walk'], [T(336, .5), 'startled']], move: [[0, T(336, .5), { x: -1, ry: .3 }]], faces: [[0, 'determined'], [T(336, .5), 'shock']] }),
      lily: st({ x: 2, z: -.4, ry: -.5, poses: [[0, 'walk']], move: [[0, VEND, { x: -3 }]] }), jake: st({ x: 4.5, z: -1.8, ry: -1.4, poses: [[0, 'walk']], move: [[0, VEND, { x: 0 }]] }), ava: st({ x: -3, z: -1.6, ry: 1.4, poses: [[0, 'phone']], move: [[0, VEND, { x: 1 }]] }), ben: st({ x: 5.5, z: 0, ry: -.4, poses: [[0, 'idle']] }), serena: st({ x: 3.2, z: -1.2, ry: -.6, poses: [[0, 'walk'], [T(336, .4), 'whisper']], faces: [[0, 'smile']] }) },
    ov: [L('😈 ...BUT TOMORROW HAD A PLAN OF ITS OWN', T(335), E(335), { size: 66 }), L('🤫 ONE WHISPERED NAME — A CROWDED HALLWAY', T(336), VEND, { size: 62, color: GOLD }), WH('serena', 'Nolan...', T(336, .5), VEND)] },
  { t0: VEND, t1: DUR, set: 'hall', cam: { p: [0, 6, 12], p2: [0, 6.4, 16], l: [0, 4, 0], fov: 44 },
    acts: { nolan: st({ x: -1, z: 1.6, ry: .3, poses: [[0, 'startled']], faces: [[0, 'shock']], freezeAt: 0 }), lily: st({ x: -3, z: -.4, ry: -.5, poses: [[0, 'walk']], freezeAt: 0 }), jake: st({ x: 0, z: -1.8, ry: -1.4, poses: [[0, 'walk']], freezeAt: 0 }), ben: st({ x: 5.5, z: 0, ry: -.4, poses: [[0, 'idle']] }), serena: st({ x: 3.2, z: -1.2, ry: -.6, poses: [[0, 'whisper']], faces: [[0, 'smile']], freezeAt: 0 }) },
    ov: [{ k: 'txt', text: 'TO BE CONTINUED...', t0: VEND + .2, t1: DUR, x: 50, y: 84, size: 96, color: GOLD }], sfx: [[VEND + .2, 'rewind']] },
];
