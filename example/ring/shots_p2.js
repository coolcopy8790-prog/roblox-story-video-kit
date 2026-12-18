// RING — section 2 (24–46): the charity open challenge, 41 challengers, Noah behind the camera
import { C, PDUR } from './chunks.js';
import { st, L, LB, B, hand, CARD, FB, RED, GOLD, QM, TH } from './h.js';
import { PI, RH, NO, RING, RINGC, WIDE, RSIDE, GYM, GR, DORM, DK, QD, GL, NF } from './gr.js';
const O = 24;
const T = (i, f = 0) => C[i - O][0] + f * (C[i - O][1] - C[i - O][0]);
const E = i => C[i - O][1];
export const DUR = PDUR;
const CAMN = { hcam: { k: [[0, hand('noahF', 'R', [0, -.3, .3])]] } };
export const SHOTS = [
  // 24 Every spring, the boxing club ran a charity open challenge: 25 any student could step into the ring with her for one exhibition round, 26 and if they lasted the full round without quitting, 27 she would go on one date with them.
  { t0: 0, t1: E(27), set: 'arena', cam: RING,
    acts: { rhea: RH({ poses: [[0, 'cheer'], [T(25), 'point'], [T(26), 'holdUp'], [T(27), 'cross']], faces: [[0, 'smug'], [T(27), 'deadpan']] }), jake: NO({ x: 6.6, z: 5, y: 0, ry: -2.4, poses: [[0, 'walk'], [T(25, .6), 'idle']], move: [[T(25), T(25, .6), { x: 2.2, z: -1.6, y: 1.2, ry: -1.2 }]], faces: [[0, 'smug'], [T(26), 'nervous']] }) },
    items: { ...GL('rhea', 'r'), ...GL('jake', 'x') },
    ov: [L('🌸 EVERY SPRING: THE CHARITY OPEN CHALLENGE', 0, E(24), { size: 64 }), CARD(T(25), E(27), [[T(25), '🥊 ANY student · ONE exhibition round'], [T(26), '⏱️ last the FULL round — no quitting'], [T(27), '💐 = ONE DATE with Rhea', { color: '#c0392b' }]], { x: 1380, y: 330, w: 720, size: 38 })] },
  // 28 It started as a fundraiser joke. 29 It became a graveyard of egos. 30 In three years, 31 forty-one challengers had tried. 32 Forty-one challengers had been politely, professionally, 33 and sometimes hilariously dismantled.
  { t0: T(28), t1: E(33), set: 'arena', cam: RING,
    acts: { rhea: RH({ x: -1.4, poses: [[0, 'laugh'], [T(29), 'armBack'], [T(30), 'idle'], [T(32), 'salute'], [T(33), 'armBack']], faces: [[0, 'happy'], [T(29), 'determined'], [T(32), 'smile'], [T(33), 'determined']] }),
      ben: NO({ x: 1.6, poses: [[0, 'cool'], [T(29, .4), 'hurt'], [T(30), 'slipFall']], move: [[T(29, .4), T(30), { x: 3.6, ry: -2 }]], faces: [[0, 'smug'], [T(29, .4), 'scream']] }),
      max: st({ x: 4.6, z: 1.6, y: 1.2, ry: -1.6, showAt: T(32), poses: [[0, 'idle'], [T(33), 'stumble']], move: [[T(33), E(33), { x: 5.4 }]], faces: [[0, 'nervous'], [T(33), 'scream']] }) },
    items: { ...GL('rhea', 'r'), ...GL('ben', 'x') },
    ov: [L('🎟️ A FUNDRAISER JOKE...', T(28), E(28)), L('🪦 ...A GRAVEYARD OF EGOS', T(29), E(29), { color: RED }), { k: 'counter', a: 1, b: 41, t0: T(30), t1: E(31), fmt: '🥊 CHALLENGERS: {n}', x: 50, y: 14, size: 80 }, L('🙇 POLITELY · PROFESSIONALLY...', T(32), E(32)), L('🤣 ...HILARIOUSLY DISMANTLED', T(33), E(33))], sfx: [[T(29, .4), 'thump'], [T(33, .3), 'thump']] },
  // 34 The fastest surrender took eleven seconds. 35 A rugby player twice her size once tapped out because, 36 and I quote, 37 "she hit my guard so hard my ancestors felt it."
  { t0: T(34), t1: E(37), set: 'arena', cam: RINGC,
    acts: { rhea: RH({ poses: [[0, 'armBack'], [T(34, .4), 'cross'], [T(35), 'armBack'], [T(36), 'cool']], faces: [[0, 'determined'], [T(36), 'smug']] }),
      rugby: NO({ x: 2.6, poses: [[0, 'idle'], [T(35, .5), 'hurt'], [T(36), 'holdUp'], [T(37), 'grabFace']], talk: [[T(37), E(37)]], faces: [[0, 'smug'], [T(35, .5), 'shock'], [T(37), 'scream']] }) },
    items: { ...GL('rhea', 'r'), ...GL('rugby', 'x') },
    ov: [{ k: 'counter', a: 0, b: 11, t0: T(34), t1: E(34), fmt: '⏱️ 0:{n} — FASTEST SURRENDER', x: 50, y: 14, size: 72 }, L('🏉 A RUGBY PLAYER — TWICE HER SIZE', T(35), E(35)), B('rugby', 'She hit my guard so hard... my ANCESTORS felt it. 👴👵', T(36, .3), E(37))], sfx: [[T(35, .5), 'thump']] },
  // 38 I was not a challenger. 39 I was a film student who shot the matches for the college media club, 40 which meant my job was to stand safely behind a camera and admire Rhea from a distance that could not get me punched.
  { t0: T(38), t1: E(40), set: 'arena', cam: RSIDE,
    acts: { noahF: NF({ poses: [[0, 'headshake'], [T(39), 'holdUpCam'], [T(40), 'holdUpCam']], move: [[T(40), E(40), { ry: -1.6 }]], faces: [[0, 'nervous'], [T(39), 'smile'], [T(40), 'happy']] }),
      rhea: RH({ x: -1, z: -3, ry: .6, poses: [[0, 'armBack'], [T(40), 'cheer']], faces: [[0, 'determined']] }) },
    items: { ...CAMN, ...GL('rhea', 'r') },
    ov: [L('🥊❌ NOT A CHALLENGER', T(38), E(38)), L('🎥 A FILM STUDENT — COLLEGE MEDIA CLUB', T(39), E(39)), L('📏 ADMIRING FROM A SAFE (UN-PUNCHABLE) DISTANCE', T(40), E(40), { size: 58 }), { k: 'hearts', who: 'noahF', t0: T(40, .4), t1: E(40) }] },
  // 41 I had filmed every one of her matches for two years. 42 I knew her footwork better than my own timetable. 43 I knew she always touched the corner post twice before a fight. 44 I knew she smiled only after the final bell, never during.
  { t0: T(41), t1: E(44), set: 'arena', cam: RING,
    acts: { rhea: RH({ x: -5.2, z: -7, ry: .6, poses: [[0, 'walk'], [T(42), 'kickSide'], [T(43), 'reach'], [T(43, .5), 'reach'], [T(44), 'idle'], [T(44, .6), 'cheer']], move: [[T(41), T(42), { x: -3, z: -4 }], [T(42), T(43), { x: -5.2, z: -7.2, ry: -2.4 }], [T(44), T(44, .3), { x: -2.4, z: -2, ry: .4 }]], faces: [[0, 'determined'], [T(44, .6), 'happy']] }), noahF: NF({ x: 8.8, z: 4.6, ry: -1.9 }) },
    items: { ...CAMN, ...GL('rhea', 'r') },
    ov: [{ k: 'txt', text: '⏺ REC', t0: T(41), t1: E(44), x: 8, y: 10, size: 60, color: '#ff3b3b' }, L('📼 EVERY MATCH — FOR TWO YEARS', T(41), E(41)), L('👣 HER FOOTWORK > MY TIMETABLE', T(42), E(42)), L('👆👆 TOUCHES THE CORNER POST TWICE', T(43), E(43)), L('😊 SMILES ONLY AFTER THE FINAL BELL', T(44), E(44))] },
  // 45 And I knew, with the complete certainty of a coward, 46 that I would never, ever step into that ring.
  { t0: T(45), t1: PDUR, set: 'arena', cam: RSIDE,
    acts: { noahF: NF({ poses: [[0, 'holdUpCam'], [T(45, .5), 'nervous'], [T(46), 'headshake'], [T(46, .6), 'stepBack']], move: [[T(46, .6), PDUR, { x: 9.6, ry: -1 }]], faces: [[0, 'smile'], [T(45, .5), 'nervous'], [T(46), 'scream']] }) },
    items: CAMN, ov: [L('🐔 THE COMPLETE CERTAINTY OF A COWARD', T(45), E(45)), L('🚫🥊 NEVER, EVER STEP INTO THAT RING', T(46), PDUR, { color: RED })] },
];
