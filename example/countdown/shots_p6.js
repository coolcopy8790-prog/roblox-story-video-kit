// COUNTDOWN — section 6 (174–210): reset 1 sketch club, reset 2 the quad, "you are the weather event", the plan
import { C, PDUR } from './chunks.js';
import { PI, st, L, LB, B, hand, CARD, FB, RED, GOLD, TM, QM, DAY, HR, MIN } from './h.js';
const O = 174;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
// sketch club: standing between table (z -2..2) and easels (z -8)
const SK = { sofia: { x: -1.3, z: -4.8, ry: .55 }, noahE: { x: 1.4, z: -4.6, ry: -.55 } };
const SKC = { p: [0, 5.8, 5.4], p2: [0, 5.6, 4.2], l: [0, 4.4, -4.8], fov: 40 };
const SOB = { sbookO: { k: [[0, hand('sofia', 'R', [-.6, -.1, .5]), { r: [-1.2, 0, 0], s: .7 }]] } };
// quad walk along z=0 path toward +x, stop at x -7
const QC = { p: [-1.6, 5.8, 10], p2: [-2.4, 5.6, 9.2], l: [-8.4, 4.2, 0], fov: 42 };
const SQ = (o = {}) => st({ x: -7, z: -1, ry: .9, ...o }), NQ = (o = {}) => st({ x: -7, z: 1, ry: PI / 2, ...o });
const RAINOV = (a, b) => ({ k: 'rain', t0: a, t1: b });
export const SHOTS = [
  // 174 The first reset happened at sketch club. 175 Her timer said two minutes. 176 She was showing me a clock-tower drawing, standing close.
  { t0: T(174), t1: E(174), set: 'sketch', cam: { p: [0, 8, 12], p2: [0, 7.6, 10.6], l: [0, 3.6, -4], fov: 50 },
    acts: { sofia: st({ ...SK.sofia, poses: [[0, 'idle']] }), noahE: st({ ...SK.noahE, poses: [[0, 'idle']] }), lily: st({ x: -6, z: 3, y: 1.05, ry: PI, poses: [[0, 'sitWrite']] }), ben: st({ x: 6, z: -3, y: 1.05, ry: 0, poses: [[0, 'sitWrite']] }) },
    ov: [L('🔄 RESET #1', T(174), E(174), { stamp: 1, color: RED }), L('🎨 SKETCH CLUB', T(174), E(174), { y: 86 })], sfx: [[T(174), 'stamp']] },
  { t0: T(175), t1: E(176), set: 'sketch', cam: SKC,
    acts: { sofia: st({ ...SK.sofia, poses: [[0, 'idle'], [T(176), 'present']], faces: [[0, 'happy']] }), noahE: st({ ...SK.noahE, poses: [[0, 'idle']], faces: [[0, 'smile'], [T(176, .5), 'nervous']] }) },
    items: { sbookO: { k: [[0, hand('sofia', 'R', [-.6, -.1, .5]), { r: [-1.2, 0, 0], s: .7 }]] } },
    ov: [TM('sofia', T(175), E(176), [[T(175), 2 * MIN, 1]]), L('⏳ 2 MINUTES', T(175), E(175)), L('🕰️ HER CLOCK-TOWER DRAWING — STANDING CLOSE', T(176), E(176), { size: 66 })] },
  // 177 "Noah, there's something I—" And I, a genius, said, "Oh no, 178 I have radio in ten minutes." 179 I did not have radio. 180 It was Monday.
  { t0: T(177), t1: E(178), set: 'sketch', cam: SKC,
    acts: { sofia: st({ ...SK.sofia, poses: [[0, 'nervous'], [T(178), 'idle']], faces: [[0, 'nervous'], [T(178), 'shock']], talk: [[T(177), T(177, .45)]] }),
      noahE: st({ ...SK.noahE, poses: [[0, 'idle'], [T(177, .55), 'startled'], [T(178), 'point']], faces: [[0, 'nervous'], [T(177, .55), 'shock']], talk: [[T(177, .6), E(178)]] }) },
    items: SOB,
    ov: [TM('sofia', T(177), E(178), [[T(175), 2 * MIN, 1]]), B('sofia', "Noah, there's something I—", T(177), T(177, .5)), L('🧠 ...AND I, A GENIUS, SAID:', T(177, .5), E(177)), B('noahE', 'Oh no! I have RADIO in ten minutes! 📻', T(178), E(178))] },
  { t0: T(179), t1: E(180), set: 'dark', cam: { p: [0, 4.6, 10], l: [0, 3.8, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'headshake'], [T(180), 'coverFace']], faces: [[0, 'deadpan'], [T(180), 'sad']] }) },
    ov: [L('📻❌ I DID NOT HAVE RADIO', T(179), E(179)), L('📅 IT WAS MONDAY.', T(180), E(180), { stamp: 1 })] },
  // 181 Her timer reset to seven days mid-sentence. 182 Coincidence, 183 I told myself.
  { t0: T(181), t1: E(183), set: 'sketch', cam: { p: [-1.2, 5.6, 1.4], l: [-1.3, 5.2, -4.8], fov: 40 },
    acts: { sofia: st({ ...SK.sofia, poses: [[0, 'idle'], [T(181, .5), 'lookDown']], faces: [[0, 'shock'], [T(181, .5), 'sad']] }) },
    items: SOB,
    ov: [TM('sofia', T(181), E(183), [[T(181), 90, 1], [T(181, .4), 7 * DAY, 1]], { s: 1.3, flick: [T(181), T(181, .4)] }), L('🔄 RESET — 7 DAYS. MID-SENTENCE.', T(181), E(181), { color: RED }), L('🤷 "COINCIDENCE," I TOLD MYSELF', T(182), E(183))], sfx: [[T(181, .4), 'rewind']] },
  // 184 The second reset happened when we were walking across the quad.
  { t0: T(184), t1: E(184), set: 'quad', cam: QC,
    acts: { sofia: st({ x: -16, z: -1, ry: PI / 2, poses: [[0, 'walk']], move: [[T(184), E(184), { x: -8 }]] }), noahE: st({ x: -16, z: 1, ry: PI / 2, poses: [[0, 'walk']], move: [[T(184), E(184), { x: -8 }]] }),
      caleb: st({ x: -21, z: -.6, ry: PI / 2, poses: [[0, 'walk']], move: [[T(184), E(184), { x: -13 }]] }), june: st({ x: -21, z: 1, ry: PI / 2, poses: [[0, 'walk']], move: [[T(184), E(184), { x: -13 }]] }) },
    ov: [L('🔄 RESET #2', T(184), E(184), { stamp: 1, color: RED }), L('🌳 WALKING ACROSS THE QUAD', T(184), E(184), { y: 86 })] },
  // 185 Her timer said forty seconds. 186 Forty. 187 She stopped walking. 188 She looked at me.
  { t0: T(185), t1: E(188), set: 'quad', cam: { p: [-1.8, 6, 10.4], p2: [-2.4, 5.8, 9.6], l: [-7.6, 4.4, 0], fov: 42 },
    acts: { sofia: st({ x: -8, z: -1, ry: PI / 2, poses: [[0, 'walk'], [T(187), 'idle'], [T(188), 'nervous']], move: [[T(185), T(187), { x: -7 }], [T(188), T(188, .3), { ry: .4 }]], faces: [[0, 'smile'], [T(188), 'nervous']] }),
      noahE: st({ x: -8, z: 1, ry: PI / 2, poses: [[0, 'walk'], [T(187), 'idle']], move: [[T(185), T(187), { x: -7 }], [T(188), T(188, .3), { ry: PI / 1.4 }]], faces: [[0, 'smile'], [T(188), 'worried']] }) },
    ov: [TM('sofia', T(185), E(188), [[T(185), 40, 0], [T(187), 40, 1]], { s: 1.2 }), L('⏳ 40 SECONDS', T(185), E(185)), L('FORTY!', T(186), E(186), { stamp: 1, color: RED }), L('🛑 SHE STOPPED WALKING', T(187), E(187)), L('👀 SHE LOOKED AT ME', T(188), E(188))] },
  // 189 And I said, "We should hurry. 190 It might rain."
  { t0: T(189), t1: E(190), set: 'quad', cam: { p: [-2.4, 5.8, 9.6], l: [-7, 4.4, 0], fov: 42 },
    acts: { sofia: SQ({ poses: [[0, 'nervous']], faces: [[0, 'nervous'], [T(190), 'deadpan']] }), noahE: NQ({ ry: PI / 1.4, poses: [[0, 'point'], [T(190), 'lookUp']], faces: [[0, 'nervous']], talk: [[T(189), E(190)]] }) },
    ov: [TM('sofia', T(189), E(190), [[T(187), 40, 1]]), B('noahE', 'We should hurry...', T(189), E(189)), B('noahE', 'It might RAIN. 🌧️', T(190), E(190))] },
  // 191 There wasn't a cloud in the sky. 192 The sun was personally offended.
  { t0: T(191), t1: E(192), set: 'quad', cam: { p: [0, 4, 12], p2: [0, 4, 11], l: [6, 34, -40], fov: 50 },
    acts: {},
    ov: [L('☀️ NOT A SINGLE CLOUD IN THE SKY', T(191), E(191)), { k: 'txt', text: '☀️', t0: T(191), t1: E(192), x: 62, y: 40, size: 260 }, { k: 'txt', text: '😠', t0: T(192), t1: E(192), x: 62, y: 42, size: 120 }, L('THE SUN WAS PERSONALLY OFFENDED', T(192), E(192), { y: 86 })] },
  // 193 Her timer reset to five days.
  { t0: T(193), t1: E(193), set: 'quad', cam: { p: [-5.4, 5.8, 6], l: [-7, 5.2, -1], fov: 38 },
    acts: { sofia: SQ({ poses: [[0, 'lookDown']], faces: [[0, 'sad']] }) },
    ov: [TM('sofia', T(193), E(193), [[T(193), 12, 1], [T(193, .35), 5 * DAY, 1]], { s: 1.3, flick: [T(193), T(193, .35)] }), L('🔄 RESET: 5 DAYS', T(193, .35), E(193), { color: RED })], sfx: [[T(193, .35), 'rewind']] },
  // 194 Coincidence, I said again, out loud, to nobody.
  { t0: T(194), t1: E(194), set: 'quad', cam: { p: [-3, 5.6, 9.6], l: [-7, 4.4, 1], fov: 40 },
    acts: { noahE: NQ({ ry: .5, poses: [[0, 'shrug']], faces: [[0, 'nervous']], talk: [[T(194), T(194, .4)]] }), sofia: SQ({ x: -11, ry: -PI / 2, poses: [[0, 'walk']], move: [[T(194), E(194), { x: -14 }]] }) },
    ov: [B('noahE', '...coincidence. 😅', T(194), E(194)), L('🗣️ OUT LOUD... TO NOBODY', T(194, .4), E(194), { y: 86 })] },
  // 195 Caleb, walking behind us with June, whispered, "Dude. 196 You are the weather event."
  { t0: T(195), t1: E(196), set: 'quad', cam: { p: [-4.4, 5.4, 8], l: [-7.6, 4.4, 1.2], fov: 40 },
    acts: { noahE: NQ({ ry: .5, poses: [[0, 'idle']], faces: [[0, 'nervous']] }), caleb: st({ x: -9, z: 2.2, ry: .9, poses: [[0, 'whisper']], faces: [[0, 'deadpan']], talk: [[T(195, .5), E(196)]] }), june: st({ x: -10.6, z: 3, ry: .9, poses: [[0, 'idle']], faces: [[0, 'smile']] }) },
    ov: [L('👦🏾 CALEB (WITH JUNE) WHISPERED:', T(195), T(195, .5)), B('caleb', 'Dude...', T(195, .5), E(195)), B('caleb', 'YOU are the weather event. ⛈️', T(196), E(196)), RAINOV(T(196), E(196))] },
  // 197 I ignored him, 198 because the alternative was admitting something terrifying.
  { t0: T(197), t1: E(198), set: 'quad', cam: { p: [-3, 5.6, 9.4], l: [-7, 4.6, 1], fov: 40 },
    acts: { noahE: NQ({ ry: .2, poses: [[0, 'cross'], [T(198), 'nervous']], faces: [[0, 'deadpan'], [T(198), 'worried']] }) },
    ov: [L('🙉 I IGNORED HIM', T(197), E(197)), L('😨 ...THE ALTERNATIVE WAS TERRIFYING', T(198), E(198)), { k: 'vig', t0: T(198), t1: E(198) }] },
  // 199 What if Sofia's countdown wasn't broken? 200 What if it was responding to me?
  { t0: T(199), t1: E(200), set: 'dark', cam: { p: [0, 4.6, 12], p2: [0, 4.4, 10.4], l: [0, 3.8, 0], fov: 40 },
    acts: { sofia: st({ x: -2.2, z: 0, ry: .4, poses: [[0, 'idle']], faces: [[0, 'nervous']] }), noahE: st({ x: 2.2, z: 0, ry: -.4, poses: [[0, 'thinkHand'], [T(200), 'point']], faces: [[0, 'worried'], [T(200), 'shock']] }) },
    ov: [TM('sofia', T(199), E(200), [[T(199), 33, 1]], { flick: [T(200), E(200)] }), L("❓ WHAT IF HER COUNTDOWN WASN'T BROKEN?", T(199), E(199), { size: 74 }), L('📡 WHAT IF IT WAS RESPONDING... TO ME?', T(200), E(200), { size: 74, color: GOLD })], sfx: [[T(200), 'heart']] },
  // 201 And I still had no idea why, 202 because in my head, 203 there was no version of this story where Sofia Lane was counting down to confessing to me.
  { t0: T(201), t1: E(203), set: 'dark', cam: { p: [0, 4.6, 10], l: [0, 4, 0], fov: 40 },
    acts: { noahE: st({ x: 0, z: 0, ry: 0, poses: [[0, 'shrug'], [T(202), 'thinkHand'], [T(203), 'headshake']], faces: [[0, 'worried'], [T(203), 'sad']] }) },
    ov: [L('🤷 NO IDEA WHY...', T(201), E(201)), L('🧠 IN MY HEAD...', T(202), E(202)), QM('noahE', T(202), E(202)), L('❌ NO VERSION WHERE SOFIA CONFESSES — TO ME', T(203), E(203), { size: 68 })] },
  // 204 She was counting down to someone better. 205 Someone taller. 206 Someone who owned a plant that was still alive.
  { t0: T(204), t1: E(206), set: 'dark', cam: { p: [1, 4.8, 13], l: [1, 4, 0], fov: 40 },
    acts: { sofia: st({ x: -2, z: 0, ry: .5, poses: [[0, 'idle'], [T(204, .4), 'wave']], faces: [[0, 'happy']] }), deshawn: st({ x: 2.6, z: 0, ry: -.5, showAt: T(204, .3), poses: [[0, 'cool'], [T(206), 'holdUp']], faces: [[0, 'smug']] }),
      noahE: st({ x: 7, z: 2, ry: -.6, poses: [[0, 'sad']], faces: [[0, 'sad']] }) },
    items: { cupF: { k: [[T(206), hand('deshawn', 'R', [0, -.4, .2]), { s: 1.6 }]] } },
    ov: [L('✨ SOMEONE BETTER', T(204), E(204)), L('📏 SOMEONE TALLER', T(205), E(205)), L('🪴 SOMEONE WHOSE PLANT IS STILL ALIVE', T(206), E(206)), { k: 'spark', who: 'deshawn', t0: T(204, .3), t1: E(204) }] },
  // 207 So I did the only thing I could think of. 208 I decided to help everyone else's timers reach zero,
  { t0: T(207), t1: E(208), set: 'quad', cam: { p: [0, 7, 20], p2: [0, 6.6, 18.4], l: [0, 4, 4], fov: 46 },
    acts: { noahE: st({ x: 0, z: 9, ry: 0, poses: [[0, 'thinkHand'], [T(208), 'armsOpen']], faces: [[0, 'determined'], [T(208), 'happy']] }),
      lily: st({ x: -6, z: 3, ry: .4 }), jake: st({ x: -2.6, z: 1.6, ry: .2 }), ava: st({ x: 2.6, z: 1.6, ry: -.2 }), ben: st({ x: 6, z: 3, ry: -.4 }) },
    ov: [L('💡 THE ONLY THING I COULD THINK OF:', T(207), E(207)), L("🤝 HELP EVERYONE ELSE'S TIMERS REACH ZERO", T(208), E(208), { size: 74 }), TM('lily', T(208), E(208), 3 * HR, { s: .8 }), TM('jake', T(208), E(208), 20 * MIN, { s: .8 }), TM('ava', T(208), E(208), 2 * DAY, { s: .8 }), TM('ben', T(208), E(208), 11 * MIN, { s: .8 })] },
  // 209 and hoped that by the time Sofia's did, 210 I'd be brave enough to survive it.
  { t0: T(209), t1: E(210), set: 'quadS', cam: { p: [0, 5.4, 15], p2: [0, 5.2, 13.6], l: [0, 4.6, 6], fov: 40 },
    acts: { noahE: st({ x: 0, z: 6, ry: 0, poses: [[0, 'nervous'], [T(210), 'present']], faces: [[0, 'worried'], [T(210), 'determined']] }) },
    ov: [L("🤞 ...AND HOPE THAT BY THE TIME SOFIA'S DID...", T(209), E(209), { size: 70 }), L("🦁 I'D BE BRAVE ENOUGH TO SURVIVE IT", T(210), E(210), { color: GOLD })] },
];
