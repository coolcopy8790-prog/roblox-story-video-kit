// WREN — section 8 (197–222): small talks, "institutions", the Winter Gala plan
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, WR, CAF, CTR, CTL, DORM, DK, QD, SEAT, TALK, WRT, CUS, GALA } from './wr.js';
const O = 197;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
export const SHOTS = [
  // 197 Over the next week, Wren and I talked more. 198 Not big romantic movie talks. 199 Small ones, between trays and coffee refills.
  { t0: 0, t1: E(199), set: 'caf', cam: TALK,
    acts: { wren: WRT({ poses: [[0, 'talk'], [T(198), 'laugh'], [T(199), 'give']], talk: [[0, E(197)], [T(199), E(199)]], faces: [[0, 'smile'], [T(198), 'happy']] }),
      eli: CUS('eli', { poses: [[0, 'carry'], [T(197, .5), 'talk'], [T(198), 'laugh'], [T(199), 'carry']], talk: [[T(197, .5), E(198)]], faces: [[0, 'happy']] }) },
    items: { cup: { k: [[0, hand('wren', 'R', [0, -.35, .2])], [T(199, .5), hand('eli', 'L', [0, -.35, .2])]] }, tray: { k: [[0, hand('eli', 'R', [.3, -.35, .4])]] } },
    ov: [L('📅 THE NEXT WEEK — WE TALKED MORE', 0, E(197)), L('🎬❌ NOT MOVIE TALKS', T(198), E(198)), L('🍽️☕ SMALL ONES — BETWEEN TRAYS & REFILLS', T(199), E(199), { size: 64 })] },
  // 200 She asked why I wanted to study public policy. 201 I told her I grew up watching my mom negotiate with landlords, schools, 202 and a broken water heater, 203 and I wanted to learn how systems actually worked before they worked people over.
  { t0: T(200), t1: E(203), set: 'caf', cam: TALK,
    acts: { wren: WRT({ poses: [[0, 'thinkHand'], [T(201), 'idle'], [T(203), 'nod']], talk: [[T(200), E(200)]], faces: [[0, 'smile']] }),
      eli: CUS('eli', { poses: [[0, 'carry'], [T(201), 'present'], [T(202), 'shrug'], [T(203), 'point']], talk: [[T(201), E(203)]], faces: [[0, 'smile'], [T(201), 'determined'], [T(202), 'deadpan'], [T(203), 'determined']] }) },
    ov: [B('wren', 'Why public policy? 🏛️', T(200), E(200)), CARD(T(201), E(203), [[T(201), '👩 Mom vs. 🏠 landlords · 🏫 schools'], [T(202), '🚿 ...and a broken water heater'], [T(203), '⚙️ learn how SYSTEMS work — before they work you over']], { x: 1380, y: 330, w: 740, size: 36 })] },
  // 204 Wren listened like that mattered. 205 She told me she hadn't finished college herself, 206 which sounded true and also like a door with three locks.
  { t0: T(204), t1: E(206), set: 'caf', cam: { ...TALK, fov: 34 },
    acts: { wren: WRT({ poses: [[0, 'holdHand'], [T(205), 'talk'], [T(205, .6), 'lookDown'], [T(206), 'cross']], talk: [[T(205), T(205, .6)]], faces: [[0, 'happy'], [T(205), 'sad'], [T(206), 'deadpan']] }), eli: CUS('eli', { poses: [[0, 'idle'], [T(206), 'thinkHand']], faces: [[0, 'smile'], [T(206), 'worried']] }) },
    ov: [L('💚 SHE LISTENED LIKE IT MATTERED', T(204), E(204)), B('wren', "I never finished college. 🎓❌", T(205), E(205)), L('🚪🔒🔒🔒 A DOOR WITH THREE LOCKS', T(206), E(206))] },
  // 207 When I asked what she'd study, she said, "Institutions. 208 How they treat people when nobody's filming." 209 Then a student snapped at her for more napkins, 210 and she wrote his name down without looking.
  { t0: T(207), t1: E(210), set: 'caf', cam: TALK,
    acts: { wren: WRT({ poses: [[0, 'idle'], [T(207, .5), 'point'], [T(208), 'holdUpCam'], [T(209), 'give'], [T(210), 'paper']], talk: [[T(207, .5), E(208)]], faces: [[0, 'smile'], [T(207, .5), 'determined'], [T(210), 'deadpan']] }),
      eli: CUS('eli', { poses: [[0, 'talk'], [T(208), 'startled']], talk: [[T(207), T(207, .45)]], faces: [[0, 'smile'], [T(208), 'shock']] }),
      max: st({ x: 5.2, z: -2.6, ry: -1.4, showAt: T(209), poses: [[0, 'point']], talk: [[T(209), E(209)]], faces: [[0, 'annoyed']] }) },
    items: { napkin: { show: T(209, .5), k: [[0, hand('wren', 'R', [0, -.3, .2])]], hide: T(210) }, bnote: { show: T(210), k: [[0, hand('wren', 'L', [0, -.35, .2])]] }, pen: { show: T(210), k: [[0, hand('wren', 'R', [0, -.3, .1])]] } },
    ov: [B('wren', 'Institutions. 🏛️', T(207, .5), E(207)), B('wren', "How they treat people when nobody's FILMING. 🎥", T(208), E(208)), B('max', 'Napkins. NOW. 🫵', T(209), E(209)), L('✍️ ...WROTE HIS NAME — WITHOUT LOOKING', T(210), E(210))] },
  // 211 Preston, meanwhile, was planning something for the Winter Gala. 212 Briarwood's gala was the one night rich families wore gowns, drank sparkling water, 213 and pretended the college wasn't broke.
  { t0: T(211), t1: E(213), set: 'gala', cam: GALA,
    acts: { preston: st({ x: -2, z: 2, ry: .4, poses: [[0, 'smug'], [T(212), 'drink'], [T(213), 'laugh']], faces: [[0, 'smug'], [T(213), 'laugh']] }), pfA: st({ x: -4.4, z: 1, ry: .8, poses: [[0, 'drink'], [T(213), 'laugh']], faces: [[0, 'smile']] }),
      pres: st({ x: 3, z: 4.4, ry: -.4, poses: [[0, 'talk'], [T(213), 'armsOpen']], talk: [[T(212), E(213)]], faces: [[0, 'happy']] }), ava: st({ x: 5, z: 3, ry: -.8, poses: [[0, 'drink'], [T(213), 'clap']] }), ben: st({ x: 6.6, z: 5.6, ry: -1, poses: [[0, 'idle'], [T(213), 'laugh']] }) },
    items: { glass: { k: [[0, hand('preston', 'R', [0, -.35, .2])]] }, cup2: { k: [[0, hand('pfA', 'R', [0, -.35, .2])]] } },
    ov: [L('❄️ THE WINTER GALA', T(211), E(211), { color: GOLD, stamp: 1 }), L('👗 GOWNS · 🥂 SPARKLING WATER', T(212), E(212)), L('💸 ...PRETENDING THE COLLEGE WASN\'T BROKE', T(213), E(213), { size: 64 })] },
  // 214 Scholarships were announced, 215 donors were thanked, 216 and students like me were displayed like proof the system worked.
  { t0: T(214), t1: E(216), set: 'gala', cam: GALA,
    acts: { pres: st({ x: -1.2, z: -8.6, y: .85, ry: .1, poses: [[0, 'mic'], [T(215), 'point'], [T(216), 'armsOpen']], talk: [[T(214), E(216)]], faces: [[0, 'happy']] }),
      eli: st({ x: 3, z: -8.4, y: .85, ry: -.2, showAt: T(216), poses: [[0, 'nervous'], [T(216, .5), 'wave']], faces: [[0, 'nervous']] }), pfA: st({ x: -7, z: 4, ry: PI - .5, poses: [[0, 'clap']] }), preston: st({ x: -4.4, z: 5, ry: PI - .3, poses: [[0, 'clap']] }), ava: st({ x: 6.6, z: 4.4, ry: PI + .4, poses: [[0, 'clap']] }) },
    items: { mic: { k: [[0, hand('pres', 'R', [0, -.3, .2])]] } },
    ov: [L('🎓 SCHOLARSHIPS — ANNOUNCED', T(214), E(214)), L('🙏 DONORS — THANKED', T(215), E(215)), L('🖼️ STUDENTS LIKE ME — "PROOF THE SYSTEM WORKS"', T(216), E(216), { size: 58 })], sfx: [[T(215), 'clap']] },
  // 217 Preston's friends kept whispering about "the cafeteria moment." 218 Dev heard from a girl in his econ class that Preston planned to invite Wren onstage, 219 thank her for her "service," 220 and then play a slideshow of students mocking her, 221 framed as a joke about "campus characters." 222 It was humiliation with a bow tie.
  { t0: T(217), t1: E(217), set: 'caf', cam: CAF,
    acts: { pfA: SEAT(-6.8, { poses: [[0, 'sitTalk'], [T(217, .5), 'sitLaughHide']], move: [[0, T(217, .3), { ry: .6 }]], talk: [[0, T(217, .5)]], faces: [[0, 'smug']] }), pfB: SEAT(-5, { poses: [[0, 'sitLaugh']], move: [[0, T(217, .3), { ry: -.6 }]], faces: [[0, 'laugh']] }), preston: SEAT(-3.2, { poses: [[0, 'sitFold']], faces: [[0, 'smug']] }) },
    ov: [L('🤫 "THE CAFETERIA MOMENT..."', T(217), E(217))] },
  { t0: T(218), t1: PDUR, set: 'dorm', cam: DORM,
    acts: { dev: st({ x: 2.6, z: .2, ry: -.7, poses: [[0, 'walk'], [T(218, .4), 'talk'], [T(219), 'present'], [T(220), 'point'], [T(221), 'shrug'], [T(222), 'cross']], move: [[0, T(218, .4), { x: 1.4 }]], talk: [[T(218, .4), E(221)]], faces: [[0, 'worried'], [T(220), 'annoyed']] }),
      eli: st({ x: -2.4, z: .4, ry: .6, poses: [[0, 'idle'], [T(219), 'startled'], [T(220), 'grabFace'], [T(222), 'cross']], faces: [[0, 'deadpan'], [T(219), 'shock'], [T(220), 'scream'], [T(222), 'annoyed']] }) },
    ov: [L('📚 A GIRL IN DEV\'S ECON CLASS SAID...', T(218), T(218, .4)), CARD(T(218, .4), E(221), [[T(218, .4), '1. Invite WREN onstage 🎤'], [T(219), '2. Thank her for her "service" 🙏'], [T(220), '3. Slideshow — students MOCKING her 📽️', { color: '#c0392b' }], [T(221), '4. "Just a joke about campus characters" 😂']], { x: 960, y: 200, w: 860, size: 34 }), L('🎀 HUMILIATION — WITH A BOW TIE', T(222), PDUR, { color: RED })] },
];
