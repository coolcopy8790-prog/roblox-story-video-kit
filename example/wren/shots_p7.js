// WREN — section 7 (167–196): SA-14, the Dean's Office, "haunted bookmark", Dev's theory
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, WR, CAF, CTR, CTL, DORM, DK, QD, SEAT, TALK, WRT, CUS, OFF } from './wr.js';
const O = 167;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
export const SHOTS = [
  // 167 Wren nodded like a chess player seeing a bad move. 168 "That's not a real conduct review," she said. 169 "SA-14 is an advising flag. 170 Someone used the wrong form to scare you.
  { t0: 0, t1: E(170), set: 'caf', cam: TALK,
    acts: { wren: WRT({ poses: [[0, 'nod'], [T(168), 'headshake'], [T(169), 'point'], [T(170), 'cross']], talk: [[T(168), E(170)]], faces: [[0, 'determined'], [T(170), 'annoyed']] }),
      eli: CUS('eli', { poses: [[0, 'nervous'], [T(169), 'startled'], [T(170), 'thinkHand']], faces: [[0, 'worried'], [T(169), 'shock']] }) },
    items: { laptop: { k: [[0, [1, 2.95, -5.6]]] } },
    ov: [L('♟️ LIKE A CHESS PLAYER SEEING A BAD MOVE', 0, E(167), { size: 64 }), B('wren', "That's not a real conduct review.", T(168), E(168)), B('wren', 'SA-14 is an ADVISING flag. 🚩', T(169), E(169)), B('wren', 'Someone used the wrong form — to SCARE you.', T(170), E(170))] },
  // 171 Go to the Dean's Office, 172 ask for a written clarification, 173 and don't sign anything with Preston's family foundation letterhead."
  { t0: T(171), t1: E(173), set: 'caf', cam: { ...TALK, fov: 36 },
    acts: { wren: WRT({ poses: [[0, 'point'], [T(172), 'paper'], [T(173), 'headshake']], talk: [[T(171), E(173)]], faces: [[0, 'determined']] }), eli: CUS('eli', { poses: [[0, 'nod'], [T(172), 'thinkHand'], [T(173), 'nod']], faces: [[0, 'determined']] }) },
    ov: [CARD(T(171), E(173), [[T(171), "🏛️ Go to the DEAN'S OFFICE"], [T(172), '📝 Ask for a WRITTEN clarification'], [T(173), "🚫 Sign NOTHING on Hale Foundation letterhead", { color: '#c0392b' }]], { x: 1380, y: 380, w: 740, size: 38 })] },
  // 174 I stared at her. 175 "How do you know that?" 176 She handed me toast and said, 177 "I listen while I butter."
  { t0: T(174), t1: E(177), set: 'caf', cam: TALK,
    acts: { eli: CUS('eli', { poses: [[0, 'startled'], [T(175), 'armsOpen'], [T(176, .5), 'carry']], talk: [[T(175), E(175)]], faces: [[0, 'shock'], [T(176, .5), 'deadpan']] }),
      wren: WRT({ poses: [[0, 'idle'], [T(176), 'give'], [T(177), 'shrug']], talk: [[T(177), E(177)]], faces: [[0, 'smile'], [T(177), 'smug']] }) },
    items: { toast: { show: T(176), k: [[0, hand('wren', 'R', [0, -.3, .25])], [T(176, .5), hand('eli', 'R', [0, -.3, .25])]] }, knife: { k: [[0, hand('wren', 'L', [0, -.35, .2])]] } },
    ov: [L('😳 I STARED AT HER', T(174), E(174)), B('eli', 'How do you KNOW that?! 🤯', T(175), E(175)), B('wren', 'I listen while I butter. 🧈🍞', T(177), E(177))] },
  // 178 I went to the Dean's Office that afternoon, knees knocking like maracas. 179 The assistant pulled up my file, frowned, 180 and said the flag had been entered without a supporting report.
  { t0: T(178), t1: E(180), set: 'dean', cam: OFF,
    acts: { eli: st({ x: 7, z: 4, ry: -2, poses: [[0, 'walk'], [T(178, .5), 'nervous']], move: [[0, T(178, .5), { x: 2.6, z: .9, ry: -.9 }]], faces: [[0, 'nervous'], [T(180), 'shock']] }),
      lily: st({ x: -1, z: -3, ry: .2, poses: [[0, 'idle'], [T(179), 'thinkHand'], [T(180), 'talk']], talk: [[T(180), E(180)]], faces: [[0, 'smile'], [T(179), 'worried'], [T(180), 'deadpan']] }) },
    items: { laptop2: { k: [[0, [-.6, 2.85, -1.6]]] } },
    ov: [L("🏛️ THE DEAN'S OFFICE — 🦵🪇 KNEES LIKE MARACAS", T(178), E(178), { size: 60 }), L('🤨 SHE PULLED UP MY FILE... FROWNED', T(179), E(179)), B('lily', 'This flag has NO supporting report. 📄❌', T(180), E(180))], sfx: [[T(178, .5), 'knock']] },
  // 181 Ten minutes later it was removed. 182 She apologized and said there must have been a clerical error. 183 Clerical error. 184 Sure. 185 And Preston's smile was a clerical error too.
  { t0: T(181), t1: E(185), set: 'dean', cam: OFF,
    acts: { eli: st({ x: 2.6, z: .9, ry: -.9, poses: [[0, 'nervous'], [T(181, .3), 'cheer'], [T(183), 'cross'], [T(184), 'shrug'], [T(185), 'point']], faces: [[0, 'nervous'], [T(181, .3), 'happy'], [T(183), 'deadpan'], [T(185), 'smug']] }),
      lily: st({ x: -1, z: -3, ry: .2, poses: [[0, 'thinkHand'], [T(182), 'nod'], [T(182, .5), 'shrug']], talk: [[T(182), E(182)]], faces: [[0, 'deadpan'], [T(182), 'nervous']] }) },
    items: { laptop2: { k: [[0, [-.6, 2.85, -1.6]]] } },
    ov: [{ k: 'counter', a: 10, b: 0, t0: T(181), t1: T(181, .5), fmt: '⏱️ {n} MIN', x: 78, y: 30, size: 80 }, L('🚩➡️🗑️ FLAG REMOVED', T(181, .5), E(181), { color: '#2fb36b' }), B('lily', 'Sorry — must have been a clerical error. 😬', T(182), E(182)), L('"CLERICAL ERROR." 🙄', T(183), E(183)), L('...SURE.', T(184), E(184)), L('😏 PRESTON\'S SMILE = A CLERICAL ERROR TOO', T(185), E(185), { size: 62 })], sfx: [[T(181, .5), 'ding']] },
  // 186 When I told Wren, she just said, 187 "Good. 188 Now eat something with protein. 189 You look like a haunted bookmark."
  { t0: T(186), t1: E(189), set: 'caf', cam: TALK,
    acts: { eli: CUS('eli', { poses: [[0, 'cheer'], [T(187), 'idle'], [T(189), 'laugh']], talk: [[T(186), T(186, .5)]], faces: [[0, 'happy'], [T(189), 'laugh']] }),
      wren: WRT({ poses: [[0, 'idle'], [T(187), 'nod'], [T(188), 'give'], [T(189), 'point']], talk: [[T(187), E(189)]], faces: [[0, 'smile'], [T(189), 'smug']] }) },
    items: { tray: { show: T(188), k: [[0, hand('wren', 'R', [.3, -.35, .4])], [T(188, .6), hand('eli', 'R', [.3, -.35, .4])]] } },
    ov: [B('wren', 'Good. 👍', T(187), E(187)), B('wren', 'Now eat something with PROTEIN. 🥚', T(188), E(188)), B('wren', 'You look like a haunted bookmark. 👻🔖', T(189), E(189))] },
  // 190 Dev, 191 who had followed me for moral support and free mints, whispered, "Eli, 192 your cafeteria crush has insider knowledge, a revenge notebook, 193 and the power to make professors apologize. 194 She's either a spy, a ghost, or the final boss."
  { t0: T(190), t1: E(194), set: 'caf', cam: CAF,
    acts: { dev: SEAT(-5, { poses: [[0, 'sitEatFork'], [T(191), 'sitTalk'], [T(192), 'sitPoint'], [T(194), 'sitShiver']], move: [[T(191), T(191, .3), { ry: -.5 }]], talk: [[T(191, .3), E(194)]], faces: [[0, 'smile'], [T(192), 'determined'], [T(194), 'shock']] }),
      eli: SEAT(-6.8, { poses: [[0, 'sitEatFork'], [T(192), 'sitHold'], [T(194), 'sitLaugh']], move: [[T(191), T(191, .3), { ry: .5 }]], faces: [[0, 'happy'], [T(194), 'laugh']] }), wren: WR({ poses: [[0, 'paper'], [T(193), 'cross']] }) },
    items: { tray: { k: [[0, [-6.8, 2.6, .9]]] }, mint: { k: [[0, hand('dev', 'L', [0, -.3, .2])]] } },
    ov: [L('🧑🏾 DEV — MORAL SUPPORT & FREE MINTS 🍬', T(190), E(191), { size: 64 }), CARD(T(192), E(194), [[T(192), '🕵️ insider knowledge'], [T(192, .5), '📓 a revenge notebook'], [T(193), '🍵 makes professors apologize'], [T(194), '= SPY? 👻 GHOST? 👑 FINAL BOSS?', { color: '#c0392b' }]], { x: 1360, y: 380, w: 720, size: 40 })] },
  // 195 I told him she was just smart. 196 But I didn't believe me either.
  { t0: T(195), t1: PDUR, set: 'caf', cam: { p: [-5.6, 7, 11.4], p2: [-5.4, 6.8, 10.6], l: [-5.8, 3.8, -.25], fov: 40 },
    acts: { eli: SEAT(-6.8, { poses: [[0, 'sitTalk'], [T(196), 'sitThink']], move: [[T(196), T(196, .4), { ry: .9 }]], talk: [[T(195), E(195)]], faces: [[0, 'smile'], [T(196), 'worried']] }), dev: SEAT(-5, { ry: -.5, poses: [[0, 'sitFold'], [T(196), 'sitLaugh']], faces: [[0, 'deadpan'], [T(196), 'smug']] }) },
    items: { tray: { k: [[0, [-6.8, 2.6, .9]]] } },
    ov: [B('eli', "She's just... SMART. 🤓", T(195), E(195)), L('🤔 ...I DIDN\'T BELIEVE ME EITHER', T(196), PDUR)] },
];
