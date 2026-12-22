import * as THREE from 'three';
import { clamp, lerp, ease, seg, resetPose, pose, arcPts } from './lib.js';
import * as SB from './sets.js';
import { SHOTS, DUR } from './shots.js';
import { CAPS } from './caps.js';

const W = 1920, H = 1080;
await document.fonts.load('80px LG'); await document.fonts.load('700 50px FR');
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const camera = new THREE.PerspectiveCamera(40, W / H, .1, 600);
const BUILD = SB.BRIDGE_BUILD;
const BUILD_OLD = { front: SB.mafFront, street: SB.mafStreet, room: SB.mafRoom, roomN: SB.mafRoomN, hall: SB.mafHall, class: SB.mafClass, cafe: SB.mafCafe, night: SB.mafNight, kitchen: SB.mafKitchen, stairs: SB.mafStairs, gym: SB.mafGym, lib: SB.mafLib };
const SETS = {};
for (const n of new Set(SHOTS.map(s => s.set))) SETS[n] = BUILD[n]();
const canvasEl = document.getElementById('c');
const ov = document.getElementById('ov');
const v3 = (a) => new THREE.Vector3(...a);
const tmp = new THREE.Vector3();

function ramp(t, r) {
  if (r === undefined) return 1; if (typeof r === 'number') return r;
  if (r.length === 2) return ease(seg(t, r[0], r[1]));
  if (r.length === 3) return r[2] * (1 - ease(seg(t, r[0], r[1])));
  return ease(seg(t, r[0], r[1])) * (1 - ease(seg(t, r[2], r[3])));
}
// list entries use absolute times if >= shot start, or 0 meaning shot start
function pick(list, t, t0) { let r = null; for (const e of list || []) { const et = e[0] === 0 ? t0 : e[0]; if (et <= t) r = [et, ...e.slice(1)]; } return r; }

function project(p) { tmp.copy(p).project(camera); return [(tmp.x + 1) / 2 * W, (1 - tmp.y) / 2 * H, tmp.z]; }


const LIE = new Set(['faceDown', 'lieSide', 'lieRaiseL', 'lieHangR', 'lieShiver', 'dive', 'sleep', 'sitSleep']);
const FREE = new Set(['idle', 'talk', 'nervous', 'sad', 'stand', 'worried', 'sit', 'sitTalk', 'lookUp', 'lookDown', 'smug']);
const PARTS = c => [c.body, c.neck, c.armL, c.armR, c.legL, c.legR];
function snapPose(c) { return { r: PARTS(c).map(p => [p.rotation.x, p.rotation.y, p.rotation.z]), by: c.body.position.y, ry: c.root.position.y, rx: c.root.rotation.x, rz: c.root.rotation.z }; }
function blendPose(c, S, k) { PARTS(c).forEach((p, i) => p.rotation.set(lerp(S.r[i][0], p.rotation.x, k), lerp(S.r[i][1], p.rotation.y, k), lerp(S.r[i][2], p.rotation.z, k)));
  c.body.position.y = lerp(S.by, c.body.position.y, k); c.root.position.y = lerp(S.ry, c.root.position.y, k); c.root.rotation.x = lerp(S.rx, c.root.rotation.x, k); c.root.rotation.z = lerp(S.rz, c.root.rotation.z, k); }
// always-alive layer: look around, weight shift, talking gestures, a small "pop" when a new pose starts
function lively(c, t, lt, name, talking) { const sd = (c.o.seed || 0) * 1.37, s = Math.sin;
  c.neck.rotation.y += s(t * 1.15 + sd) * .14 + s(t * 2.7 + sd) * .04; c.body.rotation.y += s(t * .8 + sd * 2) * .07;
  c.body.rotation.z += s(t * 1.6 + sd) * .025;
  if (talking) { c.neck.rotation.x += s(t * 8.5 + sd) * .08; c.body.rotation.y += s(t * 2.2 + sd) * .06;
    if (FREE.has(name)) { c.armR.rotation.x += -.55 * (.5 + .5 * s(t * 4.4 + sd)); c.armR.rotation.z += -.15; c.armL.rotation.x += -.35 * (.5 + .5 * s(t * 3.7 + sd + 1.3)); c.armL.rotation.z += .12; } }
  else if (FREE.has(name)) { c.armR.rotation.x += s(t * 1.3 + sd) * .1; c.armL.rotation.x += s(t * 1.1 + sd + 2) * .1; }
  if (lt < .3 && name !== 'walk' && name !== 'run') c.body.position.y += s(Math.PI * lt / .3) * .14;
}
function placeChars(set, shot, tReal) {
  for (const [n, c] of Object.entries(set.chars)) {
    resetPose(c);
    const a = shot.acts?.[n] || {}, h = c.home;
    // freezeAt/thawAt: character holds its exact pose + position (time pause), no blinking or talking
    const fa = a.freezeAt === 0 ? shot.t0 + .4 : a.freezeAt; // 0 = frozen from the start of the shot
    const held = fa !== undefined && tReal >= fa && !(a.thawAt !== undefined && tReal >= a.thawAt);
    const t = held ? fa : tReal;
    const st = { x: a.x ?? h.x, z: a.z ?? h.z, ry: a.ry ?? h.ry, y: a.y ?? h.y ?? 0, pitch: a.pitch ?? 0 };
    for (const [m0, m1, tg] of a.move || []) { const k = ease(seg(t, m0, m1)); for (const key in tg) st[key] = lerp(st[key], tg[key], k); }
    c.root.position.set(st.x, st.y, st.z); c.root.rotation.y = st.ry;
    c.root.visible = Math.abs(st.x) < 60 && !(a.hide) && !(a.hideAt !== undefined && t >= a.hideAt) && !(a.showAt !== undefined && t < a.showAt);
    const cw = h.crowd ? shot.crowd : null;
    const pz = pick(a.poses, t, shot.t0) || (cw && pick(cw.poses, t, shot.t0)) || [shot.t0, h.pose || 'idle', {}];
    const P = {}; for (const [k, v] of Object.entries(pz[2] || {})) P[k] = ramp(t, v);
    const frozen = a.stone === true && !a.stoneProg && !a.unstone; const tp = frozen ? (a.freeze ?? 1.3) : t;
    // --- smooth blend from the previous pose (0.25 s) ---
    const prev = (() => { let r = null, last = null; for (const e of a.poses || []) { const et = e[0] === 0 ? shot.t0 : e[0]; if (et <= t) { r = last; last = [et, ...e.slice(1)]; } } return r; })();
    const BL = .25, ltp = t - pz[0];
    let S1 = null;
    if (!frozen && !held && prev && ltp < BL && prev[1] !== pz[1]) {
      const P0 = {}; for (const [k, v] of Object.entries(prev[2] || {})) P0[k] = ramp(t, v);
      pose(c, prev[1], t - prev[0], t, P0); S1 = snapPose(c); resetPose(c); c.root.position.set(st.x, st.y, st.z);
    }
    pose(c, pz[1], frozen ? (a.freeze ?? 1.3) : t - pz[0], tp, P);
    if (S1) blendPose(c, S1, ease(ltp / BL));
    if (!frozen && !held && !a.still && !LIE.has(pz[1])) lively(c, t, ltp, pz[1], (a.talk || []).some(([a0, a1]) => t >= a0 && t <= a1));
    c.root.rotation.y = st.ry; if (st.pitch) c.root.rotation.x = st.pitch; // pose may touch root.x only
    if (c.setExtras) c.setExtras({ juice: typeof a.juice === 'number' ? t >= a.juice : a.juice, leaves: a.leaves, noBag: a.noBag, cuff: a.cuff, gogglesDown: typeof a.gogglesDown === 'number' ? t >= a.gogglesDown : a.gogglesDown, gogglesOff: typeof a.gogglesOff === 'number' ? t >= a.gogglesOff : a.gogglesOff, hoodie: (a.hoodOff != null && t >= a.hoodOff) ? false : a.hoodie, canHead: typeof a.canHead === 'number' ? t >= a.canHead : a.canHead, jacketHead: typeof a.jacketHead === 'number' ? t >= a.jacketHead : a.jacketHead, hoodCut: typeof a.hoodCut === 'number' ? t >= a.hoodCut : a.hoodCut, foot: Array.isArray(a.foot) ? (pick(a.foot, t, shot.t0) || [0, 'normal'])[1] : a.foot });
    const fz = pick(a.faces, t, shot.t0) || (cw && pick(cw.faces, t, shot.t0)) || [0, h.face || 'smile', {}];
    const blink = !frozen && !held && ((t + (c.o.seed || 0) * .77) % 3.4) < .13;
    let talk = 0; for (const [a0, a1] of a.talk || []) if (!frozen && !held && t >= a0 && t <= a1) talk = Math.max(0, Math.sin(t * 23 + (c.o.seed || 0)));
    c.setFace({ expr: fz[1], blink, talk, ...(fz[2] || {}) });
    if (c.setStone) { let k = 0; if (a.stoneProg) k = seg(t, a.stoneProg[0], a.stoneProg[1]); else if (a.stone === true) k = 1; else if (typeof a.stone === 'number') k = t < a.stone ? 1 : 0; if (a.unstone) k = 1 - seg(t, a.unstone[0], a.unstone[1]); c.setStone(k); }
    for (const p of a.props || []) { const [nm, p0, p1] = Array.isArray(p) ? p : [p, -1, 1e9]; if (c.props[nm]) c.props[nm].visible = t >= p0 && t < p1; }
    if (a.scissorsAt !== undefined && c.props.sc) { const st0 = a.scissorsAt === 0 ? shot.t0 : a.scissorsAt; c.props.sc.visible = t >= st0; c.props.sc.setOpen((Math.sin(t * 16) + 1) / 2); }
  }
}

function updateThreads(set, shot, t) {
  for (const [id, T] of Object.entries(set.threads || {})) {
    const o = shot.threads?.[id];
    if (!o) { T.th.hide(); continue; }
    const prog = o.prog ? (o.prog.length === 4 ? lerp(o.prog[2], o.prog[3], ease(seg(t, o.prog[0], o.prog[1]))) : ease(seg(t, o.prog[0], o.prog[1]))) : 1;
    let pts;
    if (T.a) pts = arcPts(set.chars[T.a].headTop(), set.chars[T.b].headTop(), T.h ?? 1.4);
    else if (id === 'out') { const h = set.chars.hero.headTop(); pts = [h, h.clone().add(v3([1.2, 1.5, -.4])), h.clone().lerp(set.windowPt, .7).add(v3([0, 1.2, 0])), set.windowPt.clone(), v3([3.5, 8, -24])]; }
    else if (id === 'far') { const h = set.chars.hero.headTop(); pts = [h, h.clone().add(v3([5, 3.5, -1.2])), v3([h.x + 26, 15, -5]), v3([h.x + 75, 25, -12]), v3([240, 34, -30])]; }
    const alpha = o.flicker ? .55 + .45 * Math.abs(Math.sin(t * 13)) : 1;
    T.th.set(pts, { prog, t, pulse: o.pulse, wobble: o.wobble, r: o.r ?? .05, alpha, glow: o.glow });
  }
}

function resolvePt(set, P) {
  if (Array.isArray(P)) return v3(P);
  if (P.body) { const c = set.chars[P.body]; c.root.updateMatrixWorld(true); return c.body.localToWorld(v3(P.off || [0, 0, 0])); }
  const c = set.chars[P.hand]; c.root.updateMatrixWorld(true);
  return (P.side === 'H' ? c.head : (P.side === 'R' ? c.armR : c.armL).hand).localToWorld(v3(P.off || [0, 0, 0]));
}
function setItems(set, shot, t) {
  for (const [n, m] of Object.entries(set.items || {})) {
    const o = shot.items?.[n];
    if (!o) { m.visible = m.userData.def; m.position.copy(m.userData.home); m.rotation.set(0, 0, 0); m.scale.setScalar(1); continue; }
    m.visible = !(o.show !== undefined && t < o.show) && !(o.hide !== undefined && t >= o.hide);
    const K = o.k || [[0, m.userData.home.toArray()]];
    let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++;
    const A = K[i], B = K[Math.min(i + 1, K.length - 1)];
    const u = B === A ? 0 : (B[2]?.lin ? seg(t, A[0], B[0]) : ease(seg(t, A[0], B[0])));
    const pa = resolvePt(set, A[1]), pb = resolvePt(set, B[1]);
    m.position.copy(pa).lerp(pb, u); if (B[2]?.arc) m.position.y += Math.sin(Math.PI * u) * B[2].arc;
    const ra = A[2]?.r || [0, 0, 0], rb = B[2]?.r || ra; m.rotation.set(lerp(ra[0], rb[0], u), lerp(ra[1], rb[1], u), lerp(ra[2], rb[2], u));
    if (m.setFill && (A[2]?.fill !== undefined)) m.setFill(lerp(A[2].fill, B[2]?.fill ?? A[2].fill, u));
    if (m.userData.spinX) m.userData.spinX.rotation.x = o.spinX ? (t - (o.spinX[1] ?? 0)) * o.spinX[0] + (o.spinX[2] ?? 0) : (o.rx0 ?? 0);
    if (o.spin) m.rotation.y += t * o.spin; if (m.userData.fan) m.userData.fan.rotation.y = o.fanOn && t >= o.fanOn ? t * 25 : 0;
    const sv = x => Array.isArray(x) ? x : [x, x, x];
    const sa = sv(A[2]?.s ?? 1), sb = sv(B[2]?.s ?? A[2]?.s ?? 1); m.scale.set(lerp(sa[0], sb[0], u), lerp(sa[1], sb[1], u), lerp(sa[2], sb[2], u));
  }
  if (set.bike) {
    const h = set.chars[typeof shot.bike === 'string' ? shot.bike : 'hero'].root; set.bike.visible = !!shot.bike || !!shot.bikeAt;
    if (shot.bikeAt) { const [x, y, z, ry, rz] = shot.bikeAt; set.bike.position.set(x, y, z); set.bike.rotation.order = 'YXZ'; set.bike.rotation.set(0, ry, rz); }
    else if (shot.bike) { const ry = h.rotation.y, p = h.rotation.x; set.bike.rotation.order = 'YXZ'; set.bike.position.set(h.position.x + Math.sin(ry) * .45 * Math.cos(p), shot.bikeFollowY ? h.position.y - .6 - Math.sin(p) * .45 : .15, h.position.z + Math.cos(ry) * .45 * Math.cos(p)); set.bike.rotation.set(p, ry, h.rotation.z); for (const w of set.bike.wheels) w.rotation.x = (h.position.x + h.position.z) / .82; }
  }
}
function setBridge(set, shot, t) {
  if (set.crowd) set.crowd.forEach((p, i) => { const j = shot.crowdJump && t >= shot.crowdJump[0] && t <= shot.crowdJump[1]; p.position.y = (p.userData.y0 ??= p.position.y) + (j ? Math.abs(Math.sin(t * 9 + i * 1.7)) * .6 : 0); p.rotation.z = j ? Math.sin(t * 7 + i) * .15 : 0; });
  if (set.crack) set.crack.visible = shot.crackAt === undefined ? true : t >= shot.crackAt;
  if (set.walls) set.walls.forEach((w, i) => { const a = shot.wallsAt; const k = a === undefined ? 1 : ease(clamp((t - a - i * .15) / .35)); w.visible = k > .01; w.scale.set(1, Math.max(.01, k), 1); });
}
function setSpecial(set, shot, t) {
  setBridge(set, shot, t);
  const GREEN = new THREE.Color('#9dff6a');
  for (const f of set.fires || []) { const F = f.userData.fire; const fl = 1 + .18 * Math.sin(t * 17 + f.position.x) + .12 * Math.sin(t * 29); F.fl.forEach((m, i) => { m.scale.set(1 + .06 * Math.sin(t * 21 + i), fl * (1 + .12 * Math.sin(t * 23 + i * 2)), 1); m.rotation.y = t * 2 + i; }); F.L.intensity = (shot.fireI ?? F.base ?? 30) * (.85 + .12 * Math.sin(t * 31) + .08 * Math.sin(t * 13)); if (shot.fireOff) f.visible = false; F.L.visible = f.visible; }
  if (set.sea) { const r = shot.seaRise; const k = r ? ease(seg(t, r[0], r[1])) : 0; const amp = set.storm ? .45 : .06; set.sea.position.set(0, .12 + Math.sin(t * 1.3) * amp + k * (r?.[2] ?? 1.2), k * (r?.[3] ?? 16));
    const H = shot.waveH ?? (set.storm ? 4 : .5); (set.waves || []).forEach((w, i) => { const per = set.storm ? 3 : 5, u = ((t / per + i / set.waves.length) % 1); w.position.z = (set.storm ? -40 + 34 * u : -24 + 19 * u) + set.sea.position.z; w.scale.set(1, Math.max(.05, H * Math.sin(Math.PI * u)), 1); w.position.y = set.sea.position.y + w.scale.y * .45; w.material.opacity = (set.storm ? .8 : .45) * Math.min(1, (1 - u) * 6, u * 4); }); }
  if (set.palms) { const a = shot.wind ?? 0; set.palms.forEach((p, i) => { p.rotation.z = a ? a * (.75 + .25 * Math.sin(t * 3.1 + i)) : Math.sin(t * .9 + i) * .012; p.rotation.x = a ? a * .15 * Math.sin(t * 2.3 + i) : 0; }); }
  for (const b of set.blinks || []) { const off = shot.blinkOff === true || (typeof shot.blinkOff === 'number' && t >= shot.blinkOff); b.visible = !off && (shot.blinkOn || ((t * 1.1 + b.userData.ph) % 1) < .35); }
  if (set.boatG) { set.boatG.rotation.z = Math.sin(t * 1.1) * .02; set.boatG.position.y = Math.sin(t * 1.4) * .1; }
  if (set.items?.boar?.userData.legs) { const run = shot.boarRun; set.items.boar.userData.legs.forEach((l, i) => { l.rotation.x = run ? Math.sin(t * 16 + i * Math.PI) * .6 : 0; }); }
  if (set.wave) { const w = shot.wave; let x = 1e9; if (w) { const k = seg(t, w[0], w[1]); x = lerp(150, 12, k); set.wave.visible = k > 0 && k < 1; set.wave.position.set(x, 20, 0); } else set.wave.visible = false;
    for (const m of set.cityMeshes) m.material = m.position.x > x ? (m.geometry.parameters && m.geometry.parameters.depth === .05 ? set.cityWinGrey : set.cityGrey) : m.userData.mat0; }
  if (set.skyDay && set.scene.background && set.scene.background.isColor && !set.fireMain) { const g = shot.skyG ? ease(seg(t, shot.skyG[0], shot.skyG[1])) : 0; set.scene.background.copy(set.skyDay).lerp(GREEN, g * .85); }
  if (set.bats) { const fly = shot.batsFly !== undefined && t >= shot.batsFly; set.bats.forEach((b, i) => { if (i < 14) { b.visible = !(fly && i % 2 === 0); b.rotation.z = Math.sin(t * 2 + i) * .1; } else { b.visible = fly; if (fly) { const lt = t - shot.batsFly, a = lt * (1.6 + (i % 4) * .3) + i; b.position.set(-5 + Math.cos(a) * (3 + (i % 3)), 4.5 + Math.sin(a * 1.7) * 1.2 + (i % 4) * .5, -2 + Math.sin(a) * (2.5 + (i % 2))); b.rotation.set(0, -a, 0); b.children[1].rotation.z = .5 + Math.sin(t * 30 + i) * .6; b.children[2].rotation.z = -.5 - Math.sin(t * 30 + i) * .6; } } }); }
  { const car = set.items?.bcar; if (car && car.userData.hl) { const e = pick(shot.hl, t, shot.t0); { const v = e ? e[1] : 1.2; car.userData.hl.emissiveIntensity = v; car.userData.hl.color.set(v > 0 ? '#fff8d0' : '#26262a'); } } }
  if (set.sweep) { let I = 0; for (const [a, b] of shot.sweep || []) if (t >= a && t <= b) { const u = (t - a) / (b - a); I = 80 * Math.sin(Math.PI * u); set.sweep.target.position.x = 6 - 18 * u; } set.sweep.intensity = I; }
  if (set.night !== undefined && set.winLight) { const e = pick(shot.win, t, shot.t0); set.winLight.material.emissiveIntensity = e ? e[1] : 1; }
  if (set.bulbLight) { const off = shot.bulbOff !== undefined && t >= shot.bulbOff; set.bulbLight.visible = !off; set.bulb.material.color.set(off ? '#333333' : '#fff3b0'); }
  if (set.trays) { const tv = shot.trays || {}; for (const [k, m] of Object.entries(set.trays)) { const v = tv[k]; m.visible = v === undefined ? !k.endsWith('B') : (typeof v === 'number' ? (k.endsWith('B') ? t >= v : t < v) : !!v); } }
  if (set === SETS.front) {
    const L = set.limo, lm = shot.limo || { x: -40 };
    let x = lm.x ?? 0;
    if (lm.drive) { const [a, b, x0, x1] = lm.drive; const k = clamp((t - a) / (b - a)); x = lerp(x0, x1, 1 - (1 - k) * (1 - k)); }
    L.position.set(x, 0, 1.5); L.visible = x > -38;
    set.limoDoor.rotation.y = lm.door ? 1.25 * ease(seg(t, lm.door[0], lm.door[1])) : 0;
    set.door.position.x = shot.schoolDoorOpen ? 1.4 * ease(seg(t, shot.schoolDoorOpen[0], shot.schoolDoorOpen[1])) : 0;
  }
}

function setCamera(shot, t, set) {
  const c = shot.cam, k = ease(seg(t, shot.t0, shot.t1));
  let p, l;
  if (c.follow) { const h = set.chars[c.follow].root.position; p = h.clone().add(v3(c.off)); l = h.clone().add(v3(c.loff)); }
  else { p = v3(c.p).lerp(v3(c.p2 || c.p), k); l = v3(c.l).lerp(v3(c.l2 || c.l), k); }
  // gentle handheld drift
  p.x += Math.sin(t * .7) * .04; p.y += Math.sin(t * .9 + 1) * .03;
  if (c.shake && t >= c.shake[0] && t <= c.shake[1]) { const a = (1 - seg(t, c.shake[0], c.shake[1])) * .18; p.x += Math.sin(t * 61) * a; p.y += Math.sin(t * 47) * a; l.x += Math.sin(t * 53) * a * .5; }
  camera.position.copy(p); camera.lookAt(l); camera.fov = c.fov || 40; camera.updateProjectionMatrix();
}

// ---- SWAP: phone screen + paper note overlays ----
function wallHTML(w, t) {
  if (w === 'rain') {
    let r = ''; for (let i = 0; i < 26; i++) { const x = (i * 53) % 430, y = ((t * 420 + i * 97) % 900) - 60; r += `<div style="position:absolute;left:${x}px;top:${y}px;width:2px;height:34px;background:rgba(230,240,255,.5);transform:rotate(10deg)"></div>`; }
    return `<div style="position:absolute;inset:0;filter:blur(1.6px) saturate(.75)">
      <div style="position:absolute;left:0;top:0;width:100%;height:46%;background:linear-gradient(#6d7f96,#9aa9bb)"></div>
      <div style="position:absolute;left:0;top:22%;width:100%;height:26%;background:#b8a58a"></div>
      ${[0, 1, 2, 3].map(i => `<div style="position:absolute;left:${30 + i * 104}px;top:27%;width:60px;height:44px;background:#5d6e80"></div>`).join('')}
      <div style="position:absolute;left:0;top:46%;width:100%;height:54%;background:linear-gradient(#7d8790,#5f6870)"></div>
      <div style="position:absolute;left:60px;top:66%;width:310px;height:90px;border-radius:50%;background:rgba(120,150,180,.85)"></div>
      <div style="position:absolute;left:120px;top:63%;width:190px;height:34px;background:#2c3446;border-radius:8px"></div>
      <div style="position:absolute;left:160px;top:52%;width:110px;height:100px;background:#f4f4f4;border-bottom:10px solid #2f7fff"></div>
      <div style="position:absolute;left:128px;top:53%;width:34px;height:80px;background:#f4f4f4;transform:rotate(18deg)"></div><div style="position:absolute;left:268px;top:53%;width:34px;height:80px;background:#f4f4f4;transform:rotate(-18deg)"></div>
      <div style="position:absolute;left:175px;top:43.5%;width:80px;height:76px;background:#2f7fff"></div>
      ${[0, 1, 2, 3].map(i => `<div style="position:absolute;left:${172 + i * 22}px;top:41%;width:0;height:0;border-left:13px solid transparent;border-right:13px solid transparent;border-bottom:26px solid #2f7fff"></div>`).join('')}
      ${r}</div>`;
  }
  if (w === 'sun') return `<div style="position:absolute;inset:0;background:linear-gradient(#ffe27a,#ffb627)"><div style="position:absolute;left:115px;top:300px;width:200px;height:200px;border-radius:50%;background:#fff6c2;box-shadow:0 0 80px #fff"></div></div>`;
  if (w === 'pink') return `<div style="position:absolute;inset:0;background:linear-gradient(#ffb3d6,#c79bff)"></div>`;
  return `<div style="position:absolute;inset:0;background:linear-gradient(#2b3a67,#121a33)"></div>`;
}
function phoneHTML(o, t, lt) {
  const sl = o.still ? 1 : ease(clamp(lt / .3)), out = o.still ? 1 : clamp((o.t1 - t) / .2);
  const x = (o.x ?? 50) / 100 * W, y = H / 2 + 20 + (1 - sl) * H * .8 + (1 - out) * H * .8, sc = o.s ?? 1;
  let s = `<div style="position:absolute;left:${x}px;top:${y}px;width:470px;height:920px;transform:translate(-50%,-50%) rotate(${o.rot ?? -3}deg) scale(${sc});background:${o.case || '#ffd23b'};border-radius:74px;box-shadow:0 30px 70px rgba(0,0,0,.5);font-family:LG,sans-serif">
   <div style="position:absolute;left:16px;top:16px;width:438px;height:888px;background:#111;border-radius:60px"></div>
   <div style="position:absolute;left:28px;top:28px;width:414px;height:864px;border-radius:50px;overflow:hidden;background:#000">`;
  if (o.chat) {
    const c = o.chat;
    s += `<div style="position:absolute;inset:0;background:#f4f1ea"></div>
      <div style="position:absolute;left:0;top:0;width:100%;height:150px;background:#fff;border-bottom:2px solid #ddd"></div>
      <div style="position:absolute;left:30px;top:58px;width:70px;height:70px;border-radius:50%;background:#ffd23b;font-size:46px;text-align:center;line-height:70px">☀️</div>
      <div style="position:absolute;left:116px;top:58px;font-size:38px;color:#222">${c.name}</div>
      <div style="position:absolute;left:116px;top:102px;font-size:22px;color:#999">${c.sub || ''}</div>`;
    let yy = 175; const ms = c.msgs || [];
    for (const [mt, txt, mo = {}] of ms) { if (t < mt) continue; const k = clamp((t - mt) / .2); const lines = Math.ceil(txt.length / 22);
      s += `<div style="position:absolute;right:24px;top:${yy}px;max-width:310px;background:${mo.col || '#ffd23b'};color:#222;font-size:27px;padding:14px 20px;border-radius:26px 26px 6px 26px;opacity:${k};transform:scale(${.7 + .3 * k});transform-origin:right top">${txt}</div>`;
      if (mo.unsent !== false) s += `<div style="position:absolute;right:28px;top:${yy + lines * 34 + 34}px;font-size:19px;color:#e23b3b;opacity:${k}">⚠ Not sent</div>`;
      yy += lines * 34 + 74; }
    if (c.count) s += `<div style="position:absolute;left:0;bottom:0;width:100%;height:96px;background:#fff;border-top:2px solid #ddd"></div><div style="position:absolute;left:30px;bottom:26px;font-size:28px;color:#e23b3b">${c.count}</div>`;
  } else if (o.call) {
    const c = o.call;
    s += `<div style="position:absolute;inset:0;background:linear-gradient(#3a4d7a,#1b2440)"></div>
      <div style="position:absolute;left:107px;top:170px;width:200px;height:200px;border-radius:50%;background:${c.col || '#ffd23b'};font-size:110px;text-align:center;line-height:200px">${c.icon || '📞'}</div>
      <div style="position:absolute;left:0;top:410px;width:100%;text-align:center;font-size:46px;color:#fff">${c.name}</div>
      <div style="position:absolute;left:0;top:475px;width:100%;text-align:center;font-size:28px;color:#bcd">${c.status || ''}</div>
      <div style="position:absolute;left:60px;top:680px;width:110px;height:110px;border-radius:50%;background:#e23b3b;transform:scale(${1 + .06 * Math.sin(t * 9)})"></div>
      <div style="position:absolute;right:60px;top:680px;width:110px;height:110px;border-radius:50%;background:#2fbf5a;transform:scale(${1 + .06 * Math.sin(t * 9 + 1)})"></div>`;
  } else {
    s += wallHTML(o.wall || 'plain', t);
    s += `<div style="position:absolute;left:0;top:70px;width:100%;text-align:center;font-size:96px;color:#fff;text-shadow:0 3px 10px rgba(0,0,0,.5)">${o.time || '7:52'}</div>`;
    if (o.lock) s += `<div style="position:absolute;left:0;top:34px;width:100%;text-align:center;font-size:34px">🔒</div>`;
    let yy = 230;
    for (const [nt, who, txt, no = {}] of o.notifs || []) { if (t < nt) continue; const k = clamp((t - nt) / .18), shake = (t - nt) < .5 ? Math.sin((t - nt) * 60) * 6 * (1 - (t - nt) / .5) : 0;
      s += `<div style="position:absolute;left:18px;top:${yy}px;width:378px;background:rgba(255,255,255,.94);border-radius:26px;padding:14px 18px;box-sizing:border-box;opacity:${k};transform:translateX(${shake}px) scale(${.8 + .2 * k});box-shadow:0 6px 16px rgba(0,0,0,.25)">
        <div style="font-size:21px;color:#888">${no.icon || '💬'} ${who}</div><div style="font-size:${no.size || 29}px;color:#111;margin-top:4px">${txt}</div></div>`;
      yy += 70 + Math.ceil(txt.length / 22) * 36; }
    if (o.pass) { const k = clamp((t - o.pass) / .2); s += `<div style="position:absolute;left:0;top:560px;width:100%;text-align:center;font-size:30px;color:#fff;opacity:${k}">Enter Passcode</div><div style="position:absolute;left:0;top:610px;width:100%;text-align:center;font-size:44px;color:#fff;letter-spacing:14px;opacity:${k};transform:translateX(${Math.sin(t * 40) * (t - o.pass < .6 ? 10 : 0)}px)">○○○○○○</div>`; }
  }
  s += `</div></div>`;
  return s;
}
function paperHTML(o, t, lt) {
  const k = o.still ? 1 : ease(clamp(lt / .25)), out = clamp((o.t1 - t) / .15);
  const x = (o.x ?? 50) / 100 * W, y = (o.y ?? 50) / 100 * H, w = o.w || 640, fs = o.size || 52;
  const bg = o.bg === 'yb' ? '#fbf6e8' : '#fffdf3';
  let s = `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;transform:translate(-50%,-50%) rotate(${o.rot ?? 2}deg) scale(${(.5 + .5 * k) * out});opacity:${k};background:${bg};background-image:repeating-linear-gradient(transparent 0 ${fs * 1.3 - 2}px, #b9cce8 ${fs * 1.3 - 2}px ${fs * 1.3}px);border-radius:10px;box-shadow:0 20px 50px rgba(0,0,0,.45);padding:${fs * .6}px ${fs * .8}px;box-sizing:border-box;font-family:LG,sans-serif">`;
  if (o.title) s += `<div style="font-size:${fs * 1.1}px;color:${o.tcol || '#d2343b'};text-align:center;line-height:${fs * 1.3}px;text-decoration:underline">${o.title}</div>`;
  for (const [lt0, txt, lo = {}] of o.lines || []) { if (t < lt0) continue; const a = clamp((t - lt0) / .2);
    const st2 = lo.strike != null && t >= lo.strike ? clamp((t - lo.strike) / .3) : 0, ci = lo.circle != null && t >= lo.circle ? clamp((t - lo.circle) / .4) : 0;
    s += `<div style="position:relative;font-size:${lo.size || fs}px;line-height:${fs * 1.3}px;color:${lo.color || '#2a3a8a'};opacity:${a};text-align:${o.align || 'left'};white-space:nowrap">${txt}`;
    if (st2) s += `<div style="position:absolute;left:0;top:50%;height:7px;width:${st2 * (lo.sw || 80)}%;background:#d2343b;border-radius:4px;transform:rotate(-3deg)"></div>`;
    if (ci) for (let c = 0; c < 3; c++) if (ci > c / 3) s += `<div style="position:absolute;left:-14px;top:-4px;width:${lo.cw || 300}px;height:${fs * 1.3 + 4}px;border:4px solid #d2343b;border-radius:50%;transform:rotate(${-6 + c * 5}deg) scale(${1 + c * .06})"></div>`;
    s += `</div>`; }
  if (o.sign) s += `<div style="font-size:${fs * 1.2}px;color:${o.scol || '#8a3bd6'};text-align:right;margin-top:6px">${o.sign}</div>`;
  return s + `</div>`;
}
const HEART = '<svg viewBox="0 0 32 29"><path d="M16 29 C16 29 0 18 0 8.5 C0 3.5 4 0 8.5 0 C12 0 14.5 2 16 4.5 C17.5 2 20 0 23.5 0 C28 0 32 3.5 32 8.5 C32 18 16 29 16 29Z" fill="#ff3b6b" stroke="#fff" stroke-width="2.5"/></svg>';
function overlay(set, shot, t) {
  let html = '';
  for (const o of shot.ov || []) {
    if (o.k === 'hearts' || o.k === 'spark') { if (t < o.t0 || t > o.t0 + 1.4) continue; }
    else if (t < o.t0 || t > o.t1) continue;
    if (!o.keep && (o.k === 'label' || o.k === 'bubble' || o.k === 'counter' || o.k === 'thought')) continue;
    const lt = t - o.t0;
    const popS = lt < .12 ? lerp(.2, 1.18, lt / .12) : lt < .22 ? lerp(1.18, 1, (lt - .12) / .1) : 1;
    if (o.k === 'label') {
      let s = o.still ? 1 : o.stamp ? (lt < .1 ? lerp(2.4, .92, lt / .1) : lt < .18 ? lerp(.92, 1, (lt - .1) / .08) : 1) : popS;
      const jx = o.shake ? Math.sin(t * 70) * 6 : 0, jy = o.shake ? Math.cos(t * 63) * 6 : 0;
      const out = t > o.t1 - .08 ? (o.t1 - t) / .08 : 1;
      html += `<div class="lab${o.stamp ? ' stamp' : ''}" style="left:${o.x}%;top:${o.y}%;font-size:${o.size}px;color:${o.color || '#fff'};transform:translate(calc(-50% + ${jx}px),calc(-50% + ${jy}px)) rotate(${o.rot || 0}deg) scale(${s * out})">${o.text}</div>`;
    }
    if (o.k === 'bubble') {
      const c = set.chars[o.who], [x, y] = project(c.headTop().add(new THREE.Vector3(0, .5, 0)));
      const bx = clamp(x, 470, W - 470), by = clamp(y, 300, H - 40);
      const tail = clamp(x - bx, -200, 200);
      html += `<div class="bub" style="left:${bx}px;top:${by}px;transform:translate(-50%,-100%) translateY(-34px) scale(${popS})"><span>${o.text}</span><i style="left:calc(50% + ${tail}px)"></i></div>`;
    }
    if (o.k === 'timer') {
      const c = set.chars[o.who]; if (!c || !c.root.visible) continue;
      const [x, y, z] = project(c.headTop().add(new THREE.Vector3(0, o.dy ?? 1.05, 0))); if (z > 1) continue;
      let txt = o.text, zero = false, flash = 0;
      if (txt == null) { let cur = null, prev = null; for (const kk of o.keys || [[o.t0, o.v0 ?? 41, o.rate ?? 1]]) { if (kk[0] <= t) { prev = cur; cur = kk; } }
        if (!cur) cur = (o.keys || [[o.t0, o.v0 ?? 41]])[0];
        let v = Math.max(0, cur[1] - (t - cur[0]) * (cur[2] ?? 1)); zero = v <= .001;
        if (prev && cur[1] > prev[1] && t - cur[0] < .45) flash = 1 - (t - cur[0]) / .45;
        const sec = Math.ceil(v - 1e-6), d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60), s2 = sec % 60, P = n => String(n).padStart(2, '0');
        txt = d > 0 ? `${d}d ${P(h)}h ${P(m)}m` : h > 0 ? `${P(h)}h ${P(m)}m ${P(s2)}s` : `${P(m)}:${P(s2)}`; }
      let al = 1; if (o.flick && t >= o.flick[0] && t <= o.flick[1]) { const q = Math.sin(t * 91) * Math.sin(t * 37.3); al = q > .2 ? .25 : 1; if (q < -.5) txt = txt.replace(/\d/g, ch => String((+ch + Math.floor(t * 30)) % 10)); }
      const sc = (o.s ?? 1) * (lt < .2 ? lerp(.3, 1, lt / .2) : 1) * (1 + flash * .35), fs = Math.round(56 * sc);
      const col = zero ? '#ff4040' : (o.color || '#ffd23f'), glow = zero ? '#ff2020' : '#ffb000';
      html += `<div style="position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-100%);opacity:${al};font-family:LG,sans-serif;font-size:${fs}px;color:${col};white-space:nowrap;padding:${fs * .12}px ${fs * .35}px;border:${Math.max(3, fs * .07)}px solid ${col};border-radius:${fs * .4}px;background:rgba(40,25,0,.55);text-shadow:0 0 ${fs * .3}px ${glow},0 0 ${fs * .6}px ${glow};box-shadow:0 0 ${fs * (.5 + flash)}px ${glow}, inset 0 0 ${fs * .3}px ${glow}">⏳ ${txt}</div>`;
    }
    if (o.k === 'thought') {
      const c = set.chars[o.who], [x, y] = project(c.headTop().add(new THREE.Vector3(0, .5, 0)));
      const bx = clamp(x + (o.dx ?? 120), 420, W - 420), by = clamp(y - 70, 300, H - 40);
      html += `<div style="position:absolute;left:${bx}px;top:${by}px;transform:translate(-50%,-100%) scale(${popS});transform-origin:50% 100%;background:#f3eeff;border:6px solid #7a5cc4;border-radius:60px;padding:22px 42px 18px;font:italic 700 50px FR,sans-serif;color:#3a2a6a;max-width:1100px;text-align:center;box-shadow:0 0 30px rgba(150,110,255,.7),0 10px 0 rgba(0,0,0,.25)">💭 ${o.text}</div>`;
      for (let i = 0; i < 3; i++) { const k = (i + 1) / 4, r = 14 + i * 7; html += `<div style="position:absolute;left:${lerp(x, bx, k)}px;top:${lerp(y - 10, by + 8, k)}px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;background:#f3eeff;border:5px solid #7a5cc4;transform:translate(-50%,-50%);opacity:${popS}"></div>`; }
    }
    if (o.k === 'hearts') {
      const base = o.pt ? v3(o.pt) : set.chars[o.who].headTop().add(new THREE.Vector3(0, -.2, .3));
      const [x, y] = project(base);
      for (let i = 0; i < 6; i++) { const a = (i / 6 - .5) * 2.2, d = lt * 220, s = 40 + (i % 3) * 18, op = clamp(1.4 - lt * 1.1); html += `<div class="fx" style="left:${x + Math.sin(a) * d * .9}px;top:${y - d * (0.7 + (i % 2) * .5)}px;width:${s}px;height:${s}px;opacity:${op};transform:translate(-50%,-50%) scale(${popS}) rotate(${a * 12}deg)">${HEART}</div>`; }
    }
    if (o.k === 'spark') {
      const [x, y] = project(o.pt ? v3(o.pt) : set.chars[o.who].headTop());
      const op = clamp(1 - lt / .8), d = 30 + lt * 260;
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; html += `<div class="ray" style="left:${x + Math.cos(a) * d}px;top:${y + Math.sin(a) * d}px;opacity:${op};transform:translate(-50%,-50%) rotate(${a}rad)"></div>`; }
    }
    if (o.k === 'dust') {
      const c = set.chars[o.who]; c.root.updateMatrixWorld(true);
      for (const leg of [c.legL, c.legR]) { const [x, y] = project(leg.localToWorld(v3([0, -1.95, .3])));
        for (let i = 0; i < 7; i++) { const ph = ((t * 3 + i / 7) % 1), s = 30 + ph * 90; html += `<div class="fx" style="left:${x - ph * 260 * (o.dir || 1)}px;top:${y - ph * 50 - (i % 3) * 12}px;width:${s}px;height:${s}px;border-radius:50%;background:rgba(196,176,140,${.75 * (1 - ph)});transform:translate(-50%,-50%)"></div>`; } }
    }
    if (o.k === 'ring') {
      let x, y; if (o.pt) [x, y] = project(v3(o.pt)); else { const c = set.chars[o.who]; c.root.updateMatrixWorld(true); [x, y] = project(c.body.localToWorld(v3(o.off))); } const r = (o.r || 90) * popS;
      html += `<div class="fx" style="left:${x}px;top:${y}px;width:${r * 2}px;height:${r * 1.5}px;border:10px solid #ff3b3b;border-radius:50%;transform:translate(-50%,-50%) rotate(-8deg)"></div>`;
    }
    if (o.k === 'rain') {
      for (let i = 0; i < 110; i++) { const x = (i * 197.3) % W, sp = 1500 + (i % 7) * 120, y = ((t * sp + i * 431) % (H + 200)) - 100; html += `<div class="fx" style="left:${x}px;top:${y}px;width:3px;height:56px;background:rgba(220,235,255,.55);transform:rotate(12deg)"></div>`; }
    }
    if (o.k === 'splat') {
      const [x, y] = project(set.chars[o.who].headPos().add(new THREE.Vector3(0, -2.1, .6)));
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, d = Math.min(1, lt * 5) * (60 + (i % 3) * 50), s = 30 + (i % 4) * 14; html += `<div class="fx" style="left:${x + Math.cos(a) * d}px;top:${y + Math.sin(a) * d * .7}px;width:${s}px;height:${s}px;border-radius:50%;background:rgba(123,47,168,${clamp(1.2 - lt)});transform:translate(-50%,-50%)"></div>`; }
    }
    if (o.k === 'news') {
      const sl = clamp(lt / .25);
      html += `<div style="position:absolute;left:0;top:${H * .74}px;width:${W}px;height:150px;transform:translateX(${(1 - sl) * -W}px);font-family:LG,sans-serif">
        <div style="position:absolute;left:60px;top:0;background:#d71920;color:#fff;font-size:54px;padding:10px 34px;border-radius:6px">BREAKING NEWS</div>
        <div style="position:absolute;left:60px;top:84px;width:${W - 120}px;background:rgba(255,255,255,.96);color:#111;font-size:46px;padding:8px 34px;border-radius:6px;white-space:nowrap;overflow:hidden">${o.text}</div>
        <div style="position:absolute;right:70px;top:6px;color:#fff;font-size:44px;background:rgba(0,0,0,.55);padding:6px 22px;border-radius:6px"><span style="color:#ff3b3b;opacity:${Math.sin(t * 8) > 0 ? 1 : .2}">●</span> LIVE</div></div>`;
    }
    if (o.k === 'zzz') {
      const [x, y] = project(set.chars[o.who].headTop());
      for (let i = 0; i < 3; i++) { const ph = ((t * .8 + i / 3) % 1); html += `<div class="lab" style="left:${x + 40 + ph * 120}px;top:${y - 40 - ph * 200}px;font-size:${50 + ph * 50}px;color:#fff;opacity:${1 - ph};transform:translate(-50%,-50%) rotate(-12deg)">Z</div>`; }
    }
    if (o.k === 'money') {
      const c = set.chars[o.who]; if (!c || !c.root.visible) continue;
      const [x, y] = project(c.headTop().add(new THREE.Vector3(0, o.dy ?? .55, 0)));
      const tc = o.tc ?? o.t0, dd = o.dur ?? .9, b = o.b ?? o.a, k = clamp((t - tc) / dd);
      const ke = o.drop ? k : 1 - Math.pow(1 - k, 3);
      const v = Math.round(lerp(o.a, b, ke)); const moving = k > 0 && k < 1 && b !== o.a;
      const col = moving ? (b > o.a ? '#5dff7a' : '#ff4d4d') : (o.color || '#ffd34d');
      const sz = (o.size || 52) * (moving ? 1.12 : 1) * (o.pop === false ? 1 : popS);
      const bob = Math.sin(t * 3 + x * .01) * 5;
      const txt = o.text || ('$' + v.toLocaleString('en-US'));
      const glow = o.glow ? `,0 0 30px ${o.glow},0 0 60px ${o.glow}` : '';
      html += `<div style="position:absolute;left:${x}px;top:${y + bob}px;transform:translate(-50%,-100%);font-family:LG,sans-serif;font-size:${sz}px;color:${col};white-space:nowrap;-webkit-text-stroke:${Math.max(3, sz * .09)}px #4a2a00;paint-order:stroke fill;text-shadow:0 4px 0 rgba(0,0,0,.35),0 0 18px rgba(255,210,60,.55)${glow}">${txt}</div>`;
    }
    if (o.k === 'canpov') html += `<div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;background:radial-gradient(ellipse 40% 26% at 50% 98%, rgba(0,0,0,0) 55%, rgba(8,9,12,.985) 100%)"></div>`;
    if (o.k === 'flash') html += `<div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;background:#fff;opacity:${clamp(1 - lt / .4)}"></div>`;
    if (o.k === 'post') {
      const sl = clamp(lt / .3), likes = Math.round(lerp(o.a, o.b, ease(clamp(lt / Math.max(.1, o.t1 - o.t0 - .3))))).toLocaleString('en-US');
      html += `<div style="position:absolute;left:${W / 2}px;top:${H / 2 + (1 - sl) * H * .6}px;width:520px;height:900px;transform:translate(-50%,-50%) rotate(${o.rot || -4}deg);background:#151515;border-radius:60px;box-shadow:0 30px 60px rgba(0,0,0,.45);font-family:LG,sans-serif">
        <div style="position:absolute;left:24px;top:60px;width:472px;height:780px;background:#fff;border-radius:22px;overflow:hidden">
          <div style="height:90px;display:flex;align-items:center;padding-left:24px;font-size:34px;color:#222"><span style="width:56px;height:56px;border-radius:50%;background:#ffb627;display:inline-block;margin-right:16px"></span>theo_the_great</div>
          <div style="position:relative;height:440px;background:#fff2d6">
            <div style="position:absolute;left:70px;top:150px;width:110px;height:110px;background:#f3c99b"></div><div style="position:absolute;left:62px;top:124px;width:126px;height:42px;background:#5a3418"></div><div style="position:absolute;left:52px;top:260px;width:150px;height:180px;background:#5b6b8c"></div>
            <div style="position:absolute;left:280px;top:150px;width:110px;height:110px;background:#f1cfae"></div><div style="position:absolute;left:272px;top:124px;width:126px;height:42px;background:#24160f"></div><div style="position:absolute;left:262px;top:260px;width:150px;height:180px;background:#7a5cc4"></div>
            <div style="position:absolute;left:180px;top:210px;width:110px;height:12px;background:#ffc93c;transform:rotate(-12deg)"></div><div style="position:absolute;left:200px;top:80px;font-size:80px;color:#ff3b6b">&#9829;</div></div>
          <div style="padding:24px;font-size:44px;color:#ff3b6b">&#9829; ${likes}</div>
          <div style="padding:0 24px;font-size:34px;color:#333">#CoupleOfTheYear &#128145;</div></div></div>`;
    }
    if (o.k === 'card') {
      const sl = clamp(lt / .25);
      let rows = ''; for (const [t0, tx, col] of o.lines) if (t >= t0) rows += `<div style="margin:18px 0;color:${col || (o.gold ? '#f0cf6a' : '#2a2a5a')};transform:scale(${t - t0 < .15 ? lerp(.4, 1, (t - t0) / .15) : 1});transform-origin:0 50%">${tx}</div>`;
      html += `<div style="position:absolute;left:${o.x || W / 2}px;top:${o.y || H / 2}px;width:${o.w || 760}px;padding:40px 60px;transform:translate(-50%,-50%) rotate(${o.rot || 3}deg) scale(${sl});${o.gold ? 'background:#121214;border:8px double #d4af37;text-align:center;' : 'background:repeating-linear-gradient(#fffbe6 0 64px,#9fc3ff 64px 67px);border-left:14px solid #ff6b6b;'}box-shadow:0 20px 40px rgba(0,0,0,.4);font-family:LG,sans-serif;font-size:${o.size || 62}px">${rows}</div>`;
    }
    if (o.k === 'vid') { const sl = clamp(lt / .3); const v = Math.round(lerp(o.a || 0, o.b || 0, ease(clamp((lt - .3) / Math.max(.1, (o.t1 - o.t0 - .6)))))).toLocaleString('en-US');
      html += `<div style="position:absolute;left:${o.x || W / 2}px;top:${(o.y || H / 2) + (1 - sl) * H * .8}px;width:880px;height:540px;transform:translate(-50%,-50%) rotate(${o.rot ?? -3}deg);background:#111;border-radius:50px;box-shadow:0 30px 60px rgba(0,0,0,.45);font-family:LG,sans-serif">
      <div style="position:absolute;left:30px;top:30px;width:820px;height:480px;border-radius:24px;overflow:hidden;background:linear-gradient(#7fc8ff 0 36%,#5fbf4f 36% 100%)">
      <div style="position:absolute;left:50px;top:150px;width:140px;height:190px;border:9px solid #fff;border-left:none;background:repeating-linear-gradient(90deg,rgba(255,255,255,.35) 0 3px,transparent 3px 22px)"></div>
      <div style="position:absolute;left:380px;top:250px;width:66px;height:110px;background:#e63946"></div><div style="position:absolute;left:383px;top:192px;width:60px;height:60px;background:#f3c99b"></div><div style="position:absolute;left:383px;top:180px;width:60px;height:20px;background:#3a2414"></div>
      <div style="position:absolute;left:${lerp(330, 120, clamp((lt % 1.6) / .8))}px;top:300px;font-size:60px">⚽</div>
      <div style="position:absolute;left:0;top:0;width:100%;padding:14px 24px;background:rgba(0,0,0,.55);color:#fff;font-size:46px">${o.text}</div>
      <div style="position:absolute;left:24px;bottom:16px;color:#fff;font-size:48px;-webkit-text-stroke:6px #000;paint-order:stroke fill">👁 ${v} views</div>
      <div style="position:absolute;right:24px;bottom:16px;font-size:52px">😂😂😂</div></div></div>`; }
    if (o.k === 'frame') {
      html += `<div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;box-sizing:border-box;border:46px solid #fbf8ef;border-bottom-width:170px;box-shadow:inset 0 0 80px rgba(0,0,0,.35)"></div><div style="position:absolute;left:${W / 2}px;top:${H - 86}px;transform:translate(-50%,-50%) rotate(-2deg);font-family:LG,sans-serif;font-size:64px;color:#3a3a6a">${o.text}</div>`;
    }
    if (o.k === 'qmarks') {
      const [x, y] = project(set.chars[o.who].headTop());
      for (let i = 0; i < 3; i++) { const a = -0.9 + i * .9, bob = Math.sin(t * 6 + i) * 12; html += `<div class="lab" style="left:${x + Math.sin(a) * 170}px;top:${y - 120 - Math.cos(a) * 60 + bob}px;font-size:${90 + i * 10}px;color:#ffe14d;transform:translate(-50%,-50%) rotate(${a * 20}deg) scale(${popS})">?</div>`; }
    }
    if (o.k === 'tint') { const fi = o.fi ?? .3, fo = o.fo ?? .3; const al = (o.a ?? 1) * clamp((t - o.t0) / Math.max(fi, 1e-3)) * clamp((o.t1 - t) / Math.max(fo, 1e-3)); html += `<div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;background:${o.color || '#000'};opacity:${al};mix-blend-mode:${o.blend || 'normal'}"></div>`; }
    if (o.k === 'vig') html += `<div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;background:radial-gradient(ellipse 60% 55% at 50% 50%, rgba(0,0,0,0) 40%, ${o.color || 'rgba(0,0,0,.75)'} 100%)"></div>`;
    if (o.k === 'counter') { const u = clamp((t - o.t0) / Math.max(.1, (o.dur ?? (o.t1 - o.t0 - .3)))); const ke = o.exp ? (Math.pow(10, u * 3) - 1) / 999 : u; const v = Math.round(lerp(o.a, o.b, ke)); const txt = (o.fmt || '{n}').replace('{n}', v.toLocaleString('en-US')); const done = u >= 1;
      html += `<div class="lab" style="left:${o.x ?? 50}%;top:${o.y ?? 50}%;font-size:${(o.size || 120) * (done ? popS * 0 + 1.05 : 1)}px;color:${done && o.doneColor ? o.doneColor : (o.color || '#fff')};transform:translate(-50%,-50%);opacity:${clamp((o.t1 - t) / .2)}">${txt}</div>`; }
    if (o.k === 'phone') html += phoneHTML(o, t, lt);
    if (o.k === 'paper') html += paperHTML(o, t, lt);
    if (o.k === 'txt') { const al = clamp(lt / (o.fi ?? .25)) * clamp((o.t1 - t) / (o.fo ?? .25)); html += `<div class="lab" style="left:${o.x ?? 50}%;top:${o.y ?? 50}%;font-size:${o.size || 80}px;color:${o.color || '#fff'};opacity:${al};transform:translate(-50%,-50%) scale(${1 + lt * (o.grow ?? .02)})">${o.text}</div>`; }
    if (o.k === 'fireworks') { const cols = ['#ff4d8d', '#ffd23b', '#5aa8ff', '#7dff8a', '#ff8a3d', '#c08bff']; let sv = '';
      for (let b = 0; b < (o.n || 7); b++) { const bt = lt - b * .45; const per = 1.6; if (bt < 0) continue; const ph = (bt % per) / per, cyc = Math.floor(bt / per);
        const cx = W * (.12 + ((b * 37 + cyc * 23) % 76) / 100), cy = H * (.1 + ((b * 19 + cyc * 11) % 30) / 100), R = 150 + ((b * 13) % 4) * 45, col = cols[(b + cyc) % 6];
        if (ph < .18) { const k = ph / .18; sv += `<circle cx="${cx}" cy="${H - (H - cy) * k}" r="5" fill="#fff8d0"/>`; continue; }
        const k = ease(clamp((ph - .18) / .5)), al = 1 - clamp((ph - .45) / .55);
        for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283; const x = cx + Math.cos(a) * R * k, y = cy + Math.sin(a) * R * k + k * k * 18; sv += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(10 * (1 - k * .5)).toFixed(1)}" fill="${col}" opacity="${al.toFixed(2)}"/>`; } }
      html += `<svg style="position:absolute;left:0;top:0;filter:drop-shadow(0 0 8px #fff8)" width="${W}" height="${H}">${sv}</svg>`; }
    if (o.k === 'crack') { const g = clamp(lt / (o.d ?? .5)); let sv = ''; const cx = o.x ?? W / 2, cy = o.y ?? H / 2; for (let i = 0; i < (o.n || 9); i++) { let a = i / (o.n || 9) * 6.283 + (i % 3) * .3, x = cx, y = cy, d = `M${x} ${y}`; const L = (o.len || 520) * g; for (let j = 0; j < 5; j++) { a += ((i * 7 + j * 3) % 5 - 2) * .22; x += Math.cos(a) * L / 5; y += Math.sin(a) * L / 5; d += ` L${x.toFixed(0)} ${y.toFixed(0)}`; } sv += `<path d="${d}" stroke="${o.color || '#111'}" stroke-width="${o.w || 7}" fill="none" stroke-linejoin="round"/>`; } html += `<svg style="position:absolute;left:0;top:0" width="${W}" height="${H}">${sv}</svg>`; }
    if (o.k === 'eyes') { const k = ease(seg(t, o.open[0], o.open[1])) * (o.close ? 1 - ease(seg(t, o.close[0], o.close[1])) : 1); const hh = (1 - k) * H / 2 + 2; html += `<div style="position:absolute;left:0;top:0;width:${W}px;height:${hh}px;background:#000;border-radius:0 0 50% 50%/0 0 ${k * 60}px ${k * 60}px"></div><div style="position:absolute;left:0;top:${H - hh}px;width:${W}px;height:${hh}px;background:#000;border-radius:50% 50% 0 0/${k * 60}px ${k * 60}px 0 0"></div>`; }
    if (o.k === 'drop') { const ft = clamp(lt / .45), x = o.x ?? W / 2, y = lerp(-60, o.y ?? H / 2, ft * ft); if (ft < 1) html += `<div style="position:absolute;left:${x}px;top:${y}px;width:34px;height:48px;background:rgba(160,210,255,.9);border-radius:50% 50% 50% 50%/60% 60% 40% 40%;transform:translate(-50%,-50%);box-shadow:0 0 12px rgba(200,230,255,.8)"></div>`; else { const r = (lt - .45) * 500; html += `<div style="position:absolute;left:${x}px;top:${o.y ?? H / 2}px;width:${r}px;height:${r * .5}px;border:5px solid rgba(180,220,255,${clamp(1 - (lt - .45) * 2)});border-radius:50%;transform:translate(-50%,-50%)"></div>`; } }
    if (o.k === 'snow') { const n = o.n || 90; for (let i = 0; i < n; i++) { const sp = 70 + (i % 5) * 28, x = ((i * 211.7 + Math.sin(t * .8 + i) * 40) % W + W) % W, y = ((t * sp + i * 137) % (H + 40)) - 20, s2 = 6 + (i % 4) * 3; html += `<div class="fx" style="left:${x}px;top:${y}px;width:${s2}px;height:${s2}px;border-radius:50%;background:rgba(255,255,255,${o.a ?? .85})"></div>`; } }
    if (o.k === 'steam') { const fi = o.fi ?? .4, fo = o.fo ?? .4; const al = (o.a ?? .6) * clamp((t - o.t0) / Math.max(fi, 1e-3)) * clamp((o.t1 - t) / Math.max(fo, 1e-3)); for (let i = 0; i < 9; i++) { const x = (i * 263 + t * (20 + i * 6)) % (W + 600) - 300, y = H - ((t * (30 + i * 8) + i * 170) % (H + 500)) + 100, r = 380 + (i % 3) * 160; html += `<div class="fx" style="left:${x}px;top:${y}px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;transform:translate(-50%,-50%);opacity:${al};background:radial-gradient(circle, rgba(255,250,244,.85) 0%, rgba(255,250,244,.5) 45%, rgba(255,250,244,0) 70%)"></div>`; } html += `<div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;background:#fffaf4;opacity:${al * (o.wash ?? .35)}"></div>`; }
    if (o.k === 'heatwave') html += `<div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;background:radial-gradient(ellipse 70% 60% at 50% 50%, rgba(255,120,30,0) 45%, rgba(255,90,20,${o.a ?? .35}) 100%)"></div>`;
    if (o.k === 'gwave') { const k = seg(t, o.t0, o.t1), r = k * 2600; html += `<div style="position:absolute;left:${o.x ?? W / 2}px;top:${o.y ?? H / 2}px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle, rgba(157,255,106,.0) 55%, rgba(157,255,106,.85) 68%, rgba(210,255,180,.95) 70%, rgba(157,255,106,.0) 74%)"></div>`; }
  }
  for (const [a, b, w] of CAPS) if (t >= a && t < b) { const lt = t - a, s = lt < .07 ? lerp(.7, 1.12, lt / .07) : lt < .14 ? lerp(1.12, 1, (lt - .07) / .07) : 1;
    html += `<div class="cap" style="transform:translate(-50%,-50%) scale(${s})">${w}</div>`; break; }
  ov.innerHTML = html;
}

window.render = (t) => {
  t = clamp(t, 0, DUR - 1e-3);
  const shot = SHOTS.find(s => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];
  const set = SETS[shot.set];
  placeChars(set, shot, t);
  setSpecial(set, shot, t);
  setItems(set, shot, t);
  if (set.clockH) { const h = 9 + (shot.clock ?? 0); set.clockH.rotation.z = -(h % 12) / 12 * Math.PI * 2; set.clockM.rotation.z = -(h % 1) * Math.PI * 2; }
  if (set.heatLight) { const hv = typeof shot.heat === 'number' ? shot.heat : shot.heat ? lerp(shot.heat[2], shot.heat[3], ease(seg(t, shot.heat[0], shot.heat[1]))) : .4; set.heatLight.intensity = 14 + hv * 40; for (const r of set.rocks) r.material.emissiveIntensity = .15 + hv * .9 + .08 * Math.sin(t * 9 + r.position.x * 7); }
  if (set.timerArrow) set.timerArrow.rotation.z = -Math.PI * .7 + Math.PI * 1.45 * (shot.timer ?? 1);
  { const ct = set.items?.cat; if (ct && ct.userData.tail) { ct.userData.tail.rotation.z = Math.sin(t * 3.2) * .45; ct.userData.head.rotation.y = Math.sin(t * 1.3) * .2; } }
  if (set.glow) set.glow.intensity = shot.glow ?? 0;
  if (set.sdoor) { const d = shot.sdoor; set.sdoor.rotation.y = !d ? 0 : typeof d === 'number' ? d : lerp(d[2], d[3], ease(seg(t, d[0], d[1]))); }
  if (set.closet) { const d = shot.closet; set.closet.rotation.y = !d ? 0 : typeof d === 'number' ? d : lerp(d[2], d[3], ease(seg(t, d[0], d[1]))); }
  canvasEl.style.filter = shot.filter || '';
  if (set.boards) set.board.material.map = set.boards[shot.board || 'def'];
  if (set.puddle) set.puddle.visible = !!shot.puddle;
  updateThreads(set, shot, t);
  if (set.chain) { const o = shot.chain; set.chain.visible = !!o && !(o.show !== undefined && t < o.show); if (set.chain.visible) { const ep = (e, sd) => Array.isArray(e) ? resolvePt(set, e) : resolvePt(set, { hand: e, side: sd, off: [0, .35, 0] }); set.chain.update(ep(o.a || 'hero', 'L'), ep(o.b || 'mia', 'R'), o.sag ?? .55); } }
  setCamera(shot, t, set);
  renderer.render(set.scene, camera);
  overlay(set, shot, t);
  return SHOTS.indexOf(shot);
};
window.SHOTS = SHOTS; window.DUR = DUR;
window.READY = true;
