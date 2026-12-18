// WREN — section 6 (139–166): the scholarship flag, Wren's notebook = evidence, the three questions
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, WR, CAF, CTR, CTL, DORM, DK, QD, SEAT, TALK, WRT, CUS } from './wr.js';
const O = 139;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const LAP = { laptop: { k: [[0, hand('eli', 'R', [-.4, -.5, .35])]] } };
export const SHOTS = [
  // 139 Preston didn't hit me. 140 Rich bullies rarely do anything that simple. 141 He just smiled and said, "Enjoy your scholarship while it lasts, Eli."
  { t0: 0, t1: E(141), set: 'caf', cam: TALK,
    acts: { preston: CUS('preston', { x: 4.6, z: -2.6, ry: -1.5, poses: [[0, 'cross'], [T(140), 'cool'], [T(141), 'wave']], move: [[T(141, .6), E(141), { x: 7, z: 0, ry: 2 }]], talk: [[T(141), T(141, .7)]], faces: [[0, 'smug']] }),
      eli: CUS('eli', { x: 2.2, z: -4.4, ry: -.4, poses: [[0, 'stepBack'], [T(140), 'idle'], [T(141), 'nervous']], faces: [[0, 'nervous'], [T(141), 'worried']] }), wren: WRT({ poses: [[0, 'cross']], faces: [[0, 'annoyed']] }) },
    ov: [L('👊❌ PRESTON DIDN\'T HIT ME', 0, E(139)), L('💰 RICH BULLIES ARE NEVER THAT SIMPLE', T(140), E(140)), B('preston', 'Enjoy your scholarship... while it lasts, Eli. 😏', T(141), E(141))] },
  // 142 That night, my student portal showed a warning I had never seen before: 143 "Scholarship review pending: 144 conduct and academic standing." 145 My GPA was fine. 146 My conduct was helping clean soup.
  { t0: T(142), t1: E(146), set: 'dormN', cam: DORM,
    acts: { eli: st({ x: -3.4, z: .4, ry: .4, poses: [[0, 'carry'], [T(143), 'startled'], [T(145), 'point'], [T(146), 'shrug']], faces: [[0, 'smile'], [T(143), 'shock'], [T(145), 'determined'], [T(146), 'annoyed']] }) },
    items: LAP, ov: [L('🌙 THAT NIGHT — MY STUDENT PORTAL', T(142), E(142)), CARD(T(143), E(144), [[T(143), '⚠️ SCHOLARSHIP REVIEW PENDING', { color: '#c0392b' }], [T(144), 'conduct & academic standing']], { x: 1300, y: 420, w: 760, size: 44 }), L('✅ GPA: FINE', T(145), E(145)), L('🧻 MY "CONDUCT": CLEANING SOUP', T(146), E(146))], sfx: [[T(143), 'alarm']] },
  // 147 Dev read it over my shoulder and said, 148 "Bro, 149 you got flagged for being a decent human with a towel." 150 I laughed, 151 but my stomach dropped. 152 Someone with power had reached into my file.
  { t0: T(147), t1: E(152), set: 'dormN', cam: DORM,
    acts: { eli: st({ x: -1.4, z: .4, ry: .2, poses: [[0, 'carry'], [T(150), 'laugh'], [T(151), 'sad'], [T(152), 'grabFace']], faces: [[0, 'deadpan'], [T(150), 'laugh'], [T(151), 'sad'], [T(152), 'worried']] }),
      dev: st({ x: 3, z: -.4, ry: -.8, poses: [[0, 'walk'], [T(148), 'point'], [T(149), 'laugh']], move: [[0, T(148), { x: 1.2, ry: -.5 }]], talk: [[T(148), E(149)]], faces: [[0, 'deadpan'], [T(149), 'laugh']] }) },
    items: LAP, ov: [B('dev', 'Bro... flagged for being a decent human with a TOWEL. 🧻😂', T(148), E(149)), L('😅 I LAUGHED...', T(150), E(150)), L('🫃⬇️ ...BUT MY STOMACH DROPPED', T(151), E(151)), L('🗂️ SOMEONE WITH POWER REACHED INTO MY FILE', T(152), E(152), { color: RED, size: 60 })] },
  // 153 And Wren, when I told her the next morning, 154 didn't look surprised. 155 She looked angry. 156 Then she opened her notebook and wrote Preston's name so hard the pen nearly tore the page.
  { t0: T(153), t1: E(156), set: 'caf', cam: TALK,
    acts: { eli: CUS('eli', { poses: [[0, 'carry'], [T(153, .4), 'talk']], talk: [[T(153), E(153)]], faces: [[0, 'worried']] }),
      wren: WRT({ poses: [[0, 'idle'], [T(154), 'cross'], [T(155), 'glare'], [T(156), 'paper'], [T(156, .5), 'scrub']], faces: [[0, 'deadpan'], [T(155), 'annoyed']] }) },
    items: { ...LAP, bnote: { show: T(156), k: [[0, hand('wren', 'L', [0, -.35, .2])]] }, pen: { show: T(156), k: [[0, hand('wren', 'R', [0, -.3, .1])]] } },
    ov: [L('🌅 THE NEXT MORNING...', T(153), E(153)), L('😐 NOT SURPRISED', T(154), E(154)), L('😠 ANGRY.', T(155), E(155), { stamp: 1, color: RED }), L('✍️ PRESTON HALE — PEN NEARLY TORE THE PAGE', T(156), E(156), { size: 60 })], sfx: [[T(156, .5), 'scratch']] },
  // 157 That was when I realized the notebook wasn't a diary. 158 It was evidence.
  { t0: T(157), t1: E(158), set: 'dark', cam: DK,
    acts: { wren: st({ x: -3, z: 0, ry: .3, poses: [[0, 'paper'], [T(158), 'holdUp']], faces: [[0, 'deadpan'], [T(158), 'determined']] }) },
    items: { bnote: { k: [[0, hand('wren', 'L', [0, -.35, .2])], [T(158), hand('wren', 'R', [0, -.2, .3])]] } },
    ov: [L('📔❌ NOT A DIARY', T(157), E(157)), L('🗂️ IT WAS EVIDENCE.', T(158), E(158), { stamp: 1, color: RED })], sfx: [[T(158), 'stamp']] },
  // 159 Wren saved my scholarship with a sentence I still don't fully understand. 160 I showed her the portal warning, expecting sympathy, maybe extra eggs.
  { t0: T(159), t1: E(160), set: 'caf', cam: TALK,
    acts: { eli: CUS('eli', { poses: [[0, 'holdUp'], [T(160), 'give'], [T(160, .6), 'nervous']], faces: [[0, 'worried'], [T(160, .6), 'smile']] }), wren: WRT({ poses: [[0, 'idle'], [T(160), 'lookDown']], faces: [[0, 'deadpan']] }) },
    items: { laptop: { k: [[0, hand('eli', 'R', [-.4, -.5, .35])], [T(160, .2), [1, 2.95, -5.6]]] } },
    ov: [L('🎓 SHE SAVED MY SCHOLARSHIP — WITH ONE SENTENCE', T(159), E(159), { size: 62 }), L('🥺 EXPECTING SYMPATHY... MAYBE EXTRA EGGS 🍳', T(160), E(160), { size: 62 })] },
  // 161 Instead she asked three questions: 162 "Did the notice cite a specific incident? 163 Did it come from Student Affairs or the Dean's Office? 164 And does it have a review code at the bottom?" 165 I checked. 166 It had a code: SA-14.
  { t0: T(161), t1: PDUR, set: 'caf', cam: TALK,
    acts: { wren: WRT({ poses: [[0, 'thinkHand'], [T(162), 'point'], [T(163), 'shrug'], [T(164), 'point'], [T(166), 'nod']], talk: [[T(162), E(164)]], faces: [[0, 'determined']] }),
      eli: CUS('eli', { poses: [[0, 'startled'], [T(165), 'lookDown'], [T(166), 'point']], faces: [[0, 'shock'], [T(165), 'deadpan'], [T(166), 'happy']] }) },
    items: { laptop: { k: [[0, [1, 2.95, -5.6]]] } },
    ov: [L('❓❓❓ THREE QUESTIONS:', T(161), E(161)), CARD(T(162), E(164), [[T(162), '1. A specific incident cited?'], [T(163), '2. Student Affairs — or the Dean?'], [T(164), '3. A review code at the bottom?']], { x: 1420, y: 330, w: 680, size: 38 }), { k: 'txt', text: 'CODE: SA-14', t0: T(166), t1: PDUR, x: 74, y: 30, size: 100, color: '#ffe14d' }] },
];
