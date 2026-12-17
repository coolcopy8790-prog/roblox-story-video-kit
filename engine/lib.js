// Characters, faces, props, thread — Roblox-style blocky world helpers
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = k => { k = clamp(k); return k * k * (3 - 2 * k); };
export const easeOut = k => { k = clamp(k); return 1 - (1 - k) * (1 - k); };
export const seg = (t, a, b) => clamp((t - a) / (b - a));

const matCache = new Map();
export function mat(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.55, metalness: 0, ...(o.extra || {}) }));
  return matCache.get(key);
}
const geoCache = new Map();
function rgeo(w, h, d, r) {
  const key = [w, h, d, r].join();
  if (!geoCache.has(key)) geoCache.set(key, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)));
  return geoCache.get(key);
}
export function box(w, h, d, color, r = 0.06, o = {}) {
  const m = new THREE.Mesh(r > 0 ? rgeo(w, h, d, r) : new THREE.BoxGeometry(w, h, d), typeof color === 'object' ? color : mat(color, o));
  m.castShadow = o.cast ?? true; m.receiveShadow = true;
  return m;
}
export function at(m, x, y, z, ry = 0) { m.position.set(x, y, z); m.rotation.y = ry; return m; }

export function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}

// ---------------- faces ----------------
const faceCache = new Map();
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function drawFace(g, skin, f) {
  const S = 256; g.fillStyle = skin; g.fillRect(0, 0, S, S);
  const e = f.expr, L = [88, 116], R = [168, 116], lx = (f.look?.[0] || 0) * 7, ly = (f.look?.[1] || 0) * 7;
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#1b1b1b'; g.fillStyle = '#1b1b1b';
  const blush = () => { g.fillStyle = 'rgba(255,90,110,.45)'; for (const [x] of [L, R]) { g.beginPath(); g.ellipse(x + (x < 128 ? -14 : 14), 160, 20, 11, 0, 0, 7); g.fill(); } g.fillStyle = '#1b1b1b'; };
  const dot = (p, h = 30) => { rr(g, p[0] - 10 + lx, p[1] - h / 2 + ly, 20, h, 10); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(p[0] - 3 + lx, p[1] - h / 4 + ly, 4.5, 0, 7); g.fill(); g.fillStyle = '#1b1b1b'; };
  const arcEye = p => { g.lineWidth = 9; g.beginPath(); g.arc(p[0], p[1] + 8, 15, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); };
  const closed = p => { g.lineWidth = 8; g.beginPath(); g.arc(p[0], p[1] - 4, 14, Math.PI * .15, Math.PI * .85); g.stroke(); };
  const lid = p => { dot(p, 26); g.fillStyle = skin; g.fillRect(p[0] - 16, p[1] - 22, 32, 20); g.fillStyle = '#1b1b1b'; g.lineWidth = 6; g.beginPath(); g.moveTo(p[0] - 15, p[1] - 2); g.lineTo(p[0] + 15, p[1] - 2); g.stroke(); };
  const big = p => { g.fillStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(p[0], p[1], 24, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#1b1b1b'; g.beginPath(); g.arc(p[0] + lx * 1.4, p[1] + ly * 1.4, 9, 0, 7); g.fill(); };
  const squeeze = (p, s) => { g.lineWidth = 9; g.beginPath(); g.moveTo(p[0] - 14 * s, p[1] - 12); g.lineTo(p[0] + 12 * s, p[1]); g.lineTo(p[0] - 14 * s, p[1] + 12); g.stroke(); };
  const brows = (tilt, y = 74, lift = 0) => { g.lineWidth = 8; for (const [p, s] of [[L, 1], [R, -1]]) { g.beginPath(); g.moveTo(p[0] - 16, y - lift + tilt * s * -1 * -1 * (s > 0 ? -1 : 1) * 0); g.moveTo(p[0] - 16, y - lift - tilt * s); g.lineTo(p[0] + 16, y - lift + tilt * s); g.stroke(); } };

  // eyes
  if (f.blink && !['shock', 'scream', 'chomp', 'happy', 'kiss', 'sleep'].includes(e)) { closed(L); closed(R); }
  else switch (e) {
    case 'happy': case 'kiss': case 'laugh': arcEye(L); arcEye(R); break;
    case 'sleep': closed(L); closed(R); break;
    case 'shock': big(L); big(R); brows(-4, 64, 6); break;
    case 'scream': case 'chomp': squeeze(L, 1); squeeze(R, -1); break;
    case 'deadpan': case 'smug': case 'annoyed': lid(L); lid(R); if (e === 'annoyed') brows(5, 84); break;
    case 'worried': case 'sad': dot(L); dot(R); brows(-7, 80); break;
    case 'determined': dot(L, 26); dot(R, 26); brows(8, 86); break;
    case 'nervous': dot(L, 28); dot(R, 28); brows(-5, 82); break;
    default: dot(L); dot(R);
  }
  if (f.glasses) { g.lineWidth = 6; g.strokeStyle = '#2a2a2a'; for (const p of [L, R]) { rr(g, p[0] - 27, p[1] - 24, 54, 46, 12); g.stroke(); } g.beginPath(); g.moveTo(L[0] + 27, 112); g.lineTo(R[0] - 27, 112); g.stroke(); g.strokeStyle = '#1b1b1b'; }
  if (f.shades) { g.fillStyle = '#111'; for (const p of [L, R]) { rr(g, p[0] - 32, p[1] - 22, 64, 42, 14); g.fill(); } g.fillRect(L[0] + 30, 104, R[0] - L[0] - 60, 8); g.fillStyle = 'rgba(255,255,255,.55)'; for (const p of [L, R]) { g.beginPath(); g.moveTo(p[0] - 20, p[1] - 12); g.lineTo(p[0] - 6, p[1] - 12); g.lineTo(p[0] - 18, p[1] + 8); g.closePath(); g.fill(); } g.fillStyle = '#1b1b1b'; }
  if (f.pud) { g.fillStyle = '#5a3218'; for (const [x, y, r] of [[60, 70, 34], [190, 60, 30], [128, 150, 40], [40, 190, 30], [215, 200, 34], [100, 230, 26], [170, 120, 22], [80, 130, 20]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.fillStyle = '#1b1b1b'; }
  if (f.red) { g.fillStyle = 'rgba(255,40,40,.38)'; g.fillRect(0, 0, S, S); g.fillStyle = '#1b1b1b'; }
  if (['happy', 'kiss', 'nervous', 'laugh'].includes(e) || f.blush) blush();
  // mouth
  const mx = 128, my = 182; g.lineWidth = 8;
  const openMouth = (w, h) => { g.fillStyle = '#5a1420'; g.beginPath(); g.ellipse(mx, my, w, h, 0, 0, 7); g.fill(); g.fillStyle = '#e35d6a'; g.beginPath(); g.ellipse(mx, my + h * .55, w * .6, h * .38, 0, 0, 7); g.fill(); g.fillStyle = '#1b1b1b'; };
  if (e === 'laugh') { g.fillStyle = '#5a1420'; g.beginPath(); g.arc(mx, my - 12, 32, 0.05, Math.PI - 0.05); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.fillRect(mx - 26, my - 12, 52, 8); g.fillStyle = '#e35d6a'; g.beginPath(); g.ellipse(mx, my + 10, 14, 7, 0, 0, 7); g.fill(); g.fillStyle = '#1b1b1b'; }
  else if (f.talk > 0 && !['scream', 'chomp', 'kiss'].includes(e)) openMouth(16 + 6 * f.talk, 6 + 14 * f.talk);
  else switch (e) {
    case 'shock': openMouth(14, 18); break;
    case 'scream': g.fillStyle = '#5a1420'; g.beginPath(); g.moveTo(mx - 34, my - 14); g.quadraticCurveTo(mx, my - 22, mx + 34, my - 14); g.quadraticCurveTo(mx + 30, my + 44, mx, my + 46); g.quadraticCurveTo(mx - 30, my + 44, mx - 34, my - 14); g.fill(); g.fillStyle = '#e35d6a'; g.beginPath(); g.ellipse(mx, my + 30, 18, 10, 0, 0, 7); g.fill(); break;
    case 'chomp': g.fillStyle = '#5a1420'; rr(g, mx - 32, my - 16, 64, 40, 12); g.fill(); g.fillStyle = '#fff'; g.fillRect(mx - 28, my - 14, 56, 11); g.fillRect(mx - 28, my + 12, 56, 9); break;
    case 'kiss': g.lineWidth = 7; g.beginPath(); g.arc(mx + 4, my - 2, 9, 0, 7); g.stroke(); break;
    case 'happy': g.fillStyle = '#5a1420'; g.beginPath(); g.arc(mx, my - 10, 26, 0.1, Math.PI - 0.1); g.closePath(); g.fill(); break;
    case 'deadpan': case 'annoyed': case 'determined': g.beginPath(); g.moveTo(mx - 20, my); g.lineTo(mx + 20, my); g.stroke(); break;
    case 'smug': g.beginPath(); g.moveTo(mx - 18, my + 2); g.quadraticCurveTo(mx + 6, my + 10, mx + 24, my - 8); g.stroke(); break;
    case 'worried': case 'nervous': g.beginPath(); g.moveTo(mx - 22, my + 4); for (let i = 0; i <= 4; i++) g.lineTo(mx - 22 + i * 11, my + (i % 2 ? -4 : 4)); g.stroke(); if (e === 'nervous') { g.fillStyle = '#7cc7ff'; g.beginPath(); g.moveTo(212, 70); g.quadraticCurveTo(226, 100, 212, 104); g.quadraticCurveTo(198, 100, 212, 70); g.fill(); } break;
    case 'sad': g.beginPath(); g.arc(mx, my + 22, 20, Math.PI * 1.2, Math.PI * 1.8); g.stroke(); break;
    case 'sleep': g.beginPath(); g.arc(mx, my, 8, 0, 7); g.stroke(); break;
    default: g.beginPath(); g.arc(mx, my - 14, 22, Math.PI * .2, Math.PI * .8); g.stroke();
  }
}
function faceTex(skin, f) {
  const key = skin + JSON.stringify(f);
  if (!faceCache.has(key)) faceCache.set(key, canvasTex(256, 256, g => drawFace(g, skin, f)));
  return faceCache.get(key);
}

let _splat;
function splatTex() { if (!_splat) _splat = canvasTex(200, 170, g => { g.fillStyle = 'rgba(120,40,150,.92)'; for (const [x, y, r] of [[100, 80, 52], [60, 60, 30], [140, 55, 34], [130, 115, 30], [70, 115, 26], [100, 140, 18], [40, 95, 14], [165, 95, 16]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }); return _splat; }
let _stain;
function stainTex() { if (!_stain) _stain = canvasTex(140, 96, g => { g.fillStyle = 'rgba(120,78,40,.85)'; for (const [x, y, r] of [[40, 56, 24], [66, 44, 28], [94, 54, 24], [70, 64, 22], [52, 66, 18]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }); return _stain; }
// ---------------- characters ----------------
let _stoneTex = null;
export function STONE_TEX() { if (_stoneTex) return _stoneTex; let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; _stoneTex = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#d8d6d0'; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const v = 170 + Math.floor(rnd() * 70); g.fillStyle = `rgb(${v},${v},${v - 6})`; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 6, 2 + rnd() * 6); } g.strokeStyle = 'rgba(90,90,85,.35)'; g.lineWidth = 1.5; for (let i = 0; i < 5; i++) { g.beginPath(); let x = rnd() * w, y = rnd() * h; g.moveTo(x, y); for (let j = 0; j < 4; j++) { x += (rnd() - .5) * 30; y += rnd() * 25; g.lineTo(x, y); } g.stroke(); } }); return _stoneTex; }
const _prt = {};
function printTex(k) { if (_prt[k]) return _prt[k]; return _prt[k] = canvasTex(256, 220, (g, w, h) => { g.clearRect(0, 0, w, h);
  if (k === 'dino') { g.fillStyle = '#2f8f3f'; g.fillRect(60, 80, 110, 60); g.fillRect(140, 40, 70, 55); g.fillRect(185, 85, 20, 12); g.fillRect(70, 140, 26, 50); g.fillRect(130, 140, 26, 50); g.beginPath(); g.moveTo(60, 85); g.lineTo(10, 150); g.lineTo(60, 135); g.fill(); g.fillRect(150, 100, 30, 10); g.fillStyle = '#fff'; g.fillRect(185, 52, 12, 12); g.fillStyle = '#111'; g.fillRect(190, 56, 6, 6); g.fillStyle = '#ffe14d'; for (const [x, y] of [[30, 30], [220, 170], [20, 200], [230, 20]]) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 7 : 16; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); } }
  else if (k[0] === '#') { g.fillStyle = '#ffffff'; g.font = '150px LG, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(k.slice(1), w / 2, h / 2 + 8); }
  else if (k === 'heart') { g.fillStyle = '#ff4d8d'; g.font = '150px LG, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('♥', w / 2, h / 2 + 8); }
}); }
export function makeChar(o) {
  const root = new THREE.Group(), body = new THREE.Group();
  root.add(body); body.position.y = 2;
  const skin = o.skin, shirt = o.shirt, pants = o.pants || '#2f3a56';
  const leg = (x) => { const p = new THREE.Group(); p.position.set(x, 2, 0); const m = box(.95, 1.75, .95, o.shorts ? skin : pants, .08); m.position.y = -.88; if (o.shorts) { const sh = box(1.0, .75, 1.0, o.shorts, .06); sh.position.y = -.36; p.add(sh); } const s = box(.98, .35, 1.05, o.shoes || '#f4f4f4', .08); s.position.set(0, -1.82, .04); p.add(m, s); if (o.boots) { const bt = box(1.12, 1.25, 1.15, o.boots, .1); bt.position.set(0, -1.4, .06); p.add(bt); const rim = box(1.2, .14, 1.22, '#e0b000', .04); rim.position.y = -.8; p.add(rim); } root.add(p); return p; };
  const legL = leg(.5), legR = leg(-.5);
  if (o.flapShoe) { const s0 = legL.children[1]; s0.scale.y = .6; s0.position.y = -1.74; const piv = new THREE.Group(); piv.position.set(0, -1.95, -.48); const sole = box(.98, .14, 1.05, o.soleColor || '#cfc6b8', .04); sole.position.set(0, 0, .52); piv.add(sole); legL.add(piv); legL.sole = piv; }
  const torso = box(2, 2, 1, shirt, .12); torso.position.y = 1; body.add(torso);
  if (o.shirtTrim) { const tr = box(2.02, .3, 1.02, o.shirtTrim, .05); tr.position.y = .15; body.add(tr); }
  if (o.stain) { const st = new THREE.Mesh(new THREE.PlaneGeometry(.7, .48), new THREE.MeshStandardMaterial({ map: stainTex(), transparent: true, roughness: .8 })); st.position.set(.45, .38, .506); body.add(st); }
  if (o.chain) { const ch = new THREE.Mesh(new THREE.TorusGeometry(.55, .07, 8, 24, Math.PI), new THREE.MeshStandardMaterial({ color: '#ffcc33', metalness: .8, roughness: .25 })); ch.rotation.z = Math.PI; ch.position.set(0, 1.9, .52); body.add(ch); const md = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .05, 18), ch.material); md.rotation.x = Math.PI / 2; md.position.set(0, 1.3, .54); body.add(md); }
  if (o.tie) { const ti = box(.3, 1.3, .06, o.tie, .03); ti.position.set(0, 1.25, .52); body.add(ti); const sh = box(.9, .5, .05, '#ffffff', .03); sh.position.set(0, 1.75, .51); body.add(sh); }
  if (o.apron) { const ap = box(1.4, 1.5, .1, o.apron, .04); ap.position.set(0, .9, .52); body.add(ap); }
  const arm = (x) => { const p = new THREE.Group(); p.position.set(x, 1.85, 0); const sl = box(.97, .85, .97, o.sleeve || shirt, .1); sl.position.y = -.35; const a = box(.9, 1.3, .9, skin, .1); a.position.y = -1.2; p.add(sl, a); body.add(p); p.hand = new THREE.Group(); p.hand.position.y = -1.85; p.add(p.hand); return p; };
  const armL = arm(1.5), armR = arm(-1.5);
  if (o.watch) { const w = box(.98, .26, .98, '#ffcc33', .05, { extra: { metalness: .8, roughness: .25 } }); w.position.y = -1.55; armL.add(w); const f = box(.4, .3, .1, '#fff6d0', .03); f.position.set(0, -1.55, .5); armL.add(f); }
  if (o.hood) { const hb = box(1.5, .7, .45, o.hood, .15); hb.position.set(0, 1.95, -.62); body.add(hb); for (const x of [-.25, .25]) { const s2 = box(.07, .55, .05, '#e8e8e8', .02); s2.position.set(x, 1.55, .53); body.add(s2); } const pk = box(1.2, .45, .06, o.hood, .05); pk.position.set(0, .45, .53); body.add(pk); }
  const neck = new THREE.Group(); neck.position.y = 2; body.add(neck);
  const head = box(1.25, 1.25, 1.25, skin, .16); head.position.y = .66; neck.add(head);
  const faceMat = new THREE.MeshStandardMaterial({ roughness: .55, map: faceTex(skin, { expr: 'smile' }) });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(.98, .98), faceMat); face.position.set(0, .66, .627); neck.add(face);
  const hair = new THREE.Group(); hair.position.y = .66; neck.add(hair);
  const hc = o.hair || '#3b2516', H = (w, h, d, x, y, z, rx = 0, rz = 0) => { const m = box(w, h, d, hc, .07); m.position.set(x, y, z); m.rotation.set(rx, 0, rz); hair.add(m); return m; };
  const st = o.hairStyle || 'short';
  if (st !== 'bald' && st !== 'cap') { H(1.36, .32, 1.36, 0, .64, -.02); H(1.36, .95, .24, 0, .2, -.6); H(1.36, .26, .2, 0, .5, .6); H(.2, .6, 1.2, .62, .35, -.05); H(.2, .6, 1.2, -.62, .35, -.05); }
  if (st === 'spiky') { for (let i = 0; i < 5; i++) H(.42, .42, .42, -.45 + i * .23, .86 + (i % 2) * .06, -.05 + (i % 3 - 1) * .2, .3 * (i % 2 ? 1 : -1), .35 * (i - 2) / 2); H(.5, .25, .3, .25, .45, .68, -.3, -.2); }
  if (st === 'long') { H(1.42, 2.1, .3, 0, -.45, -.64); H(.22, 1.7, .9, .7, -.25, -.15); H(.22, 1.7, .9, -.7, -.25, -.15); }
  if (st === 'bun') { const b = new THREE.Mesh(new THREE.SphereGeometry(.42, 16, 12), mat(hc)); b.position.set(0, .82, -.45); b.castShadow = true; hair.add(b); H(.2, .9, .9, .68, .15, -.15); H(.2, .9, .9, -.68, .15, -.15); }
  if (st === 'ponytail') { H(.5, 1.4, .4, 0, -.2, -.85, .25); }
  if (st === 'curly') { for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.32, 12, 10), mat(hc)); b.position.set(-.45 + (i % 3) * .45, .7 + (i % 2) * .08, -.45 + Math.floor(i / 3) * .42); b.castShadow = true; hair.add(b); } }
  if (st === 'cap') { H(1.36, .42, 1.36, 0, .62, -.02).material = mat(o.cap || '#d33'); const br = box(1.2, .08, .7, o.cap || '#d33', .03); br.position.set(0, .45, .85); hair.add(br); H(1.36, .7, .22, 0, .1, -.6); }
  if (st === 'braid') { H(1.36, .7, .3, 0, .05, -.64); if (o.hair2) { const sk = box(.3, .34, .22, o.hair2, .05); sk.position.set(.38, .5, .62); hair.add(sk); } for (let i = 0; i < 6; i++) { const b = box(.42 - i * .03, .42, .42 - i * .03, o.hair2 && i % 2 ? o.hair2 : hc, .12); b.position.set(0, -.5 - i * .38, -.78 - i * .02); b.rotation.y = i % 2 ? .35 : -.35; b.castShadow = true; hair.add(b); } const tie = box(.3, .16, .3, '#ff6b6b', .04); tie.position.set(0, -2.7, -.88); hair.add(tie); }
  if (o.goggles) { const g = new THREE.Group(); const band = box(1.42, .16, 1.42, '#3a3a3a', .05); band.position.set(0, 0, -.02); g.add(band); for (const s of [1, -1]) { const fr = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .18, 16), mat('#6b4a2a', { r: .5 })); fr.rotation.x = Math.PI / 2; fr.position.set(.27 * s, 0, .7); g.add(fr); const ln = new THREE.Mesh(new THREE.CylinderGeometry(.19, .19, .2, 16), new THREE.MeshStandardMaterial({ color: o.goggles, metalness: .3, roughness: .15, emissive: o.goggles, emissiveIntensity: .25 })); ln.rotation.x = Math.PI / 2; ln.position.set(.27 * s, 0, .72); g.add(ln); } g.position.y = .5; g.traverse(m => { if (m.isMesh) m.castShadow = true; }); hair.add(g); hair.goggles = g; }
  if (o.clownNose) { const n = new THREE.Mesh(new THREE.SphereGeometry(.16, 14, 10), mat('#ff2a2a', { r: .3 })); n.position.set(0, -.08, .7); hair.add(n); }
  if (o.partyHat) { const ph = new THREE.Mesh(new THREE.ConeGeometry(.42, 1.0, 16), mat(o.partyHat)); ph.position.set(.15, 1.25, 0); ph.rotation.z = -.15; hair.add(ph); const pp = new THREE.Mesh(new THREE.SphereGeometry(.13, 10, 8), mat('#ffffff')); pp.position.set(.23, 1.76, 0); hair.add(pp); }
  if (o.patches) { for (const [x, y, c] of [[.55, .55, '#6b7380'], [-.5, 1.4, '#9aa0a8']]) { const p = box(.45, .4, .05, c, .02); p.position.set(x, y, .51); body.add(p); } }
  if (o.headphones) { const hm = mat(o.headphones, { r: .4 }); const band = new THREE.Mesh(new THREE.TorusGeometry(.74, .07, 8, 20, Math.PI), hm); band.position.set(0, .2, -.05); hair.add(band); for (const s of [1, -1]) { const cup = box(.24, .55, .55, o.headphones, .08); cup.position.set(.8 * s, .02, -.05); hair.add(cup); } }
  if (o.tophat) { const hb = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, .08, 24), mat('#111')); hb.position.y = .72; hair.add(hb); const hc2 = new THREE.Mesh(new THREE.CylinderGeometry(.66, .66, 1.1, 24), mat('#111')); hc2.position.y = 1.3; hair.add(hc2); const rb = new THREE.Mesh(new THREE.CylinderGeometry(.68, .68, .2, 24), mat('#b3122e')); rb.position.y = .88; hair.add(rb); }
  if (o.beard) { const bm = o.beardColor || hc; const bd = box(1.3, .42, .3, bm, .1); bd.position.set(0, -.52, .56); hair.add(bd); for (const sx of [1, -1]) { const sb = box(.18, .7, .9, bm, .05); sb.position.set(.62 * sx, -.15, .2); hair.add(sb); } }
  if (o.dress) { const sk = box(2.3, 1.2, 1.35, o.dress, .12); sk.position.y = 1.6; root.add(sk); }
  if (o.mustache) { const mu = box(.62, .14, .06, '#1a1a1a', .03); mu.position.set(0, -.14, .66); hair.add(mu); }
  if (o.cape) { const cp = box(2.3, 3.6, .12, o.cape, .05); cp.position.set(0, .3, -.6); body.add(cp); }
  if (o.earrings) for (const s of [1, -1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), mat('#ffd34d', { r: .2 })); e.position.set(.66 * s, -.2, .05); hair.add(e); }
  let bpMesh = null; if (o.backpack) { const bp = box(1.6, 1.7, .7, o.backpack, .15); bp.position.set(0, 1.05, -.82); body.add(bp); bpMesh = bp; }
  if (o.monkey) { const mz = box(.8, .5, .3, o.muzzle || '#e2b98a', .14); mz.position.set(0, -.28, .66); hair.add(mz); for (const s2 of [1, -1]) { const e = box(.18, .5, .5, o.skin, .1); e.position.set(.74 * s2, .05, 0); hair.add(e); const ei = box(.06, .32, .32, o.muzzle || '#e2b98a', .05); ei.position.set(.84 * s2, .05, 0); hair.add(ei); }
    const tl = new THREE.Group(); tl.position.set(0, .3, -.5); body.add(tl); let px = 0, py = 0; for (let i = 0; i < 6; i++) { const sg = box(.22, .22, .5, o.shirt, .08); const a2 = -.3 + i * .32; py += Math.sin(a2) * .42; const z2 = -i * .4; sg.position.set(0, py, z2); sg.rotation.x = -a2; tl.add(sg); } }
  // ---- MAX story extras ----
  if (st === 'pigtails') { for (const sx of [1, -1]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.34, 12, 10), mat(hc)); b.position.set(.82 * sx, .25, -.2); b.castShadow = true; hair.add(b); const tt = box(.22, .9, .3, hc, .08); tt.position.set(.95 * sx, -.25, -.2); tt.rotation.z = .2 * sx; hair.add(tt); const tie = box(.28, .12, .28, '#ff4d8d', .03); tie.position.set(.86 * sx, .2, -.2); hair.add(tie); } }
  if (st === 'messy') { for (let i = 0; i < 7; i++) H(.36, .3, .36, -.5 + (i % 4) * .33, .8 + (i % 2) * .07, -.35 + Math.floor(i / 4) * .45, .4 * (i % 2 ? 1 : -1), .5 * ((i % 3) - 1)); H(.42, .22, .3, -.3, .5, .66, -.25, .3); H(.36, .2, .3, .25, .52, .66, -.2, -.25); }
  if (o.hoodUp) { const hm = mat(o.hoodUp); const hb = box(1.5, .3, 1.5, o.hoodUp, .12); hb.position.set(0, .72, -.05); hair.add(hb); const bk = box(1.5, 1.3, .3, o.hoodUp, .1); bk.position.set(0, .15, -.72); hair.add(bk); for (const sx of [1, -1]) { const sd = box(.18, 1.25, 1.35, o.hoodUp, .06); sd.position.set(.74 * sx, .1, -.05); hair.add(sd); } const rim = box(1.52, .14, .14, o.hoodUp, .04); rim.position.set(0, .7, .68); rim.material = mat(new THREE.Color(o.hoodUp).multiplyScalar(.8).getStyle()); hair.add(rim); }
  if (o.bandage) { const bd = box(.5, .22, .05, '#f0c08e', .04); bd.position.set(.18, .38, .64); bd.rotation.z = -.25; hair.add(bd); const bd2 = box(.2, .23, .055, '#dba070', .02); bd2.position.set(.18, .38, .645); bd2.rotation.z = -.25; hair.add(bd2); }
  if (o.bows) { for (const sx of [1, -1]) { const g = new THREE.Group(); for (const k of [1, -1]) { const w = new THREE.Mesh(new THREE.ConeGeometry(.2, .36, 4), mat('#ff5fa8')); w.rotation.z = k * Math.PI / 2; w.position.x = k * .17; g.add(w); } g.add(at(new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), mat('#ff2f8a')), 0, 0, 0)); g.position.set(.6 * sx, .62, .3); g.rotation.y = sx * .6; hair.add(g); } }
  if (o.tiara) { const tm = new THREE.MeshStandardMaterial({ color: '#ffd34d', metalness: .7, roughness: .25 }); const band = new THREE.Mesh(new THREE.TorusGeometry(.62, .05, 6, 24, Math.PI), tm); band.rotation.x = -Math.PI / 2; band.rotation.z = Math.PI; band.position.set(0, .82, 0); hair.add(band); for (let i = 0; i < 5; i++) { const a = Math.PI * (.15 + i * .175); const sp = new THREE.Mesh(new THREE.ConeGeometry(.08, .22 + (i === 2 ? .14 : 0), 4), tm); sp.position.set(Math.cos(a) * .62, .95 + (i === 2 ? .07 : 0), Math.sin(a) * .62 * .9); hair.add(sp); const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.06), new THREE.MeshStandardMaterial({ color: '#ff5fa8', emissive: '#ff5fa8', emissiveIntensity: .5 })); gem.position.set(Math.cos(a) * .64, .86, Math.sin(a) * .64 * .9); hair.add(gem); } }
  if (o.print) { const pr = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), new THREE.MeshStandardMaterial({ map: printTex(o.print), transparent: true, roughness: .8 })); pr.position.set(0, 1.0, .506); body.add(pr); }
  if (o.num) { for (const zz of [.506, -.506]) { const pr = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.0), new THREE.MeshStandardMaterial({ map: printTex('#' + o.num), transparent: true })); pr.position.set(0, 1.0, zz); if (zz < 0) pr.rotation.y = Math.PI; body.add(pr); } }
  if (o.band) { const cb = box(.99, .25, .99, o.band, .03); cb.position.y = -.25; armL.add(cb); }
  root.rotation.order = 'YXZ';
  let splat = null, leaves = null;
  if (o.splat) { splat = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.3), new THREE.MeshStandardMaterial({ map: splatTex(), transparent: true, roughness: .8 })); splat.position.set(0, 1.05, .507); splat.visible = false; body.add(splat); }
  if (o.leafy) { leaves = new THREE.Group(); for (let i = 0; i < 7; i++) { const l = box(.28, .08, .2, ['#3fae4f', '#62c35a', '#2f8f3f'][i % 3], .03); l.position.set(-.5 + (i % 4) * .33, .72 + (i % 2) * .12, -.4 + Math.floor(i / 4) * .6); l.rotation.set(i * .7, i, i * .4); leaves.add(l); } leaves.visible = false; hair.add(leaves); }
  const sc = o.scale || 1; root.scale.setScalar(sc);
  const c = { root, body, torso, neck, head, face, faceMat, armL, armR, legL, legR, hair, o, skin, props: {}, home: { x: 0, z: 0, ry: 0 } };
  c.setExtras = (a = {}) => {
    if (hair.goggles) hair.goggles.position.set(0, a.gogglesDown ? .02 : .5, a.gogglesDown ? .06 : 0);
    if (hair.goggles) hair.goggles.visible = !a.gogglesOff;
    if (splat) splat.visible = !!a.juice; if (leaves) leaves.visible = !!a.leaves; if (bpMesh) bpMesh.visible = !a.noBag;
    for (const sd of ['L', 'R']) { const arm = sd === 'L' ? armL : armR; if (a.cuff && a.cuff.includes(sd)) { if (!arm.cuff) { const r = new THREE.Mesh(new THREE.TorusGeometry(.56, .1, 8, 20), new THREE.MeshStandardMaterial({ color: '#ffc93c', metalness: .85, roughness: .22 })); r.rotation.x = Math.PI / 2; r.position.y = -1.5; arm.add(r); const ck = box(.32, .22, .1, '#1b1b1b', .03); ck.position.set(0, -1.5, .55); arm.add(ck); const dg = box(.24, .12, .02, '#ff3b3b', .01, { extra: { emissive: '#ff2020', emissiveIntensity: 1.2 } }); dg.position.set(0, -1.5, .61); arm.add(dg); arm.cuff = [r, ck, dg]; } arm.cuff.forEach(m => m.visible = true); } else if (arm.cuff) arm.cuff.forEach(m => m.visible = false); }
    if (a.canHead || c._can) {
      if (!c._can) { const g = new THREE.Group(); const cy = new THREE.Mesh(new THREE.CylinderGeometry(1.0, .85, 2.4, 22, 1, true), new THREE.MeshStandardMaterial({ color: '#7a8794', metalness: .4, roughness: .45, side: THREE.DoubleSide })); g.add(cy); const bt = new THREE.Mesh(new THREE.CircleGeometry(.85, 22), cy.material); bt.rotation.x = -Math.PI / 2; bt.position.y = 1.2; g.add(bt); const rim = new THREE.Mesh(new THREE.TorusGeometry(.98, .06, 6, 24), mat('#5b6670')); rim.rotation.x = Math.PI / 2; rim.position.y = -1.2; g.add(rim); for (let i = 0; i < 6; i++) { const rb = box(.08, 2.2, .08, '#66727e', .02); const a = i / 6 * Math.PI * 2; rb.position.set(Math.cos(a) * .95, 0, Math.sin(a) * .95); g.add(rb); } g.position.y = .55; neck.add(g); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); c._can = g; }
      c._can.visible = !!a.canHead;
    }
    if (a.jacketHead || c._jk) {
      if (!c._jk) { const g = new THREE.Group(); g.add(at(box(2.4, .2, 1.9, '#5b6b8c', .08), 0, 0, 0)); g.add(at(box(.9, .9, .2, '#5b6b8c', .06), 1.4, -.4, .5)); g.add(at(box(.9, .9, .2, '#5b6b8c', .06), -1.4, -.4, .5)); g.position.set(0, 1.75, .05); g.rotation.z = .12; neck.add(g); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); c._jk = g; }
      c._jk.visible = !!a.jacketHead;
    }
    if (a.hoodie || c._hood) {
      if (!c._hood) c._hood = { torso: torso.material, sl: [armL.children[0].material, armR.children[0].material], ar: [armL.children[1].material, armR.children[1].material], hm: mat(a.hoodie || '#5b6b8c'), box: (() => { const g = new THREE.Group(); const hb = box(1.5, .7, .45, a.hoodie || '#5b6b8c', .15); hb.position.set(0, 1.95, -.62); g.add(hb); for (const x of [-.25, .25]) { const st = box(.07, .55, .05, '#e8e8e8', .02); st.position.set(x, 1.55, .53); g.add(st); } const pk = box(1.2, .45, .06, a.hoodie || '#5b6b8c', .05); pk.position.set(0, .45, .53); g.add(pk); body.add(g); return g; })() };
      const H = c._hood, on = !!a.hoodie, cut = !!a.hoodCut;
      torso.material = on ? H.hm : H.torso; H.box.visible = on;
      armR.children[0].material = on ? H.hm : H.sl[1]; armR.children[1].material = on ? H.hm : H.ar[1];
      armL.children[0].material = on ? (cut ? H.ar[0] : H.hm) : H.sl[0]; armL.children[1].material = on ? (cut ? H.ar[0] : H.hm) : H.ar[0];
    }
    if (o.flapShoe) { const sh = legL.children[1], m = a.foot || 'normal';
      if (!c._shoeMats) c._shoeMats = { normal: sh.material, sock: mat('#ecebe6'), tape: new THREE.MeshStandardMaterial({ color: '#c9cfd6', metalness: .7, roughness: .3 }) };
      sh.material = c._shoeMats[m]; legL.sole.visible = m === 'normal';
      if (m === 'tape') { sh.scale.set(1.18, 1.0, 1.15); sh.position.y = -1.7; } else if (m === 'sock') { sh.scale.set(.92, .5, .92); sh.position.y = -1.76; } else { sh.scale.set(1, .6, 1); sh.position.y = -1.74; } }
  };
  c.setFace = f => { const tx = faceTex(skin, { expr: f.expr || 'smile', blink: !!f.blink, talk: f.talk ? Math.round(f.talk * 3) / 3 : 0, look: f.look ? f.look.map(v => Math.round(v * 2) / 2) : undefined, glasses: o.glasses, shades: o.shades, blush: f.blush, red: f.red, pud: f.pud }); if (faceMat.map !== tx) { faceMat.map = tx; faceMat.needsUpdate = true; } };
  c.setStone = (k) => {
    if (!c._stone) { const parts = []; const cls = m => { let p = m; while (p && p !== root) { if (p === legL || p === legR) return .15; if (p === armL || p === armR) return .7; if (p === neck) return .9; p = p.parent; } return .45; };
      root.traverse(m => { if (m.isMesh && m !== face) parts.push([m, m.material, cls(m)]); });
      const sm = new THREE.MeshStandardMaterial({ color: '#a7a59f', roughness: .95, map: STONE_TEX() });
      c._stone = { parts, sm, fm: new THREE.MeshStandardMaterial({ color: '#d8d6d0', roughness: .9 }), last: -1 }; }
    const S2 = c._stone; { const src = faceMat.map; if (!src.userData) src.userData = {}; if (!src.userData.gray && src.image) { const cv = document.createElement('canvas'); cv.width = src.image.width; cv.height = src.image.height; const g = cv.getContext('2d'); g.filter = 'grayscale(1) brightness(1.05) contrast(1.15)'; g.drawImage(src.image, 0, 0); g.filter = 'none'; g.globalCompositeOperation = 'multiply'; g.globalAlpha = .55; const st = STONE_TEX().image; g.drawImage(st, 0, 0, cv.width, cv.height); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = src.colorSpace; src.userData.gray = tx; } S2.fm.map = src.userData.gray || src; }
    if (k === S2.last && k !== 1 && k !== 0) return; S2.last = k;
    for (const [m, orig, th] of S2.parts) m.material = k >= th ? S2.sm : orig;
    face.material = k >= .9 ? S2.fm : faceMat; S2.fm.needsUpdate = true;
  };
  c.headTop = (v = new THREE.Vector3()) => { c.root.updateMatrixWorld(true); return head.localToWorld(v.set(0, .62, 0)); };
  c.headPos = (v = new THREE.Vector3()) => { c.root.updateMatrixWorld(true); return head.localToWorld(v.set(0, 0, 0)); };
  return c;
}

export function resetPose(c) {
  for (const p of [c.body, c.neck, c.armL, c.armR, c.legL, c.legR]) p.rotation.set(0, 0, 0);
  c.body.position.set(0, 2, 0); c.neck.position.y = 2; c.root.rotation.set(0, 0, 0);
  for (const k in c.props) c.props[k].visible = false;
}

// pose library: lt = seconds since pose began, t = global time, k = progress helper
export function pose(c, name, lt, t, P = {}) {
  const s = Math.sin, ph = t * 1.7 + (c.o.seed || 0);
  const breathe = () => { c.body.position.y = 2 + s(ph * 2) * .02; c.armL.rotation.z = .06 + s(ph) * .03; c.armR.rotation.z = -.06 - s(ph) * .03; };
  if (name.startsWith('s_')) { pose(c, name.slice(2), lt, t, P); c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; return; }
  switch (name) {
    case 'idle': breathe(); c.neck.rotation.y = s(ph * .6) * .06; break;
    case 'wobble': { breathe(); c.legL.rotation.z = s(t * 17) * .22; c.legR.rotation.z = -s(t * 19) * .22; c.legL.rotation.x = s(t * 13) * .25; c.legR.rotation.x = -s(t * 15) * .25; c.body.rotation.z = s(t * 9) * .08; c.body.position.y = 2 - Math.abs(s(t * 11)) * .15; c.armL.rotation.z = .9 + s(t * 11) * .25; c.armR.rotation.z = -.9 - s(t * 12) * .25; break; }
    case 'kickBack': { c.legR.rotation.x = .95; c.legL.rotation.x = -.1; c.armL.rotation.set(-.5, 0, .7); c.armR.rotation.set(.4, 0, -.6); c.body.rotation.x = -.12; break; }
    case 'kickSide': { const k = ease(clamp(lt / .22)); c.legR.rotation.x = .95 - 1.9 * k; c.legR.rotation.y = -.9 * k; c.legR.rotation.z = -.35 * k; c.armL.rotation.set(-.5, 0, .7); c.armR.rotation.set(.4, 0, -.6); c.body.rotation.x = -.12 - .1 * k; break; }
    case 'kick': { const k = ease(clamp(lt / .22)); c.legR.rotation.x = .9 - 2.0 * k; c.armL.rotation.set(-.6 * k, 0, .5); c.armR.rotation.set(.5, 0, -.5); c.body.rotation.x = -.15 * k; break; }
    case 'dive': { const k = ease(clamp(lt / .35)); c.root.rotation.z = -(Math.PI / 2) * k * (P.dir ?? 1); c.armL.rotation.set(0, 0, 2.8); c.armR.rotation.set(0, 0, -2.8); c.root.position.y = (c.root.position.y || 0) + Math.sin(Math.PI * clamp(lt / .5)) * 1.0 * c.root.scale.y + .5 * k * c.root.scale.y; break; }
    case 'hurt': { c.legL.rotation.x = -1.5; c.legR.rotation.x = -1.1; c.root.position.y = (c.root.position.y || 0) - 1.75 * c.root.scale.y; c.body.rotation.x = .5; c.armL.rotation.set(-1.0, 0, -.2); c.armR.rotation.set(-1.0, 0, .2); c.neck.rotation.x = -.35 + s(t * 7) * .06; c.body.position.y = 2 + s(t * 9) * .05; break; }
    case 'sitChin': { c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.body.rotation.x = .34; c.armL.rotation.set(-1.7, 0, -.3); c.armR.rotation.set(-1.7, 0, .3); c.neck.rotation.x = -.12; break; }
    case 'whisper': { breathe(); c.body.rotation.x = .25; c.armR.rotation.set(-2.3, 0, .9); c.neck.rotation.z = .12; break; }
    case 'sitWhisper': { c.legL.rotation.x = -1.5; c.legR.rotation.x = -1.5; c.root.position.y = (c.root.position.y || 0) - 1.75 * c.root.scale.y; c.body.rotation.x = .2; c.armR.rotation.set(-2.3, 0, .9); c.armL.rotation.x = -.8; c.neck.rotation.z = .12; break; }
    case 'pat': { breathe(); c.body.rotation.x = .3; c.neck.rotation.x = .35; c.armR.rotation.set(-1.5 + s(t * 8) * .12, 0, .3); break; }
    case 'holdHand': { breathe(); c.armL.rotation.set(-.25, 0, .25 * (P.side ?? 1)); break; }
    case 'coverFace': { breathe(); c.armL.rotation.set(-2.55, 0, -.6); c.armR.rotation.set(-2.55, 0, .6); c.neck.rotation.x = .18; c.body.rotation.x = .08; break; }
    case 'reachUp': { breathe(); c.armR.rotation.set(-2.9, 0, .2); c.armL.rotation.set(-.3, 0, .1); c.neck.rotation.x = -.35; break; }
    case 'walk': case 'run': {
      const f = name === 'run' ? 11 : 6.5, a = name === 'run' ? .95 : .55, w = s(t * f);
      c.legL.rotation.x = w * a; c.legR.rotation.x = -w * a; c.armL.rotation.x = -w * a * .9; c.armR.rotation.x = w * a * .9;
      c.body.position.y = 2 + Math.abs(s(t * f)) * (name === 'run' ? .22 : .08); if (name === 'run') c.body.rotation.x = .18; break;
    }
    case 'talk': breathe(); c.armR.rotation.x = -.5 - s(t * 5) * .25; c.armR.rotation.z = -.25; c.neck.rotation.z = s(t * 3) * .06; break;
    case 'lean': { const k = P.k ?? 1; breathe(); c.body.rotation.x = .26 * k; c.neck.rotation.x = .12 * k; c.armL.rotation.x = -.3 * k; c.armR.rotation.x = -.3 * k; break; }
    case 'smug': breathe(); c.armL.rotation.x = -.9; c.armL.rotation.z = -.9; c.armR.rotation.x = -.9; c.armR.rotation.z = .9; c.neck.rotation.z = .1; break; // arms crossed-ish
    case 'cross': breathe(); c.armL.rotation.set(-1.25, 0, -1.0); c.armR.rotation.set(-1.25, 0, 1.0); c.body.position.y = 2; break;
    case 'nervous': breathe(); c.armR.rotation.set(-2.3, 0, -.8); c.neck.rotation.z = -.12; break; // scratching head
    case 'sad': c.neck.rotation.x = .3; c.armL.rotation.z = .03; c.armR.rotation.z = -.03; c.body.rotation.x = .05; break;
    case 'shrug': breathe(); c.armL.rotation.set(-.4, 0, .8); c.armR.rotation.set(-.4, 0, -.8); c.neck.rotation.z = .12; break;
    case 'lookUp': breathe(); c.neck.rotation.x = -.42; break;
    case 'headshake': breathe(); c.neck.rotation.y = s(t * 14) * .35; c.armR.rotation.set(-.6, 0, -.3); c.armL.rotation.set(-.6, 0, .3); break;
    case 'point': breathe(); c.armR.rotation.x = -1.55; break;
    case 'wave': breathe(); c.armR.rotation.set(0, 0, -2.6 + s(t * 9) * .35); break;
    case 'sleep': c.root.rotation.x = -Math.PI / 2; c.neck.rotation.x = 0; break;
    case 'sitUp': { const k = ease(P.k ?? 1); c.root.rotation.x = -Math.PI / 2; c.body.rotation.x = Math.PI / 2 * k; c.legL.rotation.x = 0; c.armL.rotation.x = -.3 * k; c.armR.rotation.x = -.3 * k; c.neck.rotation.x = (P.up ?? 0) * -.45 * k; if (P.scratch) { c.armR.rotation.set(-2.3, 0, -.8); c.neck.rotation.z = -.12; } break; }
    case 'eat': { breathe(); c.armL.rotation.set(-1.25, 0, -.35); const sp = (s(t * 9) + 1) / 2; c.armR.rotation.set(-1.0 - sp * 1.2, 0, .45); c.neck.rotation.x = .1 - sp * .08; break; }
    case 'grabFace': { const k = ease(P.k ?? 1); c.armL.rotation.set(-1.45 * k, 0, -.35 * k); c.armR.rotation.set(-1.45 * k, 0, .35 * k); c.body.rotation.x = .3 * (P.lean ?? 0); c.neck.rotation.x = .35 * (P.lean ?? 0); break; }
    case 'scream': { c.armL.rotation.set(0, 0, 2.7); c.armR.rotation.set(0, 0, -2.7); c.body.rotation.x = -.12; c.body.position.y = 2 + Math.abs(s(t * 13)) * .5; c.legL.rotation.x = .3; c.legR.rotation.x = -.2; c.neck.rotation.x = -.15; break; }
    case 'startled': c.body.rotation.x = -.12; c.armL.rotation.set(-.6, 0, .9); c.armR.rotation.set(-.6, 0, -.9); break;
    case 'grabAir': { const w = (s(lt * 7) + 1) / 2; c.armR.rotation.set(-2.9 + w * .2, 0, -.2 + w * .75); c.armL.rotation.z = .1; c.neck.rotation.x = -.35; c.body.position.y = 2 + Math.max(0, s(lt * 7)) * .3; break; }
    case 'pull': { const w = s(lt * 9); c.armR.rotation.set(-2.95, 0, .12); c.armL.rotation.set(-2.95, 0, -.12); c.body.rotation.x = -.25 - w * .1; c.neck.rotation.x = -.3; c.legL.rotation.x = .35; c.legR.rotation.x = -.35; break; }
    case 'bite': { const w = Math.max(0, s(lt * 10)); c.body.rotation.x = -.18; c.neck.rotation.x = -.75 - w * .2; c.body.position.y = 2 + w * .55; c.armL.rotation.set(0, 0, .5); c.armR.rotation.set(0, 0, -.5); break; }
    case 'reach': { const k = ease(P.k ?? 1); c.armR.rotation.x = -1.3 * k; c.body.rotation.x = .2 * k; break; }
    case 'cut': { const w = s(lt * 8); c.armR.rotation.set(-2.7 + w * .3, 0, .2 + w * .35); c.armL.rotation.set(-.4, 0, .3); c.neck.rotation.x = -.35; c.body.position.y = 2 + Math.max(0, w) * .2; break; }
    case 'flail': { const w = s(lt * 11); c.armR.rotation.set(-2.6 + w * .6, 0, .3 + w * .6); c.armL.rotation.set(-1.8 - w * .5, 0, -.5); c.body.position.y = 2 + Math.abs(w) * .45; c.legL.rotation.x = w * .4; c.legR.rotation.x = -w * .4; c.neck.rotation.x = -.3; break; }
    case 'straps': { const w = s(t * 6.5), a = .45; c.legL.rotation.x = w * a; c.legR.rotation.x = -w * a; c.body.position.y = 2 + Math.abs(w) * .06; c.armL.rotation.set(-.55, 0, -.35); c.armR.rotation.set(-.55, 0, .35); c.neck.rotation.x = .28; break; }
    case 'strapsStand': breathe(); c.armL.rotation.set(-.55, 0, -.35); c.armR.rotation.set(-.55, 0, .35); c.neck.rotation.x = .28; break;
    case 'laugh': { const b = Math.abs(s(t * 12)); c.body.rotation.x = -.15 + b * .1; c.body.position.y = 2 + b * .12; c.armL.rotation.set(-.9, 0, -.6); c.armR.rotation.set(-1.5, 0, .1); c.neck.rotation.x = -.2; break; }
    case 'laughHold': { const b = Math.abs(s(t * 12)); c.body.rotation.x = .25 + b * .08; c.body.position.y = 2 + b * .1; c.armL.rotation.set(-.8, 0, -.7); c.armR.rotation.set(-.8, 0, .7); break; }
    case 'sit': c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.x = -.9; breathe(); break;
    case 'sitKick': { c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25 + Math.max(0, s(t * 10)) * .5; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.set(-1.6, 0, .2); c.armR.rotation.x = -.6; c.body.rotation.x = -.15; c.neck.rotation.x = -.1; break; }
    case 'sitLaugh': { const b = Math.abs(s(t * 12)); c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y + b * .08; c.armR.rotation.set(-1.5, 0, .1); c.armL.rotation.set(-.9, 0, -.5); c.body.rotation.x = -.18; break; }
    case 'stepBack': breathe(); c.body.rotation.x = -.15; c.armL.rotation.set(-.7, 0, .3); c.armR.rotation.set(-.7, 0, -.3); c.neck.rotation.x = -.05; break;
    case 'openDoor': { const k = ease(P.k ?? 1); c.armR.rotation.x = -1.4 * k; c.armL.rotation.set(-.2, 0, .2); c.body.rotation.x = .15 * k; break; }
    case 'glass': breathe(); c.armL.rotation.set(-2.3, 0, -.25); c.armR.rotation.set(-2.3, 0, .25); c.body.rotation.x = .12; break;
    case 'feetUp': { c.legL.rotation.x = -1.75; c.legR.rotation.x = -1.65; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.body.rotation.x = -.35; c.armL.rotation.set(-2.6, 0, -.4); c.armR.rotation.set(-2.6, 0, .4); c.neck.rotation.x = .1; break; }
    case 'sitPoint': { const b = Math.abs(s(t * 12)); c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y + b * .06; c.armR.rotation.set(-1.45, 0, -.15); c.armL.rotation.set(-.9, 0, -.5); c.body.rotation.x = -.15; break; }
    case 'sitTalk': c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.set(-1.0 - s(t * 5) * .3, 0, -.2); break;
    case 'sitSad': c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.8; c.armR.rotation.x = -.8; c.neck.rotation.x = .35; c.body.rotation.x = .1; break;
    case 'sitBump': { const k = Math.max(0, s(t * 10)) ; c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.8; c.armR.rotation.x = -.8; c.body.rotation.x = .12 * k; c.neck.rotation.x = .3 + .1 * k; break; }
    case 'tray': { const w = s(t * 6.5) * (P.walk ?? 0); c.legL.rotation.x = w * .55; c.legR.rotation.x = -w * .55; c.body.position.y = 2 + Math.abs(w) * .07; c.armL.rotation.set(-1.35, 0, -.25); c.armR.rotation.set(-1.35, 0, .25); break; }
    case 'thumbs': breathe(); c.armR.rotation.set(-1.5, 0, -.3); c.armL.rotation.set(0, 0, .15); break;
    case 'present': breathe(); c.armL.rotation.set(-1.0, 0, .6); c.body.rotation.x = .2; break;
    case 'cool': breathe(); c.armL.rotation.set(-1.25, 0, -1.0); c.armR.rotation.set(-1.25, 0, 1.0); c.neck.rotation.z = .1; c.body.rotation.x = -.05; break;
    case 'sitHold': c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.set(-.9, 0, 0); c.armR.rotation.set(-1.35, 0, .15); c.neck.rotation.x = .1; break;
    case 'sitGive': { const k = ease(P.k ?? 1); c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.set(-.9 - .65 * k, 0, .15); c.body.rotation.x = .15 * k; break; }
    case 'sitFold': { const w = s(t * 2.6); c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.set(-1.1, 0, -.28 - w * .1); c.armR.rotation.set(-1.1, 0, .28 + w * .1); c.neck.rotation.x = .38; c.body.rotation.x = .12; break; }
    case 'sitBite': { const w = (s(lt * 7) + 1) / 2; c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.set(-1.6 - w * .9, 0, .55); c.neck.rotation.x = .05 - w * .08; break; }
    case 'sitEat2': { const w = s(lt * 8); c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armR.rotation.set(-1.4 - Math.max(0, w) * .9, 0, .5); c.armL.rotation.set(-1.4 - Math.max(0, -w) * .9, 0, -.5); break; }
    case 'knife': { const d = P.down ?? 0; breathe(); c.armR.rotation.set(-1.6 + .4 * d, 0, .38); c.armL.rotation.set(-1.0, 0, -.35); c.neck.rotation.x = .3; break; }
    case 'squeeze': { breathe(); c.armR.rotation.set(-1.25 + s(t * 18) * .05, 0, .38); c.armL.rotation.set(-.5, 0, 0); c.neck.rotation.x = .25; break; }
    case 'swipe': { const k = ease(seg(lt, 0, .25)); breathe(); c.armL.rotation.set(-1.45, 0, .9 * (1 - k) + .1); c.body.rotation.y = .3 * (1 - k); break; }
    case 'ride': { const w = s(t * 9) * (P.ped ?? 1); c.legL.rotation.x = -.75 + w * .35; c.legR.rotation.x = -.75 - w * .35; c.armL.rotation.set(-1.05, 0, -.22); c.armR.rotation.set(-1.05, 0, .22); c.body.rotation.x = .22; c.body.position.y = 2 + Math.abs(w) * .03; break; }
    case 'rideDrag': { const j = s(t * 40) * .03; c.legL.rotation.x = -.42 + j; c.legR.rotation.x = -.42 - j; c.armL.rotation.set(-1.2, 0, -.22); c.armR.rotation.set(-1.2, 0, .22); c.body.rotation.x = -.18; c.neck.rotation.x = -.05; c.body.position.y = 2 + j; break; }
    case 'rideWobble': { const a = .14 * Math.exp(-lt * 2.2); c.legL.rotation.x = -.3; c.legR.rotation.x = -.1; c.armL.rotation.set(-1.2, 0, -.22); c.armR.rotation.set(-1.2, 0, .22); c.body.rotation.x = -.12; c.root.rotation.z = s(lt * 15) * a; break; }
    case 'clap': { const w = Math.abs(s(t * 14)); breathe(); c.armL.rotation.set(-1.3, 0, -.2 - w * .35); c.armR.rotation.set(-1.3, 0, .2 + w * .35); break; }
    case 'sitClap': { const w = Math.abs(s(t * 14)); c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.set(-1.3, 0, -.2 - w * .35); c.armR.rotation.set(-1.3, 0, .2 + w * .35); break; }
    case 'paper': breathe(); c.armL.rotation.set(-1.25, 0, -.32); c.armR.rotation.set(-1.25, 0, .32); c.neck.rotation.x = .18; break;
    case 'propose': { breathe(); c.legL.rotation.x = -1.4; c.legR.rotation.x = .2; c.root.position.y = (c.root.position.y || 0) - .85 * c.root.scale.y; c.body.rotation.x = .1; c.armR.rotation.set(-1.35, 0, -.1); c.armL.rotation.set(-.25, 0, .1); c.neck.rotation.x = -.1; break; }
    case 'overShoulder': { breathe(); c.armR.rotation.set(-2.75, 0, -.25); c.armL.rotation.set(-.5, 0, .1); c.neck.rotation.x = .1; break; }
    case 'kneel': { const w = s(t * 6); c.legL.rotation.x = -1.4; c.legR.rotation.x = .2; c.root.position.y = (c.root.position.y || 0) - .85 * c.root.scale.y; c.body.rotation.x = .45; c.neck.rotation.x = .2; c.armR.rotation.set(-1.2 + w * .35, 0, .3 + w * .3); c.armL.rotation.set(-1.2 - w * .35, 0, -.3 + w * .3); break; }
    case 'umbrella': breathe(); c.armR.rotation.set(-2.2, 0, .25); break;
    case 'umbrellaLaugh': { const b = Math.abs(s(t * 12)); c.armR.rotation.set(-2.2, 0, .25); c.armL.rotation.set(-.9, 0, -.5); c.body.rotation.x = -.15 + b * .1; c.body.position.y = 2 + b * .1; break; }
    case 'phoneEar': { breathe(); c.armR.rotation.set(-2.45, 0, .55); c.armL.rotation.set(-.2, 0, .15); c.neck.rotation.z = -.12; break; }
    case 'phoneEarTalk': { const w = s(t * 6); breathe(); c.armR.rotation.set(-2.45, 0, .55); c.armL.rotation.set(-1.0 + w * .35, 0, -.3 + w * .2); c.neck.rotation.z = -.12 + w * .05; c.body.rotation.y = w * .08; break; }
    case 'phone': breathe(); c.armR.rotation.set(-1.95, 0, .35); c.armL.rotation.set(-.4, 0, 0); c.neck.rotation.x = -.05; break;
    case 'tear': { const k = ease(P.k ?? 1); breathe(); c.armR.rotation.set(-2.5 + k * 1.6, 0, .1); c.body.rotation.x = .05; break; }
    case 'scrub': { const w = s(t * 10); breathe(); c.armL.rotation.set(-1.2 + w * .15, 0, -.35 - w * .1); c.armR.rotation.set(-1.2 - w * .15, 0, .35 + w * .1); c.neck.rotation.x = .4; c.body.rotation.x = .15; break; }
    case 'push': { const w = s(t * 6.5) * (P.walk ?? 1); c.legL.rotation.x = w * .55; c.legR.rotation.x = -w * .55; c.armL.rotation.set(-1.35, 0, 0); c.armR.rotation.set(-1.35, 0, 0); c.body.rotation.x = .3; break; }
    case 'sitGround': { c.legL.rotation.x = -1.5; c.legR.rotation.x = -1.5; c.root.position.y = (c.root.position.y || 0) - 1.75 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.x = -.9; breathe(); c.armL.rotation.x = -.9; c.armR.rotation.x = -.9; break; }
    case 'sitGroundEat': { const w = (s(lt * 6) + 1) / 2; c.legL.rotation.x = -1.5; c.legR.rotation.x = -1.5; c.root.position.y = (c.root.position.y || 0) - 1.75 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.set(-1.6 - w * .9, 0, .55); break; }
    case 'sitGroundGive': { const k = ease(P.k ?? 1); c.legL.rotation.x = -1.5; c.legR.rotation.x = -1.5; c.root.position.y = (c.root.position.y || 0) - 1.75 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.set(-.9 - .6 * k, 0, .15); break; }
    case 'sitGroundLaugh': { const b = Math.abs(s(t * 12)); c.legL.rotation.x = -1.5; c.legR.rotation.x = -1.5; c.root.position.y = (c.root.position.y || 0) - 1.75 * c.root.scale.y + b * .08; c.armL.rotation.set(-.8, 0, -.7); c.armR.rotation.set(-.8, 0, .7); c.body.rotation.x = .2 + b * .08; break; }
    case 'sitWrite': { const w = s(t * 9); c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.set(-1.1, 0, -.4); c.armR.rotation.set(-1.0 + w * .06, 0, .45 + w * .05); c.neck.rotation.x = .3; break; }
    case 'stand': breathe(); c.armL.rotation.set(-.5, 0, 0); c.armR.rotation.set(-1.2, 0, 0); break;
    case 'give': { const k = ease(P.k ?? 1); breathe(); c.armR.rotation.set(-1.45 * k, 0, 0); c.body.rotation.x = .1 * k; break; }
    case 'squirt': { const k = ease(P.k ?? 1); breathe(); c.armR.rotation.set(-1.7 * k, 0, .4); c.armL.rotation.set(-.4, 0, 0); c.body.rotation.x = .2 * k; break; }
    case 'dance': { const w = s(t * 8); c.body.position.y = 2 + Math.abs(w) * .25; c.armL.rotation.set(0, 0, 2.4 + w * .4); c.armR.rotation.set(0, 0, -2.4 + w * .4); c.legL.rotation.x = w * .3; c.legR.rotation.x = -w * .3; break; }
    case 'sitLookDown': c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.6; c.armR.rotation.x = -.6; c.neck.rotation.x = .5; break;
    case 'lookDown': breathe(); c.neck.rotation.x = .5; c.armL.rotation.set(-.3, 0, -.15); c.armR.rotation.set(-.3, 0, .15); break;
    case 'nod': breathe(); c.neck.rotation.x = .12 + Math.max(0, s(lt * 8)) * .3; break;
    case 'dump': { const w = s(t * 9) * .12; breathe(); c.armL.rotation.set(-2.2 + w, 0, -.3); c.armR.rotation.set(-2.2 - w, 0, .3); c.neck.rotation.x = .15; break; }
    case 'yell': { breathe(); c.armR.rotation.set(-1.7 + s(t * 14) * .08, 0, 0); c.armL.rotation.set(-.3, 0, .5); c.body.rotation.x = -.1; c.neck.rotation.x = -.1; break; }
    case 'sitFork': c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.set(-1.9, 0, .25); break;
    case 'sitEatFork': { const w = (s(t * 7) + 1) / 2; c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.set(-1.2 - w * .9, 0, .25); c.neck.rotation.x = .12 - w * .1; break; }
    case 'sitNod': c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.x = -.9; c.neck.rotation.x = .1 + Math.max(0, s(lt * 8)) * .28; break;
    case 'sitThink': c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.set(-2.4, 0, .9); c.neck.rotation.z = .1; break;
    case 'sitPresent': { const k = ease(P.k ?? 1); c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.set(-.9 - .6 * k, 0, 0); break; }
    case 'sitCover': { const k = ease(P.k ?? 1); c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.set(-.9 - 1.4 * k, 0, -.42 * k); c.armR.rotation.set(-.9 - 1.4 * k, 0, .42 * k); c.neck.rotation.x = .15 * k; break; }
    case 'raiseL': breathe(); c.armL.rotation.set(-2.9, 0, -.15); break;
    case 'sitGroundRaise': c.legL.rotation.x = -1.5; c.legR.rotation.x = -1.5; c.root.position.y = (c.root.position.y || 0) - 1.75 * c.root.scale.y; c.armR.rotation.x = -.6; c.armL.rotation.set(-2.6, 0, -.6); break;
    case 'kissLean': { const k = ease(P.k ?? 1); c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.x = -.9; c.body.rotation.z = -.32 * k * (P.dir ?? 1); c.body.rotation.x = .1 * k; c.neck.rotation.y = .5 * k * (P.dir ?? 1); break; }
    case 'sitSleep': c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.7; c.armR.rotation.x = -.7; c.neck.rotation.z = .22; c.neck.rotation.x = .1; break;
    case 'magic': { const w = s(t * 3); breathe(); c.armR.rotation.set(-2.2 + w * .15, 0, -.5); c.armL.rotation.set(-1.0, 0, .9); c.body.rotation.x = -.05; break; }
    case 'books': { const w = s(t * 6.5) * (P.walk ?? 0); c.legL.rotation.x = w * .55; c.legR.rotation.x = -w * .55; c.armL.rotation.set(-1.4, 0, -.15); c.armR.rotation.set(-1.4, 0, .15); c.body.position.y = 2 + Math.abs(w) * .07; break; }
    case 'saw': { const w = s(t * 30) * .03; breathe(); c.armR.rotation.set(-1.25 + w, 0, .3); c.armL.rotation.set(-1.25 - w, 0, -.3); c.body.rotation.x = .25; c.neck.rotation.x = .3; break; }
    case 'chained': breathe(); c.armL.rotation.set(-.55, 0, .15); c.armR.rotation.set(-.55, 0, -.15); break;
    case 'faceDown': c.root.rotation.x = Math.PI / 2; c.neck.rotation.x = -.5; c.armL.rotation.set(-2.7, 0, -.3); c.armR.rotation.set(-2.7, 0, .3); c.legL.rotation.x = .15; c.legR.rotation.x = -.1; break;
    case 'lieRaiseL': c.root.rotation.x = -Math.PI / 2; c.neck.rotation.x = 0; c.armL.rotation.set(-1.55, 0, 0); c.armR.rotation.set(-.1, 0, 0); break;
    case 'lieHangR': c.root.rotation.x = -Math.PI / 2; c.neck.rotation.y = -.25; c.armR.rotation.set(1.0, 0, -1.2); c.armL.rotation.set(-.1, 0, 0); break;
    case 'pullL': { const w = s(lt * 9); c.armR.rotation.set(-1.0, 0, -.5); c.armL.rotation.set(-1.2, 0, .9 + w * .1); c.body.rotation.z = .2; c.neck.rotation.y = -.4; break; }
    case 'armBack': breathe(); c.armR.rotation.set(.75, 0, -.12); c.armL.rotation.set(-.3, 0, .1); c.neck.rotation.x = -.05; break;
    case 'struggle': { const w = s(lt * 11); c.armR.rotation.set(-1.15 + w * .12, 0, .95); c.armL.rotation.set(-.7 - w * .25, 0, .35); c.body.rotation.z = w * .08; c.neck.rotation.x = .3; c.body.position.y = 2 + Math.abs(w) * .08; break; }
    case 'snip': { const w = s(lt * 16); c.armR.rotation.set(-.75, 0, -.1); c.armL.rotation.set(-1.3 + w * .05, 0, -.75); c.neck.rotation.x = .3; c.neck.rotation.y = .25; break; }
    case 'holdUp': breathe(); c.armL.rotation.set(-.9, 0, 1.5); c.armR.rotation.set(-.55, 0, -.15); c.neck.rotation.x = -.05; break;
    case 'boardL': { const w = (P.w ?? 0) ? s(lt * 7) * .12 : 0; c.armL.rotation.set(-2.05 + w, 0, .32 + w * .6); c.armR.rotation.set(-.2, 0, -.1); c.neck.rotation.x = -.12; break; }
    case 'boardR': { const w = (P.w ?? 0) ? s(lt * 7) * .12 : 0; c.armR.rotation.set(-2.05 + w, 0, -.32 - w * .6); c.armL.rotation.set(-.2, 0, .1); c.neck.rotation.x = -.12; break; }
    case 'sitFeed': { const k = (s(lt * (P.sp ?? 4)) + 1) / 2; c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armR.rotation.set(-1.25 - k * .45, 0, .75); c.armL.rotation.set(-.9, 0, .15); c.neck.rotation.y = .35; c.body.rotation.y = .12; break; }
    case 'sitAway': { c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.set(-.9, 0, -.3); c.neck.rotation.y = P.turn ?? .95; c.neck.rotation.x = -.06; break; }
    case 'sitChained': { c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.set(-.9, 0, .1); c.armR.rotation.set(-.9, 0, -.1); breathe(); c.root.position.y -= 0; break; }
    case 'glare': breathe(); c.armL.rotation.set(-1.25, 0, -1.0); c.armR.rotation.set(-1.25, 0, 1.0); c.neck.rotation.x = .12; c.body.rotation.x = .06; break;
    case 'sitLaughHide': { const b = s(t * 22) * .05; c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.body.position.y = 2 + Math.abs(b); c.body.rotation.x = .22 + b; c.armL.rotation.set(-2.55, 0, -.5); c.armR.rotation.set(-.9, 0, .2); c.neck.rotation.x = .25; c.neck.rotation.y = P.turn ?? 0; break; }
    case 'armsOpen': { const k = ease(P.k ?? 1); c.armL.rotation.set(-.25 * k, 0, 1.45 * k); c.armR.rotation.set(-.25 * k, 0, -1.45 * k); c.body.position.y = 2; break; }
    case 'reach2': { const k = ease(P.k ?? 1), w = s(t * 6) * .05; c.armL.rotation.set(-1.45 * k + w, 0, -.15 * k); c.armR.rotation.set(-1.45 * k - w, 0, .15 * k); c.body.rotation.x = .12 * k; break; }
    case 'hug': c.armL.rotation.set(-1.3, 0, -.75); c.armR.rotation.set(-1.3, 0, .75); c.body.rotation.x = .1; break;
    case 'sitArmBack': { const k = ease(P.k ?? 1); c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.set(-1.1, 0, -.4); c.armR.rotation.set(1.9 * k, 0, -.2 * k); c.body.rotation.y = -.15 * k; c.neck.rotation.x = .35; break; }
    case 'sitReach': { const k = ease(P.k ?? 1), w = s(lt * 10) * .06; c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armR.rotation.set(-1.5 * k + w, 0, (1.4 + w) * k); c.armL.rotation.set(-.9, 0, .1); c.body.rotation.z = -.28 * k; c.body.rotation.y = .3 * k; c.neck.rotation.y = .3 * k; break; }
    case 'lieSide': c.root.rotation.z = -Math.PI / 2; c.armL.rotation.set(-.6, 0, 0); c.armR.rotation.set(-.4, 0, 0); c.legL.rotation.x = -.35; c.legR.rotation.x = -.25; c.neck.rotation.x = .1; break;
    case 'salute': breathe(); c.armR.rotation.set(-2.85, 0, -.25); c.armL.rotation.set(0, 0, .1); c.body.rotation.x = -.05; break;
    case 'trumpet': { breathe(); const w = s(t * 8) * .05; c.armR.rotation.set(-1.75 + w, 0, .55); c.armL.rotation.set(-1.6 - w, 0, -.45); c.neck.rotation.x = -.05; c.body.rotation.x = -.04; break; }
    case 'rubEyes': { breathe(); const w = s(t * 18) * .08; c.armR.rotation.set(-2.5 + w, 0, .55); c.armL.rotation.set(-2.5 - w, 0, -.55); c.neck.rotation.x = .1; break; }
    case 'hold1': breathe(); c.armR.rotation.set(-1.15, 0, .15); c.armL.rotation.set(-.2, 0, .1); break;
    case 'throwBall': { const k = Math.min(1, lt / .32); c.armR.rotation.set(2.5 - 4.2 * k, 0, .1); c.armL.rotation.set(-.6, 0, .2); c.body.rotation.y = .4 - .7 * k; c.body.rotation.x = .2 * k; break; }
    case 'laughCover': { const b = Math.abs(s(t * 11)); c.body.position.y = 2 + b * .06; c.body.rotation.x = .08 + b * .04; c.armR.rotation.set(-2.25, 0, .55); c.armL.rotation.set(-.5, 0, -.2); break; }
    case 'whistle': breathe(); c.armR.rotation.set(-2.4, 0, .45); c.armL.rotation.set(0, 0, -.3); break;
    case 'walkCarry': { const w = s(t * 6.5); c.legL.rotation.x = w * .55; c.legR.rotation.x = -w * .55; c.body.position.y = 2 + Math.abs(w) * .08; c.armR.rotation.set(-1.4, 0, .25); c.armL.rotation.set(-1.4, 0, -.25); break; }
    case 'carry': breathe(); c.armR.rotation.set(-1.4, 0, .25); c.armL.rotation.set(-1.4, 0, -.25); break;
    case 'shh': breathe(); c.armR.rotation.set(-2.2, 0, .5); c.neck.rotation.x = .08; break;
    case 'cheer': { const b = Math.abs(Math.sin(t * 9)); c.armL.rotation.set(0, 0, 2.6 + b * .2); c.armR.rotation.set(0, 0, -2.6 - b * .2); c.body.position.y = 2 + b * .25; break; }
    case 'shakeHand': breathe(); c.armR.rotation.set(-.55 + s(t * 41) * .07, 0, -.15 + s(t * 37) * .06); c.armL.rotation.set(-.3, 0, .1); c.neck.rotation.x = .55; break;
    case 'needPee': { const w = s(t * 15); c.legL.rotation.set(0, 0, -.12); c.legR.rotation.set(0, 0, .12); c.body.position.y = 2 + Math.abs(w) * .1; c.armL.rotation.set(-.4, 0, -.3); c.armR.rotation.set(-.6, 0, .4); c.body.rotation.x = .12; c.body.rotation.z = w * .05; break; }
    case 'blindWalk': { const w = s(t * 6.5) * (P.walk ?? 1); c.legL.rotation.x = w * .45; c.legR.rotation.x = -w * .45; c.body.position.y = 2 + Math.abs(w) * .06; c.armL.rotation.set(-1.45, 0, -.1); c.armR.rotation.set(-1.45 + w * .1, 0, .1); break; }
    case 'umbrellaWalk': { const w = s(t * 6.5) * (P.walk ?? 0); c.legL.rotation.x = w * .45; c.legR.rotation.x = -w * .45; c.body.position.y = 2 + Math.abs(w) * .06; c.armL.rotation.set(-2.7, 0, .55); c.armR.rotation.set(-2.6, 0, .2); c.neck.rotation.y = .3; break; }
    case 'mic': breathe(); c.armR.rotation.set(-1.5, 0, .55); c.armL.rotation.set(-.3, 0, -.1); c.body.rotation.x = .12; break;
    case 'runMic': { const w = s(t * 11); c.legL.rotation.x = w * .9; c.legR.rotation.x = -w * .9; c.body.position.y = 2 + Math.abs(w) * .18; c.armR.rotation.set(-1.5, 0, .55); c.armL.rotation.x = w * .8; c.body.rotation.x = .18; break; }
    case 'tvcam': breathe(); c.armR.rotation.set(-2.5, 0, .3); c.armL.rotation.set(-1.3, 0, -.3); break;
    case 'stumble': c.body.rotation.x = .45; c.armL.rotation.set(-1.4, 0, -.4); c.armR.rotation.set(-2.2, 0, .8); c.legL.rotation.x = -.5; c.legR.rotation.x = .4; break;
    case 'thinkHand': breathe(); c.armR.rotation.set(-2.4, 0, .9); c.neck.rotation.z = .1; break;
    case 'climb': { const w = s(t * 7) * (P.go ?? 1); c.armL.rotation.set(-2.7 + w * .35, 0, -.15); c.armR.rotation.set(-2.7 - w * .35, 0, .15); c.legL.rotation.x = -.9 + w * .5; c.legR.rotation.x = -.9 - w * .5; c.neck.rotation.x = -.3; break; }
    case 'spinStick': { const w = s(t * 26); c.legL.rotation.x = -1.5; c.legR.rotation.x = -1.5; c.root.position.y = (c.root.position.y || 0) - 1.75 * c.root.scale.y; c.body.rotation.x = .3; c.neck.rotation.x = .3; c.armL.rotation.set(-1.0 + w * .12, 0, -.45 + w * .2); c.armR.rotation.set(-1.0 - w * .12, 0, .45 + w * .2); break; }
    case 'runHold': { const w = s(t * 11), sd = P.side ?? 1; c.legL.rotation.x = w * .95; c.legR.rotation.x = -w * .95; c.body.position.y = 2 + Math.abs(w) * .22; c.body.rotation.x = .18; if (sd > 0) { c.armL.rotation.set(.35, 0, .35); c.armR.rotation.x = w * .9; } else { c.armR.rotation.set(.35, 0, -.35); c.armL.rotation.x = -w * .9; } break; }
    case 'lieShiver': { const j = s(t * 38) * .04; c.root.rotation.z = -Math.PI / 2 * (P.dir ?? 1); c.armL.rotation.set(-1.1, 0, j); c.armR.rotation.set(-1.1, 0, -j); c.legL.rotation.x = -.8; c.legR.rotation.x = -.7; c.neck.rotation.x = .1 + j; c.body.position.x = j; break; }
    case 'sitShiver': { const j = s(t * 38) * .05; c.legL.rotation.x = -1.5; c.legR.rotation.x = -1.5; c.root.position.y = (c.root.position.y || 0) - 1.75 * c.root.scale.y; c.armL.rotation.set(-1.2, 0, -.55 + j); c.armR.rotation.set(-1.2, 0, .55 - j); c.body.rotation.z = j; c.neck.rotation.x = .2; break; }
    case 'sitWrap': { const w = s(t * 5); c.legL.rotation.x = -1.5; c.legR.rotation.x = -1.5; c.root.position.y = (c.root.position.y || 0) - 1.75 * c.root.scale.y; c.body.rotation.x = .25; c.neck.rotation.x = .35; c.armL.rotation.set(-1.25 + w * .2, 0, -.3 - w * .15); c.armR.rotation.set(-1.25 - w * .2, 0, .3 + w * .15); break; }
    case 'sitHands': { c.legL.rotation.x = -1.5; c.legR.rotation.x = -1.5; c.root.position.y = (c.root.position.y || 0) - 1.75 * c.root.scale.y; c.armL.rotation.set(-1.3, 0, -.35); c.armR.rotation.set(-1.3, 0, .35); c.neck.rotation.x = .3; break; }
    case 'hunchCarry': { const w = s(t * 6.5) * (P.walk ?? 1); c.legL.rotation.x = w * .5; c.legR.rotation.x = -w * .5; c.body.position.y = 2 + Math.abs(w) * .07; c.body.rotation.x = .38; c.neck.rotation.x = -.1; c.armL.rotation.set(-1.1, 0, -.45); c.armR.rotation.set(-1.1, 0, .45); break; }
    case 'slipFall': { const k = ease(clamp(lt / .4)); c.body.rotation.x = -.5 * k; c.legR.rotation.x = -1.3 * k; c.legL.rotation.x = .3 * k; c.armL.rotation.set(-.4, 0, 1.6 * k); c.armR.rotation.set(-2.4 * k, 0, -.3); c.neck.rotation.x = -.3 * k; break; }
    case 'grabWrist': { breathe(); c.body.rotation.x = .35; c.armR.rotation.set(-1.75, 0, .2); c.armL.rotation.set(-1.2, 0, -.5); c.legR.rotation.x = -.5; c.legL.rotation.x = .25; break; }
    case 'earGround': { c.root.rotation.x = Math.PI / 2; c.neck.rotation.y = 1.45; c.armL.rotation.set(-2.7, 0, -.3); c.armR.rotation.set(-.4, 0, .25); c.legL.rotation.x = .15; c.legR.rotation.x = -.1; break; }
    case 'drink': { breathe(); c.armL.rotation.set(-2.35, 0, -.45); c.armR.rotation.set(-2.35, 0, .45); c.neck.rotation.x = -.45; break; }
    case 'sitDrink': { c.legL.rotation.x = -1.5; c.legR.rotation.x = -1.5; c.root.position.y = (c.root.position.y || 0) - 1.75 * c.root.scale.y; c.armL.rotation.set(-2.35, 0, -.45); c.armR.rotation.set(-2.35, 0, .45); c.neck.rotation.x = -.45; break; }
    case 'scratch': { const w = s(t * 12); breathe(); c.body.rotation.x = .35; c.neck.rotation.x = .3; c.armR.rotation.set(-.9 + w * .2, 0, .25); c.armL.rotation.set(-.2, 0, 0); break; }
    case 'holdUpCam': { breathe(); c.armR.rotation.set(-2.0, 0, .45); c.armL.rotation.set(0, 0, 2.6 + s(t * 10) * .2); c.neck.rotation.x = -.1; c.body.position.y = 2 + Math.abs(s(t * 10)) * .1; break; }
    case 'lookWindow': c.legL.rotation.x = -1.25; c.legR.rotation.x = -1.25; c.root.position.y = (c.root.position.y || 0) - .9 * c.root.scale.y; c.armL.rotation.x = -.9; c.armR.rotation.x = -.9; c.neck.rotation.y = .9; c.neck.rotation.x = -.05; break;
    default: breathe();
  }
  if (c.legL.sole) c.legL.sole.rotation.x = (name === 'straps' || name === 'walk') ? Math.max(0, -s(t * 6.5 + .6)) * 1.0 : (P.flap ? Math.max(0, s(t * 9)) * .5 : 0);
}

// ---------------- props ----------------
export function makeBowl() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(.55, .32, .42, 24, 1, true), new THREE.MeshStandardMaterial({ color: '#f2f6ff', roughness: .3, side: THREE.DoubleSide })); b.castShadow = true;
  const bot = new THREE.Mesh(new THREE.CircleGeometry(.32, 20), mat('#f2f6ff')); bot.rotation.x = -Math.PI / 2; bot.position.y = -.2;
  const milk = new THREE.Mesh(new THREE.CircleGeometry(.5, 24), mat('#fffaf0', { r: .2 })); milk.rotation.x = -Math.PI / 2; milk.position.y = .12;
  g.add(b, bot, milk);
  for (let i = 0; i < 14; i++) { const c = new THREE.Mesh(new THREE.TorusGeometry(.07, .035, 6, 10), mat(['#e9a93b', '#d9842a', '#f0c14d'][i % 3])); const a = i * 2.4, r = .12 + (i % 4) * .09; c.position.set(Math.cos(a) * r, .15, Math.sin(a) * r); c.rotation.x = Math.PI / 2 + (i % 3) * .3; g.add(c); }
  return g;
}
export function makeSpoon() { const g = new THREE.Group(); const h = box(.08, .9, .05, '#c9ced6', .02, { r: .25 }); h.position.y = .2; const sc = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), mat('#c9ced6', { r: .25 })); sc.scale.set(1, .4, 1.4); sc.position.y = .65; g.add(h, sc); return g; }
export function makeScissors() {
  const g = new THREE.Group(), A = new THREE.Group(), B = new THREE.Group();
  for (const [p, s] of [[A, 1], [B, -1]]) { const bl = box(.1, .9, .04, '#d7dde6', .02, { r: .2 }); bl.position.y = .5; const ring = new THREE.Mesh(new THREE.TorusGeometry(.17, .06, 8, 16), mat(s > 0 ? '#ff4b6e' : '#ff4b6e')); ring.position.set(.12 * s, -.12, 0); p.add(bl, ring); g.add(p); }
  g.A = A; g.B = B; g.setOpen = k => { A.rotation.z = .35 * k; B.rotation.z = -.35 * k; };
  return g;
}
export function makeTray(food = true) { const g = new THREE.Group(); g.add(at(box(1.6, .1, 1.1, '#e8ecf2', .03), 0, 0, 0)); if (food) { g.add(at(box(.5, .25, .4, '#e8b04a', .08), -.4, .15, .1)); const ap = new THREE.Mesh(new THREE.SphereGeometry(.18, 12, 10), mat('#e23b3b')); ap.position.set(.45, .2, -.2); g.add(ap); g.add(at(box(.25, .45, .25, '#ffffff', .05), .45, .27, .25)); g.add(at(box(.5, .12, .35, '#7cc76b', .05), -.1, .1, -.3)); } return g; }
export function makePurse(color = '#8e3b5c') { const g = new THREE.Group(); const b = box(.9, .7, .35, color, .1); b.position.y = -.55; const h = new THREE.Mesh(new THREE.TorusGeometry(.3, .05, 6, 16, Math.PI), mat('#4a2a1a')); h.position.y = -.2; g.add(b, h); return g; }

// ---------------- the red thread ----------------
const threadCore = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff1f3d') });
const threadGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff3355'), transparent: true, opacity: .32, blending: THREE.AdditiveBlending, depthWrite: false });
const threadHalo = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff5566'), transparent: true, opacity: .12, blending: THREE.AdditiveBlending, depthWrite: false });
export class Thread {
  constructor(scene) {
    this.g = new THREE.Group(); scene.add(this.g);
    this.core = new THREE.Mesh(new THREE.BufferGeometry(), threadCore.clone());
    this.glow = new THREE.Mesh(new THREE.BufferGeometry(), threadGlow.clone());
    this.halo = new THREE.Mesh(new THREE.BufferGeometry(), threadHalo.clone());
    this.knots = [0, 1].map(() => { const k = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), threadCore); this.g.add(k); return k; });
    this.g.add(this.core, this.glow, this.halo);
  }
  hide() { this.g.visible = false; }
  set(points, o = {}) {
    this.g.visible = true;
    const prog = clamp(o.prog ?? 1), r = o.r ?? .05, t = o.t || 0;
    if (prog < .01) { this.g.visible = false; return; }
    const full = new THREE.CatmullRomCurve3(points, false, 'centripetal');
    const n = 90, pts = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n * prog, p = full.getPoint(u);
      if (o.wobble) { const w = Math.sin(u * 30 - t * 18) * o.wobble * Math.sin(u * Math.PI); p.x += w * .5; p.y += w; }
      pts.push(p);
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const segs = Math.max(8, Math.round(140 * prog));
    const pulse = 1 + (o.pulse ? Math.sin(t * o.pulse * Math.PI * 2) * .35 : 0);
    for (const [m, rad] of [[this.core, r], [this.glow, r * 2.6 * pulse], [this.halo, r * 6 * pulse]]) { m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(curve, segs, rad, 8, false); }
    this.glow.material.opacity = .32 * (o.glow ?? 1) * pulse * (o.alpha ?? 1);
    this.halo.material.opacity = .12 * (o.glow ?? 1) * pulse * (o.alpha ?? 1);
    this.core.material.opacity = o.alpha ?? 1; this.core.material.transparent = (o.alpha ?? 1) < 1;
    this.knots[0].position.copy(pts[0]); this.knots[0].scale.setScalar(r * 2.2);
    this.knots[1].position.copy(pts[pts.length - 1]); this.knots[1].scale.setScalar(prog > .98 ? r * 2.2 : r * 1.3);
    this.knots[1].visible = o.endKnot !== false;
  }
}
// arc between two points rising by h
export function arcPts(a, b, h = 1.2, n = 5) {
  const out = [];
  for (let i = 0; i <= n; i++) { const u = i / n; const p = a.clone().lerp(b, u); p.y += Math.sin(u * Math.PI) * h + (u < .5 ? 0 : 0); out.push(p); }
  out[0] = a.clone(); out[n] = b.clone();
  // lift from heads first
  if (n >= 4) { out[1].y += h * .25; out[n - 1].y += h * .25; }
  return out;
}

// ---------------- Part 3 props ----------------
export function makeSandwich(w = .55, d = .75) {
  const g = new THREE.Group();
  g.add(at(box(w, .13, d, '#f0c27a', .04), 0, .065, 0));
  g.add(at(box(w * 1.04, .08, d * 1.02, '#f08ca0', .03), 0, .17, 0));
  const m = at(box(w * 1.02, .07, d * 1.0, '#ffd21f', .03), 0, .245, 0); g.add(m);
  for (const [x, z, h] of [[.2, .5, .22], [-.15, .5, .16], [.5, -.1, .2], [-.5, .2, .25], [.05, -.5, .18]]) g.add(at(box(.09, h, .09, '#ffd21f', .04), x * w, .25 - h / 2, z * d));
  g.add(at(box(w, .15, d, '#e8b464', .05), 0, .355, 0));
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}
export function makeBag() { const g = new THREE.Group(); g.add(at(box(.75, .95, .48, '#b8925e', .03), 0, .475, 0)); g.add(at(box(.76, .12, .49, '#a47f4e', .02), 0, .93, 0)); return g; }
export function makeBread() { const g = new THREE.Group(); g.add(at(box(.6, .32, .38, '#d99a4e', .14), 0, .16, 0)); g.add(at(box(.5, .06, .3, '#b87a36', .03), 0, .33, 0)); return g; }
export function makeKnife() { const g = new THREE.Group(); g.add(at(box(.13, .38, .13, '#3a2a20', .04), 0, -.1, 0)); g.add(at(box(.04, .7, .24, '#dfe5ec', .015, { extra: { metalness: .6 } }), 0, -.62, .04)); return g; }
export function makeBottle() { const g = new THREE.Group(); g.add(at(box(.38, .8, .38, '#ffd21f', .12), 0, 0, 0)); const n = new THREE.Mesh(new THREE.ConeGeometry(.14, .35, 10), mat('#e2a800')); n.position.y = .57; g.add(n); g.add(at(box(.3, .2, .02, '#d63a2a', .02), 0, .05, .2)); return g; }
export function makeCan(color = '#4f8f5a') {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(.66, .56, 1.7, 20), mat(color)); b.position.y = .85; b.castShadow = true;
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(.72, .72, .14, 20), mat('#3d6e46')); lid.position.y = 1.75; lid.castShadow = true;
  g.add(b, lid, at(box(.3, .1, .1, '#2c4f33', .03), 0, 1.86, 0));
  for (const y of [.5, 1.2]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.63, .03, 6, 24), mat('#3d6e46')); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); }
  return g;
}
export function makeBike(color = '#5d8fb5', o = {}) {
  const g = new THREE.Group(), R = .82;
  const wheel = (z) => { const w = new THREE.Group(); w.position.set(0, R, z); const tire = new THREE.Mesh(new THREE.TorusGeometry(R, .1, 8, 28), mat('#1d1d1d')); tire.rotation.y = Math.PI / 2; w.add(tire); for (let i = 0; i < 4; i++) { const sp = box(.03, R * 2, .03, '#c9ced6', 0); sp.rotation.x = i * Math.PI / 4; w.add(sp); } w.add(at(box(.18, .18, .18, '#888', .04), 0, 0, 0)); g.add(w); return w; };
  g.wheels = [wheel(-1.3), wheel(1.3)];
  const tube = (y1, z1, y2, z2, th = .14, c = color) => { const len = Math.hypot(y2 - y1, z2 - z1); const m = box(th, len, th, c, .04); m.position.set(0, (y1 + y2) / 2, (z1 + z2) / 2); m.rotation.x = Math.atan2(z2 - z1, y2 - y1) * -1 + 0; m.rotation.x = -Math.atan2(z2 - z1, y2 - y1); g.add(m); return m; };
  // frame: seat post, top tube, down tube, chain stays, fork
  tube(R, -.15, 2.25, -.45); tube(2.05, -.4, 2.15, 1.05); tube(R, -.15, 2.1, 1.05); tube(R, -.15, R, -1.3, .1); tube(2.05, -.42, R, -1.3, .1);
  tube(R, 1.3, 2.6, 1.0, .12, '#9aa3ad');
  g.add(at(box(.5, .16, .75, '#2b2b2b', .07), 0, 2.32, -.5));
  g.add(at(box(1.6, .1, .1, '#9aa3ad', .04), 0, 2.65, 1.0)); for (const x of [-.75, .75]) g.add(at(box(.16, .14, .3, '#222', .05), x, 2.65, .95));
  g.add(at(box(.08, .5, .5, '#3a3a3a', .04), .2, R, -.15));
  if (o.rust) for (const [y, z] of [[1.5, .45], [1.9, .3], [1.3, -.3], [2.1, .7]]) g.add(at(box(.17, .18, .2, '#8a4f24', .05), 0, y, z));
  if (o.basket) { g.add(at(box(.9, .6, .7, '#c89a5a', .05), 0, 2.45, 1.65)); g.add(at(box(.75, .05, .55, '#7a5a2a', .02), 0, 2.76, 1.65)); }
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}

// ---------------- Part 4-6 props ----------------
const jarLabel = () => canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#fffbe8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c0392b'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#c0392b'; g.font = '54px LG, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NEW BIKE', w / 2, h / 2 + 4); });
export function makeJar(fill = .5) {
  const g = new THREE.Group();
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, 1.4, 24, 1, true), new THREE.MeshStandardMaterial({ color: '#cfeaff', transparent: true, opacity: .35, roughness: .1, side: THREE.DoubleSide, depthWrite: false }));
  glass.position.y = .7; g.add(glass);
  const coins = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 1, 20), new THREE.MeshStandardMaterial({ color: '#f2c230', metalness: .6, roughness: .35 }));
  coins.scale.y = 1.25 * fill; coins.position.y = .02 + coins.scale.y / 2; g.add(coins); g.coins = coins;
  g.setFill = f => { coins.scale.y = Math.max(.02, 1.25 * f); coins.position.y = .02 + coins.scale.y / 2; };
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(.58, .58, .16, 24), mat('#c0392b')); lid.position.y = 1.46; g.add(lid);
  g.add(at(box(.2, .06, .05, '#7a1f16', .01), 0, 1.55, 0));
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(.9, .45), new THREE.MeshStandardMaterial({ map: jarLabel() })); lab.position.set(0, .75, .56); g.add(lab);
  return g;
}
export function makeNapkin() { return at(box(.7, .04, .7, '#ffffff', .01), 0, 0, 0); }
export function makeUmbrella(color = '#ff4d6d') {
  const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(1.6, .8, 8), mat(color)); c.position.y = 2.1; c.castShadow = true;
  g.add(c, at(box(.08, 2.1, .08, '#333', .02), 0, 1.05, 0)); return g;
}
export function makePhone() { const g = new THREE.Group(); g.add(at(box(.42, .75, .07, '#1b1b1b', .05), 0, 0, 0)); g.add(at(box(.36, .64, .02, '#5ab0ff', .01), 0, 0, .04)); return g; }
export function makeTape() { const t = new THREE.Mesh(new THREE.TorusGeometry(.25, .1, 10, 20), new THREE.MeshStandardMaterial({ color: '#c9cfd6', metalness: .7, roughness: .3 })); t.castShadow = true; return t; }
export function makeCard(color = '#ffcc33') { return box(.6, .8, .03, new THREE.MeshStandardMaterial({ color, metalness: .7, roughness: .25 }), .02); }
export function makePaper() { return box(.7, .95, .02, '#ffffff', .01); }
export function makeNotebook() { return box(.6, .8, .1, '#6b4a2a', .02); }
export function makeJuice() { const g = new THREE.Group(); g.add(at(box(.45, .7, .3, '#7b2fa8', .04), 0, 0, 0)); g.add(at(box(.04, .35, .04, '#ffffff', .01), .1, .5, 0)); g.add(at(box(.36, .3, .01, '#d7b4ff', .01), 0, 0, .16)); return g; }
export function makeCake() { const g = new THREE.Group(); const c1 = new THREE.Mesh(new THREE.CylinderGeometry(.8, .8, .6, 24), mat('#fff0f5')); c1.position.y = .3; const c2 = new THREE.Mesh(new THREE.CylinderGeometry(.82, .82, .1, 24), mat('#ff7aa2')); c2.position.y = .62; g.add(c1, c2); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; g.add(at(box(.07, .3, .07, ['#5ab0ff', '#ffd34d', '#7dff8a'][i % 3], .02), Math.cos(a) * .45, .82, Math.sin(a) * .45)); g.add(at(box(.06, .1, .06, '#ffb020', .02, { extra: { emissive: '#ffa000', emissiveIntensity: 1 } }), Math.cos(a) * .45, 1.02, Math.sin(a) * .45)); } g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }

export function makeWatch() { const g = new THREE.Group(); const gold = new THREE.MeshStandardMaterial({ color: '#ffc93c', metalness: .85, roughness: .2 }); const band = new THREE.Mesh(new THREE.TorusGeometry(.28, .07, 8, 20), gold); g.add(band); const face = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .1, 20), gold); face.rotation.x = Math.PI / 2; face.position.set(0, .3, .02); g.add(face); const gl = new THREE.Mesh(new THREE.CircleGeometry(.15, 20), mat('#fffbe8', { r: .1 })); gl.position.set(0, .3, .08); g.add(gl); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
const napTex = (() => { let t; return () => t || (t = canvasTex(64, 64, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f6fe0'; g.fillRect(0, 26, w, 12); })); })();
export function makeStripeNap() { return box(.42, .1, .42, new THREE.MeshStandardMaterial({ map: napTex(), roughness: .8 }), .02); }
export function makeNapPile(n = 14, spread = 1.1) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const m = makeStripeNap(); const a = i * 2.39, r = spread * Math.sqrt(i / n); m.position.set(Math.cos(a) * r, (i % 3) * .1, Math.sin(a) * r); m.rotation.y = i * .9; g.add(m); } return g; }
export function makeNapStack(n = 8) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const m = makeStripeNap(); m.position.y = i * .1; m.rotation.y = (i % 3 - 1) * .08; g.add(m); } return g; }
export function makePlate(big = 1) { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(.62, .5, .08, 24), mat('#ffffff', { r: .3 })); p.castShadow = true; p.receiveShadow = true; g.add(p); const sp = new THREE.Mesh(new THREE.SphereGeometry(.42, 16, 10), mat('#f2c45a')); sp.scale.set(1, .42, 1); sp.position.y = .1; g.add(sp); g.spag = sp; for (let i = 0; i < 6; i++) { const n = new THREE.Mesh(new THREE.TorusGeometry(.18 + (i % 3) * .07, .025, 5, 14), mat('#e8b84a')); n.rotation.x = Math.PI / 2 + (i % 2) * .3; n.position.set((i % 3 - 1) * .1, .18 + (i % 2) * .03, ((i >> 1) % 2 - .5) * .12); g.add(n); } const sauce = new THREE.Mesh(new THREE.SphereGeometry(.24, 14, 10), mat('#c8321e')); sauce.scale.set(1, .5, 1); sauce.position.y = .25; g.add(sauce); for (const [x, z] of [[-.12, .1], [.14, -.05], [0, -.16]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), mat('#7a3a22')); b.position.set(x, .32, z); g.add(b); } return g; }
export function makeFork() { const g = new THREE.Group(); g.add(at(box(.07, .6, .05, '#c9ced6', .02, { r: .25 }), 0, -.1, 0)); for (const x of [-.06, 0, .06]) g.add(at(box(.025, .22, .03, '#c9ced6', .01), x, .3, 0)); const s = new THREE.Mesh(new THREE.TorusGeometry(.06, .03, 6, 10), mat('#f2c45a')); s.position.set(0, .32, 0); g.add(s); return g; }

export function makeChainLinks(n = 16) { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: '#ffc93c', metalness: .85, roughness: .22 }); g.links = []; for (let i = 0; i < n; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.17, .055, 8, 14), m); l.castShadow = true; g.add(l); g.links.push(l); }
  const A = new THREE.Vector3(), B = new THREE.Vector3(), M = new THREE.Vector3(), P = new THREE.Vector3(), Q = new THREE.Vector3();
  g.update = (a, b, sag = .5) => { A.copy(a); B.copy(b); M.copy(A).lerp(B, .5); M.y -= sag; for (let i = 0; i < n; i++) { const u = (i + .5) / n, v = 1 - u; P.set(v * v * A.x + 2 * u * v * M.x + u * u * B.x, v * v * A.y + 2 * u * v * M.y + u * u * B.y, v * v * A.z + 2 * u * v * M.z + u * u * B.z); const l = g.links[i]; l.position.copy(P); const u2 = Math.min(1, u + .02), v2 = 1 - u2; Q.set(v2 * v2 * A.x + 2 * u2 * v2 * M.x + u2 * u2 * B.x, v2 * v2 * A.y + 2 * u2 * v2 * M.y + u2 * u2 * B.y, v2 * v2 * A.z + 2 * u2 * v2 * M.z + u2 * u2 * B.z); l.lookAt(Q); l.rotateY(Math.PI / 2); if (i % 2) l.rotateX(Math.PI / 2); } };
  return g; }
export function makeRabbit() { const g = new THREE.Group(); const w = '#fbfbfb'; g.add(at(box(.9, .75, 1.2, w, .3), 0, .4, 0)); g.add(at(box(.7, .65, .65, w, .25), 0, .9, .5)); for (const x of [-.17, .17]) { const e = box(.16, .7, .1, w, .06); e.position.set(x, 1.5, .4); e.rotation.z = x * .6; g.add(e); const ei = box(.08, .5, .02, '#ffb3c6', .02); ei.position.set(x, 1.5, .46); ei.rotation.z = x * .6; g.add(ei); const ey = box(.1, .12, .02, '#1b1b1b', .02); ey.position.set(x * 1.3, 1.0, .83); g.add(ey); } g.add(at(box(.12, .08, .04, '#ff8fab', .02), 0, .86, .84)); g.add(at(box(.3, .3, .3, w, .14), 0, .45, -.65)); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
export function makeTopHat() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, .08, 24), mat('#151515')); g.add(b); const c = new THREE.Mesh(new THREE.CylinderGeometry(.68, .68, 1.1, 24, 1, true), new THREE.MeshStandardMaterial({ color: '#151515', side: THREE.DoubleSide })); c.position.y = .55; g.add(c); const bd = new THREE.Mesh(new THREE.CylinderGeometry(.69, .69, .2, 24, 1, true), mat('#b3122e')); bd.position.y = .2; g.add(bd); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
export function makeKey() { const g = new THREE.Group(); const gold = new THREE.MeshStandardMaterial({ color: '#ffc93c', metalness: .85, roughness: .2, emissive: '#5a3a00', emissiveIntensity: .25 }); const r = new THREE.Mesh(new THREE.TorusGeometry(.14, .045, 8, 16), gold); r.position.y = .22; g.add(r); g.add(at(box(.06, .42, .05, gold, .02), 0, -.06, 0)); g.add(at(box(.12, .05, .05, gold, .01), .06, -.2, 0)); g.add(at(box(.09, .05, .05, gold, .01), .05, -.1, 0)); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
export function makeSaw() { const g = new THREE.Group(); g.add(at(box(.6, .5, .9, '#e8a317', .1), 0, 0, 0)); const d = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .04, 24), new THREE.MeshStandardMaterial({ color: '#cfd6de', metalness: .8, roughness: .25 })); d.rotation.z = Math.PI / 2; d.position.set(.33, -.1, .45); g.add(d); g.disc = d; g.add(at(box(.15, .5, .15, '#333', .04), 0, .45, -.2)); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
export function makeSawHalf() { const g = new THREE.Group(); const d = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .04, 24, 1, false, 0, Math.PI), new THREE.MeshStandardMaterial({ color: '#cfd6de', metalness: .8, roughness: .25 })); g.add(d); return g; }
export function makePillow() { const g = new THREE.Group(); g.add(at(box(1.6, .3, 1.2, '#7a0f2a', .14), 0, 0, 0)); for (const x of [-.8, .8]) for (const z of [-.6, .6]) { const t = box(.12, .12, .12, '#ffc93c', .05); t.position.set(x, -.05, z); g.add(t); } const gold = new THREE.MeshStandardMaterial({ color: '#ffc93c', metalness: .85, roughness: .2 }); for (const x of [-.38, .38]) { const c = new THREE.Mesh(new THREE.TorusGeometry(.26, .07, 8, 20), gold); c.rotation.x = Math.PI / 2; c.position.set(x, .2, 0); c.castShadow = true; g.add(c); } for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.06, .02, 6, 10), gold); l.position.set(-.16 + i * .08, .2, 0); l.rotation.y = i % 2 ? Math.PI / 2 : 0; g.add(l); } return g; }

export function makeSleeve(col = '#5b6b8c') { const g = new THREE.Group(); const t = box(.95, 1.9, .95, col, .1); t.position.y = -.95; g.add(t); const cuffR = box(1.0, .2, 1.0, '#4a5873', .05); cuffR.position.y = -1.85; g.add(cuffR); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
export function makeTowelHead() { const g = new THREE.Group(); const c = '#ff9ec7'; g.add(at(box(1.6, .16, 1.6, c, .06), 0, 0, 0)); g.add(at(box(1.6, 1.4, .14, c, .05), 0, -.7, -.78)); for (const x of [-.78, .78]) g.add(at(box(.14, 1.1, 1.4, c, .05), x, -.55, -.08)); g.add(at(box(1.62, .14, .14, '#ffffff', .03), 0, .02, .8)); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
