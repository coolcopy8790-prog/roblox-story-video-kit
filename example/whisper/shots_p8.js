// WHISPER — section 8 (218–251): "Sorry, what?", glue stick, the shift, detective days, Caleb, Victor's "spooky"
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH, WH } from './h.js';
import { NO, SE, LIB2, CN, CS, LIBW, ROW, FRONT, QD, DORM } from './wh.js';
const O = 218;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const MODEL = { lounge: { k: [[0, [5.5, 2.5, -6.6], { s: .8 }]] } };
const HALL = { p: [0, 5.8, 12.4], p2: [0, 5.6, 11.6], l: [0, 4.1, 1.4], fov: 40 };
const VCAM = { p: [7.6, 7.2, 3.6], p2: [7.2, 7, 3], l: [6.2, 3.8, -7.6], fov: 44 };
export const SHOTS = [
  // 218 which I had completely missed because I was busy panicking in stereo.
  { t0: 0, t1: E(218), set: 'libN', cam: CN,
    acts: { nolan: NO({ poses: [[0, 'sitShiver'], [T(218, .5), 'sitCover']], faces: [[0, 'shock'], [T(218, .5), 'scream']] }), serena: SE({ poses: [[0, 'sitHold']] }) },
    items: MODEL, ov: [L('🎧😱 PANICKING IN STEREO', 0, E(218), { color: RED })] },
  // 219 I said, 220 "Sorry, 221 what?" 222 She blinked. 223 "I asked if you want the last glue stick." 224 Oh. 225 Right. 226 Glue. 227 Normal human conversation.
  { t0: T(219), t1: E(223), set: 'libN', cam: LIB2,
    acts: { nolan: NO({ poses: [[0, 'sitTalk'], [T(222), 'sitShiver']], talk: [[T(219), E(221)]], faces: [[0, 'nervous']] }),
      serena: SE({ poses: [[0, 'sitHold'], [T(222), 'sitChin'], [T(223), 'sitGive']], move: [[T(223), T(223, .4), { ry: -.45 }]], talk: [[T(223), E(223)]], faces: [[0, 'deadpan'], [T(222), 'deadpan'], [T(223), 'smile']] }) },
    items: { ...MODEL, glue: { k: [[0, hand('serena', 'R', [0, -.3, .2])]] } },
    ov: [B('nolan', 'Sorry... what? 😅', T(219), E(221)), L('😑 ...SHE BLINKED.', T(222), E(222)), B('serena', 'I asked if you want the last glue stick. 🧴', T(223), E(223))] },
  { t0: T(224), t1: E(227), set: 'libN', cam: CN,
    acts: { nolan: NO({ poses: [[0, 'sitShiver'], [T(225), 'sitNod'], [T(226), 'sitPoint'], [T(227), 'sitLaugh']], faces: [[0, 'shock'], [T(225), 'deadpan'], [T(227), 'nervous']] }), serena: SE({ ry: -.45, poses: [[0, 'sitGive']] }) },
    items: { ...MODEL, glue: { k: [[0, hand('serena', 'R', [0, -.3, .2])]] } },
    ov: [L('😮 OH.', T(224), E(224), { stamp: 1 }), L('...RIGHT.', T(225), E(225)), L('🧴 GLUE.', T(226), E(226), { stamp: 1 }), L('🙂 NORMAL HUMAN CONVERSATION', T(227), E(227))] },
  // 228 I said yes like a man accepting a marriage proposal. 229 She handed it over slowly, studying my face.
  { t0: T(228), t1: E(229), set: 'libN', cam: LIB2,
    acts: { nolan: NO({ poses: [[0, 'sitHands'], [T(228, .5), 'sitReach'], [T(229, .5), 'sitHold']], talk: [[T(228), T(228, .5)]], faces: [[0, 'happy'], [T(229), 'nervous']] }),
      serena: SE({ ry: -.45, poses: [[0, 'sitGive'], [T(229, .5), 'sitChin']], move: [[T(229), E(229), { x: 6.55 }]], faces: [[0, 'smile'], [T(229), 'deadpan']] }) },
    items: { ...MODEL, glue: { k: [[0, hand('serena', 'R', [0, -.3, .2])], [T(229, .5), hand('nolan', 'R', [0, -.3, .2])]] } },
    ov: [B('nolan', 'YES! 💍', T(228), T(228, .6)), L('💍 LIKE ACCEPTING A MARRIAGE PROPOSAL', T(228, .3), E(228), { size: 66 }), L('🔍 ...SLOWLY, STUDYING MY FACE', T(229), E(229)), { k: 'hearts', who: 'nolan', t0: T(228, .2), t1: E(228) }] },
  // 230 And I could feel it, 231 the shift. 232 She was watching me the way you watch someone who has just reacted to a sound nobody else heard.
  { t0: T(230), t1: E(232), set: 'libN', cam: CS,
    acts: { serena: SE({ x: 6.55, ry: -.45, poses: [[0, 'sitChin'], [T(231), 'sitThink'], [T(232), 'sitFold']], move: [[T(232), E(232), { ry: -.6 }]], faces: [[0, 'deadpan'], [T(231), 'worried'], [T(232), 'deadpan']] }), nolan: NO({ poses: [[0, 'sitHold'], [T(232), 'sitShiver']], faces: [[0, 'nervous']] }) },
    items: { ...MODEL, glue: { k: [[0, hand('nolan', 'R', [0, -.3, .2])]] } },
    ov: [L('🌀 ...THE SHIFT.', T(230), E(231)), L('👂 LIKE I REACTED TO A SOUND NOBODY ELSE HEARD', T(232), E(232), { size: 60 })], sfx: [[T(231), 'heart']] },
  // 233 For the next two days, 234 I became a detective in my own disaster. 235 Every time she whispered my name, 236 I braced myself.
  { t0: T(233), t1: E(236), set: 'lib', cam: LIB2,
    acts: { nolan: NO({ poses: [[0, 'sitWrite'], [T(234), 'sitThink'], [T(235), 'sitWrite'], [T(236), 'sitShiver']], move: [[T(234), T(234, .5), { ry: -.3 }], [T(235), T(235, .3), { ry: .15 }]], faces: [[0, 'deadpan'], [T(234), 'determined'], [T(236), 'nervous']] }),
      serena: SE({ poses: [[0, 'sitWrite'], [T(235), 'sitWhisper']], move: [[T(235), T(235, .3), { x: 6.55, ry: -.35 }]], talk: [[T(235, .3), E(235)]] }) },
    items: MODEL,
    ov: [L('📅 THE NEXT TWO DAYS...', T(233), E(233)), L('🕵️ A DETECTIVE IN MY OWN DISASTER', T(234), E(234)), WH('serena', 'Nolan...', T(235, .3), E(235)), L('😬 I BRACED MYSELF', T(236), E(236))] },
  // 237 Sometimes the thought was ordinary. 238 I hope the printer works. 239 He forgot his umbrella again.
  { t0: T(237), t1: E(239), set: 'lib', cam: LIB2,
    acts: { serena: SE({ x: 6.55, ry: -.35, poses: [[0, 'sitWhisper'], [T(238), 'sitWrite'], [T(239), 'sitLaugh']], move: [[T(238), T(238, .4), { x: 6.7, ry: -.15 }]], faces: [[0, 'smile']] }),
      nolan: NO({ poses: [[0, 'sitShiver'], [T(238), 'sitNod'], [T(239), 'sitLaugh']], faces: [[0, 'nervous'], [T(238), 'deadpan'], [T(239), 'happy']] }) },
    items: MODEL, ov: [L('😐 SOMETIMES — ORDINARY', T(237), E(237)), TH('serena', 'I hope the printer works. 🖨️', T(238), E(238)), TH('serena', 'He forgot his umbrella again. ☂️', T(239), E(239))] },
  // 240 But that one sentence, Does he know, kept echoing. 241 I started wondering if she had figured it out. 242 Maybe I had reacted too obviously. 243 Maybe I had answered a thought instead of a question at some point and not realized.
  { t0: T(240), t1: E(243), set: 'dormN', cam: DORM,
    acts: { nolan: st({ x: -2.6, z: .4, ry: .6, poses: [[0, 'thinkHand'], [T(241), 'walk'], [T(242), 'startled'], [T(243), 'grabFace']], move: [[T(241), T(242), { x: 1.8, ry: -.5 }]], faces: [[0, 'worried'], [T(242), 'shock'], [T(243), 'scream']] }) },
    ov: [{ k: 'txt', text: '"Does he know?" 🔁', t0: T(240), t1: E(240), x: 50, y: 30, size: 80, color: '#c9b6ff' }, L('🧠 DID SHE FIGURE IT OUT?', T(241), E(241)), L('😳 REACTED TOO OBVIOUSLY?', T(242), E(242)), L('💭➡️🗣️ ANSWERED A THOUGHT INSTEAD OF A QUESTION?', T(243), E(243), { size: 58 })] },
  // 244 Caleb, helpful as always, said, 245 "Maybe she knows you like her, genius. 246 That's the most normal interpretation." 247 He was probably right.
  { t0: T(244), t1: E(247), set: 'dormN', cam: DORM,
    acts: { caleb: st({ x: -2.2, z: .6, ry: .7, poses: [[0, 'eat'], [T(245), 'point'], [T(246), 'shrug']], talk: [[T(245), E(246)]], faces: [[0, 'deadpan'], [T(245), 'smug']] }),
      nolan: st({ x: 1.8, z: .4, ry: -.6, poses: [[0, 'grabFace'], [T(245), 'startled'], [T(247), 'nod']], move: [[T(247), E(247), { x: 1.2, ry: -.9 }]], faces: [[0, 'scream'], [T(245), 'shock'], [T(247), 'deadpan']] }) },
    items: { snacks: { k: [[0, hand('caleb', 'L', [0, -.3, .2])]] } },
    ov: [L('🙄 CALEB — HELPFUL AS ALWAYS', T(244), E(244)), B('caleb', 'Maybe she knows you LIKE her, genius. 💡', T(245), E(245)), B('caleb', "That's the most normal interpretation. 🤷", T(246), E(246)), L('...HE WAS PROBABLY RIGHT', T(247), E(247))] },
  // 248 Then Victor made it worse. 249 At the end of our session, he said, 250 loud enough for the next table to hear, "Nolan, 251 you always seem to know what Serena wants before she says it. 252 It's kind of spooky."
  { t0: T(248), t1: PDUR, set: 'lib', cam: LIBW,
    acts: { victor: st({ x: 9.6, z: -10.6, ry: -1.4, poses: [[0, 'walk'], [T(249), 'armsOpen'], [T(250), 'point'], [T(251), 'smug']], move: [[0, T(249), { x: 7.8, z: -9.8, ry: -.5 }]], talk: [[T(249, .5), PDUR]], faces: [[0, 'smug']] }),
      nolan: NO({ poses: [[0, 'sitWrite'], [T(250), 'sitShiver'], [T(251), 'sitCover']], faces: [[0, 'smile'], [T(250), 'nervous'], [T(251), 'shock']] }),
      serena: SE({ poses: [[0, 'sitWrite'], [T(251), 'sitThink']], faces: [[0, 'smile'], [T(251), 'deadpan']] }), lily: st({ x: -1.5, z: -10.6, y: 0, ry: .4, poses: [[0, 'idle'], [T(250), 'startled']] }) },
    items: MODEL, ov: [L('😈 THEN VICTOR MADE IT WORSE', T(248), E(248)), L('📢 LOUD ENOUGH FOR THE NEXT TABLE', T(249), E(249)), B('victor', 'Nolan, you always know what she wants... before she says it. 😏', T(250), E(251))] },
];
