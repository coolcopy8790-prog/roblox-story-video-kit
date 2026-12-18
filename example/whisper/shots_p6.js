// WHISPER — section 6 (152–181): small kind thoughts, the tea, Victor watching, the rumor, the silence
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH, WH } from './h.js';
import { NO, SE, LIB2, CN, CS, LIBW, ROW, FRONT, QD, DORM } from './wh.js';
const O = 152;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const MODEL = { lounge: { k: [[0, [5.5, 2.5, -6.6], { s: .8 }]] } };
const HALL = { p: [0, 5.8, 12.4], p2: [0, 5.6, 11.6], l: [0, 4.1, 1.4], fov: 40 };
const DK = { p: [-1.6, 4.8, 12], p2: [-1.6, 4.6, 10.6], l: [-1.6, 3.8, 0], fov: 40 };
const VIC = (o = {}) => st({ x: 9.4, z: -9.4, ry: -.9, poses: [[0, 'cross']], faces: [[0, 'annoyed']], ...o });
export const SHOTS = [
  // 152 He's patient when I get stuck. 153 He actually listens. 154 I like that he doesn't make fun of my sketches.
  { t0: 0, t1: E(154), set: 'lib', cam: LIB2,
    acts: { serena: SE({ poses: [[0, 'sitWhisper'], [T(153), 'sitHold'], [T(154), 'sitPresent']], move: [[0, T(152, .3), { x: 6.55, ry: -.35 }], [T(153), T(153, .4), { x: 6.7, ry: -.15 }]], faces: [[0, 'smile'], [T(154), 'happy']] }),
      nolan: NO({ poses: [[0, 'sitWrite'], [T(153), 'sitNod'], [T(154), 'sitLaugh']], faces: [[0, 'smile'], [T(154), 'happy']] }) },
    items: { ...MODEL, sketch: { show: T(154), k: [[0, hand('serena', 'R', [0, -.3, .3])]] } },
    ov: [TH('serena', "He's patient when I get stuck. 🧩", 0, E(152)), TH('serena', 'He actually listens. 👂', T(153), E(153)), TH('serena', "I like that he doesn't make fun of my sketches. ✏️", T(154), E(154))] },
  // 155 Once, when I was having a genuinely bad day and trying to hide it, 156 she whispered my name to ask about a color palette and I heard: 157 He's pretending to be fine, 158 I'll bring him tea tomorrow.
  { t0: T(155), t1: E(158), set: 'lib', cam: LIB2, filter: 'saturate(.75)',
    acts: { nolan: NO({ poses: [[0, 'sitSad'], [T(155, .5), 'sitWrite'], [T(156, .6), 'sitShiver'], [T(158), 'sitLookDown']], faces: [[0, 'sad'], [T(155, .5), 'smile'], [T(156, .6), 'shock']] }),
      serena: SE({ poses: [[0, 'sitWrite'], [T(156), 'sitWhisper'], [T(157), 'sitChin']], move: [[T(156), T(156, .3), { x: 6.55, ry: -.35 }], [T(157), T(157, .4), { x: 6.7, ry: -.15 }]], talk: [[T(156, .2), T(156, .6)]], faces: [[0, 'smile'], [T(157), 'worried']] }) },
    items: MODEL, ov: [L('🌧️ A GENUINELY BAD DAY...', T(155), T(155, .5)), L('🙂 ...TRYING TO HIDE IT', T(155, .5), E(155)), WH('serena', 'Nolan, which color palette? 🎨', T(156, .15), T(156, .65)), TH('serena', "He's pretending to be fine. I'll bring him tea tomorrow. 🍵", T(157), E(158))], sfx: [[T(157), 'magic']] },
  // 159 The next day, she brought tea. 160 She just set it down and said, "Extra cup. 161 Don't make it weird." 162 I almost told her everything right there.
  { t0: T(159), t1: E(162), set: 'lib', cam: LIB2,
    acts: { serena: st({ x: 9.6, z: -4.5, ry: -1.3, poses: [[0, 'walk'], [T(160), 'give'], [T(161), 'sitHold']], move: [[0, T(160), { x: 6.9, z: -7.2, ry: -.5 }], [T(160, .9), T(161), { x: 6.7, z: -7.9, ry: -.15, y: 1.1 }]], talk: [[T(160, .3), E(161)]], faces: [[0, 'smile'], [T(161), 'deadpan']] }),
      nolan: NO({ poses: [[0, 'sitSad'], [T(160), 'sitShiver'], [T(161, .5), 'sitHold'], [T(162), 'sitTalk']], faces: [[0, 'sad'], [T(160), 'shock'], [T(161, .5), 'happy'], [T(162), 'nervous']], talk: [[T(162, .3), T(162, .6)]] }) },
    items: { ...MODEL, tea: { k: [[0, hand('serena', 'R', [0, -.35, .25])], [T(160, .5), [4.6, 2.55, -6.8]], [T(161, .5), hand('nolan', 'R', [0, -.35, .25])]] } },
    ov: [L('🍵 THE NEXT DAY — SHE BROUGHT TEA', T(159), E(159)), B('serena', 'Extra cup.', T(160, .3), E(160)), B('serena', "Don't make it weird. 😐", T(161), E(161)), L('😮 I ALMOST TOLD HER EVERYTHING...', T(162), E(162))] },
  // 163 Instead I said thank you and drank it like it was medicine for my conscience.
  { t0: T(163), t1: E(163), set: 'lib', cam: CN,
    acts: { nolan: NO({ poses: [[0, 'sitTalk'], [T(163, .35), 'sitDrink'], [T(163, .8), 'sitSad']], talk: [[0, T(163, .3)]], faces: [[0, 'smile'], [T(163, .35), 'worried']] }), serena: SE({ poses: [[0, 'sitWrite']] }) },
    items: { ...MODEL, tea: { k: [[0, hand('nolan', 'R', [0, -.35, .25])]] } },
    ov: [B('nolan', 'Thank you. 🙏', 0, T(163, .3)), L('💊 ...LIKE MEDICINE FOR MY CONSCIENCE', T(163, .3), E(163), { size: 70 })], sfx: [[T(163, .4), 'gulp']] },
  // 164 Victor, meanwhile, was watching us. 165 He saw Serena laugh at my jokes. 166 He saw her choose the seat next to me. 167 And Victor does not lose attention gracefully.
  { t0: T(164), t1: E(167), set: 'lib', cam: LIBW,
    acts: { victor: VIC({ poses: [[0, 'cross'], [T(165), 'glare'], [T(167), 'cross']], move: [[T(166), E(166), { x: 8.8, z: -7, ry: -1.4 }]], faces: [[0, 'deadpan'], [T(165), 'annoyed'], [T(167), 'smug']] }),
      nolan: NO({ poses: [[0, 'sitTalk'], [T(165, .4), 'sitLaugh']], talk: [[T(165), T(165, .4)]], faces: [[0, 'smile'], [T(165, .4), 'laugh']] }),
      serena: SE({ poses: [[0, 'sitHold'], [T(165), 'sitLaugh'], [T(166), 'sitWrite']], faces: [[0, 'smile'], [T(165), 'laugh'], [T(166), 'happy']] }) },
    items: MODEL, ov: [L('👀 VICTOR WAS WATCHING US', T(164), E(164)), L('😂 SHE LAUGHED AT MY JOKES', T(165), E(165)), L('💺 SHE CHOSE THE SEAT NEXT TO ME', T(166), E(166)), L('😤 VICTOR DOES NOT LOSE ATTENTION GRACEFULLY', T(167), E(167), { size: 62, color: RED })] },
  // 168 He started making little comments. 169 "Careful, Nolan, 170 she whispers to everyone like that." 171 "You two have a lot of secrets, 172 huh?"
  { t0: T(168), t1: E(172), set: 'lib', cam: LIBW,
    acts: { victor: st({ x: 8.6, z: -7.6, ry: -1.2, poses: [[0, 'walk'], [T(169), 'point'], [T(171), 'smug'], [T(172), 'laugh']], move: [[0, T(169), { x: 8, z: -7.4, ry: -1 }], [T(171), T(171, .5), { x: 7.6, z: -6.4, ry: -.9 }]], talk: [[T(169), E(172)]], faces: [[0, 'smug']] }),
      nolan: NO({ poses: [[0, 'sitWrite'], [T(169), 'sitSad'], [T(171), 'sitShiver']], faces: [[0, 'smile'], [T(169), 'annoyed'], [T(171), 'nervous']] }),
      serena: SE({ poses: [[0, 'sitWrite'], [T(170), 'sitLookDown']], faces: [[0, 'smile'], [T(170), 'sad']] }) },
    items: MODEL, ov: [L('💬 LITTLE COMMENTS...', T(168), E(168)), B('victor', 'Careful, Nolan... she whispers to EVERYONE. 😏', T(169), E(170)), B('victor', 'You two have a lot of secrets, huh? 🤭', T(171), E(172))] },
  // 173 Then the rumor started. 174 Someone told someone that Serena was only working closely with me because she wanted my research notes, 175 and that I was, quote, "obsessed."
  { t0: T(173), t1: E(175), set: 'hall', cam: { p: [0, 6, 13], p2: [0, 5.8, 12], l: [0, 4, 0], fov: 42 },
    acts: { lily: st({ x: -4, z: 1, ry: .9, poses: [[0, 'whisper'], [T(174, .5), 'laughCover']], talk: [[T(173), T(174, .5)]], faces: [[0, 'smug']] }), jake: st({ x: -2, z: 1, ry: -.9, poses: [[0, 'idle'], [T(174), 'startled'], [T(174, .5), 'whisper']], move: [[T(174, .5), E(175), { x: 1.4, ry: .9 }]], faces: [[0, 'shock'], [T(174, .5), 'smug']] }),
      ava: st({ x: 3.6, z: 1, ry: -.9, poses: [[0, 'idle'], [T(175), 'coverFace']], faces: [[0, 'deadpan'], [T(175), 'shock']] }), victor: st({ x: 6.5, z: -.4, ry: -.6, poses: [[0, 'cross'], [T(175), 'smug']], faces: [[0, 'smug']] }) },
    ov: [L('🗣️ THEN THE RUMOR STARTED', T(173), E(173)), CARD(T(174), E(175), [[T(174), '🔁 "she only wants his research notes 📚"'], [T(175), '😬 "he\'s... OBSESSED"', { color: RED }]], { x: 960, y: 230, w: 860, size: 40 })] },
  // 176 Serena heard a version of it from a classmate and went quiet for a whole session. 177 She didn't whisper my name once that day. 178 Not once.
  { t0: T(176), t1: E(178), set: 'lib', cam: LIB2, filter: 'saturate(.7)',
    acts: { serena: SE({ poses: [[0, 'sitSad'], [T(177), 'sitWrite'], [T(178), 'sitLookDown']], move: [[0, T(176, .5), { x: 7.2, ry: -.4 }]], faces: [[0, 'sad']] }),
      nolan: NO({ poses: [[0, 'sitWrite'], [T(177), 'sitTalk'], [T(178), 'sitSad']], move: [[T(177), T(177, .4), { ry: -.3 }]], faces: [[0, 'worried'], [T(178), 'sad']] }) },
    items: MODEL, ov: [L('🤐 SHE WENT QUIET — A WHOLE SESSION', T(176), E(176)), L('🤫❌ NOT ONE WHISPER OF MY NAME', T(177), E(177)), L('NOT. ONCE.', T(178), E(178), { stamp: 1, color: RED })] },
  // 179 And I learned something terrifying: 180 the silence was worse than the whispers. 181 Without them, I had no idea what she was thinking,
  { t0: T(179), t1: PDUR, set: 'lib', cam: CN, filter: 'saturate(.7)',
    acts: { nolan: NO({ poses: [[0, 'sitThink'], [T(180), 'sitShiver'], [T(181), 'sitCover']], faces: [[0, 'worried'], [T(180), 'scream'], [T(181), 'sad']] }), serena: SE({ x: 7.2, ry: -.4, poses: [[0, 'sitWrite']], faces: [[0, 'sad']] }) },
    items: MODEL, ov: [L('😨 SOMETHING TERRIFYING:', T(179), E(179)), L('🔇 THE SILENCE WAS WORSE', T(180), E(180), { color: RED }), { k: 'thought', who: 'serena', text: '❓❓❓', t0: T(181), t1: PDUR }, L('🤷 NO IDEA WHAT SHE WAS THINKING', T(181), PDUR, { y: 88 })] },
];
