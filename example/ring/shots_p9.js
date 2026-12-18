// RING — section 9 (224–251): why she hates the challenge, what it costs, Noah's truth, the first smile
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, RH, NO, RING, RINGC, WIDE, RSIDE, GYM, GR, DORM, DK, QD, GL, NF } from './gr.js';
const O = 224;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const EDGE = { p: [4.8, 6.2, 11.4], p2: [4.8, 6, 10.6], l: [4.8, 3.8, 0], fov: 40 };
const EDGEC = { p: [4.8, 6, 11], p2: [4.8, 5.9, 10.4], l: [4.8, 3.9, .4], fov: 34 };
const RS = (o = {}) => st({ x: 2.8, z: .5, y: .9, ry: .35, poses: [[0, 'sitHold']], faces: [[0, 'deadpan']], ...o });
const NS = (o = {}) => st({ x: 6.8, z: .5, y: .9, ry: -.35, poses: [[0, 'sitHold']], faces: [[0, 'smile']], ...o });
const WR = { wraps: { k: [[0, hand('rhea', 'R', [0, -.3, .2])]] } };
export const SHOTS = [
  // 224 I learned she hated the charity challenge, actually. 225 "Every spring, boys line up to prove something," 226 she told me, wrapping her hands with the focus of a surgeon. 227 "Half of them want to say they beat a girl. 228 Half of them want a date with a champion, like I am a prize in a claw machine. 229 Nobody asks why I fight. 230 Nobody asks what it costs."
  { t0: 0, t1: E(226), set: 'gym', cam: EDGE,
    acts: { rhea: RS({ poses: [[0, 'sitHold'], [T(225), 'sitTalk'], [T(226), 'sitHands']], talk: [[T(225), E(225)]], faces: [[0, 'annoyed']] }), noahB: NS({ poses: [[0, 'sitDrink'], [T(225), 'sitHold']], faces: [[0, 'smile'], [T(225), 'shock']] }) },
    items: { ...WR, wbottle: { k: [[0, hand('noahB', 'R', [0, -.2, .3])]] } },
    ov: [L('😤 SHE HATED THE CHARITY CHALLENGE', 0, E(224)), B('rhea', 'Every spring, boys line up to PROVE something.', T(225), E(225)), L('🩺 WRAPPING HER HANDS — LIKE A SURGEON', T(226), E(226))] },
  { t0: T(227), t1: E(230), set: 'gym', cam: EDGEC,
    acts: { rhea: RS({ poses: [[0, 'sitPoint'], [T(228), 'sitPresent'], [T(229), 'sitSad'], [T(230), 'sitLookDown']], talk: [[T(227), E(230)]], faces: [[0, 'annoyed'], [T(229), 'sad']] }), noahB: NS({ poses: [[0, 'sitHold'], [T(229), 'sitThink']], faces: [[0, 'worried']] }) },
    items: WR, ov: [B('rhea', 'Half want to say they beat a GIRL. 🙄', T(227), E(227)), B('rhea', 'Half want a date with a champion — like a prize in a CLAW MACHINE. 🧸🕹️', T(228), E(228)), B('rhea', 'Nobody asks why I fight...', T(229), E(229)), B('rhea', '...nobody asks what it COSTS.', T(230), E(230))] },
  // 231 I asked, "What does it cost?" 232 She looked at me, surprised again, 233 the same look from the showcase. 234 "Everything," 235 she said. 236 "My shoulder. 237 My weekends. 238 Being normal.
  { t0: T(231), t1: E(238), set: 'gym', cam: EDGEC,
    acts: { noahB: NS({ poses: [[0, 'sitTalk'], [T(232), 'sitHold']], talk: [[T(231), E(231)]], faces: [[0, 'worried']] }),
      rhea: RS({ poses: [[0, 'sitLookDown'], [T(232), 'sitHold'], [T(234), 'sitTalk'], [T(236), 'sitReach'], [T(237), 'sitHands'], [T(238), 'sitSad']], move: [[T(232), T(232, .5), { ry: .7 }]], talk: [[T(234), E(238)]], faces: [[0, 'sad'], [T(232), 'shock'], [T(234), 'sad']] }) },
    items: WR, ov: [B('noahB', 'What does it cost? 🤔', T(231), E(231)), L('😮 SURPRISED AGAIN — THE SHOWCASE LOOK', T(232), E(233)), B('rhea', 'Everything.', T(234), E(235)), CARD(T(236), E(238), [[T(236), '🦴 my shoulder'], [T(237), '📅 my weekends'], [T(238), '🙂 being normal']], { x: 1460, y: 300, w: 560, size: 42 })] },
  // 239 People cross the street when they see me coming, Noah. 240 I am twenty-one and the whole college is either afraid of me or trying to use me. 241 You are the first person in two years who handed me a towel instead of a challenge."
  { t0: T(239), t1: E(240), set: 'quad', filter: 'saturate(.8)', cam: { p: [0, 5.6, 16], p2: [0, 5.4, 14.8], l: [0, 4.4, 5], fov: 40 },
    acts: { rheaC: st({ x: -4, z: 4.4, ry: 1.2, poses: [[0, 'walk'], [T(240), 'sad']], move: [[0, T(240), { x: -.6 }]], faces: [[0, 'deadpan'], [T(240), 'sad']] }), jake: st({ x: 2.6, z: 4, ry: -1.6, poses: [[0, 'walk'], [T(239, .4), 'startled'], [T(239, .6), 'walk']], move: [[T(239, .6), E(239), { x: 7, z: 1.4, ry: 1.6 }]], faces: [[0, 'smile'], [T(239, .4), 'scream']] }), ava: st({ x: 4.4, z: 2.6, ry: -1.2, showAt: T(240), poses: [[0, 'phone']], faces: [[0, 'smug']] }) },
    ov: [L('🚶↗️ PEOPLE CROSS THE STREET WHEN THEY SEE ME', T(239), E(239), { size: 62 }), L('😨 AFRAID OF ME — OR 📱 USING ME', T(240), E(240))] },
  { t0: T(241), t1: E(241), set: 'gym', cam: EDGEC,
    acts: { rhea: RS({ ry: .7, poses: [[0, 'sitTalk'], [T(241, .5), 'sitHold']], talk: [[T(241), E(241)]], faces: [[0, 'smile']] }), noahB: NS({ poses: [[0, 'sitHold'], [T(241, .5), 'sitShiver']], faces: [[0, 'worried'], [T(241, .5), 'happy']] }) },
    items: WR, ov: [B('rhea', 'You\'re the first person in two years who handed me a TOWEL — not a challenge. 🧻', T(241), E(241))] },
  // 242 I told her the truth back. 243 That I had filmed her matches for two years because the media club needed a cameraman, 244 but I stayed because she was the only athlete I had ever seen who bowed to her opponents after beating them.
  { t0: T(242), t1: T(244, .5), set: 'gym', cam: EDGEC,
    acts: { noahB: NS({ ry: -.7, poses: [[0, 'sitTalk'], [T(243), 'sitPresent'], [T(244), 'sitPoint']], talk: [[T(242), E(244)]], faces: [[0, 'nervous'], [T(244), 'happy']] }), rhea: RS({ ry: .7, poses: [[0, 'sitHold'], [T(244), 'sitHands']], faces: [[0, 'deadpan'], [T(244), 'shock']] }) },
    items: WR, ov: [L('🤝 I TOLD HER THE TRUTH BACK', T(242), E(242)), L('🎥 THE MEDIA CLUB NEEDED A CAMERAMAN...', T(243), E(243)), L('🙇 ...I STAYED — SHE BOWED TO HER OPPONENTS', T(244), E(244), { size: 62 })] },
  { t0: T(244, .5), t1: E(244), set: 'arena', filter: FB, cam: RINGC,
    acts: { rhea: RH({ poses: [[0, 'salute']], faces: [[0, 'smile']] }), ben: NO({ poses: [[0, 'hurt']], faces: [[0, 'sad']] }) },
    items: { ...GL('rhea', 'r'), ...GL('ben', 'x') }, ov: [L('🙇 SHE BOWED TO HER OPPONENTS', T(244, .5), E(244))] },
  // 245 That I was not training to win a date like a trophy. 246 That if all I earned in three rounds was her respect, 247 that would be enough.
  { t0: T(245), t1: E(247), set: 'gym', cam: EDGEC,
    acts: { noahB: NS({ ry: -.7, poses: [[0, 'sitHold'], [T(245), 'sitTalk'], [T(246), 'sitPresent'], [T(247), 'sitHands']], talk: [[T(245), E(247)]], faces: [[0, 'determined'], [T(247), 'smile']] }), rhea: RS({ ry: .7, poses: [[0, 'sitHold'], [T(246), 'sitHands']], faces: [[0, 'shock'], [T(247), 'happy']] }) },
    items: WR, ov: [L('🏆❌ NOT TO WIN A DATE LIKE A TROPHY', T(245), E(245)), L('🫡 IF ALL I EARNED WAS HER RESPECT...', T(246), E(246)), L('✅ ...THAT WOULD BE ENOUGH', T(247), E(247), { color: GOLD })] },
  // 248 She was quiet for a moment. 249 Then she said, "Careful, Noah. 250 Say things like that and I might actually have to try in our match." 251 And for the first time, she smiled before the final bell.
  { t0: T(248), t1: PDUR, set: 'gym', cam: EDGE,
    acts: { rhea: RS({ ry: .7, poses: [[0, 'sitHold'], [T(249), 'sitPoint'], [T(250), 'sitTalk'], [T(251), 'sitLaugh']], talk: [[T(249), E(250)]], faces: [[0, 'deadpan'], [T(249), 'smug'], [T(251), 'happy']] }), noahB: NS({ ry: -.7, poses: [[0, 'sitHold'], [T(250), 'sitShiver'], [T(251), 'sitLaugh']], faces: [[0, 'nervous'], [T(250), 'shock'], [T(251), 'happy']] }) },
    items: WR, ov: [L('🤫 SHE WAS QUIET FOR A MOMENT...', T(248), E(248)), B('rhea', 'Careful, Noah... say things like that and I might actually have to TRY in our match. 😏', T(249), E(250)), L('😊 SHE SMILED — BEFORE THE FINAL BELL', T(251), PDUR, { color: GOLD }), { k: 'hearts', who: 'noahB', t0: T(251), t1: PDUR }] },
];
