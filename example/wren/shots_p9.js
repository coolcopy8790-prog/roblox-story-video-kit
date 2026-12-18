// WREN — section 9 (223–248): after closing, "Owners don't wipe tables", the lost umbrella
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, WR, CAF, CTR, CTL, DORM, DK, QD, SEAT, TALK, WRT, CUS } from './wr.js';
const O = 223;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const EVE = 'brightness(.78) saturate(.85) hue-rotate(-8deg)';
const TAB = { p: [6, 7.4, 15.6], p2: [6, 7.2, 14.6], l: [6.2, 3.9, 0], fov: 40 };
const CLO = { p: [6.4, 7, 14], p2: [6.4, 6.9, 13.4], l: [6.4, 4.1, 0], fov: 34 };
const WW = (o = {}) => st({ x: 4.6, z: -.3, ry: .2, poses: [[0, 'scrub']], faces: [[0, 'deadpan']], ...o });
const EL = (o = {}) => st({ x: 8.2, z: 1.2, ry: -1.3, poses: [[0, 'idle']], faces: [[0, 'worried']], ...o });
const CLOTH = { towel: { k: [[0, hand('wren', 'R', [0, -.4, .2])]] } };
export const SHOTS = [
  // 223 I went to Wren after closing, 224 while she was wiping tables. 225 "You can't go to the gala," 226 I said. 227 "Preston's planning something."
  { t0: 0, t1: E(227), set: 'caf', filter: EVE, cam: TAB,
    acts: { eli: EL({ x: 11, z: 6, ry: -2.4, poses: [[0, 'walk'], [T(225), 'holdUp'], [T(227), 'point']], move: [[0, T(224, .8), { x: 8.2, z: 1.2, ry: -1.3 }]], talk: [[T(225), E(227)]], faces: [[0, 'worried'], [T(225), 'determined']] }), wren: WW({ poses: [[0, 'scrub']] }) },
    items: CLOTH, ov: [L('🌆 AFTER CLOSING...', 0, E(223)), L('🧽 SHE WAS WIPING TABLES', T(224), E(224)), B('eli', "You can't go to the gala! ❄️", T(225), E(226)), B('eli', "Preston's planning something. 😠", T(227), E(227))] },
  // 228 She kept wiping. 229 "I know." 230 "Then don't go." 231 "I'm working the gala, Eli." 232 "Then I'll warn Mr. Ortiz."
  { t0: T(228), t1: E(232), set: 'caf', filter: EVE, cam: CLO,
    acts: { wren: WW({ poses: [[0, 'scrub'], [T(231), 'scrub']], move: [[T(228), E(229), { x: 5.4 }], [T(230), E(231), { x: 4.4 }]], talk: [[T(229), E(229)], [T(231), E(231)]] }),
      eli: EL({ poses: [[0, 'armsOpen'], [T(230), 'point'], [T(232), 'phone']], talk: [[T(230), E(230)], [T(232), E(232)]], faces: [[0, 'shock'], [T(230), 'determined']] }) },
    items: { ...CLOTH, phone: { show: T(232), k: [[0, hand('eli', 'R', [0, -.3, .2])]] } },
    ov: [L('🧽 SHE KEPT WIPING', T(228), E(228)), B('wren', 'I know.', T(229), E(229)), B('eli', "Then DON'T GO!", T(230), E(230)), B('wren', "I'm WORKING the gala, Eli.", T(231), E(231)), B('eli', "Then I'll warn Mr. Ortiz! 📱", T(232), E(232))] },
  // 233 She finally looked up. 234 "And if Preston backs down, 235 he'll pick another night, 236 another person, another room where you're not standing there with a towel."
  { t0: T(233), t1: E(236), set: 'caf', filter: EVE, cam: CLO,
    acts: { wren: WW({ poses: [[0, 'scrub'], [T(233, .3), 'idle'], [T(234), 'talk'], [T(235), 'point'], [T(236), 'armsOpen']], move: [[T(233, .2), T(233, .6), { ry: .9 }]], talk: [[T(234), E(236)]], faces: [[0, 'deadpan'], [T(234), 'determined']] }), eli: EL({ poses: [[0, 'idle'], [T(235), 'thinkHand']], faces: [[0, 'worried']] }) },
    items: { towel: { k: [[0, hand('wren', 'R', [0, -.4, .2])]], hide: T(236) } },
    ov: [L('👀 SHE FINALLY LOOKED UP', T(233), E(233)), B('wren', 'If Preston backs down...', T(234), E(234)), B('wren', "...he'll pick another night. 🌙", T(235), E(235)), B('wren', "Another person. Another room — where YOU aren't standing with a towel.", T(236), E(236))] },
  // 237 Her voice stayed calm, 238 but her eyes didn't. 239 "Some people only learn when the room sees them clearly."
  { t0: T(237), t1: E(239), set: 'caf', filter: EVE, cam: { p: [5.6, 6.4, 10.4], p2: [5.6, 6.3, 9.6], l: [4.8, 4.6, -.3], fov: 32 },
    acts: { wren: WW({ ry: .7, poses: [[0, 'idle'], [T(238), 'cross'], [T(239), 'point']], talk: [[T(239), E(239)]], faces: [[0, 'deadpan'], [T(238), 'annoyed'], [T(239), 'determined']] }) },
    ov: [L('😌 HER VOICE — CALM', T(237), E(237)), L('🔥 ...HER EYES — NOT', T(238), E(238), { color: RED }), B('wren', 'Some people only learn when the ROOM sees them clearly. 👁️', T(239), E(239))], sfx: [[T(238), 'heart']] },
  // 240 I said, 241 "That sounds like something an owner would say." 242 The cloth stopped moving. 243 For one second, Wren Alvarez looked less like a cafeteria worker and more like someone deciding whether a building deserved to keep standing.
  { t0: T(240), t1: E(241), set: 'caf', filter: EVE, cam: CLO,
    acts: { eli: EL({ poses: [[0, 'thinkHand'], [T(241), 'point']], talk: [[T(240, .5), E(241)]], faces: [[0, 'deadpan'], [T(241), 'smug']] }), wren: WW({ ry: .7, poses: [[0, 'point'], [T(241), 'idle']], faces: [[0, 'determined']] }) },
    ov: [B('eli', 'That sounds like something an OWNER would say. 🤔', T(240, .5), E(241))] },
  { t0: T(242), t1: E(243), set: 'caf', filter: EVE, cam: { p: [5.6, 6.4, 9.6], p2: [5.6, 6.5, 10.6], l: [4.8, 4.6, -.3], fov: 30 },
    acts: { wren: WW({ ry: .7, poses: [[0, 'idle'], [T(243), 'cross']], faces: [[0, 'shock'], [T(243), 'determined']], freezeAt: T(242, .2), thawAt: T(243) }) },
    items: { towel: { k: [[0, [4.6, 2.6, .9]]] } },
    ov: [L('🧽⏸️ THE CLOTH STOPPED MOVING', T(242), E(242)), L('🏛️ ...DECIDING IF A BUILDING DESERVED TO KEEP STANDING', T(243), E(243), { size: 56, color: GOLD }), { k: 'vig', t0: T(242), t1: E(243) }], sfx: [[T(242), 'sting']] },
  // 244 Then she smiled and said, "Owners don't wipe tables." 245 But she wrote my name in the notebook, 246 and this time she didn't hide the page.
  { t0: T(244), t1: E(246), set: 'caf', filter: EVE, cam: CLO,
    acts: { wren: WW({ ry: .7, poses: [[0, 'laugh'], [T(244, .5), 'scrub'], [T(245), 'paper'], [T(246), 'holdUp']], talk: [[T(244, .4), E(244)]], faces: [[0, 'smile'], [T(245), 'smug']] }), eli: EL({ poses: [[0, 'shrug'], [T(246), 'startled']], faces: [[0, 'smile'], [T(246), 'shock']] }) },
    items: { towel: { k: [[0, hand('wren', 'R', [0, -.4, .2])]], hide: T(245) }, bnote: { show: T(245), k: [[0, hand('wren', 'L', [0, -.35, .2])], [T(246), hand('wren', 'R', [0, -.2, .3])]] } },
    ov: [B('wren', "Owners don't wipe tables. 😏🧽", T(244, .4), E(244)), L('📓 ...SHE WROTE MY NAME', T(245), E(245)), CARD(T(246), E(246), [[T(246), '📓 ELI MERCER'], [T(246, .3), '✏️ "Stood up. With a towel." 💚', { color: '#2e8b57' }]], { x: 1380, y: 330, w: 660, size: 40 })] },
  // 247 I found the truth because of a lost umbrella, 248 which is exactly the kind of heroic detective work my life specializes in.
  { t0: T(247), t1: PDUR, set: 'quadR', cam: { p: [0, 5.6, 16], p2: [0, 5.4, 14.8], l: [0, 4.4, 5], fov: 40 },
    acts: { eli: st({ x: -4, z: 4, ry: .8, poses: [[0, 'run'], [T(247, .6), 'lookUp'], [T(248), 'cool']], move: [[0, T(247, .6), { x: 0, ry: 0 }]], faces: [[0, 'shock'], [T(248), 'smug']] }) },
    items: { umb: { show: T(248), k: [[0, hand('eli', 'R', [0, -.3, .2])]] } },
    ov: [{ k: 'rain', t0: T(247), t1: PDUR }, L('☂️ A LOST UMBRELLA...', T(247), E(247)), L('🕵️ ...HEROIC DETECTIVE WORK', T(248), PDUR)], sfx: [[T(247), 'rain']] },
];
