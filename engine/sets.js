import * as THREE from 'three';
import { box, at, mat, canvasTex, STONE_TEX, makeChar, makeTray, makeSandwich, makeBag, makeBread, makeKnife, makeBottle, makeCan, makeBike, makeJar, makeNapkin, makeUmbrella, makePhone, makeTape, makeCard, makePaper, makeNotebook, makeJuice, makeCake, makeWatch, makeNapPile, makeNapStack, makeStripeNap, makePlate, makeFork, makeChainLinks, makeRabbit, makeTopHat, makeKey, makeSaw, makeSawHalf, makePillow, makeScissors, makeSleeve, makeTowelHead } from './lib.js';

function lights(scene, o = {}) {
  scene.add(new THREE.HemisphereLight(o.sky || '#dfefff', o.ground || '#8a7a66', o.hemi ?? 1.5));
  const d = new THREE.DirectionalLight(o.sun || '#fff4e0', o.sunI ?? 2.1);
  d.position.set(...(o.sunPos || [8, 18, 12])); d.target.position.set(...(o.target || [0, 0, 0]));
  d.castShadow = true; d.shadow.mapSize.set(2048, 2048);
  const s = o.shadowSize || 16; Object.assign(d.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 90 });
  d.shadow.bias = -0.0004; d.shadow.normalBias = 0.03;
  scene.add(d, d.target);
}
function plane(w, h, m, rx = -Math.PI / 2) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.rotation.x = rx; p.receiveShadow = true; return p; }
const texMat = (tex, o = {}) => new THREE.MeshStandardMaterial({ map: tex, roughness: o.r ?? .7 });
function textTex(text, o = {}) { return canvasTex(o.w || 512, o.h || 128, (g, w, h) => { g.fillStyle = o.bg || '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = o.fg || '#222'; g.font = `${o.size || 64}px LG, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 4); }); }
const tileTex = (a, b, n = 2) => canvasTex(256, 256, (g, w, h) => { const s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.fillRect(i * s, j * s, s, s); } }, [1, 1]);
const lockerTex = canvasTex(128, 320, (g, w, h) => {
  g.fillStyle = '#e8534a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b83a33'; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10);
  g.fillStyle = '#b83a33'; for (let i = 0; i < 5; i++) g.fillRect(28, 30 + i * 12, 72, 5); for (let i = 0; i < 5; i++) g.fillRect(28, 240 + i * 12, 72, 5);
  g.fillStyle = '#d9dee5'; g.fillRect(96, 140, 12, 40);
});
const brickTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#c9cfd6'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++) { g.fillStyle = ['#b9523f', '#c45c47', '#ad4a39'][(x + y * 3 + 9) % 3]; g.fillRect(x * 64 + (y % 2) * 32 + 3, y * 32 + 3, 58, 26); } }, [1, 1]);

export const CAST = {
  hero: { skin: '#f3c99b', shirt: '#2fb36b', pants: '#2c3e66', hair: '#5a3418', hairStyle: 'spiky', shoes: '#ffffff', seed: 0, scale: .95, backpack: '#ff7a00' },
  rosie: { skin: '#f6d7bb', shirt: '#e9e2c9', pants: '#7d8aa8', hair: '#c8642d', hairStyle: 'long', shoes: '#9b9488', flapShoe: true, soleColor: '#4a3b2c', stain: true, backpack: '#8d8a7e', leafy: true, seed: 1, scale: .92 },
  rosieRich: { skin: '#f6d7bb', shirt: '#ff8fc8', shirtTrim: '#ffd34d', pants: '#ffffff', hair: '#c8642d', hairStyle: 'long', shoes: '#ffd34d', earrings: true, seed: 1, scale: .92 },
  bryce: { skin: '#f4cfa6', shirt: '#d42f3a', sleeve: '#d42f3a', shirtTrim: '#ffd34d', pants: '#1e2433', hair: '#f2cf63', hairStyle: 'spiky', shoes: '#ffd34d', shades: true, chain: true, seed: 3 },
  principal: { skin: '#e2b08a', shirt: '#2b3a67', pants: '#2b3a67', hair: '#bbbbbb', hairStyle: 'bald', glasses: true, tie: '#c62f3a', shoes: '#2a1a12', seed: 4, scale: 1.15 },
  kevin: { skin: '#a8714f', shirt: '#6a5acd', pants: '#2f3542', hair: '#1a120c', hairStyle: 'curly', shoes: '#ffffff', seed: 13 },
  dad: { skin: '#f4cfa6', shirt: '#22304f', pants: '#22304f', hair: '#e8c45a', hairStyle: 'short', shades: true, tie: '#ffcc33', shoes: '#ffd34d', seed: 14, scale: 1.15 },
  lily: { skin: '#f6d3b3', shirt: '#ff79b0', pants: '#5b6fd6', hair: '#8a4b22', hairStyle: 'ponytail', seed: 5 },
  jake: { skin: '#d9a37a', shirt: '#3b8cff', pants: '#2a2f45', hair: '#141414', hairStyle: 'short', shoes: '#ff5a3c', seed: 6 },
  ava: { skin: '#8d5a3c', shirt: '#ffcf3b', pants: '#334', hair: '#1b0f0a', hairStyle: 'curly', seed: 7 },
  ben: { skin: '#f0c8a0', shirt: '#ff6a3d', pants: '#3a4a2a', hair: '#e2b04a', hairStyle: 'short', seed: 8 },
  max: { skin: '#f2c49a', shirt: '#ff8a1f', pants: '#2b3350', hair: '#c4501c', hairStyle: 'cap', cap: '#2266dd', seed: 9 },
  zoe: { skin: '#c88a5e', shirt: '#29c4c9', pants: '#5a3a6a', hair: '#24140c', hairStyle: 'ponytail', seed: 10 },
  kia: { skin: '#f7dcc4', shirt: '#b06cff', pants: '#333', hair: '#f0d070', hairStyle: 'long', seed: 11 },
  pop: { skin: '#f3c99b', shirt: '#4f7fc9', pants: '#3b3f4a', hair: '#5a3418', hairStyle: 'short', glasses: true, apron: '#f4f4f4', shoes: '#5a3a22', seed: 15, scale: 1.12 },
  popKid: { skin: '#f3c99b', shirt: '#e3a43a', pants: '#4a5a8a', hair: '#5a3418', hairStyle: 'short', glasses: true, backpack: '#3b8cff', seed: 16, scale: .95 },
  oldMan: { skin: '#e8c4a0', shirt: '#80868f', pants: '#80868f', hair: '#e6e6e6', hairStyle: 'short', glasses: true, tie: '#3a4a6a', shoes: '#2a1a12', seed: 17, scale: 1.1 },
  harper: { skin: '#f1c9a5', shirt: '#e86a8a', pants: '#3a3a5a', hair: '#6b3a1a', hairStyle: 'bun', glasses: true, shoes: '#3a2a2a', seed: 18, scale: 1.15 },
  duval: { skin: '#f6dcc4', shirt: '#24357a', shirtTrim: '#ffffff', pants: '#222', hair: '#1a1a1a', hairStyle: 'cap', cap: '#c0233a', shoes: '#222', seed: 19, scale: 1.15 },
  kidX: { skin: '#e8c4a0', shirt: '#8a9098', pants: '#5a5f68', hair: '#3a2a1a', hairStyle: 'short', shoes: '#4a4a4a', seed: 21, scale: .95 },
  mia: { skin: '#f1cfae', shirt: '#7a5cc4', pants: '#2b2f45', hair: '#24160f', hairStyle: 'long', shoes: '#f4f4f4', headphones: '#ff6b9d', seed: 22, scale: .92 },
  miaKid: { skin: '#f1cfae', shirt: '#ffb3d1', pants: '#5b6fd6', hair: '#24160f', hairStyle: 'ponytail', seed: 23, scale: .72 },
  heroKid: { skin: '#f3c99b', shirt: '#2fb36b', pants: '#2c3e66', hair: '#5a3418', hairStyle: 'spiky', seed: 24, scale: .72 },
  miaMom: { skin: '#f1cfae', shirt: '#2aa198', pants: '#3a3f5c', hair: '#24160f', hairStyle: 'bun', shoes: '#333', seed: 27, scale: 1.08 },
  heroMom: { skin: '#f3c99b', shirt: '#ff8c42', pants: '#4a4a6a', hair: '#6b3a1a', hairStyle: 'long', shoes: '#333', seed: 28, scale: 1.08 },
  leo: { skin: '#f1cfae', shirt: '#e63946', pants: '#3a5a8c', hair: '#24160f', hairStyle: 'spiky', shoes: '#f4f4f4', seed: 29, scale: .66 },
  valdini: { skin: '#ecc6a0', shirt: '#151515', shirtTrim: '#d4af37', pants: '#151515', hair: '#151515', hairStyle: 'bald', tophat: true, cape: '#b3122e', mustache: true, shoes: '#111', seed: 25, scale: 1.15 },
  fireman: { skin: '#d9a37a', shirt: '#d9a441', shirtTrim: '#e8e8e8', sleeve: '#d9a441', pants: '#3a3a3a', hair: '#c62f2f', hairStyle: 'short', shoes: '#222', seed: 26, scale: 1.15 },
  theo: { skin: '#c68e5e', shirt: '#ffb627', shirtTrim: '#e05a2b', pants: '#2e3a59', hair: '#2a1a10', hairStyle: 'curly', glasses: true, shoes: '#e05a2b', seed: 30, scale: .95 },
  sciTeacher: { skin: '#e8c4a0', shirt: '#ffffff', pants: '#4a4a5a', hair: '#9a9a9a', hairStyle: 'short', glasses: true, tie: '#2b6fff', apron: '#eef3f8', shoes: '#2a1a12', seed: 31, scale: 1.12 },
  reporter: { skin: '#f2c8a4', shirt: '#c0392b', shirtTrim: '#ffffff', pants: '#2a2a3a', hair: '#f0d070', hairStyle: 'bun', shoes: '#222', seed: 32, scale: 1.08 },
  camGuy: { skin: '#c68e5e', shirt: '#3a3f4a', pants: '#2a2a3a', hair: '#1a1a1a', hairStyle: 'cap', cap: '#222', shoes: '#222', seed: 33, scale: 1.1 },
  miaB: { skin: '#e8b88f', shirt: '#8b8f97', hood: '#8b8f97', patches: true, pants: '#3a3f4f', hair: '#3b2414', hairStyle: 'braid', goggles: '#7fd8ff', shoes: '#6b6b6b', seed: 40, scale: .92 },
  janitor: { skin: '#d9a37a', shirt: '#4f6d8a', pants: '#4f6d8a', hair: '#3b2a1a', hairStyle: 'cap', cap: '#3b556d', shoes: '#2a2a2a', mustache: true, seed: 41, scale: 1.12 },
  chase: { skin: '#f4d2b0', shirt: '#ffffff', shirtTrim: '#ffd34d', sleeve: '#1e2433', pants: '#1e2433', hair: '#e8c45a', hairStyle: 'short', shoes: '#ffd34d', watch: true, chain: true, seed: 42, scale: .95 },
  sterling: { skin: '#f0c8a0', shirt: '#f8f8f8', pants: '#f8f8f8', hair: '#d9d9d9', hairStyle: 'short', shades: true, tie: '#222222', shoes: '#f8f8f8', seed: 43, scale: 1.15 },
  uncle: { skin: '#e2b08a', shirt: '#3b8cff', pants: '#2a3350', hair: '#3b2414', hairStyle: 'short', tie: '#c62f3a', partyHat: '#ff4d8d', shoes: '#2a1a12', seed: 44, scale: 1.12 },
  uncleT: { skin: '#e2b08a', shirt: '#ffffff', pants: '#2a3350', hair: '#3b2414', hairStyle: 'cap', cap: '#ff8a1f', apron: '#ff8a1f', shoes: '#2a1a12', seed: 44, scale: 1.12 },
  aunt: { skin: '#f1c9a5', shirt: '#b06cff', pants: '#3a3a5a', hair: '#c8642d', hairStyle: 'bun', earrings: true, partyHat: '#ffd34d', shoes: '#333', seed: 45, scale: 1.08 },
  clown: { skin: '#fbe9dc', shirt: '#ff3b3b', shirtTrim: '#ffd34d', sleeve: '#3b8cff', pants: '#3bc45a', hair: '#ff6a1a', hairStyle: 'curly', clownNose: true, shoes: '#ff3b3b', seed: 46, scale: 1.1 },
  neighbor: { skin: '#c68e5e', shirt: '#8a6a4a', pants: '#3a3a3a', hair: '#aaaaaa', hairStyle: 'bald', mustache: true, shoes: '#2a1a12', seed: 47, scale: 1.1 },
  heroKidP: { skin: '#f3c99b', shirt: '#2fb36b', pants: '#2c3e66', hair: '#5a3418', hairStyle: 'spiky', partyHat: '#3b8cff', seed: 24, scale: .72 },
  pkA: { skin: '#f6d3b3', shirt: '#ff79b0', pants: '#5b6fd6', hair: '#8a4b22', hairStyle: 'ponytail', partyHat: '#7dff8a', seed: 48, scale: .7 },
  pkB: { skin: '#8d5a3c', shirt: '#ffcf3b', pants: '#334', hair: '#1b0f0a', hairStyle: 'curly', partyHat: '#ff4d8d', seed: 49, scale: .72 },
  pkC: { skin: '#f0c8a0', shirt: '#ff6a3d', pants: '#3a4a2a', hair: '#e2b04a', hairStyle: 'short', partyHat: '#b06cff', seed: 50, scale: .7 },
  heroM: { skin: '#f3c99b', shirt: '#2fb36b', pants: '#2c3e66', hair: '#5a3418', hairStyle: 'spiky', shoes: '#ffffff', seed: 0, scale: .95, backpack: '#ff7a00' },
  grandpa: { skin: '#e8c4a0', shirt: '#9a3a2a', shirtTrim: '#6a2a1a', pants: '#5a4a3a', hair: '#eeeeee', hairStyle: 'short', glasses: true, mustache: true, shoes: '#3a2a1a', seed: 51, scale: 1.08 },
  frab: { skin: '#f3c99b', shirt: '#3b6fd6', hood: '#2f5bb8', pants: '#2c3446', hair: '#3a2414', hairStyle: 'spiky', shoes: '#ffffff', backpack: '#ffb627', seed: 60, scale: .95 },
  bianca: { skin: '#f6dcc4', shirt: '#161616', sleeve: '#161616', pants: '#161616', dress: '#161616', hair: '#f4f1ec', hair2: '#d4202a', hairStyle: 'braid', shoes: '#111111', seed: 61, scale: .92 },
  bruno: { skin: '#e2b08a', shirt: '#141414', sleeve: '#141414', pants: '#141414', tie: '#141414', shades: true, hair: '#2a1a10', hairStyle: 'short', beard: true, shoes: '#0d0d0d', seed: 62, scale: 1.35 },
  tony: { skin: '#d9a37a', shirt: '#141414', sleeve: '#141414', pants: '#141414', tie: '#141414', shades: true, hair: '#2a1a10', hairStyle: 'bald', shoes: '#0d0d0d', seed: 63, scale: 1.35 },
  suitMan: { skin: '#e8c4a0', shirt: '#22252b', sleeve: '#22252b', pants: '#22252b', tie: '#8a1c1c', hair: '#151515', hairStyle: 'short', glasses: true, shoes: '#0d0d0d', seed: 64, scale: 1.18 },
  marcus: { skin: '#c68e5e', shirt: '#c0392b', pants: '#2a2f45', hair: '#141414', hairStyle: 'short', shoes: '#ffffff', seed: 65, scale: 1.22 },
  teacher: { skin: '#f1c9a5', shirt: '#2aa198', pants: '#3a3a5a', hair: '#6b3a1a', hairStyle: 'bun', glasses: true, shoes: '#3a2a2a', seed: 66, scale: 1.12 },
  coach: { skin: '#e2b08a', shirt: '#9aa0a8', pants: '#2a2a6a', hair: '#3a2a1a', hairStyle: 'cap', cap: '#c0233a', shoes: '#ffffff', seed: 67, scale: 1.18 },
  guard: { skin: '#e2b08a', shirt: '#141414', sleeve: '#141414', pants: '#141414', tie: '#141414', shades: true, hair: '#1a1a1a', hairStyle: 'short', shoes: '#0d0d0d', seed: 69, scale: 1.25 },
  frabMom: { skin: '#f3c99b', shirt: '#ff8c42', pants: '#4a4a6a', hair: '#3a2414', hairStyle: 'long', shoes: '#333', seed: 68, scale: 1.08 },
  noah: { skin: '#6e4630', shirt: '#e8e8e8', shirtTrim: '#d33', pants: '#223', hair: '#111', hairStyle: 'short', seed: 12 },
};
function addChars(set, names) {
  for (const n of names) { const base = n.replace(/\d+$/, ''); const c = makeChar({ ...CAST[base] }); c.name = n; set.scene.add(c.root); set.chars[n] = c; }
}
const KIDS = ['lily', 'jake', 'ava', 'ben', 'max', 'zoe', 'kia', 'noah'];

// ================= SCHOOL FRONT =================
export function buildFront() {
  const set = { scene: new THREE.Scene(), chars: {} }, S = set.scene;
  S.background = canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#59b0ff'); gr.addColorStop(1, '#d6efff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  lights(S, { sunPos: [-12, 26, 22], shadowSize: 26, sunI: 2.3 });
  S.add(at(plane(200, 120, mat('#78cc64')), 0, -.01, 0));
  S.add(at(plane(200, 6, mat('#4a4f5a', { r: .9 })), 0, .01, 1.5));
  for (let x = -100; x < 100; x += 6) S.add(at(plane(3, .25, mat('#f5f5f5')), x, .02, 1.5));
  S.add(at(box(200, .3, 2.0, '#cfcac0', 0), 0, .15, -2.4));
  // platform + building
  S.add(at(box(44, 2, 6, '#b8b0a4', .05), 0, 1, -9.5));
  const bm = texMat(brickTex); bm.map.repeat.set(10, 3);
  const wallD = .5, wz = -9.6, y0 = 2, wy0 = 4.2, wy1 = 7.6, top = 14;
  S.add(at(box(44, wy0 - y0, wallD, bm, 0), 0, (y0 + wy0) / 2, wz));
  const bm2 = texMat(brickTex); bm2.map.repeat.set(10, 3);
  S.add(at(box(44, top - wy1, wallD, bm2, 0), 0, (wy1 + top) / 2, wz));
  const winX = [-17, -12.5, -8, 8, 12.5, 17];
  { let prev = -22; for (const x of [...winX].sort((p, q) => p - q)) { const l = x - 1.6; if (l - prev > .05) S.add(at(box(l - prev, wy1 - wy0, wallD, bm, 0), (l + prev) / 2, (wy0 + wy1) / 2, wz)); prev = x + 1.6; } S.add(at(box(22 - prev, wy1 - wy0, wallD, bm, 0), (22 + prev) / 2, (wy0 + wy1) / 2, wz)); }
  // door block in middle
  S.add(at(box(6, wy1 - wy0 + 0.01, wallD, bm, 0), 0, (wy0 + wy1) / 2, wz));
  set.door = at(box(2.6, 4.2, .2, '#7a4a2a', .04), 0, y0 + 2.1, wz + .35); S.add(set.sdoor);
  S.add(at(box(3.2, .5, .8, '#e8e2d6', .05), 0, y0 + 4.5, wz + .5));
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.6), new THREE.MeshStandardMaterial({ map: textTex('MAPLE SCHOOL', { bg: '#1f5fbf', fg: '#fff', size: 72, w: 720, h: 128 }) }));
  S.add(at(sign, 0, 9.5, wz + .27));
  // windows: glass + dark interior
  for (const x of winX) {
    const g = new THREE.Mesh(new THREE.PlaneGeometry(3.0, wy1 - wy0), new THREE.MeshStandardMaterial({ color: '#bfe6ff', transparent: true, opacity: .28, roughness: .1 }));
    S.add(at(g, x, (wy0 + wy1) / 2, wz + .2));
    S.add(at(box(3.2, .25, .6, '#ffffff', .03), x, wy0, wz + .2));
  }
  S.add(at(box(44, 12, .3, '#e9d9b8', 0), 0, 6, wz - 4)); S.add(at(plane(44, 4, mat('#bca98a')), 0, y0 + .01, wz - 2));
  // steps
  for (let i = 0; i < 5; i++) S.add(at(box(8, .4, 1.0, '#d9d3c8', .03), 0, .2 + i * .4, -3.9 - i * 1.0 + 0));
  // flag pole, bushes
  S.add(at(box(.25, 12, .25, '#cccccc', .05), -10, 6, -4.5)); S.add(at(box(2.4, 1.5, .05, '#ff4d4d', .02), -8.7, 11, -4.5));
  for (const x of [-6.5, 6.5, -14, 14, -20, 20]) { const b = new THREE.Mesh(new THREE.SphereGeometry(1.3, 14, 10), mat('#3fae4f')); b.scale.y = .7; b.position.set(x, 2.8, -7.3); b.castShadow = true; S.add(b); }
  // golden limo
  const L = new THREE.Group(), gold = new THREE.MeshStandardMaterial({ color: '#ffc93c', metalness: .75, roughness: .22 }), glass = new THREE.MeshStandardMaterial({ color: '#1a1a24', metalness: .3, roughness: .1 });
  L.add(at(box(10.5, 1.3, 2.6, gold, .35), 0, 1.15, 0));
  L.add(at(box(7.4, 1.0, 2.3, glass, .3), -.3, 2.25, 0));
  L.add(at(box(7.6, .12, 2.4, gold, .05), -.3, 2.8, 0));
  for (const x of [-3.8, -1.2, 1.4, 3.8]) for (const z of [1.15, -1.15]) if (x === -3.8 || x === 3.8) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .35, 18), mat('#1a1a1a')); w.rotation.x = Math.PI / 2; w.position.set(x, .55, z); L.add(w); const hub = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .37, 14), gold); hub.rotation.x = Math.PI / 2; hub.position.set(x, .55, z); L.add(hub); }
  for (const z of [1.31, -1.31]) { L.add(at(box(.3, .25, .05, '#fff8c0', .02, { extra: { emissive: '#fff3a0', emissiveIntensity: .8 } }), 5.25, 1.3, z * .6)); }
  set.limoDoor = new THREE.Group(); set.limoDoor.position.set(-1.3, 0, -1.32); const dd = at(box(2.0, 1.25, .1, gold, .1), 1.0, 1.15, 0); const dw = at(box(1.7, .9, .1, glass, .08), 1.0, 2.2, 0); set.limoDoor.add(dd, dw); L.add(set.limoDoor);
  L.traverse(m => { if (m.isMesh) m.castShadow = true; });
  set.limo = L; S.add(L);
  set.sparkle = [];
  addChars(set, ['hero', 'principal', 'rosieRich', 'rosie', 'popKid', ...KIDS]);
  Object.assign(set.chars.popKid.home, { x: -30, z: 0 });
  Object.assign(set.chars.rosie.home, { x: -30, z: 0 });
  const C = set.chars;
  Object.assign(C.principal.home, { x: 0, z: -8.6, ry: 0, y: 2 });
  Object.assign(C.rosieRich.home, { x: -30, z: 0, ry: 0 });
  Object.assign(C.hero.home, { x: -30, z: 0 });
  set.items = {};
  addChars(set, ['oldMan', 'bryce']);
  Object.assign(C.oldMan.home, { x: -40, z: 0 }); Object.assign(C.bryce.home, { x: -40, z: 0 });
  // bench across the street
  S.add(at(box(4, .25, 1.2, '#8a5a3a', .04), 7, 1.6, 7.2)); S.add(at(box(4, 1.2, .2, '#8a5a3a', .04), 7, 2.3, 7.85)); for (const dx of [-1.7, 1.7]) S.add(at(box(.2, 1.5, 1, '#444', .02), 7 + dx, .75, 7.2));
  S.add(at(plane(200, 6, mat('#cfcac0')), 0, .02, 7.5));
  const pud = new THREE.Mesh(new THREE.CircleGeometry(1.3, 24), new THREE.MeshStandardMaterial({ color: '#6f8fb3', roughness: .05, metalness: .3 })); pud.rotation.x = -Math.PI / 2; pud.scale.set(1.4, 1, 1); pud.position.set(-6, .32, -2.4); pud.receiveShadow = true; S.add(pud); pud.visible = false; set.puddle = pud;
  item(set, 'sole', box(.98, .14, 1.05, '#4a3b2c', .04), [-5.4, .36, -2.2]);
  item(set, 'notebook', makeNotebook(), [0, 0, 0]); item(set, 'phone', makePhone(), [0, 0, 0]); item(set, 'tape', makeTape(), [0, 0, 0]);
  for (const n of ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7']) item(set, n, makeUmbrella(['#ff4d6d', '#3b8cff', '#ffd23b', '#5ed38a', '#9b6cff', '#ff8a1f', '#111'][+n[1] - 1]), [0, 0, 0]);
  // kids behind windows
  const wk = [[-17.6, 'lily'], [-16.4, 'jake'], [-12.9, 'ava'], [-12, 'ben'], [-8, 'max'], [7.6, 'zoe'], [8.6, 'kia'], [12.5, 'noah'], [17, 'hero']];
  for (const [x, n] of wk) Object.assign(C[n].home, { x, z: wz - .9, ry: 0, y: 2 });
  return set;
}

// ================= HALLWAY =================
export function buildHall() {
  const set = { scene: new THREE.Scene(), chars: {} }, S = set.scene;
  S.background = new THREE.Color('#bfe3ff'); lights(S, { sunPos: [6, 16, 14], shadowSize: 24 });
  const ft = tileTex('#f2ead9', '#9fb8d9', 2); ft.repeat.set(30, 9);
  S.add(at(plane(70, 18, texMat(ft)), 0, 0, 3));
  S.add(at(box(70, 9, .5, '#bfe0c8', 0), 0, 4.5, -5.5));
  S.add(at(box(70, .7, .6, '#8cc7a0', 0), 0, 6.1, -5.1));
  const lm = texMat(lockerTex);
  for (let x = -33; x <= 33; x += 1.45) { if (Math.abs(x - 10.7) < 1.6 || Math.abs(x + 12.5) < 1.6) continue; S.add(at(box(1.4, 4.6, 1.2, lm, .04), x, 2.3, -4.7)); }
  for (const x of [10.7, -12.5]) { S.add(at(box(2.6, 5.6, .3, '#a4643a', .05), x, 2.8, -5.15)); S.add(at(box(.9, .9, .1, '#bfe8ff', .02), x - .5, 4, -4.97)); }
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.4), new THREE.MeshStandardMaterial({ map: textTex('WELCOME BACK!', { bg: '#3b8cff', fg: '#fff', size: 70, w: 640, h: 128 }) }));
  S.add(at(ban, -3, 7.4, -5.22));
  for (const [x, c] of [[5, '#ff5e7e'], [7.2, '#ffd23b'], [-20, '#5ed38a'], [17, '#9b6cff'], [-26, '#ff8a1f']]) S.add(at(box(1.5, 2, .05, c, .02), x, 7.3, -5.22));
  S.add(at(box(70, .3, 14, '#ffffff', 0, { cast: false }), 0, 9.2, 2));
  addChars(set, ['hero', 'rosie', 'rosieRich', 'bryce', ...KIDS]);
  const C = set.chars;
  for (const n of Object.keys(C)) Object.assign(C[n].home, { x: -40, z: 0, ry: 0 });
  set.items = {};
  S.add(at(box(4.2, 3, .15, '#c89a5a', .04), 4, 4.6, -5.18)); S.add(at(box(4.4, .2, .2, '#7a5a3a', .03), 4, 6.15, -5.1));
  const off = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .7), new THREE.MeshStandardMaterial({ map: textTex('OFFICE', { bg: '#2b3a67', fg: '#fff', size: 64, w: 384, h: 96 }) })); S.add(at(off, 10.7, 6.3, -4.98));
  const poster = new THREE.Group();
  const photo = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.2), new THREE.MeshStandardMaterial({ map: canvasTex(256, 192, (g, w, h) => { g.fillStyle = '#9db7cf'; g.fillRect(0, 0, w, h); g.fillStyle = '#6f8fb3'; g.beginPath(); g.ellipse(128, 140, 100, 34, 0, 0, 7); g.fill(); g.fillStyle = '#ecebe6'; g.fillRect(104, 40, 48, 100); g.fillStyle = '#7d8aa8'; g.fillRect(104, 0, 48, 50); g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(0, 0, w, h); }) }));
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .7), new THREE.MeshStandardMaterial({ map: textTex('POOR ROSIE', { bg: '#ffffff', fg: '#d42f3a', size: 74, w: 512, h: 150 }) }));
  photo.position.set(0, .4, 0); sign.position.set(0, -.6, 0); poster.add(photo, sign);
  item(set, 'poster', poster, [4, 4.7, -5.05], true);
  item(set, 'can', makeCan('#7a8794'), [7.2, 0, -3.6], true);
  item(set, 'notebook', makeNotebook(), [0, 0, 0]);
  item(set, 'watch', makeWatch(), [0, 0, 0]);
  return set;
}

function boardTex(lines) { return canvasTex(1024, 384, (g, w, h) => { g.fillStyle = '#2f5d46'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.92)'; g.textAlign = 'center'; g.font = '96px LG, sans-serif'; g.fillText(lines[0], w / 2, 150); g.font = '72px LG, sans-serif'; g.fillText(lines[1] || '', w / 2, 270); }); }
// ================= CLASSROOM =================
export function buildClass() {
  const set = { scene: new THREE.Scene(), chars: {} }, S = set.scene;
  S.background = new THREE.Color('#fff4dd');
  lights(S, { sunPos: [-10, 16, 8], sunI: 2.0, hemi: 1.5, shadowSize: 16 });
  S.add(at(plane(26, 22, texMat((() => { const t = tileTex('#e9d6b5', '#dcc6a1', 2); t.repeat.set(10, 8); return t; })())), 0, 0, 0));
  S.add(at(box(26, 10, .4, '#ffe7a8', 0), 0, 5, -9));
  S.add(at(box(.4, 10, 22, '#ffd9a0', 0), -11, 5, 0));
  // chalkboard
  const cb = canvasTex(1024, 384, (g, w, h) => { g.fillStyle = '#2f5d46'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.9)'; g.font = '84px LG, sans-serif'; g.fillText('2 + 2 = 4', 80, 150); g.font = '60px LG, sans-serif'; g.fillText('HOMEWORK: PAGE 12', 80, 280); });
  S.add(at(box(12.4, 4.4, .25, '#8a5a34', .05), 0, 5, -8.7)); const board = new THREE.Mesh(new THREE.PlaneGeometry(12, 4), new THREE.MeshStandardMaterial({ map: cb })); S.add(at(board, 0, 5, -8.55));
  // windows on left wall
  for (const z of [-4, 2]) { S.add(at(box(.2, 3.2, 4, '#ffffff', .03), -10.75, 5.2, z)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.8), new THREE.MeshBasicMaterial({ color: '#bfe9ff' })), -10.6, 5.2, z, Math.PI / 2)); }
  S.add(at(box(.6, 3.0, .6, '#ff9f43', .2), 10, 1.5, -8)); // trash/plant
  // desks: rows z = -3.5, 0, 3.5 ; columns x = -5, 0, 5 ; kids face -z
  set.desks = [];
  for (const z of [-3.5, 0, 3.5, 7]) for (const x of [-5, 0, 5]) {
    const d = new THREE.Group();
    d.add(at(box(2.6, .2, 1.6, '#d9a066', .04), 0, 2.4, -.9));
    for (const [a, b] of [[-1.1, -1.5], [1.1, -1.5], [-1.1, -.3], [1.1, -.3]]) d.add(at(box(.15, 2.3, .15, '#888', .02), a, 1.15, b));
    d.add(at(box(1.6, .2, 1.4, '#3b6fd6', .04), 0, 1.6, .55)); d.add(at(box(1.6, 1.8, .2, '#3b6fd6', .04), 0, 2.5, 1.25));
    for (const [a, b] of [[-.65, 0], [.65, 0], [-.65, 1.1], [.65, 1.1]]) d.add(at(box(.12, 1.5, .12, '#777', .02), a, .75, b));
    d.position.set(x, 0, z); S.add(d); set.desks.push(d);
  }
  addChars(set, ['hero', 'rosie', 'bryce', 'kevin', 'harper', 'duval', ...KIDS]);
  const C = set.chars;
  // seat positions: chair center = desk pos + (0, ., .55); character root at z+.55 facing -z (ry = PI)
  const seat = (n, x, z) => Object.assign(C[n].home, { x, z: z + .45, ry: Math.PI, y: 1.1 });
  set.board = board; set.boards = { def: cb, money: boardTex(['$100', 'WHAT WOULD YOU BUY?']), french: boardTex(["Qu'est-ce que", 'tu veux faire?']) };
  set.items = {};
  item(set, 'paper', makePaper(), [0, 0, 0]); item(set, 'chalk', box(.12, .4, .12, '#ffffff', .03), [0, 0, 0]);
  item(set, 'stack', (() => { const g = new THREE.Group(); for (let i = 0; i < 6; i++) g.add(at(makeCard(), i * .02, 0, i * .04)); return g; })(), [0, 0, 0]);
  for (const n of ['cHero', 'cLily', 'cJake', 'cAva', 'cBen', 'cMax', 'cZoe', 'cMia', 'cNoah', 'cKevin']) item(set, n, makeCard(), [0, 0, 0]);
  for (const n of ['harper', 'duval']) Object.assign(C[n].home, { x: -40, z: -7, ry: 0 });
  Object.assign(C.kevin.home, { x: -40, z: 0 });
  set.boards.rules = boardTex(['SCHOOL RULES', '1. NO YELLING IN CLASS']);
  item(set, 'watch', makeWatch(), [0, 0, 0]);
  item(set, 'pile', makeNapPile(16, 1.0), [2.5, .05, -1.2]);
  item(set, 'stack', makeNapStack(8), [0, 2.55, -.6]);
  item(set, 'nap1', makeStripeNap(), [0, 0, 0]);
  item(set, 'bpk', box(1.3, 1.4, .6, '#8d8a7e', .15), [0, 0, 0]);
  seat('rosie', 0, 0); seat('bryce', 0, 3.5); seat('hero', 5, 0); seat('lily', -5, -3.5); seat('jake', 0, -3.5); seat('ava', 5, -3.5); seat('ben', -5, 0); seat('max', -5, 3.5); seat('zoe', 5, 3.5); seat('kia', -5, 7); seat('noah', 5, 7);
  return set;
}

// ================= TITLE =================
export function buildTitle() {
  const set = { scene: new THREE.Scene(), chars: {} }, S = set.scene;
  S.background = new THREE.Color('#9fd3ff');
  lights(S, { sunPos: [5, 12, 14], hemi: 1.8, shadowSize: 10 });
  set.rays = new THREE.Mesh(new THREE.CircleGeometry(60, 64), new THREE.MeshBasicMaterial({ map: canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#b8e0ff'; g.fillRect(0, 0, w, h); g.fillStyle = '#8cc8ff'; for (let i = 0; i < 24; i += 2) { g.beginPath(); g.moveTo(w / 2, h / 2); g.arc(w / 2, h / 2, w, i / 24 * Math.PI * 2, (i + 1) / 24 * Math.PI * 2); g.fill(); } }) }));
  set.rays.position.set(0, 3, -12); S.add(set.rays);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, .6, 48), mat('#ffffff')); disc.position.y = -.3; disc.receiveShadow = true; S.add(disc);
  addChars(set, ['rosie']);
  Object.assign(set.chars.rosie.home, { x: 0, z: 0, ry: 0 });
  return set;
}

// ================= CAR LOT =================
export function buildLot() {
  const set = { scene: new THREE.Scene(), chars: {} }, S = set.scene;
  S.background = canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4fa8ff'); gr.addColorStop(1, '#d9f0ff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  lights(S, { sunPos: [-10, 24, 18], shadowSize: 22, sunI: 2.3 });
  S.add(at(plane(120, 80, mat('#5a5f6a', { r: .85 })), 0, 0, 0));
  for (let x = -18; x <= 18; x += 6) S.add(at(plane(.2, 5, mat('#ffffff')), x - 3, .01, -4));
  S.add(at(box(40, 9, 1, '#f2f2f2', .1), 0, 4.5, -14));
  for (let x = -16; x <= 16; x += 4) S.add(at(box(3.4, 5, .1, '#9fd6ff', .02, { r: .1 }), x, 3.5, -13.45));
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(16, 3), new THREE.MeshStandardMaterial({ map: textTex('WINNER MOTORS', { bg: '#d42f3a', fg: '#ffd34d', size: 96, w: 1024, h: 192 }) }));
  S.add(at(sign, 0, 10.6, -13.4));
  for (let i = 0; i < 18; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.45, .9, 3), mat(['#ff4d4d', '#ffd23b', '#3b8cff', '#5ed38a'][i % 4])); f.rotation.x = Math.PI; f.position.set(-17 + i * 2, 8.2 - Math.sin(i / 17 * Math.PI) * 1.2, -12.6); S.add(f); }
  const cols = ['#e63946', '#ffd34d', '#3b8cff', '#ffffff', '#2fb36b', '#111111'];
  cols.forEach((c, i) => { const car = new THREE.Group(); const sh = new THREE.MeshStandardMaterial({ color: c, metalness: .5, roughness: .25 }); car.add(at(box(4.4, 1.2, 2.1, sh, .35), 0, .95, 0), at(box(2.5, 1.0, 1.9, new THREE.MeshStandardMaterial({ color: '#1d2433', metalness: .3, roughness: .1 }), .3), -.2, 1.95, 0)); for (const [a, b] of [[1.4, 1], [-1.4, 1], [1.4, -1], [-1.4, -1]]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .3, 16), mat('#1a1a1a')); wh.rotation.x = Math.PI / 2; wh.position.set(a, .45, b); car.add(wh); } const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .6), new THREE.MeshStandardMaterial({ map: textTex('$$$', { bg: '#ffd34d', fg: '#d42f3a', size: 90, w: 256, h: 128 }) })); tag.position.set(0, 2.5, 1.0); tag.rotation.x = -.3; car.add(tag); car.traverse(m => { if (m.isMesh) m.castShadow = true; }); car.position.set(-15 + i * 6, 0, -6.5); car.rotation.y = .15; S.add(car); });
  addChars(set, ['dad', 'bryce']);
  Object.assign(set.chars.dad.home, { x: -1.6, z: 0, ry: .25 }); Object.assign(set.chars.bryce.home, { x: 1.4, z: .2, ry: -.3 });
  return set;
}
function item(set, name, obj, pos, def = false) { obj.position.set(...pos); obj.userData = { ...obj.userData, home: obj.position.clone(), def }; obj.visible = def; set.scene.add(obj); set.items[name] = obj; return obj; }

// ================= HOME KITCHEN (hero + dad) =================
export function buildHome() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#fff1d0');
  lights(S, { sunPos: [-7, 15, 11], sunI: 2.1, hemi: 1.6, shadowSize: 14 });
  const ft = tileTex('#f7f2e6', '#cfe3c4', 2); ft.repeat.set(9, 7);
  S.add(at(plane(22, 18, texMat(ft, { r: .4 })), 0, 0, 1));
  S.add(at(box(22, 10, .4, '#bfe0c8', 0), 0, 5, -6.2));
  S.add(at(box(.4, 10, 18, '#a9d3b6', 0), -10, 5, 1)); S.add(at(box(.4, 10, 18, '#a9d3b6', 0), 10, 5, 1));
  // back counter, cabinets, fridge, window
  S.add(at(box(14, 2.5, 1.8, '#ffffff', .06), -2, 1.25, -5.1)); S.add(at(box(14.2, .25, 2, '#8a6a4a', .04), -2, 2.6, -5.05));
  for (let x = -8; x <= 4; x += 2) S.add(at(box(1.8, 2.1, .06, '#eef3ee', .03), x, 1.2, -4.18));
  for (const x of [-7, -4, 3]) S.add(at(box(2.6, 1.8, 1.0, '#ffffff', .06), x, 6.6, -5.5));
  S.add(at(box(2.6, 6, 2, '#e4ebf2', .15), 7.2, 3, -5.0)); S.add(at(box(.12, 1.4, .12, '#999', .03), 6.2, 4.2, -3.95));
  S.add(at(box(4, 2.8, .25, '#ffffff', .05), -.5, 5.6, -5.95));
  S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.4), new THREE.MeshBasicMaterial({ color: '#ffe9a8' })), -.5, 5.6, -5.8));
  S.add(at(box(.5, .9, .5, '#e85a4a', .1), -6, 3.2, -5)); S.add(at(box(.7, .6, .7, '#ffffff', .2), -4.8, 3.0, -5));
  // island
  S.add(at(box(6.5, 2.5, 2.6, '#7fb0d9', .08), 0, 1.25, 0)); S.add(at(box(6.8, .25, 2.9, '#f2ece0', .05), 0, 2.62, 0));
  S.add(at(box(2.4, .12, 1.6, '#c48a52', .04), -1.0, 2.8, .1));
  item(set, 'halfA', makeSandwich(.6, 1.0), [-1.3, 2.86, .1], true); item(set, 'halfB', makeSandwich(.6, 1.0), [-.7, 2.86, .1], true);
  item(set, 'knife', makeKnife(), [-1, 3.6, .1]);
  item(set, 'bottle', makeBottle(), [1.5, 3.2, .3], true);
  item(set, 'lunchbag', makeBag(), [1.9, 2.75, -.2], true);
  item(set, 'jar', makeJar(.05), [2.4, 2.75, .2]); item(set, 'cake', makeCake(), [0, 2.75, .2]);
  { const tz = 5; S.add(at(box(6.4, .25, 2.8, '#b07a4a', .05), 0, 2.4, tz)); for (const [dx, dz] of [[-2.9, -1.1], [2.9, -1.1], [-2.9, 1.1], [2.9, 1.1]]) S.add(at(box(.25, 2.3, .25, '#8a5a3a', .03), dx, 1.15, tz + dz));
    S.add(at(box(6.6, .04, 3.0, '#fff7ea', .01, { cast: false }), 0, 2.54, tz));
    const chair = (x, z, ry) => { const g = new THREE.Group(); g.add(at(box(1.5, .2, 1.4, '#c08a5a', .04), 0, 1.6, 0)); g.add(at(box(1.5, 2.0, .2, '#c08a5a', .04), 0, 2.6, -.7)); for (const [a, b] of [[-.6, -.6], [.6, -.6], [-.6, .6], [.6, .6]]) g.add(at(box(.15, 1.55, .15, '#8a5a3a', .02), a, .78, b)); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g); };
    chair(-4.05, tz, Math.PI / 2); chair(4.05, tz, -Math.PI / 2); chair(0, tz - 1.9, 0);
    const lamp = new THREE.PointLight('#ffd9a0', 18, 14, 1.6); lamp.position.set(0, 7.5, tz); S.add(lamp); S.add(at(box(1.4, .6, 1.4, '#ffe9b0', .2, { extra: { emissive: '#ffd27a', emissiveIntensity: .8 } }), 0, 8.6, tz)); }
  item(set, 'pP', makePlate(), [-2.3, 2.6, 5]); item(set, 'pR', makePlate(), [0, 2.6, 4.0]); item(set, 'pH', makePlate(), [2.3, 2.6, 5]);
  item(set, 'pan', makePlate(), [0, 0, 0]); item(set, 'fork', makeFork(), [0, 0, 0]); item(set, 'forkH', makeFork(), [0, 0, 0]); item(set, 'forkP', makeFork(), [0, 0, 0]);
  addChars(set, ['pop', 'hero', 'rosie']);
  Object.assign(set.chars.rosie.home, { x: -40, z: 0 });
  Object.assign(set.chars.pop.home, { x: -.7, z: -1.9, ry: 0 }); Object.assign(set.chars.hero.home, { x: 4.4, z: .6, ry: -1.25 });
  return set;
}

// ================= STREET =================
export function buildStreet() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6aa8ff'); gr.addColorStop(.7, '#ffd9a8'); gr.addColorStop(1, '#ffc58a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  lights(S, { sunPos: [-18, 16, 14], sun: '#ffe2b0', sunI: 2.3, shadowSize: 28 });
  S.add(at(plane(220, 120, mat('#79c865')), 0, -.01, 0));
  S.add(at(plane(220, 6, mat('#4a4f5a', { r: .9 })), 0, .01, 3));
  for (let x = -110; x < 110; x += 5) S.add(at(plane(2.4, .22, mat('#f5f5f5')), x, .02, 3));
  S.add(at(box(220, .15, 2.8, '#d6d0c4', 0), 0, .075, -2.4));
  for (let x = -110; x < 110; x += 2.8) S.add(at(box(.05, .16, 2.8, '#bdb6a8', 0), x, .08, -2.4));
  const house = (x, c, roof) => {
    S.add(at(box(7, 5, 6, c, .08), x, 2.5, -10));
    const r = new THREE.Mesh(new THREE.ConeGeometry(5.6, 3, 4), mat(roof)); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, .9); r.position.set(x, 6.5, -10); r.castShadow = true; S.add(r);
    S.add(at(box(1.5, 2.6, .2, '#7a4a2a', .04), x, 1.3, -6.95));
    for (const dx of [-2.2, 2.2]) { S.add(at(box(1.5, 1.3, .15, '#ffffff', .03), x + dx, 3, -6.95)); S.add(at(box(1.2, 1.0, .05, '#bfe6ff', .02), x + dx, 3, -6.86)); }
    S.add(at(box(1.6, .1, 3.1, '#cfc8ba', 0), x, .06, -5.3));
  };
  [[-30, '#ffd27a', '#c0503a'], [-4, '#ff9fb2', '#6a4a8a'], [6, '#bfe3ff', '#3a5a8a'], [16, '#9fd6a0', '#a0522d'], [26, '#ffe9a8', '#5a6a7a']].forEach(([x, c, r]) => house(x, c, r));
  // bike shop with red bike in window
  S.add(at(box(12, 6, 6, '#f2f2f2', .08), -17, 3, -10)); S.add(at(box(12.4, .5, 6.4, '#d42f3a', .05), -17, 6.2, -10));
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.4), new THREE.MeshStandardMaterial({ map: textTex('BIKE SHOP', { bg: '#d42f3a', fg: '#fff', size: 80, w: 640, h: 128 }) })); S.add(at(sign, -17, 5.1, -6.94));
  S.add(at(box(7, 3.4, .1, '#bfe6ff', .02, { r: .1 }), -17.5, 2.3, -6.98));
  const rb = makeBike('#e8302f', { basket: true }); rb.position.set(-17.5, .1, -8.2); rb.rotation.y = Math.PI / 2; S.add(rb); set.redBike = rb;
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .8), new THREE.MeshStandardMaterial({ map: textTex('$120', { bg: '#ffd34d', fg: '#d42f3a', size: 90, w: 256, h: 128 }) })); S.add(at(tag, -15.2, 1.4, -6.9));
  for (const x of [-24, -10, 1, 11, 21, 31]) { S.add(at(box(.5, 2.4, .5, '#8a5a3a', .05), x, 1.2, -6)); const t = new THREE.Mesh(new THREE.SphereGeometry(1.6, 14, 10), mat('#3fae4f')); t.position.set(x, 3.6, -6); t.castShadow = true; S.add(t); }
  for (const x of [-20, 0, 20]) { S.add(at(box(.25, 6, .25, '#555', .05), x, 3, -.7)); S.add(at(box(1.2, .3, .5, '#555', .05), x + .5, 6, -.7)); }
  S.add(at(box(.15, 1.4, .15, '#555', .03), 18.6, .7, -4.2)); S.add(at(box(.8, .6, 1.1, '#2b5fc7', .1), 18.6, 1.6, -4.2));
  item(set, 'can', makeCan(), [14.2, .15, -2.6], true);
  const bike = makeBike('#5d8fb5', { rust: true }); S.add(bike); set.bike = bike; bike.visible = false;
  { const x = 44; S.add(at(box(5, 3.4, 4.6, '#8f949b', .06), x, 1.7, -9.6)); const r = new THREE.Mesh(new THREE.ConeGeometry(4.0, 2.2, 4), mat('#4f545c')); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, .9); r.position.set(x, 4.5, -9.6); r.castShadow = true; S.add(r);
    S.add(at(box(1.3, 2.3, .2, '#5a4a3a', .04), x, 1.15, -7.25)); S.add(at(box(1.2, 1.0, .12, '#ffd98a', .02, { extra: { emissive: '#ffcf6a', emissiveIntensity: .25 } }), x + 1.6, 2.2, -7.25)); S.add(at(box(1.3, .1, 2.6, '#bdb6a8', 0), x, .06, -5.6));
    for (let i = 0; i < 12; i++) { const fx = x - 4.6 + i * .8; if (Math.abs(fx - x) < .7 || i === 3 || i === 9) continue; const p = box(.22, 1.4, .1, '#c9c2b2', .03); p.position.set(fx, .7, -6.6); p.rotation.z = (i === 2 ? .5 : i === 7 ? -.35 : i === 10 ? .2 : 0); S.add(p); }
    S.add(at(box(3, .12, .08, '#c9c2b2', 0), x - 3.1, 1.0, -6.6)); const br = box(2.5, .12, .08, '#c9c2b2', 0); br.position.set(x + 3.4, .7, -6.6); br.rotation.z = -.28; S.add(br);
    S.add(at(box(.6, 2.6, .6, '#6a5a4a', .05), x + 5.5, 1.3, -6.0)); }
  for (const x of [36, 52]) { S.add(at(box(.25, 6, .25, '#555', .05), x, 3, -.7)); S.add(at(box(1.2, .3, .5, '#555', .05), x + .5, 6, -.7)); S.add(at(box(.7, .22, .45, '#fff3b0', .04, { extra: { emissive: '#ffe68a', emissiveIntensity: 1.2 } }), x + .8, 5.82, -.7)); }
  addChars(set, ['hero', 'popKid', 'rosie']);
  Object.assign(set.chars.rosie.home, { x: -40, z: -2.4 });
  Object.assign(set.chars.hero.home, { x: -8, z: -2.4, ry: Math.PI / 2, y: .75 });
  Object.assign(set.chars.popKid.home, { x: -40, z: -2.4 });
  item(set, 'jar', makeJar(.3), [0, 0, 0]);
  return set;
}

// ================= CAFETERIA =================
export function buildCafe() {
  const set = { scene: new THREE.Scene(), chars: {}, trays: {} }, S = set.scene;
  S.background = new THREE.Color('#fff2d6');
  lights(S, { sunPos: [-8, 18, 12], sunI: 2.0, hemi: 1.55, shadowSize: 20 });
  const ft = tileTex('#f4f1e8', '#e6c88f', 2); ft.repeat.set(14, 12);
  S.add(at(plane(34, 30, texMat(ft)), 0, 0, 0));
  S.add(at(box(34, 10, .4, '#ffd27a', 0), 0, 5, -12.5));
  S.add(at(box(.4, 10, 30, '#ffe3a8', 0), -15, 5, 0));
  for (const z of [-7, -1, 5]) { S.add(at(box(.2, 3.4, 4, '#ffffff', .03), -14.75, 5.2, z)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.0), new THREE.MeshBasicMaterial({ color: '#bfe9ff' })), -14.6, 5.2, z, Math.PI / 2)); }
  // food counter
  S.add(at(box(16, 2.6, 2, '#c9ced6', .08), 3, 1.3, -11)); S.add(at(box(16.2, .2, 2.2, '#8a96a3', .04), 3, 2.7, -11));
  for (let x = -3; x <= 9; x += 3) S.add(at(box(2.2, .5, 1.4, ['#ffcf3b', '#e8743b', '#7cc76b', '#e23b3b', '#c48a4a'][(x + 3) / 3], .1), x, 3.0, -11));
  const lunch = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.6), new THREE.MeshStandardMaterial({ map: textTex('LUNCH', { bg: '#2fb36b', fg: '#fff', size: 100, w: 640, h: 128 }) }));
  S.add(at(lunch, 3, 7.4, -12.27));
  // tables: center x, z
  set.tables = [[-5, 0], [5, 0], [-5, -6.5], [5, -6.5], [-5, 6.5], [5, 6.5]];
  for (const [x, z] of set.tables) {
    S.add(at(box(6.5, .25, 2.4, '#f2f2f2', .05), x, 2.4, z));
    for (const dx of [-2.6, 2.6]) S.add(at(box(.3, 2.3, 1.6, '#7a8794', .03), x + dx, 1.15, z));
    for (const dz of [-1.75, 1.75]) { S.add(at(box(6.5, .22, 1.0, '#3b8cff', .05), x, 1.6, z + dz)); S.add(at(box(.25, 1.5, .6, '#7a8794', .03), x - 2.5, .75, z + dz)); S.add(at(box(.25, 1.5, .6, '#7a8794', .03), x + 2.5, .75, z + dz)); }
  }
  addChars(set, ['hero', 'max', 'kevin', 'bryce', 'rosie', 'lily', 'jake', 'ava', 'ben', 'zoe', 'kia', 'noah', 'popKid', 'kidX']);
  const C = set.chars; Object.assign(C.popKid.home, { x: -40, z: 0 }); Object.assign(C.kidX.home, { x: -40, z: 0 });
  // seat: north bench (z - 1.75) faces +z (ry 0) ; south bench faces -z (ry PI)
  const seat = (n, x, z, side) => Object.assign(C[n].home, { x, z: side > 0 ? z + 1.75 : z - 1.75, ry: side > 0 ? Math.PI : 0, y: 1.1 });
  seat('hero', -5.2, 0, -1); seat('max', -7.2, 0, -1); seat('kevin', -3.2, 0, -1);
  seat('bryce', 5, 0, -1); seat('lily', 3.2, 0, -1); seat('jake', 7, 0, -1); seat('ava', 4.2, 0, 1); seat('ben', 6.4, 0, 1);
  seat('rosie', -2.6, -6.5, -1); seat('zoe', 4, -6.5, -1); seat('kia', 6, -6.5, -1); seat('noah', 5, 6.5, 1);
  // trays on tables in front of seated kids
  const tray = (n, x, z) => { const t = makeTray(); t.position.set(x, 2.58, z); S.add(t); set.trays[n] = t; };
  tray('hero', -5.2, -.6); tray('max', -7.2, -.6); tray('kevin', -3.2, -.6); tray('bryce', 5, -.6); tray('lily', 3.2, -.6); tray('jake', 7, -.6); tray('ava', 4.2, .6); tray('ben', 6.4, .6); tray('zoe', 4, -7.1); tray('kia', 6, -7.1);
  tray('maxB', 2.6, .9); tray('kevinB', 7.9, .9); set.trays.maxB.visible = set.trays.kevinB.visible = false;
  tray('heroB', -2.6, -5.9); set.trays.heroB.visible = false;
  set.items = {};
  item(set, 'bag', makeBag(), [-3.05, 2.53, -7.0], true);
  item(set, 'bread', makeBread(), [-2.1, 2.53, -6.85], true);
  item(set, 'half', makeSandwich(), [-2.6, 2.53, -5.6]);
  item(set, 'halfA', makeSandwich(), [-5.2, 2.6, -.6]); item(set, 'halfB', makeSandwich(), [-5.2, 2.6, -.6]);
  item(set, 'can', makeCan('#7a8794'), [.9, 0, -9.0], true);
  item(set, 'nap', makeNapkin(), [-2.6, 2.56, -6.2]);
  for (let i = 1; i <= 5; i++) item(set, 'n' + i, at(box(.32, .1, .32, '#ffffff', .02), 0, 0, 0), [-3.6 + i * .3, 2.58, -7.0]);
  item(set, 'juice', makeJuice(), [0, 0, 0]);
  item(set, 'jar', makeJar(.6), [0, 0, 0]);
  for (const n of ['max', 'kevin', 'hero']) { const t = makeTray(); t.position.set(-1.5, -.15, .35); t.rotation.x = 1.35; C[n].armL.hand.add(t); C[n].props.tray = t; }
  return set;
}

function makeCaviar(w = .8, d = 1.0) {
  const g = new THREE.Group();
  g.add(at(box(w, .14, d, '#f0c27a', .04), 0, .07, 0)); g.add(at(box(w * .96, .12, d * .96, '#2a2238', .03), 0, .2, 0));
  for (let i = 0; i < 16; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 5), mat('#111')); const a = i / 16 * Math.PI * 2; b.position.set(Math.cos(a) * w * .5, .2, Math.sin(a) * d * .5); g.add(b); }
  g.add(at(box(w, .15, d, '#e8b464', .05), 0, .335, 0)); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g;
}
// ================= BEDROOM =================
export function buildRoom() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#dff0ff');
  lights(S, { sunPos: [-6, 14, 10], sunI: 2.0, hemi: 1.6, shadowSize: 12 });
  const ft = tileTex('#c9a27a', '#bf966c', 2); ft.repeat.set(8, 6);
  S.add(at(plane(20, 16, texMat(ft)), 0, 0, 1));
  S.add(at(box(20, 10, .4, '#9fc7ef', 0), 0, 5, -5.2)); S.add(at(box(.4, 10, 16, '#b4d4f4', 0), -8, 5, 1));
  S.add(at(box(5, 1.2, 7, '#3b6fd6', .1), -5, .9, -1.4)); S.add(at(box(5, .5, 7, '#ffffff', .1), -5, 1.6, -1.4)); S.add(at(box(2.4, .5, 1.4, '#ffffff', .2), -5, 2.0, -4.0)); S.add(at(box(5.1, .3, 4.4, '#ff8a1f', .1), -5, 1.95, .2));
  S.add(at(box(4, .25, 2, '#c48a52', .04), 2.5, 2.6, -3.9)); for (const [x, z] of [[.7, -4.6], [4.3, -4.6], [.7, -3.2], [4.3, -3.2]]) S.add(at(box(.2, 2.5, .2, '#a8703f', .02), x, 1.25, z));
  S.add(at(box(3.2, 2.6, .25, '#ffffff', .05), 2.5, 6, -4.95)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.2), new THREE.MeshBasicMaterial({ color: '#bfe9ff' })), 2.5, 6, -4.8));
  const post = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.6), new THREE.MeshStandardMaterial({ map: canvasTex(300, 200, (g, w, h) => { g.fillStyle = '#fff7d6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8302f'; g.lineWidth = 12; g.beginPath(); g.arc(80, 140, 40, 0, 7); g.stroke(); g.beginPath(); g.arc(220, 140, 40, 0, 7); g.stroke(); g.beginPath(); g.moveTo(80, 140); g.lineTo(140, 80); g.lineTo(220, 140); g.moveTo(140, 80); g.lineTo(200, 70); g.stroke(); g.fillStyle = '#c89a5a'; g.fillRect(190, 50, 50, 30); g.fillStyle = '#d42f3a'; g.font = '34px LG'; g.fillText('$120', 10, 40); }) }));
  S.add(at(post, -2, 6, -4.98));
  item(set, 'jar', makeJar(.1), [2.5, 2.73, -3.9], true);
  addChars(set, ['hero']); Object.assign(set.chars.hero.home, { x: 2.4, z: -1.6, ry: Math.PI });
  return set;
}

// ================= PARK =================
export function buildPark() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5aaeff'); gr.addColorStop(1, '#dff3ff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  lights(S, { sunPos: [-14, 22, 16], sunI: 2.3, shadowSize: 30 });
  S.add(at(plane(240, 160, mat('#7ccf63')), 0, -.01, 0));
  const sh = new THREE.Shape(); sh.moveTo(-60, 0); sh.lineTo(-60, 3); sh.lineTo(-4, 3); sh.lineTo(8, 0); sh.lineTo(-60, 0);
  const hill = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 30, bevelEnabled: false }), mat('#6cc257')); hill.position.z = -15; hill.receiveShadow = true; hill.castShadow = true; S.add(hill);
  S.add(at(box(1.6, .02, 30, '#d9c9a0', 0), -60, 3.01, 0));
  for (let i = 0; i < 14; i++) { const x = -30 + i * 6, z = -12 - (i % 3) * 3; S.add(at(box(.6, 3, .6, '#8a5a3a', .05), x, (x < -4 ? 3 : 0) + 1.5, z)); const t = new THREE.Mesh(new THREE.SphereGeometry(2, 14, 10), mat(['#3fae4f', '#56c25a', '#2f9a44'][i % 3])); t.position.set(x, (x < -4 ? 3 : 0) + 4.4, z); t.castShadow = true; S.add(t); }
  // bush at bottom of hill
  for (const [x, y, z, r] of [[11.5, 1.2, 0, 1.8], [12.8, 1.0, 1.2, 1.4], [12.6, 1.0, -1.3, 1.5], [11.2, 2.2, .2, 1.2]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), mat('#2f8f3f')); b.position.set(x, y, z); b.castShadow = true; S.add(b); }
  // picnic spot + bench far side
  S.add(at(box(3.2, .03, 3.2, '#ff6b6b', 0), 16, .02, 7)); for (let i = 0; i < 4; i++) S.add(at(box(.8, .035, 3.2, '#ffffff', 0), 15 + i * .8 - .4 + .4, .03, 7));
  S.add(at(box(4, .25, 1.2, '#8a5a3a', .04), 30, 1.6, -3)); S.add(at(box(4, 1.2, .2, '#8a5a3a', .04), 30, 2.3, -3.65)); for (const dx of [-1.7, 1.7]) S.add(at(box(.2, 1.5, 1, '#444', .02), 30 + dx, .75, -3));
  for (const [x, z] of [[24, -8], [36, -6], [22, 12]]) { const t = new THREE.Mesh(new THREE.SphereGeometry(2.2, 14, 10), mat('#3fae4f')); t.position.set(x, 4.4, z); t.castShadow = true; S.add(t); S.add(at(box(.6, 3, .6, '#8a5a3a', .05), x, 1.5, z)); }
  const bike = makeBike('#5d8fb5', { rust: true }); S.add(bike); set.bike = bike; bike.visible = false;
  item(set, 'sand', makeCaviar(.9, 1.0), [16, .05, 7.1]); item(set, 'sandA', makeCaviar(.5, 1.0), [0, 0, 0]); item(set, 'sandB', makeCaviar(.4, 1.0), [0, 0, 0]);
  item(set, 'notebook', makeNotebook(), [0, 0, 0]);
  addChars(set, ['hero', 'rosie', 'oldMan']);
  Object.assign(set.chars.oldMan.home, { x: 30, z: -2.6, ry: 0, y: 1.1 });
  return set;
}

// ================= BRYCE'S PARTY =================
export function buildParty() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#bfe6ff');
  lights(S, { sunPos: [-10, 20, 14], sunI: 2.3, shadowSize: 22 });
  S.add(at(plane(120, 80, mat('#73c95c')), 0, -.01, 0));
  S.add(at(box(40, 12, 1, '#fffaf0', .1), 0, 6, -12)); S.add(at(box(40.4, .6, 1.2, '#ffcc33', .05), 0, 12, -12));
  for (const x of [-15, -9, 9, 15]) { S.add(at(box(2.4, 3.6, .2, '#bfe6ff', .02), x, 6.5, -11.4)); S.add(at(box(1.2, 11, 1.2, '#ffcc33', .2), x + 3, 5.5, -11)); }
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.2), new THREE.MeshStandardMaterial({ map: textTex("BRYCE'S PARTY", { bg: '#ffcc33', fg: '#d42f3a', size: 100, w: 1024, h: 160 }) })); S.add(at(ban, 0, 9.3, -11.4));
  for (let i = 0; i < 16; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.7, 14, 12), mat(['#ff4d6d', '#ffd23b', '#3b8cff', '#5ed38a', '#9b6cff'][i % 5], { r: .25 })); b.scale.y = 1.2; b.position.set(-16 + i * 2.1, 8 + (i % 3) * .8, -9.8); S.add(b); }
  S.add(at(box(6, .3, 2.6, '#ffffff', .05), 0, 2.4, -6)); for (const dx of [-2.6, 2.6]) S.add(at(box(.3, 2.3, 2, '#ddd', .03), dx, 1.15, -6));
  const ck = makeCake(); ck.scale.setScalar(1.8); ck.position.set(0, 2.55, -6); S.add(ck);
  addChars(set, ['bryce', 'lily', 'jake', 'ava', 'ben', 'max', 'kevin', 'zoe', 'kia', 'noah']);
  const pos = { bryce: [0, -3.4], lily: [-6, -2], jake: [-3.5, 0], ava: [3.5, 0], ben: [6, -2], max: [-8.5, 1], kevin: [8.5, 1], zoe: [-1.5, 2.5], mia: [1.8, 2.8], noah: [-5.5, 3] };
  for (const [n, [x, z]] of Object.entries(pos)) Object.assign(set.chars[n].home, { x, z, ry: 0 });
  return set;
}

function chainOn(set) { set.chain = makeChainLinks(18); set.chain.visible = false; set.scene.add(set.chain); }
// ================= MIA additions =================
export function miaFront() {
  const set = buildFront(); const S = set.scene;
  addChars(set, ['mia', 'fireman', 'miaMom', 'heroMom']); for (const n of ['mia', 'fireman', 'miaMom', 'heroMom']) Object.assign(set.chars[n].home, { x: -40, z: 0 });
  // fire truck on the road
  const T = new THREE.Group(); T.add(at(box(11, 3.2, 3.2, '#d42f2f', .2), 0, 2.2, 0)); T.add(at(box(3.4, 2.4, 3.0, '#d42f2f', .2), 6.6, 1.8, 0)); T.add(at(box(2.0, 1.2, 3.05, '#bfe6ff', .1), 7.0, 2.6, 0));
  for (const x of [-3.8, 4.8]) for (const z of [1.55, -1.55]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, .5, 18), mat('#1a1a1a')); w.rotation.x = Math.PI / 2; w.position.set(x, .75, z); T.add(w); }
  T.add(at(box(10, .25, .4, '#e8e8e8', .05), -.5, 4.0, .9)); T.add(at(box(10, .25, .4, '#e8e8e8', .05), -.5, 4.0, -.9)); for (let i = 0; i < 9; i++) T.add(at(box(.15, .15, 1.8, '#e8e8e8', .02), -5 + i * 1.1, 4.0, 0));
  T.add(at(box(11.05, .35, 3.25, '#f4f4f4', .05), 0, 1.6, 0)); T.add(at(box(.8, .35, .5, '#3b8cff', .05, { extra: { emissive: '#3b8cff', emissiveIntensity: .8 } }), 6.2, 3.15, .6)); T.add(at(box(.8, .35, .5, '#ff3b3b', .05, { extra: { emissive: '#ff3b3b', emissiveIntensity: .8 } }), 6.2, 3.15, -.6));
  T.traverse(m => { if (m.isMesh) m.castShadow = true; }); item(set, 'truck', T, [-13, 0, 1.5]);
  // metal table on the sidewalk
  item(set, 'saw', makeSaw(), [0, 0, 0]); item(set, 'sawHalf', makeSawHalf(), [0, 0, 0]); item(set, 'sawHalf2', makeSawHalf(), [0, 0, 0]); item(set, 'broken1', makeSawHalf(), [-1.8, 2.55, 6.1]); item(set, 'broken2', makeSawHalf(), [-1.2, 2.55, 6.3]);
  item(set, 'key', makeKey(), [0, 0, 0]);
  addChars(set, ['reporter', 'camGuy']); for (const k of ['reporter', 'camGuy']) Object.assign(set.chars[k].home, { x: -40, z: 0 });
  const V = new THREE.Group(); V.add(at(box(7.5, 3.4, 3.0, '#f4f4f4', .2), 0, 2.2, 0)); V.add(at(box(2.4, 2.4, 2.9, '#f4f4f4', .2), 4.8, 1.7, 0)); V.add(at(box(1.4, 1.1, 2.95, '#bfe6ff', .08), 5.2, 2.4, 0));
  for (const x of [-2.6, 4.4]) for (const z of [1.45, -1.45]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, .45, 18), mat('#1a1a1a')); w.rotation.x = Math.PI / 2; w.position.set(x, .7, z); V.add(w); }
  const nt = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.4), new THREE.MeshStandardMaterial({ map: textTex('NEWS 7', { bg: '#d71920', fg: '#fff', size: 90, w: 512, h: 144 }) })); nt.position.set(-.4, 2.4, 1.52); V.add(nt);
  const st = box(.3, 1.6, .3, '#999', .03); st.position.set(-1.5, 4.7, 0); V.add(st);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(1.3, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2.6), new THREE.MeshStandardMaterial({ color: '#e8e8e8', side: THREE.DoubleSide, metalness: .3, roughness: .4 })); dish.rotation.set(Math.PI - .7, 0, .3); dish.position.set(-1.5, 5.8, 0); V.add(dish);
  V.traverse(m => { if (m.isMesh) m.castShadow = true; }); item(set, 'van', V, [9, 0, 1.5]);
  const J = new THREE.Group(); J.add(at(box(2.2, 1.6, .18, '#5b6b8c', .06), 0, 0, 0)); J.add(at(box(.5, 1.2, .16, '#5b6b8c', .05), -1.3, -.3, 0)); J.add(at(box(.5, 1.2, .16, '#5b6b8c', .05), 1.3, -.3, 0)); J.traverse(m => { if (m.isMesh) m.castShadow = true; }); item(set, 'jacket', J, [0, 0, 0]);
  const G = new THREE.Group(); for (const x of [-3.4, 3.4]) G.add(at(box(.9, 5.6, .9, '#8a8f99', .06), x, 2.8, 0)); G.add(at(box(7.7, .6, .6, '#2b3a67', .05), 0, 5.6, 0));
  const gt = new THREE.Mesh(new THREE.PlaneGeometry(5.6, .9), new THREE.MeshStandardMaterial({ map: textTex('MAPLE SCHOOL', { bg: '#2b3a67', fg: '#ffd34d', size: 64, w: 512, h: 96 }) })); gt.position.set(0, 6.3, 0); G.add(gt); G.add(at(box(6.0, 1.0, .1, '#2b3a67', .03), 0, 6.3, -.06));
  G.traverse(m => { if (m.isMesh) m.castShadow = true; }); item(set, 'gate', G, [0, 0, -4.2]);
  const mic = new THREE.Group(); mic.add(at(box(.14, .7, .14, '#1b1b1b', .04), 0, 0, 0)); const mb = new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 10), mat('#555')); mb.position.y = .42; mic.add(mb); mic.add(at(box(.3, .22, .3, '#d71920', .03), 0, .12, 0)); item(set, 'mic', mic, [0, 0, 0]);
  const cam = new THREE.Group(); cam.add(at(box(.8, .7, 1.4, '#222', .08), 0, 0, 0)); const ln = new THREE.Mesh(new THREE.CylinderGeometry(.28, .3, .5, 14), mat('#111')); ln.rotation.x = Math.PI / 2; ln.position.z = .9; cam.add(ln); item(set, 'tvcam', cam, [0, 0, 0]);
  chainOn(set); return set;
}
export function miaHall() {
  const set = buildHall(); const S = set.scene;
  addChars(set, ['mia', 'theo', 'sciTeacher']); for (const k of ['mia', 'theo', 'sciTeacher']) Object.assign(set.chars[k].home, { x: -40, z: 0 });
  item(set, 'phone', makePhone(), [0, 0, 0]);
  const gs = new THREE.Mesh(new THREE.PlaneGeometry(2.0, .6), new THREE.MeshStandardMaterial({ map: textTex('GIRLS', { bg: '#ff6b9d', fg: '#fff', size: 60, w: 320, h: 96 }) })); S.add(at(gs, -12.5, 5.3, -4.97));
  const cp = new THREE.Group();
  const cph = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.5), new THREE.MeshStandardMaterial({ map: canvasTex(256, 192, (g, w, h) => { g.fillStyle = '#ffd6e6'; g.fillRect(0, 0, w, h); g.fillStyle = '#f3c99b'; g.fillRect(50, 60, 60, 60); g.fillStyle = '#5a3418'; g.fillRect(46, 46, 68, 22); g.fillStyle = '#f1cfae'; g.fillRect(146, 60, 60, 60); g.fillStyle = '#24160f'; g.fillRect(142, 46, 68, 22); g.fillStyle = '#ff6b9d'; g.fillRect(138, 66, 8, 24); g.fillRect(206, 66, 8, 24); g.fillStyle = '#2fb36b'; g.fillRect(40, 120, 80, 72); g.fillStyle = '#7a5cc4'; g.fillRect(136, 120, 80, 72); g.fillStyle = '#ff3b6b'; g.font = '60px sans-serif'; g.textAlign = 'center'; g.fillText('\u2665', 128, 70); g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(0, 0, w, h); }) }));
  const cps = new THREE.Mesh(new THREE.PlaneGeometry(3.0, .8), new THREE.MeshStandardMaterial({ map: textTex('COUPLE OF THE YEAR', { bg: '#ff6b9d', fg: '#fff', size: 52, w: 640, h: 150 }) }));
  cph.position.set(0, .5, 0); cps.position.set(0, -.75, 0); cp.add(cph, cps);
  item(set, 'cpl', cp, [4, 4.7, -5.04]);
  const rs = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .6), new THREE.MeshStandardMaterial({ map: textTex('RESTROOM', { bg: '#ffffff', fg: '#2b3a67', size: 60, w: 384, h: 96 }) })); S.add(at(rs, -12.5, 6.1, -4.98));
  item(set, 'key', makeKey(), [0, 0, 0]);
  chainOn(set); return set;
}
export function miaClass() {
  const set = buildClass();
  addChars(set, ['miaKid', 'heroKid', 'mia', 'valdini', 'principal', 'theo', 'sciTeacher']); for (const n of ['miaKid', 'heroKid', 'mia', 'valdini', 'principal', 'theo', 'sciTeacher']) Object.assign(set.chars[n].home, { x: -40, z: 0 });
  Object.assign(set.boards, { q: boardTex(['3x + 4 = 25', 'x = ?']), a: boardTex(['3x + 4 = 25', 'x = 7']), adv: boardTex(['ADVANCED MATH', 'x\u00b2 + 5x - 14 = 0']), reg: boardTex(['REGULAR CLASS', '2 + 2 = 4']) });
  item(set, 'marker', box(.14, .55, .14, '#2b6fff', .04), [0, 0, 0]);
  item(set, 'notebook', makeNotebook(), [0, 0, 0]);
  const S = set.scene;
  S.add(at(box(5, .25, 2.4, '#e8e8e8', .04), 7, 2.4, -6.8)); for (const [dx, dz] of [[-2.3, -1], [2.3, -1], [-2.3, 1], [2.3, 1]]) S.add(at(box(.18, 2.3, .18, '#777', .02), 7 + dx, 1.15, -6.8 + dz));
  const cage = new THREE.Group(); const wm = mat('#c9ced6', { r: .3 });
  for (let i = 0; i <= 8; i++) { cage.add(at(box(.05, 1.6, .05, wm, .01), -1.2 + i * .3, .8, .7)); cage.add(at(box(.05, 1.6, .05, wm, .01), -1.2 + i * .3, .8, -.7)); }
  for (let i = 0; i <= 4; i++) { cage.add(at(box(.05, 1.6, .05, wm, .01), -1.2, .8, -.7 + i * .35)); cage.add(at(box(.05, 1.6, .05, wm, .01), 1.2, .8, -.7 + i * .35)); }
  cage.add(at(box(2.5, .08, 1.5, '#a0a6ae', .02), 0, 1.6, 0)); cage.add(at(box(2.5, .1, 1.5, '#5b6a7a', .02), 0, .05, 0));
  item(set, 'cage', cage, [6.6, 2.52, -6.8], true); item(set, 'rabbit', makeRabbit(), [6.6, 2.6, -6.8], true);
  const note = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .8), new THREE.MeshStandardMaterial({ map: canvasTex(256, 186, (g, w, h) => { g.fillStyle = '#fff7a8'; g.fillRect(0, 0, w, h); g.fillStyle = '#333'; g.font = '30px LG, sans-serif'; g.textAlign = 'center'; g.fillText('CHECK THE', w / 2, 70); g.fillText('CAGE EVERY', w / 2, 110); g.fillText('DAY!', w / 2, 150); }) }));
  note.rotation.x = -1.2; item(set, 'note', note, [8.6, 2.56, -6.4], true);
  chainOn(set); return set;
}
export function buildBus() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#bfe3ff');
  lights(S, { sunPos: [-14, 18, 6], sunI: 1.8, hemi: 1.7, shadowSize: 18 });
  S.add(at(plane(12, 30, mat('#5b6270', { r: .9 })), 0, 0, 0)); S.add(at(plane(1.6, 30, mat('#3e444f', { r: .9 })), 0, .01, 0));
  for (const sx of [-1, 1]) { S.add(at(box(.4, 3.4, 30, '#f2c230', 0), 5.9 * sx, 1.7, 0)); S.add(at(box(.4, 2.2, 30, '#f2c230', 0), 5.9 * sx, 7.4, 0));
    for (let z = -13.5; z <= 13.5; z += 3) S.add(at(box(.45, 3.0, .35, '#f2c230', 0), 5.9 * sx, 4.9, z));
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(30, 3.0), new THREE.MeshBasicMaterial({ map: canvasTex(512, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8fd0ff'); gr.addColorStop(.62, '#d9f1ff'); gr.addColorStop(.63, '#6fbf5a'); gr.addColorStop(1, '#4f9a44'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#3f8f45'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(i * 40 + 12, 40, 12, 0, 7); g.fill(); } }) }));
    sky.rotation.y = -Math.PI / 2 * sx; sky.position.set(6.3 * sx, 4.9, 0); S.add(sky); }
  S.add(at(box(12.2, .3, 30, '#eeeeee', 0, { cast: false }), 0, 8.6, 0));
  S.add(at(box(12, 8.6, .4, '#f2c230', 0), 0, 4.3, -15)); S.add(at(box(12, 8.6, .4, '#f2c230', 0), 0, 4.3, 15));
  for (let z = -12; z <= 12; z += 4) S.add(at(box(.6, .1, 2.4, '#fffbe0', .03, { extra: { emissive: '#fff3b0', emissiveIntensity: .7 } }), 0, 8.42, z));
  // seats: rows face -z, two pairs per row
  set.rows = [-9, -5.5, -2, 1.5, 5, 8.5];
  for (const z of set.rows) for (const sx of [-1, 1]) {
    S.add(at(box(4.6, .3, 1.5, '#3f6fbf', .08), 3.1 * sx, 1.6, z)); S.add(at(box(4.6, 2.6, .35, '#3f6fbf', .1), 3.1 * sx, 3.0, z + .75)); S.add(at(box(4.4, 1.4, .3, '#7a8794', .03), 3.1 * sx, .75, z));
  }
  addChars(set, ['hero', 'mia', 'lily', 'jake', 'ava', 'ben', 'max', 'zoe', 'kia', 'noah', 'kevin']);
  const C = set.chars;
  // seat x: window -4.2/4.2 ; aisle -2.0/2.0 ; sitting root at seat z - .15, y 1.1, ry PI
  const seat = (n, x, z) => Object.assign(C[n].home, { x, z: z - .1, ry: Math.PI, y: 1.1 });
  seat('mia', -4.2, -2); Object.assign(C.hero.home, { x: -40, z: 0 });
  seat('lily', 4.3, -2); seat('jake', 2.2, -2); seat('ava', -4.3, -5.5); seat('ben', -2.2, -5.5); seat('max', 2.2, -5.5); seat('zoe', 4.3, 1.5); seat('kia', 2.2, 1.5); seat('noah', -4.3, 5); seat('kevin', -2.2, 5);
  return set;
}
export function buildStage() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#2a1e2e');
  lights(S, { sunPos: [4, 20, 12], sunI: 1.9, hemi: 1.25, sky: '#ffe9d0', ground: '#4a3a3a', shadowSize: 20 });
  const sp = new THREE.SpotLight('#fff1c8', 220, 40, .5, .5, 1.4); sp.position.set(0, 16, 2); sp.target.position.set(0, 2, -8); S.add(sp, sp.target);
  S.add(at(plane(40, 40, mat('#8a5a3a', { r: .7 })), 0, 0, 0));
  S.add(at(box(26, 2.2, 10, '#5a3a24', .05), 0, 1.1, -10)); S.add(at(box(26, .1, 10, '#a06a3a', 0), 0, 2.21, -10));
  const curtain = (x, w) => { const g = new THREE.Group(); for (let i = 0; i < w; i++) g.add(at(box(.9, 12, .5, i % 2 ? '#a3122a' : '#8a0f24', .2), i * .85, 6, (i % 2) * .2)); g.position.set(x, 2.2, -14.5); S.add(g); };
  curtain(-13, 31); S.add(at(box(28, 1.6, .6, '#c9a23a', .1), 0, 13.6, -14));
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(12, 1.8), new THREE.MeshStandardMaterial({ map: textTex('THE GREAT VALDINI', { bg: '#1a0f1f', fg: '#ffd34d', size: 70, w: 900, h: 140 }) })); S.add(at(ban, 0, 11.3, -13.9));
  for (const x of [-13.6, 13.6]) S.add(at(box(1.4, 14, 1.4, '#3a2418', .1), x, 7, -9));
  S.add(at(box(40, 14, .4, '#3a2a3a', 0), 0, 7, -18)); S.add(at(box(.4, 14, 40, '#3a2a3a', 0), -18, 7, 0)); S.add(at(box(.4, 14, 40, '#3a2a3a', 0), 18, 7, 0));
  // props on stage
  S.add(at(box(.8, 2.4, .8, '#1a1a1a', .1), 2.6, 3.4, -7.2)); item(set, 'pillow', makePillow(), [2.6, 4.75, -7.2], true);
  S.add(at(box(2.2, .15, 1.4, '#1a1a1a', .04), -2.8, 4.2, -7.4)); S.add(at(box(.25, 2.0, .25, '#1a1a1a', .03), -2.8, 3.2, -7.4));
  item(set, 'hat', makeTopHat(), [-2.8, 4.3, -7.4], true); item(set, 'rabbit', makeRabbit(), [-2.8, 4.3, -7.4]); item(set, 'key', makeKey(), [0, 0, 0]);
  const ice = new THREE.Group(); ice.add(at(box(3.2, 3.2, 3.2, new THREE.MeshStandardMaterial({ color: '#bfe9ff', transparent: true, opacity: .7, roughness: .1 }), .1), 0, 1.6, 0)); for (const y of [.8, 2.4]) ice.add(at(box(3.4, .18, 3.4, '#888', .04), 0, y, 0)); ice.add(at(box(.6, .7, .2, '#d4af37', .05), 0, 1.6, 1.72)); item(set, 'icebox', ice, [0, 2.2, -11]);
  const safe = new THREE.Group(); safe.add(at(box(3.4, 3.8, 3.0, '#5f6b78', .12, { extra: { metalness: .5 } }), 0, 1.9, 0)); const dial = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .2, 20), mat('#c9ced6')); dial.rotation.x = Math.PI / 2; dial.position.set(0, 2.2, 1.55); safe.add(dial); safe.add(at(box(.9, .2, .2, '#c9ced6', .05), .9, 1.4, 1.55)); item(set, 'safe', safe, [0, 2.2, -11]);
  const bars = new THREE.Group(); for (let i = 0; i < 8; i++) bars.add(at(box(.18, 5, .18, '#444', .04), -2.8 + i * .8, 2.5, 0)); for (const y of [.2, 4.9]) bars.add(at(box(6, .3, .3, '#444', .04), 0, y, 0)); item(set, 'bars', bars, [0, 2.2, -10.2]);
  // audience rows (face -z)
  const aud = [['hero', -4.8, 2], ['mia', 4.8, 2], ['lily', -7.2, 2], ['jake', -2.4, 2], ['ava', 2.4, 2], ['ben', 7.2, 2], ['max', -6, 5.5], ['zoe', -3.6, 5.5], ['kia', -1.2, 5.5], ['noah', 1.2, 5.5], ['kevin', 3.6, 5.5], ['lily2', 6, 5.5], ['jake2', -7.2, 9], ['ava2', -2.4, 9], ['ben2', 2.4, 9], ['zoe2', 7.2, 9]];
  addChars(set, [...aud.map(a => a[0]), 'valdini', 'principal']);
  for (const [n, x, z] of aud) { Object.assign(set.chars[n].home, { x, z: z + .1, ry: Math.PI, y: 1.1 }); S.add(at(box(1.8, .25, 1.4, '#c0392b', .06), x, 1.6, z)); S.add(at(box(1.8, 2.2, .25, '#c0392b', .06), x, 2.8, z + .75)); S.add(at(box(.2, 1.5, .2, '#333', .02), x, .75, z)); }
  Object.assign(set.chars.valdini.home, { x: 0, z: -8.2, ry: 0, y: 2.2 }); Object.assign(set.chars.principal.home, { x: -8, z: -7, ry: .5, y: 2.2 });
  chainOn(set); return set;
}

export function buildAirport() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#dff1ff');
  lights(S, { sunPos: [6, 16, 12], sunI: 2.0, hemi: 1.6, shadowSize: 18 });
  S.add(at(plane(40, 30, mat('#cfd6de', { r: .5 })), 0, 0, 0));
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(30, 7), new THREE.MeshBasicMaterial({ map: canvasTex(1024, 240, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6fbaff'); gr.addColorStop(.7, '#d8efff'); gr.addColorStop(.71, '#8a939c'); gr.addColorStop(1, '#6f7881'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(560, 150, 260, 34, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(520, 150); g.lineTo(620, 60); g.lineTo(660, 60); g.lineTo(610, 150); g.fill(); g.beginPath(); g.moveTo(330, 150); g.lineTo(300, 95); g.lineTo(340, 95); g.lineTo(390, 150); g.fill(); g.fillStyle = '#3b8cff'; for (let i = 0; i < 9; i++) g.fillRect(380 + i * 34, 140, 18, 12); }) }));
  S.add(at(sky, 0, 4.5, -8));
  for (let x = -15; x <= 15; x += 5) S.add(at(box(.4, 7.6, .4, '#5f6b78', .05), x, 4.5, -7.8));
  S.add(at(box(32, .5, .6, '#5f6b78', .05), 0, 8.4, -7.8)); S.add(at(box(32, 1.2, .6, '#5f6b78', .05), 0, .6, -7.8));
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.3), new THREE.MeshStandardMaterial({ map: textTex('GATE 7  •  DEPARTURES', { bg: '#1d2b44', fg: '#ffd34d', size: 56, w: 768, h: 160 }), emissive: '#222', emissiveIntensity: .3 }));
  S.add(at(sign, 3.5, 9.5, -7.4)); S.add(at(box(40, 3, .4, '#e9edf2', 0), 0, 10, -7.9));
  for (let i = 0; i < 6; i++) { const x = -9 + i * 1.6; S.add(at(box(1.4, .25, 1.3, '#2b6cb0', .05), x, 1.5, -3)); S.add(at(box(1.4, 1.4, .25, '#2b6cb0', .05), x, 2.2, -3.6)); S.add(at(box(.15, 1.4, .15, '#666', .02), x, .7, -3)); }
  addChars(set, ['valdini']); Object.assign(set.chars.valdini.home, { x: 2, z: -1, ry: 0 });
  item(set, 'phone', makePhone(), [0, 0, 0]);
  const sc = new THREE.Group(); sc.add(at(box(1.3, 1.7, .7, '#7a2b3a', .1), 0, .95, 0)); sc.add(at(box(.6, .15, .15, '#222', .03), 0, 1.95, 0)); item(set, 'suitcase', sc, [3.8, 0, -1], true);
  return set;
}

export function buildHouse() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#2a2440');
  lights(S, { sunPos: [4, 18, 14], sunI: 1.7, hemi: 1.5, sky: '#fff1dc', ground: '#6a5040', shadowSize: 34 });
  const wood = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#b07a4a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#a46f42' : '#ba8554'; g.fillRect(0, i * 32, w, 30); } }); wood.repeat.set(16, 5);
  S.add(at(plane(64, 20, new THREE.MeshStandardMaterial({ map: wood, roughness: .8 })), 4, 0, 3));
  S.add(at(box(64, 9, .4, '#f3e3c8', 0), 4, 4.5, -6.2));
  S.add(at(box(64, .5, .3, '#d6c3a3', 0), 4, .25, -5.9));
  for (const x of [-7, 6, 20]) S.add(at(box(.4, 9, 6, '#ead6b6', 0), x, 4.5, -3.2));
  S.add(at(box(64, .3, 18, '#fff8ee', 0, { cast: false }), 4, 9.1, 3));
  // --- bedroom (x -24..-7) ---
  const win = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), new THREE.MeshBasicMaterial({ map: canvasTex(256, 192, (g, w, h) => { g.fillStyle = '#1b2350'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(190, 50, 26, 0, 7); g.fill(); g.fillStyle = '#fff'; for (let i = 0; i < 18; i++) g.fillRect((i * 53) % w, (i * 37) % 120, 3, 3); }) }));
  S.add(at(win, -20, 5.2, -5.98)); S.add(at(box(4.4, .3, .3, '#fff', .03), -20, 3.6, -5.9));
  S.add(at(box(3.6, 1.0, 6.4, '#6a4a8a', .1), -15, .9, -2.6)); S.add(at(box(3.7, .5, 6.5, '#5a3a2a', .05), -15, .25, -2.6)); S.add(at(box(3.8, 2.6, .4, '#5a3a2a', .06), -15, 1.3, -5.9));
  S.add(at(box(2.4, .4, 1.2, '#ffffff', .15), -15, 1.6, -5.0));
  S.add(at(box(1.8, .35, 6.0, '#3f8f5a', .15), -18.2, .18, -2.4)); S.add(at(box(1.6, .3, 1.0, '#e8e8e8', .12), -18.2, .45, -4.8));
  S.add(at(box(1.2, 1.6, 1.2, '#8a5a3a', .05), -12, .8, -5.0)); const lamp = new THREE.Mesh(new THREE.CylinderGeometry(.35, .5, .7, 14), new THREE.MeshStandardMaterial({ color: '#ffe9a8', emissive: '#ffcf6a', emissiveIntensity: .5 })); lamp.position.set(-12, 2.2, -5.0); S.add(lamp);
  // --- hallway / entry (x -7..6) ---
  S.add(at(box(2.6, 5.6, .3, '#7a4a2a', .05), 2.5, 2.8, -6.0)); S.add(at(box(.25, .25, .2, '#d4af37', .05), 3.5, 2.8, -5.8));
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.2), new THREE.MeshStandardMaterial({ color: '#9fd0ff' })); S.add(at(fr, -3, 5.4, -5.98)); S.add(at(box(1.8, 1.4, .1, '#8a5a3a', .02), -3, 5.4, -6.0));
  S.add(at(box(2.2, .15, 1.2, '#8a5a3a', .03), -3, 2.6, -5.4));
  // --- kitchen (x 6..20) ---
  for (let x = 7.5; x <= 18.5; x += 2.2) S.add(at(box(2.1, 2.0, 1.0, '#7fb3a8', .04), x, 6.2, -5.6));
  S.add(at(box(8, 2.4, 2.0, '#e8e2d6', .05), 13, 1.2, -1.0)); S.add(at(box(8.2, .2, 2.2, '#5e5e66', .03), 13, 2.5, -1.0));
  S.add(at(box(2.0, .25, 1.3, '#c9ced6', .03, { extra: { metalness: .5 } }), 12, 2.5, -1.0)); const tap = box(.15, .9, .15, '#c9ced6', .02, { extra: { metalness: .6 } }); S.add(at(tap, 12, 3.0, -1.55));
  S.add(at(box(3.0, 2.8, .2, '#ffe9a8', 0), 13, 5.4, -6.0));
  // --- bathroom (x 20..34) ---
  S.add(at(box(2.8, 5.8, .3, '#f4f4f4', .03), 27, 2.9, -6.0));
  const bd = new THREE.Group(); const door = box(2.6, 5.6, .2, '#ffffff', .05); door.position.set(1.3, 2.8, 0); bd.add(door); const knob = box(.2, .2, .3, '#c9a23a', .04); knob.position.set(2.3, 2.8, .15); bd.add(knob); bd.position.set(25.7, 0, -5.7); bd.rotation.y = .5; S.add(bd);
  const bsign = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .5), new THREE.MeshStandardMaterial({ map: textTex('BATHROOM', { bg: '#7fd0ff', fg: '#fff', size: 52, w: 256, h: 80 }) })); S.add(at(bsign, 27, 6.4, -5.84));
  addChars(set, ['hero', 'mia', 'leo', 'miaMom']);
  for (const n of Object.keys(set.chars)) Object.assign(set.chars[n].home, { x: -40, z: 0 });
  item(set, 'plate', makePlate(), [0, 0, 0]); item(set, 'plate2', makePlate(), [0, 0, 0]); item(set, 'bottle', makeBottle(), [0, 0, 0]);
  item(set, 'towel', box(1.1, .18, 2.2, '#ff9ec7', .08), [0, 0, 0]);
  item(set, 'towelHead', makeTowelHead(), [0, 0, 0]);
  const pud = () => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(.32, .25, .5, 16), mat('#ffffff')); c.position.y = .25; g.add(c); const p = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .06, 16), mat('#5a3214')); p.position.y = .5; g.add(p); const sp = box(.06, .55, .04, '#c9ced6', .01); sp.position.set(.1, .6, 0); sp.rotation.z = -.4; g.add(sp); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; };
  item(set, 'pud1', pud(), [0, 0, 0]); item(set, 'pud2', pud(), [0, 0, 0]); item(set, 'scissors', makeScissors(), [0, 0, 0]); item(set, 'sleeve', makeSleeve(), [0, 0, 0]);
  chainOn(set); return set;
}

export function miaCafe() {
  const set = buildCafe(); const S = set.scene;
  addChars(set, ['mia', 'theo']); for (const k of ['mia', 'theo']) Object.assign(set.chars[k].home, { x: -40, z: 0 });
  for (const k of ['rosie', 'bryce', 'popKid', 'kidX']) Object.assign(set.chars[k].home, { x: -40, z: 0 });
  for (const k of ['bag', 'bread', 'nap', 'can']) { set.items[k].visible = false; set.items[k].userData.def = false; }
  for (let i = 1; i <= 5; i++) set.items['n' + i].userData.def = false;
  item(set, 'spag', makePlate(), [-4.0, 2.58, -.85]); item(set, 'fork', makeFork(), [0, 0, 0]); item(set, 'phone', makePhone(), [0, 0, 0]);
  chainOn(set); return set;
}

function makeLasagna() { const g = new THREE.Group(); g.add(at(box(1.5, .3, 1.1, '#9aa3ad', .04), 0, .15, 0)); for (let i = 0; i < 3; i++) g.add(at(box(1.36, .07, .96, i % 2 ? '#f2d38a' : '#c8402c', .02), 0, .33 + i * .07, 0)); g.add(at(box(1.3, .06, .9, '#f4c75a', .03), 0, .54, 0)); for (const [x, z] of [[-.3, -.2], [.25, .15], [.4, -.25], [-.2, .25]]) g.add(at(box(.18, .05, .18, '#d8902a', .02), x, .58, z)); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
function makeAlbum() { const g = new THREE.Group(); g.add(at(box(2.1, .12, 1.4, '#ff8fc8', .04), 0, .06, 0)); for (const x of [-.52, .52]) g.add(at(box(.98, .06, 1.3, '#fffaf0', .02), x, .15, 0));
  const ph = new THREE.Mesh(new THREE.PlaneGeometry(.75, .9), new THREE.MeshStandardMaterial({ map: canvasTex(160, 192, (c, w, h) => { c.fillStyle = '#d9c7a0'; c.fillRect(0, 0, w, h); c.fillStyle = '#f3c99b'; c.fillRect(50, 70, 60, 56); c.fillStyle = '#9aa3ad'; c.fillRect(40, 30, 80, 54); c.fillStyle = '#2fb36b'; c.fillRect(42, 126, 76, 60); c.fillStyle = '#5ab0ff'; c.fillRect(58, 96, 8, 20); c.fillRect(94, 96, 8, 20); c.strokeStyle = '#fff'; c.lineWidth = 10; c.strokeRect(0, 0, w, h); }) }));
  ph.rotation.x = -Math.PI / 2; ph.position.set(.52, .19, 0); g.add(ph); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
function makeBucket() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.62, .5, .85, 20, 1, true), new THREE.MeshStandardMaterial({ color: '#8fa0b3', metalness: .4, roughness: .4, side: THREE.DoubleSide })); g.add(b); const top = new THREE.Mesh(new THREE.CircleGeometry(.5, 20), b.material); top.rotation.x = Math.PI / 2; top.position.y = -.42; g.add(top); const hd = new THREE.Mesh(new THREE.TorusGeometry(.6, .03, 6, 20, Math.PI), mat('#555')); hd.position.y = .1; g.add(hd); g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g; }
export function heroHouse() {
  const set = buildHouse(); const S = set.scene;
  const re = { '#f3e3c8': '#d6ebf7', '#ead6b6': '#c4dced', '#7fb3a8': '#e8a96a', '#6a4a8a': '#2b6fd6', '#d6c3a3': '#a9c4d6', '#ffe9a8': '#fff3c4' };
  S.traverse(m => { if (m.isMesh && m.material && m.material.color && !m.userData.keep) { const h = '#' + m.material.color.getHexString(); if (re[h]) { m.material = m.material.clone(); m.material.color.set(re[h]); } } });
  addChars(set, ['heroMom', 'heroKid']); for (const n of ['heroMom', 'heroKid']) Object.assign(set.chars[n].home, { x: -40, z: 0 });
  // dining table in the entry room
  S.add(at(box(6.0, .22, 2.8, '#8a5a3a', .04), -.8, 2.4, 1.6)); for (const [dx, dz] of [[-2.7, -1.1], [2.7, -1.1], [-2.7, 1.1], [2.7, 1.1]]) S.add(at(box(.2, 2.3, .2, '#6a4a2a', .02), -.8 + dx, 1.15, 1.6 + dz));
  for (const x of [-2.6, .0]) S.add(at(box(1.6, .2, 1.4, '#c0392b', .04), x, 1.0, -.25));
  S.add(at(box(1.4, .2, 1.6, '#c0392b', .04), 3.2, 1.0, 1.6));
  item(set, 'lasagna', makeLasagna(), [-1.4, 2.52, 1.7], true);
  item(set, 'album', makeAlbum(), [0, 0, 0]); item(set, 'phone', makePhone(), [0, 0, 0]); item(set, 'bucket', makeBucket(), [0, 0, 0]);
  return set;
}

// ================= BILLIONAIRE STORY =================
function recolor(S, re) { S.traverse(m => { if (m.isMesh && m.material && m.material.color) { const h = '#' + m.material.color.getHexString(); if (re[h]) { m.material = m.material.clone(); m.material.color.set(re[h]); } } }); }
function cast(m) { m.traverse(x => { if (x.isMesh) x.castShadow = true; }); return m; }
export function makeRobot() {
  const g = new THREE.Group();
  const bk = new THREE.Mesh(new THREE.CylinderGeometry(.9, .7, 1.5, 20), new THREE.MeshStandardMaterial({ color: '#d6dbe0', metalness: .5, roughness: .4 })); bk.position.y = 1.35; g.add(bk);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.9, .06, 6, 24), mat('#9aa3ad')); rim.rotation.x = Math.PI / 2; rim.position.y = 2.1; g.add(rim);
  g.add(at(box(1.9, .25, 1.4, '#c0392b', .05), 0, .55, 0));
  for (const [x, z] of [[-.75, -.5], [.75, -.5], [-.75, .5], [.75, .5]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .15, 14), mat('#222')); w.rotation.z = Math.PI / 2; w.position.set(x, .22, z); g.add(w); g.add(at(box(.08, .3, .08, '#9aa3ad', .02), x, .4, z)); }
  const fan = new THREE.Group(); for (let i = 0; i < 4; i++) { const b = box(.6, .05, .18, '#5ab0ff', .02); b.rotation.y = i * Math.PI / 2; b.position.set(Math.cos(i * Math.PI / 2) * .3, 0, -Math.sin(i * Math.PI / 2) * .3); fan.add(b); } fan.position.y = 2.25; g.add(fan); g.userData.fan = fan;
  const mop = new THREE.Group(); mop.add(at(box(.1, 2.4, .1, '#c8a060', .02), 0, 1.2, 0)); for (let i = 0; i < 9; i++) mop.add(at(box(.1, .6, .1, '#f4f0e0', .03), -.4 + i * .1, -.1, (i % 3 - 1) * .1)); mop.position.set(-1.1, .3, 0); mop.rotation.z = .35; g.add(mop);
  const eye = box(.5, .3, .1, '#111', .05); eye.position.set(0, 1.7, .86); g.add(eye); for (const x of [-.12, .12]) g.add(at(box(.1, .1, .05, '#7dff8a', .02, { extra: { emissive: '#7dff8a', emissiveIntensity: 1.2 } }), x, 1.7, .92));
  return cast(g);
}
export function makeBat() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.16, .07, 3.0, 16), mat('#c8945a', { r: .5 })); b.position.y = 1.5; g.add(b); g.add(at(box(.24, .5, .24, '#222', .05), 0, .3, 0)); return cast(g); }
export function makeRCCar() { const g = new THREE.Group(); g.add(at(box(1.8, .45, 1.0, '#e63946', .12), 0, .45, 0)); g.add(at(box(.9, .35, .8, '#1a1a1a', .1), -.1, .82, 0)); g.add(at(box(.3, .12, 1.1, '#ffd34d', .03), -.85, .9, 0)); for (const [x, z] of [[.6, .55], [-.6, .55], [.6, -.55], [-.6, -.55]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .2, 16), mat('#111')); w.rotation.x = Math.PI / 2; w.position.set(x, .26, z); g.add(w); } const ant = box(.04, .9, .04, '#333', .01); ant.position.set(-.6, 1.1, .3); g.add(ant); const st = new THREE.Mesh(new THREE.PlaneGeometry(.5, .25), new THREE.MeshStandardMaterial({ map: textTex('7', { bg: '#ffffff', fg: '#e63946', size: 100, w: 128, h: 64 }) })); st.position.set(.2, .45, .51); g.add(st); return cast(g); }
export function makeTrophy() { const g = new THREE.Group(); const gm = new THREE.MeshStandardMaterial({ color: '#ffcc33', metalness: .3, roughness: .28, emissive: '#6a4400', emissiveIntensity: .5 }); const base = new THREE.Mesh(new THREE.CylinderGeometry(.7, .8, .5, 20), mat('#3a2a1a')); base.position.y = .25; g.add(base); const st = new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, .8, 14), gm); st.position.y = .9; g.add(st); const cup = new THREE.Mesh(new THREE.SphereGeometry(.75, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), gm); cup.rotation.x = Math.PI; cup.position.y = 2.0; g.add(cup); const lip = new THREE.Mesh(new THREE.CylinderGeometry(.78, .78, .1, 24), gm); lip.position.y = 2.0; g.add(lip); for (const s of [1, -1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.32, .07, 8, 16), gm); h.position.set(.85 * s, 1.75, 0); g.add(h); } return cast(g); }
function makeBalloon(c) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 12), new THREE.MeshStandardMaterial({ color: c, roughness: .25 })); b.scale.y = 1.2; b.position.y = 2.4; g.add(b); g.add(at(box(.03, 1.9, .03, '#eeeeee', .005), 0, 1.0, 0)); return cast(g); }
function makeCereal() { const g = new THREE.Group(); const bx = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.3, .35), [mat('#ffcc33'), mat('#ffcc33'), mat('#ffcc33'), mat('#ffcc33'), new THREE.MeshStandardMaterial({ map: textTex('CRUNCH', { bg: '#ff8a1f', fg: '#fff', size: 44, w: 192, h: 256 }) }), mat('#ff8a1f')]); bx.position.y = .65; g.add(bx); return cast(g); }
function makeWaffle() { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .06, 20), mat('#ffffff')); g.add(p); const w = box(.8, .12, .8, '#e0a040', .04); w.position.y = .1; g.add(w); for (let i = -1; i <= 1; i++) { g.add(at(box(.82, .05, .06, '#b87a28', .01), 0, .17, i * .22)); g.add(at(box(.06, .05, .82, '#b87a28', .01), i * .22, .17, 0)); } g.add(at(box(.2, .06, .2, '#fff2a0', .02), .1, .2, .05)); return cast(g); }
function makeTicket() { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .55), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, map: canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#ffe14d'; g.fillRect(0, 0, w, h); g.fillStyle = '#d71920'; g.font = '40px LG, sans-serif'; g.textAlign = 'center'; g.fillText('LOTTO', w / 2, 52); g.fillStyle = '#222'; g.font = '28px sans-serif'; g.fillText('7  13  21  42', w / 2, 98); g.strokeStyle = '#d71920'; g.lineWidth = 6; g.setLineDash([10, 8]); g.strokeRect(6, 6, w - 12, h - 12); }) })); const g = new THREE.Group(); g.add(m); return g; }
function makeSold() { const g = new THREE.Group(); g.add(at(box(.16, 3.0, .16, '#ffffff', .02), 0, 1.5, 0)); const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.2), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, map: textTex('SOLD!', { bg: '#d71920', fg: '#fff', size: 96, w: 384, h: 210 }) })); sg.position.set(0, 2.6, .1); g.add(sg); g.add(at(box(2.3, .12, .12, '#ffffff', .02), 0, 3.25, 0)); return cast(g); }
function makeTacoTruck() { const T = new THREE.Group(); T.add(at(box(7.0, 3.4, 3.0, '#ffb627', .2), 0, 2.2, 0)); T.add(at(box(2.4, 2.4, 2.9, '#ffb627', .2), 4.6, 1.7, 0)); T.add(at(box(1.4, 1.1, 2.95, '#bfe6ff', .08), 5.0, 2.4, 0)); T.add(at(box(3.6, 1.4, .1, '#3a2a1a', .04), -.4, 2.6, 1.51)); T.add(at(box(3.9, .14, .7, '#e63946', .03), -.4, 1.85, 1.8));
  for (const x of [-2.4, 4.2]) for (const z of [1.45, -1.45]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, .45, 18), mat('#1a1a1a')); w.rotation.x = Math.PI / 2; w.position.set(x, .7, z); T.add(w); }
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.0), new THREE.MeshStandardMaterial({ map: textTex('UNCLE TACOS', { bg: '#e63946', fg: '#ffe14d', size: 74, w: 640, h: 140 }) })); sg.position.set(-.4, 4.4, 0); T.add(sg); T.add(at(box(4.8, 1.2, .2, '#e63946', .03), -.4, 4.4, -.12));
  return cast(T); }

export function partyHouse() {
  const set = buildHouse(); const S = set.scene;
  recolor(S, { '#f3e3c8': '#fff0b8', '#ead6b6': '#ffe08a', '#d6c3a3': '#f2c46b' });
  addChars(set, ['heroKidP', 'uncle', 'aunt', 'clown', 'pkA', 'pkB', 'pkC', 'heroMom']); for (const n of ['heroKidP', 'uncle', 'aunt', 'clown', 'pkA', 'pkB', 'pkC', 'heroMom']) Object.assign(set.chars[n].home, { x: -40, z: 0 });
  S.add(at(box(6.0, .22, 2.8, '#ffffff', .04), -.8, 2.4, 1.6)); S.add(at(box(6.2, .5, 3.0, '#ff9ec7', .04), -.8, 2.15, 1.6)); for (const [dx, dz] of [[-2.7, -1.1], [2.7, -1.1], [-2.7, 1.1], [2.7, 1.1]]) S.add(at(box(.2, 2.3, .2, '#6a4a2a', .02), -.8 + dx, 1.15, 1.6 + dz));
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 1.3), new THREE.MeshStandardMaterial({ map: textTex('HAPPY BIRTHDAY!', { bg: '#3b8cff', fg: '#fff', size: 78, w: 760, h: 132 }) })); S.add(at(ban, -.5, 7.4, -5.95));
  for (let i = 0; i < 14; i++) S.add(at(box(.5, .6, .05, ['#ff4d8d', '#ffd34d', '#7dff8a', '#5ab0ff'][i % 4], .02), -6.0 + i * .9, 8.4 - (i % 2) * .25, -5.9));
  for (const [x, z, c] of [[-6.0, -4.6, '#ff4d8d'], [-5.3, -4.9, '#ffd34d'], [4.6, -4.7, '#5ab0ff'], [5.3, -4.4, '#7dff8a'], [-6.2, 3.5, '#b06cff'], [5.4, 3.8, '#ff6a3d']]) S.add(at(makeBalloon(c), x, 2.6, z));
  item(set, 'cake', makeCake(), [-.8, 2.52, 1.4], true);
  const slice = new THREE.Group(); slice.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .05, 16), mat('#ffffff')), 0, 0, 0)); slice.add(at(box(.4, .35, .3, '#fff0f5', .04), 0, .2, 0)); slice.add(at(box(.42, .08, .32, '#ff7aa2', .02), 0, .4, 0)); item(set, 'slice', cast(slice), [-.8, 2.52, .5]);
  item(set, 'cereal', makeCereal(), [0, 0, 0]); item(set, 'waffle', makeWaffle(), [0, 0, 0]);
  S.add(at(box(3.4, .2, 1.8, '#8a5a3a', .03), -21, 2.4, -4.9)); for (const [dx, dz] of [[-1.5, -.75], [1.5, -.75], [-1.5, .75], [1.5, .75]]) S.add(at(box(.18, 2.3, .18, '#6a4a2a', .02), -21 + dx, 1.15, -4.9 + dz));
  S.add(at(box(1.5, .2, 1.4, '#3b8cff', .04), -21, 1.25, -3.0)); S.add(at(box(1.5, 1.6, .2, '#3b8cff', .04), -21, 2.1, -2.3)); for (const [dx, dz] of [[-.6, -.5], [.6, -.5], [-.6, .5], [.6, .5]]) S.add(at(box(.12, 1.2, .12, '#333', .02), -21 + dx, .6, -3.0 + dz));
  const pf = new THREE.Group(); pf.add(at(box(1.0, 1.2, .1, '#8a5a3a', .02), 0, 0, 0)); const ph = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.0), new THREE.MeshStandardMaterial({ map: canvasTex(128, 160, (g, w, h) => { g.fillStyle = '#f4e3c0'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8c4a0'; g.fillRect(34, 30, 60, 60); g.fillStyle = '#eee'; g.fillRect(30, 22, 68, 16); g.fillStyle = '#9a3a2a'; g.fillRect(24, 92, 80, 68); g.fillStyle = '#333'; g.fillRect(44, 54, 12, 6); g.fillRect(72, 54, 12, 6); g.fillRect(50, 72, 28, 5); }) })); ph.position.z = .06; pf.add(ph); pf.rotation.set(-.15, .35, 0); item(set, 'frame', cast(pf), [-22.2, 3.1, -5.3], true);
  item(set, 'rc', makeRCCar(), [-20.4, 2.5, -4.9], true);
  const sp = new THREE.Group(); const hd = box(.12, 2.2, .06, '#c9ced6', .02, { extra: { metalness: .6, roughness: .2 } }); hd.position.y = -1.4; sp.add(hd); const bw = new THREE.Mesh(new THREE.SphereGeometry(.5, 20, 14), new THREE.MeshStandardMaterial({ color: '#dfe4ea', metalness: .55, roughness: .15 })); bw.scale.set(1, 1.35, .25); sp.add(bw); const rf = new THREE.Mesh(new THREE.CircleGeometry(.42, 20), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#c9d1db'; g.fillRect(0, 0, w, h); g.save(); g.translate(64, 64); g.scale(1, -1.2); g.fillStyle = '#f3c99b'; g.fillRect(-24, -22, 48, 48); g.fillStyle = '#5a3418'; g.fillRect(-27, -34, 54, 16); g.fillStyle = '#222'; g.fillRect(-14, -6, 8, 8); g.fillRect(6, -6, 8, 8); g.restore(); g.fillStyle = '#d9a400'; g.font = '22px sans-serif'; g.textAlign = 'center'; g.fillText('$...', 64, 22); }) })); rf.scale.y = 1.3; rf.position.z = .13; sp.add(rf); sp.rotation.x = -.2; item(set, 'spoon', sp, [0, 0, 0]);
  return set;
}
export function billStreet() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#59b0ff'); gr.addColorStop(1, '#d6efff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  lights(S, { sunPos: [-12, 26, 22], shadowSize: 30, sunI: 2.3 });
  S.add(at(plane(200, 120, mat('#78cc64')), 0, -.01, 0));
  S.add(at(plane(200, 7, mat('#4a4f5a', { r: .9 })), 0, .01, 4.5)); for (let x = -100; x < 100; x += 6) S.add(at(plane(3, .25, mat('#f5f5f5')), x, .02, 4.5));
  S.add(at(box(200, .3, 2.2, '#cfcac0', 0), 0, .15, .1));
  const house = (x, wall, roof, door) => { const g = new THREE.Group(); g.add(at(box(9, 6, 6, wall, .05), 0, 3, 0)); const r = new THREE.Mesh(new THREE.ConeGeometry(6.8, 3.4, 4), mat(roof)); r.rotation.y = Math.PI / 4; r.scale.z = .75; r.position.y = 7.7; g.add(r); g.add(at(box(1.8, 3.4, .2, door, .04), 0, 1.7, 3.02)); for (const s of [-1, 1]) { g.add(at(box(1.8, 1.6, .15, '#bfe6ff', .03), 2.8 * s, 3.6, 3.02)); g.add(at(box(2.0, .2, .3, '#ffffff', .02), 2.8 * s, 2.75, 3.08)); } g.add(at(box(2.4, .3, 7.0, '#cfcac0', 0), 0, .15, 5.5)); g.position.set(x, 0, -8); S.add(cast(g)); };
  house(-14, '#f4c7a1', '#a0423a', '#5a3a22'); house(0, '#bfe0c8', '#4a5a7a', '#a4643a'); house(14, '#cfd8f2', '#7a3a3a', '#2b3a67');
  for (const x of [-21, -7, 7, 21]) { const t = new THREE.Group(); t.add(at(box(.6, 3, .6, '#7a5230', .03), 0, 1.5, 0)); const c = new THREE.Mesh(new THREE.SphereGeometry(1.6, 12, 10), mat('#3fae4f')); c.position.y = 3.8; t.add(c); t.position.set(x, 0, -2.5); S.add(cast(t)); }
  addChars(set, ['uncleT', 'neighbor', 'hero', 'heroKid', 'grandpa']); for (const n of Object.keys(set.chars)) Object.assign(set.chars[n].home, { x: -40, z: 0 });
  item(set, 'taco', makeTacoTruck(), [-2, 0, 4.6]); item(set, 'sold', makeSold(), [-3, 0, -.9]); item(set, 'ticket', makeTicket(), [0, 0, 0]); item(set, 'rc', makeRCCar(), [0, 0, 0]);
  chainOn(set); return set;
}
export function buildShow() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a1036'); gr.addColorStop(1, '#3a1f5c'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  lights(S, { sunPos: [4, 20, 12], shadowSize: 12, sunI: 2.0, hemi: 1.1, sky: '#d9c8ff', ground: '#3a2a5a' });
  const sp = new THREE.SpotLight('#fff4d0', 60, 40, .45, .5, 1.2); sp.position.set(0, 16, 6); sp.target.position.set(0, 0, 0); S.add(sp, sp.target);
  S.add(at(plane(80, 80, mat('#2a1d45')), 0, 0, 0));
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, 1.2, 32), mat('#efe6ff')); ped.position.y = .6; ped.receiveShadow = true; ped.castShadow = true; S.add(ped);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.45, .08, 8, 40), new THREE.MeshStandardMaterial({ color: '#ffd34d', emissive: '#ffb000', emissiveIntensity: .8 })); ring.rotation.x = Math.PI / 2; ring.position.y = 1.2; S.add(ring);
  item(set, 'robot', makeRobot(), [0, 1.2, 0]); item(set, 'bat', makeBat(), [0, 1.2, 0]); item(set, 'rc', makeRCCar(), [0, 1.2, 0]); item(set, 'trophy', makeTrophy(), [0, 1.2, 0]); item(set, 'sandwich', makeSandwich(), [0, 1.2, 0]); item(set, 'trumpet', makeTrumpet(), [0, 0, 0]);
  addChars(set, ['chase', 'theo', 'sterling']); for (const k of ['chase', 'theo', 'sterling']) Object.assign(set.chars[k].home, { x: -40, z: 0 });
  return set;
}
export function billHall() {
  const set = miaHall(); item(set, 'jcart', makeJCart(), [0, 0, 0]); item(set, 'trumpet', makeTrumpet(), [0, 0, 0]);
  addChars(set, ['miaB', 'janitor', 'chase']); for (const k of ['miaB', 'janitor', 'chase']) Object.assign(set.chars[k].home, { x: -40, z: 0 });
  return set;
}
export function billFront() {
  const set = miaFront(); item(set, 'gift1', makeGift('#e63946'), [0, 0, 0]); item(set, 'gift2', makeGift('#3b8cff', '#fff', .8), [0, 0, 0]); item(set, 'gift3', makeGift('#7dd87d', '#ff4d8d', .6), [0, 0, 0]);
  addChars(set, ['sterling', 'chase', 'theo', 'miaB', 'dad', 'janitor']); for (const k of ['sterling', 'chase', 'theo', 'miaB', 'dad', 'janitor']) Object.assign(set.chars[k].home, { x: -40, z: 0 });
  return set;
}

export function buildBath() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#cfe6f2'); lights(S, { sunPos: [4, 16, 12], shadowSize: 20, sunI: 1.6, hemi: 1.6, sky: '#f2fbff', ground: '#8aa0b0' });
  const ft = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#9fd0e6'; g.fillRect(0, 0, 64, 64); g.fillRect(64, 64, 64, 64); }); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(12, 12);
  const wt = canvasTex(64, 64, (g, w, h) => { g.fillStyle = '#e6f4fa'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8d6e2'; g.lineWidth = 3; g.strokeRect(0, 0, w, h); }); wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.repeat.set(14, 6);
  const WM = () => new THREE.MeshStandardMaterial({ map: wt, roughness: .6 });
  // real room (z > -5) and mirrored room (z < -5)
  for (const sgn of [1, -1]) { const fl = plane(30, 14, new THREE.MeshStandardMaterial({ map: ft, roughness: .5 })); fl.position.set(0, 0, -5 + sgn * 7); S.add(fl); if (sgn < 0) S.add(at(box(30, 9, .4, WM(), 0), 0, 4.5, -5 + sgn * 9.5)); S.add(at(box(30, .3, 14, '#ffffff', 0, { cast: false }), 0, 9.1, -5 + sgn * 7)); }
  // wall with mirror hole (x -3..3, y 3.2..7.4)
  S.add(at(box(12, 9, .4, WM(), 0), -9, 4.5, -5.2)); S.add(at(box(12, 9, .4, WM(), 0), 9, 4.5, -5.2)); S.add(at(box(6, 3.2, .4, WM(), 0), 0, 1.6, -5.2)); S.add(at(box(6, 1.7, .4, WM(), 0), 0, 8.25, -5.2));
  const fr = (w, h, x, y) => S.add(at(box(w, h, .3, '#d4af37', .03), x, y, -5.0)); fr(6.4, .2, 0, 7.45); fr(6.4, .2, 0, 3.15); fr(.2, 4.4, -3.1, 5.3); fr(.2, 4.4, 3.1, 5.3);
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(6, 4.2), new THREE.MeshStandardMaterial({ color: '#bfe6ff', transparent: true, opacity: .14, roughness: .05, metalness: .2 })); gl.position.set(0, 5.3, -5.0); S.add(gl);
  // sinks (real + mirrored)
  for (const sgn of [1, -1]) { S.add(at(box(6.4, .5, 1.8, '#ffffff', .1), 0, 2.9, -5 + sgn * 1.1)); S.add(at(box(1.2, 2.6, 1.0, '#e8e8e8', .05), 0, 1.3, -5 + sgn * 1.0)); S.add(at(box(.2, .6, .2, '#c9ced6', .03, { extra: { metalness: .6 } }), 0, 3.4, -5 + sgn * .4)); }
  // stalls on the right (real side only)
  for (const x of [7, 10.5]) { S.add(at(box(.2, 6, 3.6, '#7fb3d6', .03), x - 1.7, 3.4, -3.2)); S.add(at(box(3.2, 5.4, .2, '#7fb3d6', .03), x, 3.1, -1.4)); }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .6), new THREE.MeshStandardMaterial({ map: textTex('BOYS', { bg: '#3b8cff', fg: '#fff', size: 60, w: 320, h: 96 }) })); S.add(at(sign, -9, 6.6, -4.98));
  addChars(set, ['hero', 'heroM']); for (const n of ['hero', 'heroM']) Object.assign(set.chars[n].home, { x: -40, z: 0 });
  return set;
}

export function makeGift(c, r = '#ffd34d', w = 1.0) { const g = new THREE.Group(); g.add(at(box(w, w * .8, w, c, .05), 0, w * .4, 0)); g.add(at(box(w * 1.02, w * .82, .16, r, .02), 0, w * .4, 0)); g.add(at(box(.16, w * .82, w * 1.02, r, .02), 0, w * .4, 0)); const bw = new THREE.Mesh(new THREE.TorusGeometry(.16, .06, 6, 12), mat(r)); bw.position.y = w * .85; g.add(bw); return cast(g); }
export function makeTrumpet() { const g = new THREE.Group(); const gm = new THREE.MeshStandardMaterial({ color: '#ffcc33', metalness: .4, roughness: .25, emissive: '#5a3a00', emissiveIntensity: .4 }); const tube = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 1.6, 10), gm); tube.rotation.x = Math.PI / 2; g.add(tube); const bell = new THREE.Mesh(new THREE.CylinderGeometry(.38, .08, .6, 18, 1, true), gm); bell.material.side = THREE.DoubleSide; bell.rotation.x = Math.PI / 2; bell.position.z = 1.0; g.add(bell); for (let i = 0; i < 3; i++) g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .3, 8), gm), 0, .2, -.2 + i * .18)); const loop = new THREE.Mesh(new THREE.TorusGeometry(.22, .05, 6, 16), gm); loop.rotation.y = Math.PI / 2; loop.position.set(0, -.18, .1); g.add(loop); return cast(g); }
export function makeJCart() { const g = new THREE.Group(); g.add(at(box(2.6, .2, 1.4, '#ffcc00', .04), 0, .5, 0)); g.add(at(box(2.6, .2, 1.4, '#ffcc00', .04), 0, 2.2, 0)); for (const [x, z] of [[-1.2, -.6], [1.2, -.6], [-1.2, .6], [1.2, .6]]) { g.add(at(box(.12, 2.0, .12, '#ffcc00', .02), x, 1.35, z)); const w = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .12, 12), mat('#222')); w.rotation.x = Math.PI / 2; w.position.set(x, .2, z); g.add(w); }
  const bk = new THREE.Mesh(new THREE.CylinderGeometry(.5, .42, .8, 16), mat('#3b8cff')); bk.position.set(-.6, 1.0, 0); g.add(bk); const bin = box(.9, 1.4, .9, '#555b66', .06); bin.position.set(.7, 1.3, 0); g.add(bin); const mop = new THREE.Group(); mop.add(at(box(.08, 3.4, .08, '#c8a060', .02), 0, 1.7, 0)); mop.add(at(box(.5, .5, .5, '#e8e2cc', .1), 0, .1, 0)); mop.position.set(-.6, .8, 0); mop.rotation.z = .12; g.add(mop); g.add(at(box(.5, .8, .4, '#7dd87d', .04), .2, 2.7, -.2)); return cast(g); }

// ================= BILLION: classroom + cafeteria =================
function makeMilk() { const g = new THREE.Group(); g.add(at(box(.42, .6, .42, '#ffffff', .04), 0, .3, 0)); g.add(at(box(.44, .18, .44, '#3b8cff', .02), 0, .42, 0)); const r = at(box(.42, .22, .3, '#ffffff', .02), 0, .7, 0); r.rotation.x = .5; g.add(r); return cast(g); }
function makePuddle() { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .15, metalness: 0, transparent: true, opacity: .92 })); m.rotation.x = -Math.PI / 2; m.scale.set(1.2, .8, 1); const g = new THREE.Group(); g.add(m); return g; }
function makeMop() { const g = new THREE.Group(); const h = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 4.2, 10), mat('#c8a26a')); h.position.y = 2.3; g.add(h); g.add(at(box(.9, .18, .3, '#5b6a7a', .03), 0, .3, 0)); for (let i = 0; i < 9; i++) g.add(at(box(.08, .35, .2, '#e8e2cf', .02), -.4 + i * .1, .1, 0)); return cast(g); }
function makeCoin() { const m = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .05, 24), new THREE.MeshStandardMaterial({ color: '#d4a12a', metalness: .6, roughness: .3, emissive: '#7a5200', emissiveIntensity: .35 })); m.rotation.x = Math.PI / 2; const g = new THREE.Group(); g.add(m); return cast(g); }
export function billClass() {
  const set = buildClass();
  addChars(set, ['chase', 'miaB', 'theo']); for (const n of ['chase', 'miaB', 'theo']) Object.assign(set.chars[n].home, { x: -40, z: 0 });
  set.boards.jobs = boardTex(['WHAT DO YOUR', 'PARENTS DO?']);
  item(set, 'phone', makePhone(), [0, 0, 0]);
  return set;
}
export function billCafe() {
  const set = buildCafe();
  addChars(set, ['chase', 'miaB', 'theo']); for (const n of ['chase', 'miaB', 'theo', 'popKid', 'kidX', 'rosie', 'bryce', 'kevin', 'max']) Object.assign(set.chars[n].home, { x: -40, z: 0 });
  for (const k of ['bag', 'bread', 'nap', 'can']) { set.items[k].visible = false; set.items[k].userData.def = false; }
  for (let i = 1; i <= 5; i++) set.items['n' + i].userData.def = false;
  item(set, 'milk', makeMilk(), [0, 0, 0]); item(set, 'puddle', makePuddle(), [0, .03, 0]); item(set, 'mop', makeMop(), [0, 0, 0]); item(set, 'coin', makeCoin(), [0, 0, 0]);
  return set;
}

// ================= BILLION: hallway props (part 5) =================
function makeGogglesItem(color = '#7fd8ff') { const g = new THREE.Group(); const band = box(1.0, .12, .08, '#3a3a3a', .03); g.add(band); for (const s of [1, -1]) { const fr = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .18, 16), mat('#6b4a2a', { r: .5 })); fr.rotation.x = Math.PI / 2; fr.position.set(.27 * s, 0, .08); g.add(fr); const ln = new THREE.Mesh(new THREE.CylinderGeometry(.19, .19, .2, 16), new THREE.MeshStandardMaterial({ color, metalness: .3, roughness: .15, emissive: color, emissiveIntensity: .25 })); ln.rotation.x = Math.PI / 2; ln.position.set(.27 * s, 0, .1); g.add(ln); } return cast(g); }
function makeTrashBag() { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.SphereGeometry(.75, 16, 12), new THREE.MeshStandardMaterial({ color: '#1d1f24', roughness: .35, metalness: .1 })); m.scale.set(1, 1.15, .9); m.position.y = .8; g.add(m); g.add(at(box(.3, .35, .3, '#1d1f24', .08), 0, 1.75, 0)); return cast(g); }
function makeBall() { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.22, 0), mat('#f4f4f4')); const g = new THREE.Group(); g.add(m); return cast(g); }
function makeNote() { const g = new THREE.Group(); g.add(at(box(.6, .42, .03, '#fff7a8', .01), 0, 0, 0)); return cast(g); }
function makeJunk(i) { const cols = ['#e63946', '#ffd23b', '#7cc76b', '#3b8cff', '#f4f4f4', '#c48a4a', '#ff8a1f', '#9b6cff']; const k = i % 4; let m; if (k === 0) m = box(.4, .5, .4, cols[i % 8], .05); else if (k === 1) { m = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, .45, 10), mat(cols[i % 8])); } else if (k === 2) m = new THREE.Mesh(new THREE.IcosahedronGeometry(.2, 0), mat('#f4f4f4')); else m = box(.5, .06, .35, cols[(i + 3) % 8], .02); const g = new THREE.Group(); g.add(m); return cast(g); }
function makeLockerDoor() { const g = new THREE.Group(); const d = box(1.3, 4.4, .08, '#d6493f', .03); d.position.set(.65, 2.3, 0); g.add(d); for (let i = 0; i < 4; i++) g.add(at(box(.8, .06, .02, '#a8362e', .01), .65, 3.9 - i * .18, .05)); g.add(at(box(.08, .35, .06, '#ccc', .01), 1.15, 2.4, .06)); return cast(g); }
export function billHall5() {
  const set = billHall();
  item(set, 'note', makeNote(), [0, 0, 0]); item(set, 'ball', makeBall(), [0, 0, 0]); item(set, 'tbag', makeTrashBag(), [0, 0, 0]); item(set, 'mop', makeMop(), [0, 0, 0]);
  item(set, 'gog', makeGogglesItem(), [0, 0, 0]); item(set, 'ldoor', makeLockerDoor(), [-.3, 0, -4.06], true);
  for (let i = 0; i < 14; i++) item(set, 'j' + i, makeJunk(i), [0, 0, 0]);
  return set;
}

// ================= BILLION: invention fair poster (part 6) =================
function fairPosterTex() { return canvasTex(512, 660, (g, w, h) => {
  g.fillStyle = '#1f3c88'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd34d'; g.fillRect(14, 14, w - 28, h - 28); g.fillStyle = '#1f3c88'; g.fillRect(26, 26, w - 52, h - 52);
  g.textAlign = 'center'; g.fillStyle = '#ffd34d'; g.font = '64px LG, sans-serif'; g.fillText('INVENTION', w / 2, 100); g.fillText('FAIR!', w / 2, 168);
  g.fillStyle = '#fff'; g.font = '34px LG, sans-serif'; g.fillText('THIS FRIDAY - GYM', w / 2, 220);
  // Mr. Sterling picture
  g.fillStyle = '#bfe3ff'; g.fillRect(126, 250, 260, 280);
  g.fillStyle = '#f8f8f8'; g.fillRect(176, 400, 160, 130); g.fillStyle = '#222'; g.fillRect(248, 405, 16, 100);
  g.fillStyle = '#f0c8a0'; g.fillRect(196, 290, 120, 110); g.fillStyle = '#d9d9d9'; g.fillRect(190, 272, 132, 34);
  g.fillStyle = '#111'; g.fillRect(206, 325, 44, 22); g.fillRect(262, 325, 44, 22); g.fillRect(244, 330, 24, 6);
  g.fillStyle = '#ffd34d'; g.font = '40px LG, sans-serif'; g.fillText('MR. STERLING', w / 2, 585); g.fillStyle = '#fff'; g.font = '24px LG, sans-serif'; g.fillText('WINNER GETS BUILT & SOLD WORLDWIDE!', w / 2, 625);
}); }
function makeFairPoster() { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.1), new THREE.MeshStandardMaterial({ map: fairPosterTex(), roughness: .8 })); const g = new THREE.Group(); g.add(m); return g; }
function makeSignSheet(extra = false) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.7), new THREE.MeshStandardMaterial({ map: canvasTex(200, 260, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#d71920'; g.font = '26px LG, sans-serif'; g.textAlign = 'center'; g.fillText('SIGN UP', w / 2, 34); g.strokeStyle = '#9fc3ff'; g.lineWidth = 2; for (let y = 56; y < h; y += 20) { g.beginPath(); g.moveTo(10, y); g.lineTo(w - 10, y); g.stroke(); } g.fillStyle = '#2a2a5a'; g.font = '16px LG, sans-serif'; g.textAlign = 'left'; ['CHASE', 'LILY', 'JAKE', 'AVA', 'BEN', 'ZOE', 'NOAH', 'KIA', 'MAX', 'THEO'].forEach((n, i) => g.fillText((i + 1) + '. ' + n, 16, 52 + i * 20)); if (extra) { g.fillStyle = '#1238c8'; g.font = 'bold 17px LG, sans-serif'; g.fillText('11. MIA - ROBOT MOP', 12, 253); g.strokeStyle = '#1238c8'; g.lineWidth = 2; g.beginPath(); g.moveTo(12, 257); g.lineTo(188, 257); g.stroke(); } }) })); const g = new THREE.Group(); g.add(m); return g; }
function makePencil() { const g = new THREE.Group(); g.add(at(box(.08, .7, .08, '#ffcf3b', .01), 0, 0, 0)); g.add(at(box(.08, .12, .08, '#ff8fa3', .01), 0, .4, 0)); return cast(g); }
function makePaperBall() { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.55, 0), new THREE.MeshStandardMaterial({ color: '#2c4a9a', flatShading: true })); const g = new THREE.Group(); g.add(m); return cast(g); }
export function billHall6() {
  const set = billHall5();
  addChars(set, ['principal']); Object.assign(set.chars.principal.home, { x: -40, z: 0 });
  item(set, 'fair', makeFairPoster(), [4, 3.4, -4.0]); item(set, 'sheet', makeSignSheet(), [6.6, 3.0, -4.02]); item(set, 'pencil', makePencil(), [0, 0, 0]); item(set, 'pball', makePaperBall(), [0, 0, 0]);
  return set;
}

// ================= BILLION: bedroom night (part 7) =================
function makeFlatPoster() { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.8), new THREE.MeshStandardMaterial({ map: fairPosterTex(), roughness: .9, side: THREE.DoubleSide })); const g = new THREE.Group(); g.add(m); return g; }
export function billParty7() {
  const set = partyHouse();
  addChars(set, ['theo']); for (const k of ['theo']) Object.assign(set.chars[k].home, { x: -40, z: 0 });
  item(set, 'flat', makeFlatPoster(), [0, 0, 0]);
  return set;
}
export function billHall7() { const set = billHall6(); item(set, 'flat', makeFlatPoster(), [0, 0, 0]); return set; }

// ================= BILLION: junkyard + shed (part 8) =================
function makeJunkCar(c) { const g = new THREE.Group(); g.add(at(box(4.2, 1.3, 2.0, c, .2), 0, .95, 0)); g.add(at(box(2.4, 1.0, 1.8, c, .2), -.2, 2.0, 0)); g.add(at(box(2.2, .8, 1.85, '#2b3440', .1), -.2, 2.05, 0)); for (const [x, z] of [[-1.4, 1], [1.4, 1], [-1.4, -1], [1.4, -1]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .3, 12), mat('#1a1a1a')); w.rotation.x = Math.PI / 2; w.position.set(x, .42, z); g.add(w); } return cast(g); }
function makeFridge() { const g = new THREE.Group(); g.add(at(box(1.6, 3.4, 1.4, '#e8e8e4', .1), 0, 1.7, 0)); g.add(at(box(1.5, .05, .02, '#9aa3ad', .01), 0, 2.4, .71)); g.add(at(box(.08, .9, .1, '#9aa3ad', .02), .6, 2.9, .74)); g.add(at(box(.08, .7, .1, '#9aa3ad', .02), .6, 1.6, .74)); return cast(g); }
function makeTire() { const m = new THREE.Mesh(new THREE.TorusGeometry(.6, .26, 8, 16), mat('#1c1c1c', { r: .9 })); m.rotation.x = Math.PI / 2; const g = new THREE.Group(); g.add(m); return cast(g); }
function makeCanJ(c) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .5, 12), new THREE.MeshStandardMaterial({ color: c, metalness: .5, roughness: .4 })); m.position.y = .25; const g = new THREE.Group(); g.add(m); return cast(g); }
function makeScrap(i) { const cols = ['#6b6b6b', '#8a6a4a', '#3a3a3a', '#9aa3ad', '#5a4a3a']; const g = new THREE.Group(); const m = i % 3 === 0 ? new THREE.Mesh(new THREE.CircleGeometry(.35, 10), new THREE.MeshStandardMaterial({ color: '#141414', roughness: .2 })) : box(.3, .08, .2, cols[i % 5], .02); if (i % 3 === 0) { m.rotation.x = -Math.PI / 2; m.position.y = .02; } g.add(m); return g; }
function makeFlashlight() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.1, .14, .6, 10), mat('#333')); b.rotation.x = Math.PI / 2; g.add(b); const beam = new THREE.Mesh(new THREE.ConeGeometry(1.4, 7, 20, 1, true), new THREE.MeshBasicMaterial({ color: '#fff7c8', transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide })); beam.rotation.x = -Math.PI / 2; beam.position.z = 3.8; g.add(beam); return g; }
export function billJunk() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#121a3a'); S.fog = new THREE.Fog('#121a3a', 30, 70);
  lights(S, { sky: '#6f7fb8', ground: '#2a2418', hemi: .75, sun: '#9fb4ff', sunI: .9, sunPos: [-10, 20, 10], shadowSize: 24 });
  S.add(plane(90, 90, mat('#5a4a36', { r: 1 })));
  // moon
  const moon = new THREE.Mesh(new THREE.CircleGeometry(2.2, 24), new THREE.MeshBasicMaterial({ color: '#fff6c8' })); moon.position.set(-18, 22, -45); S.add(moon);
  // fence along z = 12
  for (let x = -30; x <= 30; x += 3) S.add(at(box(.15, 6, .15, '#8a8f96', .02), x, 3, 12));
  const fm = new THREE.MeshStandardMaterial({ color: '#b8bec6', transparent: true, opacity: .35, side: THREE.DoubleSide, metalness: .4 }); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(60, 5.6), fm), 0, 3.1, 12));
  for (let x = -30; x <= 30; x += .6) S.add(at(box(.06, .06, .3, '#c9ced6', .01), x, 6.1, 12));
  // junk mountains
  const cars = ['#b03a2e', '#2e6db0', '#3f8f5a', '#c9a23a', '#7a4a8a', '#6b6b6b'];
  const pile = (x, z, n, r) => { for (let i = 0; i < n; i++) { const c = makeJunkCar(cars[(i + x) % 6 < 0 ? 0 : (i + Math.abs(x)) % 6]); c.position.set(x + (i % 2 ? 1.2 : -1.0), (i >> 1) * 2.2, z + (i % 3 - 1) * .8); c.rotation.set(0, r + i * .6, (i % 2 ? .15 : -.1)); S.add(c); } };
  pile(-14, -8, 6, .3); pile(13, -9, 7, -.4); pile(-20, 2, 4, 1.2); pile(19, 1, 5, 2.0); pile(0, -18, 8, .1);
  for (const [x, z, r] of [[-7, -6, .3], [-8.6, -5.4, -.2], [7.8, -5.8, .5], [-5.2, 3.0, .1], [9.4, 4.2, -.3]]) { const f = makeFridge(); f.position.set(x, 0, z); f.rotation.y = r; S.add(f); }
  // tires pile near fence (landing spot)
  for (let i = 0; i < 9; i++) { const t = makeTire(); t.position.set(-3 + (i % 3) * 1.2 + (i > 5 ? .5 : 0), .26 + Math.floor(i / 3) * .5, 8.6 + ((i * 7) % 3) * .4); S.add(t); }
  // the shed at (0,0,-3): open front facing +z
  const sm = '#8e969e', sh = new THREE.Group();
  sh.add(at(box(8, 5.4, .2, sm, .02), 0, 2.7, -3)); sh.add(at(box(.2, 5.4, 6, sm, .02), -4, 2.7, 0)); sh.add(at(box(.2, 5.4, 6, sm, .02), 4, 2.7, 0));
  for (let x = -3.6; x <= 3.6; x += .6) { sh.add(at(box(.08, 5.4, .05, '#6f777f', .01), x, 2.7, -2.88)); }
  const roof = box(8.8, .2, 6.8, '#737b84', .02); roof.position.set(0, 5.5, 0); roof.rotation.x = .05; sh.add(roof);
  sh.add(at(box(3.6, .2, 1.6, '#6a4a2a', .03), 1.8, 2.3, -2.0)); for (const [dx, dz] of [[-1.6, -.7], [1.6, -.7], [-1.6, .7], [1.6, .7]]) sh.add(at(box(.15, 2.2, .15, '#4a3a2a', .02), 1.8 + dx, 1.1, -2.0 + dz));
  sh.position.set(0, 0, -3); sh.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); S.add(sh);
  // hanging bulb + light
  S.add(at(box(.03, 1.2, .03, '#222', 0), 0, 4.8, -3)); const bulb = new THREE.Mesh(new THREE.SphereGeometry(.22, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff3b0' })); bulb.position.set(0, 4.1, -3); S.add(bulb); set.bulb = bulb;
  const pl = new THREE.PointLight('#ffd98a', 60, 18, 1.6); pl.position.set(0, 3.9, -3); S.add(pl); set.bulbLight = pl;
  addChars(set, ['hero', 'miaB']); for (const n of Object.keys(set.chars)) Object.assign(set.chars[n].home, { x: -40, z: 0 });
  const rb = makeRobot(); const fan = rb.userData.fan; item(set, 'robot', rb, [-1.2, 0, -3.2]); rb.userData.fan = fan;
  for (let i = 0; i < 12; i++) item(set, 's' + i, makeScrap(i), [0, 0, 0]);
  for (let i = 0; i < 8; i++) item(set, 'c' + i, makeCanJ(['#c0392b', '#2e6db0', '#d4a12a', '#3f8f5a'][i % 4]), [0, 0, 0]);
  item(set, 'flash', makeFlashlight(), [0, 0, 0]); item(set, 'coin', makeCoin(), [0, 0, 0]); item(set, 'fridgeH', makeFridge(), [5.4, 0, 5.4], true);
  return set;
}

function makeTapedCoin() { const g = new THREE.Group(); const c = makeCoin(); c.scale.setScalar(1.5); g.add(c); const tm = new THREE.MeshStandardMaterial({ color: '#f2f0e0', transparent: true, opacity: .8, roughness: .6 }); for (const r of [.6, -.6]) { const t = new THREE.Mesh(new THREE.BoxGeometry(.9, .14, .01), tm); t.rotation.z = r; t.position.z = .05; g.add(t); } return g; }
export function billJunk9() { const set = billJunk(); item(set, 'tcoin', makeTapedCoin(), [-2.9, 3.3, -5.8], true); return set; }
export function billHall9() { const set = billHall7(); item(set, 'sheet2', makeSignSheet(true), [6.7, 3.0, -4.02]); return set; }

// ================= MAFIA STORY =================
const MAF = ['frab', 'bianca', 'bruno', 'tony', 'theo', 'marcus', 'suitMan', 'teacher', 'coach', 'frabMom', 'kevin'];
function mafChars(set, names = MAF) { const have = names.filter(n => !set.chars[n]); addChars(set, have); for (const n of names) Object.assign(set.chars[n].home, { x: -80, z: 0, ry: 0, y: 0 }); }
function offAll(set) { for (const n of Object.keys(set.chars)) Object.assign(set.chars[n].home, { x: -80, z: 0, ry: 0, y: 0 }); }
export function makeBlackCar() { const g = new THREE.Group(); const bk = new THREE.MeshStandardMaterial({ color: '#121214', metalness: .6, roughness: .25 }); const gl = new THREE.MeshStandardMaterial({ color: '#05060a', metalness: .3, roughness: .05 });
  g.add(at(box(6.2, 1.2, 2.5, bk, .3), 0, 1.1, 0)); g.add(at(box(3.6, 1.0, 2.3, gl, .3), -.4, 2.15, 0)); g.add(at(box(3.7, .12, 2.35, bk, .05), -.4, 2.7, 0));
  for (const x of [-2.1, 2.1]) for (const z of [1.15, -1.15]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .35, 18), mat('#0a0a0a')); w.rotation.x = Math.PI / 2; w.position.set(x, .55, z); g.add(w); const hub = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, .37, 14), mat('#888', { r: .3 })); hub.rotation.x = Math.PI / 2; hub.position.set(x, .55, z); g.add(hub); }
  const hl = new THREE.MeshStandardMaterial({ color: '#fff8d0', emissive: '#fff3a0', emissiveIntensity: 1.2 }); for (const z of [.8, -.8]) g.add(at(box(.1, .3, .5, hl, .02), 3.12, 1.3, z)); g.userData.hl = hl;
  const tl = new THREE.MeshStandardMaterial({ color: '#ff2a2a', emissive: '#ff0000', emissiveIntensity: .6 }); for (const z of [.85, -.85]) g.add(at(box(.1, .25, .45, tl, .02), -3.12, 1.3, z));
  const drv = box(.8, .9, .7, '#0b0b0b', .2); drv.position.set(.4, 2.1, .5); g.add(drv); return cast(g); }
function makeBus() { const g = new THREE.Group(); g.add(at(box(11, 3.4, 3.0, '#ffc21a', .2), 0, 2.2, 0)); for (let i = 0; i < 6; i++) for (const z of [1.52, -1.52]) g.add(at(box(1.3, 1.0, .05, '#2a3550', .02), -4 + i * 1.55, 2.9, z)); g.add(at(box(11.05, .25, 3.05, '#222', .02), 0, 1.6, 0));
  for (const x of [-3.6, 3.8]) for (const z of [1.45, -1.45]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, .45, 18), mat('#1a1a1a')); w.rotation.x = Math.PI / 2; w.position.set(x, .7, z); g.add(w); }
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.5, .6), new THREE.MeshStandardMaterial({ map: textTex('SCHOOL BUS', { bg: '#ffc21a', fg: '#111', size: 60, w: 512, h: 80 }) })); sg.position.set(0, 3.55, 1.52); g.add(sg); return cast(g); }
function makeClock() { const g = new THREE.Group(); g.add(at(box(.9, .6, .4, '#e63946', .12), 0, .3, 0)); const f = new THREE.Mesh(new THREE.PlaneGeometry(.7, .4), new THREE.MeshStandardMaterial({ map: textTex('7:58', { bg: '#111', fg: '#ff3b3b', size: 90, w: 256, h: 128 }), emissive: '#ff2020', emissiveIntensity: .3 })); f.position.set(0, .32, .21); g.add(f); for (const x of [-.3, .3]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 8), mat('#ffd34d')); b.position.set(x, .68, 0); g.add(b); } return cast(g); }
export function makeBlackBook(open = false) { const g = new THREE.Group(); const lm = new THREE.MeshStandardMaterial({ color: '#151515', roughness: .5 });
  if (!open) { g.add(at(box(.62, .82, .12, lm, .03), 0, 0, 0)); const m = new THREE.Mesh(new THREE.PlaneGeometry(.36, .36), new THREE.MeshStandardMaterial({ map: textTex('M', { bg: '#151515', fg: '#d4af37', size: 110, w: 128, h: 128 }), roughness: .4 })); m.position.set(0, .05, .065); g.add(m); }
  else { for (const s of [-1, 1]) g.add(at(box(.62, .82, .05, lm, .02), .32 * s, 0, 0)); const pg = new THREE.Mesh(new THREE.PlaneGeometry(1.16, .76), new THREE.MeshStandardMaterial({ map: canvasTex(290, 190, (c, w, h) => { c.fillStyle = '#f6efdc'; c.fillRect(0, 0, w, h); c.fillStyle = '#9a8f78'; c.fillRect(w / 2 - 1, 0, 2, h); c.strokeStyle = '#c9bfa6'; for (let y = 30; y < h; y += 20) { c.beginPath(); c.moveTo(10, y); c.lineTo(w - 10, y); c.stroke(); } }) })); pg.position.z = .03; g.add(pg); }
  return cast(g); }
function makeEnvelope() { const g = new THREE.Group(); g.add(at(box(1.0, .05, .7, '#121212', .02), 0, 0, 0)); const s2 = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .04, 16), new THREE.MeshStandardMaterial({ color: '#d4af37', metalness: .7, roughness: .3 })); s2.position.set(0, .04, 0); g.add(s2); return cast(g); }
function makeFries() { const g = new THREE.Group(); g.add(at(box(.5, .4, .35, '#d62828', .05), 0, .2, 0)); for (let i = 0; i < 9; i++) g.add(at(box(.07, .4, .07, '#ffcf3b', .01), -.18 + (i % 5) * .09, .5 + (i % 2) * .05, -.08 + Math.floor(i / 5) * .14)); return cast(g); }
export function mafFront() {
  const set = buildFront(); offAll(set); mafChars(set); const G = []; for (let i = 1; i <= 12; i++) G.push('guard' + i); mafChars(set, G);
  set.limo.traverse(m => { if (m.isMesh && m.material && m.material.color && m.material.color.getHexString() === 'ffc93c') { m.material = m.material.clone(); m.material.color.set('#101012'); m.material.metalness = .7; m.material.roughness = .18; } });
  set.limo.scale.set(1.35, 1, 1);
  for (const [x, n] of [[-17.6, 'lily'], [-16.4, 'jake'], [-12.9, 'ava'], [-12, 'ben'], [-8, 'max'], [7.6, 'zoe'], [8.6, 'kia'], [12.5, 'noah']]) Object.assign(set.chars[n].home, { x, z: -10.5, ry: 0, y: 2 });
  return set;
}
export function mafStreet() { const set = billStreet(); offAll(set); mafChars(set, ['frab', 'frabMom', 'theo']); item(set, 'bus', makeBus(), [0, 0, 4.5]); item(set, 'bcar', makeBlackCar(), [0, 0, 5.0]); item(set, 'van', makeVan(), [0, 0, 0]); item(set, 'bikeB', makeBike('#3b6fd6'), [0, 0, 0]); return set; }
export function mafRoom() { const set = buildRoom(); offAll(set); mafChars(set, ['frab']); item(set, 'clock', makeClock(), [4.0, 2.75, -3.9], true); return set; }
export function makeRedBike() { const g = makeBike('#d62828'); g.add(at(box(.5, .22, .14, '#111', .04), 0, 2.62, 1.12)); for (const s2 of [1, -1]) { const lp = box(.32, .28, .1, '#111', .04); lp.position.set(.3 * s2, 2.62, 1.12); lp.rotation.z = .5 * s2; g.add(lp); } const bl = new THREE.Mesh(new THREE.SphereGeometry(.16, 12, 8, 0, 7, 0, 1.6), new THREE.MeshStandardMaterial({ color: '#e8e8e8', metalness: .8, roughness: .2 })); bl.position.set(.55, 2.72, 1.0); g.add(bl); return cast(g); }
function makeRice() { const g = new THREE.Group(); const pl = new THREE.Mesh(new THREE.CylinderGeometry(.6, .5, .08, 24), mat('#f4f4f4')); g.add(pl); const r = new THREE.Mesh(new THREE.SphereGeometry(.42, 18, 10, 0, 7, 0, 1.3), mat('#fbf6e8', { r: .9 })); r.scale.y = .6; r.position.y = .04; g.add(r); return cast(g); }
export function mafHall() { const set = buildHall(); offAll(set); mafChars(set); item(set, 'book', makeBlackBook(), [0, 0, 0]); item(set, 'bike', makeRedBike(), [0, 0, 0]); item(set, 'jar', makeJar(.9), [0, 0, 0]); { const cm = new THREE.MeshStandardMaterial({ color: '#e8b923', metalness: .7, roughness: .3 }); const bm = mat('#5fae5a'); for (let i = 1; i <= 16; i++) { const c = i % 4 === 0 ? box(.5, .04, .25, bm, .01) : new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .05, 14), cm); c.castShadow = true; item(set, 'c' + i, c, [0, 0, 0]); } } for (const k of ['poster', 'can']) { set.items[k].visible = false; set.items[k].userData.def = false; } return set; }
export function mafClass() { const set = buildClass(); offAll(set); mafChars(set); set.scene.add(at(box(2.6, 5.6, .3, '#a4643a', .05), -8.6, 2.8, -8.75)); set.scene.add(at(box(.9, .9, .1, '#bfe8ff', .02), -9.1, 4, -8.58)); set.scene.add(at(box(.25, .25, .2, '#d4af37', .02), -7.6, 2.8, -8.55)); item(set, 'book', makeBlackBook(), [0, 0, 0]); item(set, 'env', makeEnvelope(), [0, 0, 0]); item(set, 'bpack', box(1.3, 1.4, .6, '#7a5cc4', .15), [0, 0, 0]); return set; }
export function mafCafe() { const set = buildCafe(); offAll(set);
  for (const k of ['bag', 'bread', 'nap', 'can']) { set.items[k].visible = false; set.items[k].userData.def = false; } for (let i = 1; i <= 5; i++) set.items['n' + i].userData.def = false;
  for (const k of Object.keys(set.trays)) set.trays[k].visible = false;
  mafChars(set); item(set, 'book', makeBlackBook(), [0, 0, 0]); item(set, 'bookO', makeBlackBook(true), [0, 0, 0]); item(set, 'fries', makeFries(), [0, 0, 0]); item(set, 'rice', makeRice(), [0, 0, 0]); item(set, 'fry', box(.07, .45, .07, '#ffcf3b', .01), [0, 0, 0]); item(set, 'trayF', makeTray(), [0, 0, 0]); item(set, 'trayB', makeTray(), [0, 0, 0]); item(set, 'phone', makePhone(), [0, 0, 0]);
  return set; }

export function mafNight() { const set = billStreet(); offAll(set); const S = set.scene; mafChars(set, ['frab', 'frabMom', 'theo']);
  S.background = new THREE.Color('#0e1433'); S.fog = new THREE.Fog('#0e1433', 40, 110);
  S.traverse(o => { if (o.isLight) { o.intensity *= o.isHemisphereLight ? .35 : .22; if (o.color) o.color.lerp(new THREE.Color('#8fa8ff'), .6); } });
  const moon = new THREE.Mesh(new THREE.CircleGeometry(2.4, 24), new THREE.MeshBasicMaterial({ color: '#fff6c8' })); moon.position.set(22, 26, -50); S.add(moon);
  set.night = true; const wl = new THREE.MeshStandardMaterial({ color: '#ffd98a', emissive: '#ffcc66', emissiveIntensity: 1 }); const w = box(1.8, 1.6, .1, wl, .03); w.position.set(2.8, 3.6, -4.9); S.add(w); set.winLight = w;
  const lamp = new THREE.PointLight('#ffd98a', 30, 14, 1.5); lamp.position.set(2.8, 3.8, -3.6); S.add(lamp);
  for (const x of [-10, 10]) { const pl = box(.25, 7, .25, '#555', .03); pl.position.set(x, 3.5, 1.3); S.add(pl); const hd = new THREE.Mesh(new THREE.SphereGeometry(.4, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe9a8' })); hd.position.set(x, 7.1, 1.6); S.add(hd); const sl = new THREE.PointLight('#ffd98a', 40, 16, 1.4); sl.position.set(x, 6.8, 2.0); S.add(sl); }
  for (const k of Object.keys(set.items)) { set.items[k].visible = false; set.items[k].userData.def = false; }
  item(set, 'bcar', makeBlackCar(), [1.0, 0, 4.6], true);
  const em = new THREE.MeshBasicMaterial({ color: '#ffffff' }); const eyes = new THREE.Group(); for (const dx of [-.16, .16]) eyes.add(at(box(.13, .07, .04, em, .01), dx, 0, 0)); item(set, 'eyes', eyes, [1.4, 2.3, 3.38]); const hw = new THREE.Group(); hw.add(at(box(.26, .34, .06, '#f2c9a0', .03), 0, 0, 0)); hw.add(at(box(.3, .3, .06, '#121212', .03), 0, -.3, 0)); item(set, 'handW', hw, [1.9, 2.1, 3.37]); return set; }
function nightify(S, k = .22) { S.traverse(o => { if (o.isLight) { o.intensity *= o.isHemisphereLight ? k * 1.5 : k; if (o.color) o.color.lerp(new THREE.Color('#8fa8ff'), .6); } }); }
export function mafRoomN() { const set = buildRoom(); offAll(set); mafChars(set, ['frab']); const S = set.scene; S.background = new THREE.Color('#0e1433'); nightify(S, .25);
  S.traverse(o => { if (o.isMesh && o.material && o.material.color && o.material.color.getHexString() === 'bfe9ff') o.material = new THREE.MeshBasicMaterial({ color: '#131c44' }); });
  const moon = new THREE.Mesh(new THREE.CircleGeometry(.35, 18), new THREE.MeshBasicMaterial({ color: '#fff6c8' })); moon.position.set(3.3, 6.6, -4.75); S.add(moon);
  const nl = new THREE.PointLight('#9fb4ff', 14, 12, 1.5); nl.position.set(2.5, 6, -2.5); S.add(nl);
  const cm = mat('#7a3fb0'); item(set, 'curtL', box(1.6, 3.0, .12, cm, .04), [.6, 6, -4.6], true); item(set, 'curtR', box(1.6, 3.0, .12, cm, .04), [4.4, 6, -4.6], true);
  item(set, 'blan', box(3.4, 1.5, 4.6, '#ff8a1f', .5), [-5, 2.5, -1.6]); item(set, 'clock', makeClock(), [4.0, 2.75, -3.9], true);
  const sweep = new THREE.SpotLight('#fff3c0', 0, 30, .5, .6, 1); sweep.position.set(2.5, 6, -6); sweep.target.position.set(-5, 2, 0); S.add(sweep); S.add(sweep.target); set.sweep = sweep; return set; }
function makeVan() { const g = new THREE.Group(); const gm = mat('#4f9c4a'); g.add(at(box(5.8, 2.6, 2.6, gm, .35), 0, 1.9, 0)); g.add(at(box(1.6, 1.3, 2.5, gm, .3), 3.4, 1.25, 0));
  for (const x of [-2.0, -.3, 1.4]) for (const z of [1.31, -1.31]) g.add(at(box(1.4, .9, .05, '#1e2a3a', .02), x, 2.55, z)); g.add(at(box(.05, .9, 2.2, '#1e2a3a', .02), 2.92, 2.55, 0));
  const dent = new THREE.Mesh(new THREE.SphereGeometry(.75, 14, 10), mat('#2f6a2c')); dent.scale.set(1.5, .9, .25); dent.position.set(-.8, 1.4, 1.3); g.add(dent);
  for (const x of [-1.9, 2.6]) for (const z of [1.2, -1.2]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .35, 18), mat('#111')); w.rotation.x = Math.PI / 2; w.position.set(x, .6, z); g.add(w); } return cast(g); }
export function mafKitchen() { const set = buildHome(); offAll(set); mafChars(set, ['frab', 'frabMom']);
  for (const k of Object.keys(set.items)) { if (!['pP', 'pR', 'pH'].includes(k)) { set.items[k].visible = false; set.items[k].userData.def = false; } }
  item(set, 'cereal', makeRice(), [-2.3, 2.66, 5]); return set; }

// stairs behind the gym: 9 concrete steps going up toward -z, a landing and the gym doors at the top
export function mafStairs() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#c9cfd6');
  lights(S, { sunPos: [6, 18, 10], sunI: 1.8, hemi: 1.5, shadowSize: 16 });
  S.add(at(plane(30, 30, mat('#9aa3ad')), 0, 0, 4));
  const cm = mat('#b7bcc2'); for (let i = 0; i < 9; i++) { const h = (i + 1) * .6; S.add(at(box(7, h, 1.2, cm, .02), 0, h / 2, -(i + .5) * 1.2)); S.add(at(box(7, .06, .12, '#ffd34d', 0), 0, h + .01, -i * 1.2 - .08)); }
  S.add(at(box(7, 5.4, 4, cm, .02), 0, 2.7, -12.8));
  const bm = mat('#b0563e'); for (const x of [-3.7, 3.7]) S.add(at(box(.4, 14, 32, bm, 0), x, 7, -2));
  S.add(at(box(7.8, 14, .4, bm, 0), 0, 7, -14.9));
  for (const x of [-1.05, 1.05]) { S.add(at(box(2, 4, .2, '#3a6fb0', .05), x, 7.4, -14.6)); S.add(at(box(.7, .7, .05, '#cfe8ff', .02), x, 8.4, -14.48)); }
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(3, .9), new THREE.MeshStandardMaterial({ map: textTex('GYM', { bg: '#1d3557', fg: '#ffd34d', size: 90, w: 384, h: 115 }) })); sg.position.set(0, 10.1, -14.65); S.add(sg);
  for (const x of [-3.3, 3.3]) { const rail = box(.12, .12, 12, '#777', .02); rail.position.set(x, 4.2, -5.4); rail.rotation.x = Math.atan2(5.4, 10.8); S.add(rail); }
  mafChars(set, ['frab', 'tony', 'theo']);
  item(set, 'trayF', makeTray(), [1.6, 1.25, -1.8], true); item(set, 'fries', makeFries(), [1.9, 1.3, -1.85], true); item(set, 'rice', makeRice(), [1.3, 1.32, -1.75], true);
  return set; }

// gym: wooden court, team A near camera (+z), team B far (-z), bleachers along the back wall (z -10..-13), bench on the right wall
export function mafGym() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#e9e2d2');
  lights(S, { sunPos: [4, 20, 10], sunI: 1.6, hemi: 1.9, shadowSize: 18 });
  const fl = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#d9a35f'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,70,30,.25)'; g.lineWidth = 2; for (let y = 0; y < h; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.strokeRect(80, 120, w - 160, h - 240); g.beginPath(); g.moveTo(80, h / 2); g.lineTo(w - 80, h / 2); g.stroke(); g.strokeStyle = '#d62828'; g.beginPath(); g.arc(w / 2, h / 2, 90, 0, 7); g.stroke(); });
  S.add(at(plane(32, 32, new THREE.MeshStandardMaterial({ map: fl, roughness: .45 })), 0, 0, 0));
  const wm = mat('#efe7d6'), st = mat('#2f5bb8');
  S.add(at(box(32, 14, .4, wm, 0), 0, 7, -15)); for (const x of [-15, 15]) S.add(at(box(.4, 14, 32, wm, 0), x, 7, 0));
  S.add(at(box(32, 1.2, .1, st, 0), 0, 3.2, -14.75)); for (const x of [-14.75, 14.75]) S.add(at(box(.1, 1.2, 32, st, 0), x, 3.2, 0));
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.4), new THREE.MeshStandardMaterial({ map: textTex('GO TIGERS!', { bg: '#1d3557', fg: '#ffd34d', size: 80, w: 512, h: 120 }) })); sg.position.set(0, 9.5, -14.75); S.add(sg);
  const bw = mat('#b5793f'), bs = mat('#8a8f99'); for (let i = 0; i < 4; i++) { S.add(at(box(18, .25, 1.0, bw, .03), 0, .9 + i * .9, -10.3 - i * 1.0)); S.add(at(box(18, .9 + i * .9, .1, bs, 0), 0, (.9 + i * .9) / 2, -9.85 - i * 1.0)); }
  S.add(at(box(18, 3.8, .2, bs, 0), 0, 1.9, -13.9));
  S.add(at(box(.3, 6, .3, '#777', .02), 13, 3, -6)); S.add(at(box(.2, 1.8, 2.8, '#ffffff', .05), 12.8, 6.6, -6)); const rim = new THREE.Mesh(new THREE.TorusGeometry(.5, .05, 6, 16), mat('#ff6a00')); rim.rotation.x = Math.PI / 2; rim.position.set(12.2, 6.0, -6); S.add(rim);
  S.add(at(box(1.0, .2, 9, '#7a4a2a', .04), 13.6, 1.25, 5)); for (const z of [1.2, 8.8]) S.add(at(box(.9, 1.2, .2, '#555', .02), 13.6, .6, z));
  for (let i = 0; i < 8; i++) { const lt = new THREE.Mesh(new THREE.BoxGeometry(2.4, .2, .8), new THREE.MeshBasicMaterial({ color: '#fffbe8' })); lt.position.set(-9 + (i % 4) * 6, 13.6, i < 4 ? -6 : 4); S.add(lt); }
  mafChars(set, ['frab', 'bianca', 'bruno', 'tony', 'marcus', 'coach', 'theo', ...KIDS, 'jake2', 'ava2', 'ben2', 'zoe2']);
  const rb = new THREE.MeshStandardMaterial({ color: '#e63946', roughness: .55 }); for (let i = 1; i <= 8; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.42, 20, 14), rb); b.castShadow = true; const g = new THREE.Group(); g.add(b); item(set, 'b' + i, g, [0, .42, 0]); }
  item(set, 'book', makeBlackBook(), [0, 0, 0]); item(set, 'bookO', makeBlackBook(true), [0, 0, 0]); item(set, 'pen', box(.08, .55, .08, '#ff5fb0', .02), [0, 0, 0]);
  return set; }

// library: big double-sided HISTORY shelf at z 2 (x -6..6), Bianca's table at (-4.5,-4.4) by the window on the left wall, door on the right wall
export const LIB_GAP = [2.3, 3.3];
export function mafLib() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#efe6d4');
  lights(S, { sunPos: [-10, 18, 6], sunI: 1.5, hemi: 1.8, shadowSize: 18 });
  S.add(at(plane(32, 32, mat('#7a4b6a', { r: .95 })), 0, 0, 0));
  const wm = mat('#e9dcc0'), tr = mat('#6b4423');
  S.add(at(box(24, 14, .4, wm, 0), 0, 7, -12)); S.add(at(box(.4, 14, 30, wm, 0), -11, 7, 1));
  S.add(at(box(.4, 14, 10, wm, 0), 11, 7, -9)); S.add(at(box(.4, 14, 13, wm, 0), 11, 7, 7.5)); S.add(at(box(.4, 6, 3, wm, 0), 11, 11, -2.5));
  S.add(at(box(.15, 8, .3, tr, .02), 10.9, 4, -4)); S.add(at(box(.15, 8, .3, tr, .02), 10.9, 4, -1)); S.add(at(box(.15, .3, 3.3, tr, .02), 10.9, 8, -2.5));
  S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(30, 30), mat('#d8cdb4')), 12, 0.01, -2.5).rotateX(-Math.PI / 2));
  const win = new THREE.Mesh(new THREE.PlaneGeometry(5, 4), new THREE.MeshBasicMaterial({ color: '#bfe9ff' })); win.position.set(-10.78, 5.4, -4.6); win.rotation.y = Math.PI / 2; S.add(win);
  for (const z of [-7.1, -4.6, -2.1]) S.add(at(box(.2, 4.2, .2, '#ffffff', .02), -10.7, 5.4, z)); for (const y of [3.3, 5.4, 7.5]) S.add(at(box(.2, .2, 5.2, '#ffffff', .02), -10.7, y, -4.6));
  const bc = ['#b23a48', '#2f5bb8', '#3f8f4f', '#d9a441', '#6b4fa0', '#8a5a3a', '#2a7f8f', '#c4572a'];
  const shelfAt = (x0, x1, z, d, boards, skip) => { for (const y of boards) S.add(at(box(x1 - x0 + .3, .18, d, tr, .02), (x0 + x1) / 2, y, z)); for (const x of [x0 - .1, x1 + .1]) S.add(at(box(.22, boards[boards.length - 1] + .4, d, tr, .02), x, (boards[boards.length - 1] + .4) / 2, z));
    let i = 0; for (const y of boards.slice(0, -1)) { let x = x0 + .1; while (x < x1 - .25) { const w = .22 + ((i * 37) % 7) * .03, h = .85 + ((i * 53) % 5) * .09; if (!skip || !skip(x, y)) S.add(at(box(w, h, d * .82, bc[i % 8], .02), x + w / 2, y + .09 + h / 2, z)); x += w + .03; i++; } } };
  shelfAt(-10, 10, -11.3, 1.0, [.2, 1.8, 3.4, 5.0, 6.6, 8.2], null);
  shelfAt(-6, 6, 2, 1.1, [.2, 1.8, 3.4, 5.0, 6.6, 8.2], (x, y) => y === 3.4);
  const hs = new THREE.Mesh(new THREE.PlaneGeometry(3.4, .8), new THREE.MeshStandardMaterial({ map: textTex('HISTORY', { bg: '#3a2a1a', fg: '#f4d58d', size: 80, w: 384, h: 90 }), side: THREE.DoubleSide })); hs.position.set(0, 9.0, 2); S.add(hs);
  S.add(at(box(4.2, .2, 2.4, '#a87444', .03), -4.5, 2.45, -4.4)); for (const [x, z] of [[-6.4, -5.4], [-2.6, -5.4], [-6.4, -3.4], [-2.6, -3.4]]) S.add(at(box(.2, 2.35, .2, '#7a5030', .02), x, 1.17, z));
  S.add(at(box(1.4, .2, 1.3, '#7a5030', .02), -4.5, 1.15, -5.9)); S.add(at(box(1.4, 2.2, .2, '#7a5030', .02), -4.5, 2.2, -6.55));
  S.add(at(box(4.2, .2, 2.4, '#a87444', .03), 5.5, 2.45, -6.5));
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(3, .8), new THREE.MeshStandardMaterial({ map: textTex('LIBRARY', { bg: '#1d3557', fg: '#ffffff', size: 70, w: 384, h: 100 }) })); sg.position.set(0, 10, -11.75); S.add(sg);
  // the falling row: books on the 3.4 board, ordered from the gap side outward
  let k = 1; const row = []; for (let x = 5.7; x > -5.8; x -= .36) { if (x > LIB_GAP[0] - .1 && x < LIB_GAP[1] + .1) continue; row.push(x); }
  row.sort((a, b) => b - a); for (const x of row) { const h = .95 + ((k * 31) % 4) * .08; const g = new THREE.Group(); g.add(at(box(.3, h, .9, bc[k % 8], .02), 0, h / 2, 0)); cast(g); item(set, 'bk' + k, g, [x, 3.49, 2], true); k++; }
  set.nBooks = k - 1;
  mafChars(set, ['frab', 'bianca', 'bruno']);
  item(set, 'bookO', makeBlackBook(true), [0, 0, 0]); item(set, 'book', makeBlackBook(), [0, 0, 0]); item(set, 'pen', box(.08, .55, .08, '#ff5fb0', .02), [0, 0, 0]);
  return set; }

// ======================= STONE STORY =======================
Object.assign(CAST, {
  nar: { skin: '#f3c99b', shirt: '#2e9e8f', hood: '#24857a', pants: '#2c3446', hair: '#3a2414', hairStyle: 'spiky', shoes: '#ffffff', backpack: '#e8553a', seed: 70, scale: .95 },
  narNB: { skin: '#f3c99b', shirt: '#2e9e8f', hood: '#24857a', pants: '#2c3446', hair: '#3a2414', hairStyle: 'spiky', shoes: '#ffffff', seed: 70, scale: .95 },
  narR: { skin: '#f3c99b', shirt: '#6f8a6a', hood: '#5d7658', patches: true, pants: '#4a4a3a', hair: '#3a2414', hairStyle: 'spiky', shoes: '#8a7a5a', seed: 70, scale: .95 },
  smia: { skin: '#f1cfae', shirt: '#f08fb5', shirtTrim: '#ffffff', pants: '#3a3f5c', hair: '#24160f', hairStyle: 'long', shoes: '#f4f4f4', seed: 71, scale: .92 },
  slily: { skin: '#f1cfae', shirt: '#ffd34d', pants: '#5b6fd6', hair: '#24160f', hairStyle: 'ponytail', backpack: '#ff79b0', shoes: '#ff79b0', seed: 72, scale: .66 },
  smom: { skin: '#f3c99b', shirt: '#6aa86a', pants: '#4a4a6a', hair: '#3a2414', hairStyle: 'bun', apron: '#f4f4f4', shoes: '#333', seed: 73, scale: 1.08 },
  banana: { skin: '#b07a46', shirt: '#7a4a22', sleeve: '#7a4a22', pants: '#7a4a22', hair: '#7a4a22', hairStyle: 'bald', shoes: '#7a4a22', monkey: true, muzzle: '#e8c49a', seed: 74, scale: .42 },
  monk: { skin: '#9a6a3e', shirt: '#5e3a1c', sleeve: '#5e3a1c', pants: '#5e3a1c', hair: '#5e3a1c', hairStyle: 'bald', shoes: '#5e3a1c', monkey: true, muzzle: '#d8b08a', seed: 75, scale: .55 },
  sman: { skin: '#e2b08a', shirt: '#4f6d8a', pants: '#333', hair: '#2a1a10', hairStyle: 'short', tie: '#8a1c1c', seed: 76, scale: 1.12 },
  swoman: { skin: '#f1c9a5', shirt: '#c0392b', pants: '#2a2a3a', hair: '#6b3a1a', hairStyle: 'bun', seed: 77, scale: 1.08 },
});
const SKIDS = ['jake', 'ava', 'ben', 'max', 'zoe', 'kia', 'noah', 'kevin', 'theo'];
function stoneChars(set, names) { const have = names.filter(n => !set.chars[n]); addChars(set, have); for (const n of names) Object.assign(set.chars[n].home, { x: -80, z: 0, ry: 0, y: 0 }); }
const STONE_ALL = ['nar', 'narNB', 'narR', 'smia', 'slily', 'smom', 'banana', 'bryce', 'teacher', ...SKIDS];
const leafM = ['#3f9e45', '#56b84f', '#2f8a3a', '#6cc25a'];
function makeTree(h = 10, s = 1, o = {}) { const g = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.45 * s, .7 * s, h, 9), mat(o.bark || '#6b4a2e', { r: .9 })); tr.position.y = h / 2; g.add(tr);
  for (let i = 0; i < (o.n || 6); i++) { const r = (1.6 + (i % 3) * .5) * s; const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), mat(leafM[i % 4], { r: .8 })); const a = i * 2.1; b.position.set(Math.cos(a) * 1.4 * s, h + (i % 2) * .9 * s - .4, Math.sin(a) * 1.4 * s); b.rotation.set(i, i * .5, 0); g.add(b); }
  if (o.branch) { const br = new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, o.branch, 7), mat(o.bark || '#6b4a2e', { r: .9 })); br.rotation.z = Math.PI / 2; br.position.set(o.branch / 2, h * .62, 0); g.add(br); }
  return cast(g); }
function makeVine(len = 4, c = '#3f9e45') { const g = new THREE.Group(); for (let i = 0; i < len / .45; i++) { const b = box(.22, .48, .22, i % 2 ? c : '#2f8a3a', .05); b.position.set(Math.sin(i * 1.3) * .08, -i * .45, 0); g.add(b); if (i % 2) { const l = box(.36, .06, .26, '#56b84f', .02); l.position.set(.2 * (i % 4 ? 1 : -1), -i * .45, .05); l.rotation.z = .5; g.add(l); } } return g; }
function mossPatch(w, d, c = '#4f9a3a') { const m = box(w, .08, d, c, .03, { cast: false }); return m; }
function makeFire() { const g = new THREE.Group(); for (let i = 0; i < 6; i++) { const lg = box(1.3, .22, .22, '#4a3020', .05); lg.rotation.y = i * Math.PI / 3; lg.position.y = .12; g.add(lg); }
  const fl = []; for (const [c, r, h, y] of [['#ff6a1a', .55, 1.4, .8], ['#ffb02e', .38, 1.0, .7], ['#fff1a0', .2, .6, .55]]) { const f = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .92 })); f.position.y = y; g.add(f); fl.push(f); }
  const L = new THREE.PointLight('#ff9a40', 30, 22, 1.4); L.position.y = 1.6; g.add(L); g.userData.fire = { fl, L }; return g; }
function makeBird(stone = true, c = '#5a8fd6') { const g = new THREE.Group(); const m = stone ? new THREE.MeshStandardMaterial({ color: '#a7a59f', roughness: .95, map: STONE_TEX() }) : mat(c);
  g.add(at(box(.5, .4, .7, m, .12), 0, 0, 0)); g.add(at(box(.36, .36, .36, m, .1), 0, .3, .36)); g.add(at(box(.1, .1, .22, stone ? m : mat('#ffb02e'), .03), 0, .28, .62));
  const wl = box(.7, .08, .4, m, .03); wl.position.set(.5, .1, 0); wl.rotation.z = .4; const wr = box(.7, .08, .4, m, .03); wr.position.set(-.5, .1, 0); wr.rotation.z = -.4; g.add(wl, wr); g.userData.wings = [wl, wr]; g.add(at(box(.3, .06, .4, m, .02), 0, .05, -.45)); return cast(g); }
function makeBatty() { const g = new THREE.Group(); g.add(at(box(.3, .45, .3, '#1e1a22', .08), 0, 0, 0)); for (const s2 of [1, -1]) { const w = box(.6, .04, .35, '#2a2430', .02); w.position.set(.4 * s2, .1, 0); w.rotation.z = .5 * s2; g.add(w); } for (const s2 of [1, -1]) g.add(at(box(.07, .14, .05, '#1e1a22', .01), .09 * s2, .28, 0)); return cast(g); }
function makeBarrel(open = false) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.9, .8, 2.0, 16, 1, open), mat('#8a5a32', { r: .8 })); b.position.y = 1.0; b.material.side = THREE.DoubleSide; g.add(b); for (const y of [.3, 1.0, 1.7]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.88, .05, 6, 20), mat('#3a3a3a')); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); } const top = new THREE.Mesh(new THREE.CircleGeometry(.84, 16), mat(open ? '#3a2614' : '#5a2a5a', { r: .4 })); top.rotation.x = -Math.PI / 2; top.position.y = open ? .12 : 1.85; g.add(top); g.userData.top = top; return cast(g); }
function makeGrapes(n = 9) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 6), mat(i % 3 ? '#6a2c8a' : '#7d3aa0', { r: .3 })); b.position.set((i % 3 - 1) * .2 + (Math.floor(i / 3) % 2) * .1, -Math.floor(i / 3) * .2, (i % 2) * .1); g.add(b); } g.add(at(box(.04, .2, .04, '#3a6a2a', .01), 0, .15, 0)); return cast(g); }
function makeJarS(c = '#cfe9f2') { const g = new THREE.Group(); const j = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .8, 14), new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: .55, roughness: .1 })); j.position.y = .4; g.add(j); const lq = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, .45, 14), new THREE.MeshStandardMaterial({ color: '#d9e86a', transparent: true, opacity: .8 })); lq.position.y = .25; g.add(lq); g.userData.liq = lq; g.setFill = f => { f = Math.max(.02, f); lq.scale.y = f; lq.position.y = .025 + .225 * f; }; return g; }
function makeShell() { const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.SphereGeometry(.5, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#f2e2cf', roughness: .5, side: THREE.DoubleSide })); s.scale.y = .5; g.add(s); const lq = new THREE.Mesh(new THREE.CircleGeometry(.42, 14), new THREE.MeshStandardMaterial({ color: '#c8f06a', emissive: '#7ab020', emissiveIntensity: .6 })); lq.rotation.x = -Math.PI / 2; lq.position.y = -.05; g.add(lq); return cast(g); }
function makeNoteS(open = false) { const tx = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#fffdf3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d8d2c0'; g.lineWidth = 2; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); g.fillStyle = '#ff3b6b'; g.font = '120px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('♥', w / 2, h / 2 + 6); });
  const m = new THREE.Mesh(new THREE.BoxGeometry(.6, .6, .03), [mat('#fffdf3'), mat('#fffdf3'), mat('#fffdf3'), mat('#fffdf3'), new THREE.MeshStandardMaterial({ map: tx }), mat('#fffdf3')]); m.castShadow = true; return m; }
function makeEraser() { const g = new THREE.Group(); g.add(at(box(.55, .2, .3, '#ff8fb5', .06), 0, 0, 0)); g.add(at(box(.3, .21, .31, '#ffffff', .02), -.08, 0, 0)); return cast(g); }
function doodleTex() { return canvasTex(512, 340, (g, w, h) => { g.fillStyle = '#fbfaf3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b9cce8'; g.lineWidth = 2; for (let y = 40; y < h; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.fillStyle = '#7a8aa8'; for (let y = 52; y < h - 20; y += 26) g.fillRect(40, y - 10, 180 + (y * 7) % 120, 4);
  g.lineWidth = 5; g.strokeStyle = '#333';
  // cat
  g.beginPath(); g.arc(400, 80, 34, 0, 7); g.stroke(); g.beginPath(); g.moveTo(372, 60); g.lineTo(378, 30); g.lineTo(394, 50); g.moveTo(428, 60); g.lineTo(422, 30); g.lineTo(406, 50); g.stroke(); g.fillStyle = '#333'; g.fillRect(386, 74, 7, 7); g.fillRect(408, 74, 7, 7); g.beginPath(); g.moveTo(365, 92); g.lineTo(385, 90); g.moveTo(415, 90); g.lineTo(435, 92); g.stroke();
  // frog
  g.strokeStyle = '#2f8a3a'; g.beginPath(); g.ellipse(420, 200, 46, 30, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(398, 168, 13, 0, 7); g.arc(442, 168, 13, 0, 7); g.stroke(); g.beginPath(); g.arc(420, 205, 18, .2, Math.PI - .2); g.stroke();
  // duck with hat
  g.strokeStyle = '#d9a020'; g.beginPath(); g.ellipse(120, 280, 40, 26, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(150, 248, 18, 0, 7); g.stroke(); g.fillStyle = '#ff8a1f'; g.fillRect(166, 246, 20, 8); g.fillStyle = '#222'; g.fillRect(134, 222, 34, 8); g.fillRect(140, 200, 22, 24);
});}
function makeDoodleBook() { const g = new THREE.Group(); g.add(at(box(1.9, .06, 1.3, '#3a6ad6', .02), 0, 0, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2), new THREE.MeshStandardMaterial({ map: doodleTex() })); p.rotation.x = -Math.PI / 2; p.position.y = .04; g.add(p); return cast(g); }
function makeBigCan() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.15, 3.0, 22, 1, true), new THREE.MeshStandardMaterial({ color: '#5e7a64', roughness: .6, side: THREE.DoubleSide })); b.position.y = 1.5; g.add(b); const bt = new THREE.Mesh(new THREE.CircleGeometry(1.15, 22), mat('#3d5544')); bt.rotation.x = -Math.PI / 2; bt.position.y = .05; g.add(bt); const rim = new THREE.Mesh(new THREE.TorusGeometry(1.35, .08, 6, 26), mat('#3d5544')); rim.rotation.x = Math.PI / 2; rim.position.y = 3.0; g.add(rim); for (const y of [.8, 2.0]) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.29 - (y > 1 ? 0 : .07), .05, 6, 26), mat('#3d5544')); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); }
  const tx = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .5), new THREE.MeshStandardMaterial({ map: textTex('TRASH', { bg: '#5e7a64', fg: '#fff', size: 70, w: 256, h: 100 }) })); tx.position.set(0, 2.2, 1.3); g.add(tx); return cast(g); }
function makePanCakes(dust = false) { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(.6, .5, .14, 18), mat('#2a2a2a')); g.add(p); g.add(at(box(.18, .1, 1.0, '#2a2a2a', .03), 0, 0, -.95)); for (const [x, y] of [[-.15, .1], [.12, .18]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .08, 14), mat(dust ? '#9a958c' : '#e0a050')); c.position.set(x, y, .05); g.add(c); } return cast(g); }
function cityBlock(S, x, z, w, d, h, col, grey) { const b = box(w, h, d, grey ? '#9b9a95' : col, 0); b.position.set(x, h / 2, z); S.add(b); for (let yy = 2; yy < h - 1; yy += 2.6) for (let xx = -w / 2 + 1; xx < w / 2 - .6; xx += 1.8) { const wn = box(.9, 1.2, .05, grey ? '#7f7e79' : '#cfe8ff', 0, { cast: false }); wn.position.set(x + xx, yy, z + d / 2 + .03); S.add(wn); } return b; }
function makeStadium() { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.CylinderGeometry(14, 11, 6, 30, 1, true), new THREE.MeshStandardMaterial({ color: '#a9a8a2', side: THREE.DoubleSide, roughness: .9 })); r.position.y = 3; g.add(r); const f = new THREE.Mesh(new THREE.CircleGeometry(11, 30), mat('#5a8a3a')); f.rotation.x = -Math.PI / 2; f.position.y = .2; g.add(f);
  for (let i = 0; i < 120; i++) { const a = i / 120 * Math.PI * 2, rr = 11.6 + (i % 3) * .9; const s = box(.4, .7, .4, '#8f8e88', .05, { cast: false }); s.position.set(Math.cos(a) * rr, 2.0 + (i % 3) * 1.3, Math.sin(a) * rr); g.add(s); } return g; }

// --- the hallway (2nd floor) : mode 'day' | 'over' | 'night'
export function stoneHall(mode = 'day') {
  const set = { scene: new THREE.Scene(), chars: {}, items: {}, fires: [] }, S = set.scene; const over = mode !== 'day', night = mode === 'night';
  set.skyDay = new THREE.Color(over ? '#bfe3ff' : '#9fd3ff'); S.background = night ? new THREE.Color('#0b1030') : set.skyDay.clone();
  lights(S, { sunPos: [16, 18, 12], shadowSize: 26, sunI: night ? .35 : 2.0, hemi: night ? .45 : 1.4, sky: night ? '#6a7fd0' : '#dfefff' });
  const ft = tileTex(over ? '#cfc6ae' : '#f2ead9', over ? '#9aa88a' : '#9fb8d9', 2); ft.repeat.set(24, 10);
  S.add(at(plane(48, 20, texMat(ft)), -9, 0, 3));
  const wallC = over ? '#a9bfa0' : '#bfe0c8';
  S.add(at(box(36, 9, .5, wallC, 0), -4, 4.5, -5.5)); // back wall x -22..14
  // end wall x=14 with big window z -5..6, y 1.2..8.4
  const ew = (z0, z1, y0, y1) => S.add(at(box(.5, y1 - y0, z1 - z0, wallC, 0), 14, (y0 + y1) / 2, (z0 + z1) / 2));
  ew(-5.75, 13, 0, 1.2); ew(-5.75, 13, 8.4, 9.4); ew(-5.75, -5.0, 1.2, 8.4); ew(6, 13, 1.2, 8.4);
  if (!over) { for (let z = -5; z <= 6.01; z += 2.75) S.add(at(box(.3, 7.2, .2, '#ffffff', .03), 14, 4.8, z)); S.add(at(box(.3, .2, 11, '#ffffff', .03), 14, 4.8, .5)); }
  else for (let i = 0; i < 9; i++) { const v = makeVine(2 + (i * 7) % 5, leafM[i % 4]); v.position.set(13.8, 8.3, -4.6 + i * 1.3); S.add(v); }
  S.add(at(box(36, .7, .6, over ? '#7fa07a' : '#8cc7a0', 0), -4, 6.1, -5.1));
  const lm = texMat(lockerTex); if (over) lm.color = new THREE.Color('#8f9a7a');
  for (let x = -21; x <= 8.3; x += 1.45) { if (Math.abs(x - 1.9) < 1.5) continue; S.add(at(box(1.4, 4.6, 1.2, lm, .04), x, 2.3, -4.7)); }
  // Mia's locker = last one x≈7.7 → stickers
  const MX = 7.65; for (let i = 0; i < 14; i++) { const st = box(.18, .18, .03, ['#ff5e7e', '#ffd23b', '#5ed38a', '#9b6cff', '#3b8cff', '#ff8a1f'][i % 6], .02, { cast: false }); st.position.set(MX - .45 + (i % 4) * .3, 3.0 + Math.floor(i / 4) * .32, -4.08); st.rotation.z = i * .4; S.add(st); }
  { const bd = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .4), new THREE.MeshStandardMaterial({ map: textTex('MIA', { bg: '#ffffff', fg: '#ff3b6b', size: 80, w: 256, h: 96 }) })); S.add(at(bd, MX, 4.2, -4.07)); }
  // lab door at x 1.9
  S.add(at(box(2.6, 5.6, .3, over ? '#6a4a2a' : '#a4643a', .05), 1.9, 2.8, -5.15)); S.add(at(box(.9, .9, .1, '#bfe8ff', .02), 1.4, 4, -4.97));
  { const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .7), new THREE.MeshStandardMaterial({ map: night ? canvasTex(480, 140, (g, w, h) => { g.fillStyle = '#8a5a32'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5a3a1a'; g.lineWidth = 6; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#2a1a0a'; g.font = '50px LG, sans-serif'; g.textAlign = 'center'; g.fillText('PROFESSOR BANANA', w / 2, 66); g.fillStyle = '#ffd23b'; g.beginPath(); g.ellipse(w / 2, 104, 40, 14, .2, 0, Math.PI); g.fill(); }) : textTex('CHEM LAB', { bg: '#2b3a67', fg: '#fff', size: 64, w: 384, h: 96 }) })); S.add(at(sg, 1.9, 6.3, -4.98)); }
  if (!over) { const ban = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.3), new THREE.MeshStandardMaterial({ map: textTex('WELCOME BACK!', { bg: '#3b8cff', fg: '#fff', size: 70, w: 640, h: 128 }) })); S.add(at(ban, -8, 7.4, -5.22)); }
  // ceiling
  if (!over) S.add(at(box(36, .3, 20, '#ffffff', 0, { cast: false }), -4, 9.2, 3));
  else { S.add(at(box(22, .3, 20, '#d8d4c8', 0, { cast: false }), -11, 9.2, 3)); S.add(at(box(6, .3, 20, '#d8d4c8', 0, { cast: false }), 11, 9.2, 3)); S.add(at(box(10, .3, 8, '#d8d4c8', 0, { cast: false }), 3, 9.2, 9)); }
  // outside: ground far below (2nd floor) + city
  set.city = [];
  S.add(at(plane(400, 300, mat(over ? '#5f8f45' : '#7fbf62')), 120, -8, 0));
  const COLS = ['#e8b26a', '#d9776a', '#8ab0d9', '#e8d9a8', '#a8c8a0', '#c9a0d9'];
  const n0 = S.children.length;
  for (let i = 0; i < 26; i++) { const x = 30 + (i % 9) * 12 + (i * 13) % 5, z = -40 + Math.floor(i / 9) * 30 + (i * 7) % 9, h = 10 + (i * 17) % 22; const b = cityBlock(S, x, z, 7 + (i % 3) * 2, 7, h, COLS[i % 6], over); b.position.y -= 8; S.children.slice(-1); set.city.push(b); }
  // shift city window panes down too
  S.traverse(m => { if (m.isMesh && m.position.x > 25 && m.position.y > 0 && m.geometry.parameters && m.geometry.parameters.depth === .05) m.position.y -= 8; });
  set.cityMeshes = S.children.slice(n0).filter(m => m.isMesh); for (const m of set.cityMeshes) m.userData.mat0 = m.material; set.cityWinGrey = new THREE.MeshStandardMaterial({ color: '#7f7e79' });
  if (over) { for (let i = 0; i < 18; i++) { const t2 = makeTree(5 + (i % 4), 1 + (i % 3) * .3); t2.position.set(24 + (i * 11) % 90, -8, -50 + (i * 17) % 100); S.add(t2); } const sd = makeStadium(); sd.position.set(95, -8, 30); S.add(sd); }
  if (night) { S.add(at(new THREE.Mesh(new THREE.SphereGeometry(4, 20, 14), new THREE.MeshBasicMaterial({ color: '#f4f1d8' })), 160, 40, -30)); for (let i = 0; i < 60; i++) S.add(at(new THREE.Mesh(new THREE.SphereGeometry(.35, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 200, 10 + (i * 37) % 80, -120 + (i * 53) % 240)); }
  // green wave plane (day only)
  set.wave = new THREE.Mesh(new THREE.PlaneGeometry(300, 120), new THREE.MeshBasicMaterial({ color: '#eaffd0', transparent: true, opacity: .75, side: THREE.DoubleSide })); set.wave.rotation.y = Math.PI / 2; set.wave.visible = false; S.add(set.wave);
  set.cityGrey = new THREE.MeshStandardMaterial({ color: '#9b9a95', roughness: .9 });
  if (over) {
    const tr = makeTree(9.6, 1.25, { n: 0 }); tr.position.set(4.0, 0, 2.6); S.add(tr); set.tree = tr;
    for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2 + (i % 3) * .6, 0), mat(leafM[i % 4], { r: .8 })); b.position.set(4 + Math.cos(i * 2.1) * 2.6, 10.5 + (i % 2), 2.6 + Math.sin(i * 2.1) * 2.6); S.add(b); }
    for (let i = 0; i < 6; i++) { const r = box(3.2, .35, .45, '#5a3e26', .1); const a = i * 1.05; r.position.set(4 + Math.cos(a) * 1.8, .12, 2.6 + Math.sin(a) * 1.8); r.rotation.y = -a; S.add(r); }
    for (let i = 0; i < 26; i++) { const m = mossPatch(1.2 + (i % 3) * .6, .9, i % 2 ? '#4f9a3a' : '#6aae45'); m.position.set(-20 + (i * 1.37) % 28, 4.7, -4.05); m.rotation.x = Math.PI / 2; m.scale.set(1, 1, 1 + (i % 4) * .6); S.add(m); }
    for (let i = 0; i < 40; i++) { const g2 = new THREE.Mesh(new THREE.ConeGeometry(.18, .6 + (i % 3) * .25, 5), mat(leafM[i % 4])); g2.position.set(-18 + (i * 2.3) % 31, .3, -3.4 + (i * 1.7) % 12); S.add(g2); }
    for (let i = 0; i < 8; i++) { const v = makeVine(2 + i % 3); v.position.set(-16 + i * 3.4, 9.0, -4.9 + (i % 2) * 2); S.add(v); }
    for (let i = 0; i < 9; i++) { const c = box(.3, .05, 1.6 + (i % 3), '#5a5548', .01, { cast: false }); c.position.set(-6 + (i * 2.7) % 18, .02, -1 + (i * 1.9) % 9); c.rotation.y = i * .8; S.add(c); }
  }
  if (night) {
    const f = makeFire(); f.position.set(10.6, 0, -.6); S.add(f); set.fires.push(f); set.fireMain = f;
    // charcoal tallies on back wall x 8.8..13.6
    const tt = canvasTex(1024, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(25,22,20,.9)'; g.lineWidth = 7; g.lineCap = 'round'; for (let r = 0; r < 6; r++) for (let k = 0; k < 6; k++) { const x0 = 40 + k * 160, y0 = 30 + r * 80; for (let j = 0; j < 4; j++) { g.beginPath(); g.moveTo(x0 + j * 24, y0); g.lineTo(x0 + j * 24 + 3, y0 + 52); g.stroke(); } g.beginPath(); g.moveTo(x0 - 10, y0 + 40); g.lineTo(x0 + 86, y0 + 10); g.stroke(); } });
    set.tally = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.3), new THREE.MeshStandardMaterial({ map: tt, transparent: true })); S.add(at(set.tally, 11.3, 6.0, -5.22));
    S.add(at(box(1.0, 1.0, .1, '#0a0a0a', .02), 0, 0, 0));
  }
  if (night) { S.background = new THREE.Color('#0b1030'); }
  stoneChars(set, STONE_ALL);
  item(set, 'note', makeNoteS(), [0, 0, 0]); item(set, 'shell', makeShell(), [0, 0, 0]); item(set, 'leaf', (() => { const g = new THREE.Group(); const l = box(2.6, .06, 1.8, '#3f9e45', .03); g.add(l); g.add(at(box(.08, .07, 1.8, '#2f7a32', .01), 0, .02, 0)); return cast(g); })(), [0, 0, 0]);
  item(set, 'leaf2', (() => { const g = new THREE.Group(); g.add(box(2.4, .06, 1.6, '#56b84f', .03)); return cast(g); })(), [0, 0, 0]);
  item(set, 'branch', (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.16, .26, 4.5, 7), mat('#6b4a2e', { r: .9 })); b.rotation.z = Math.PI / 2; g.add(b); for (let i = 0; i < 3; i++) { const l = new THREE.Mesh(new THREE.IcosahedronGeometry(.7, 0), mat(leafM[i])); l.position.set(-1.5 + i * 1.4, .4, 0); g.add(l); } return cast(g); })(), [0, 0, 0]);
  item(set, 'charcoal', box(.12, .4, .12, '#1a1a1a', .03), [0, 0, 0]);
  item(set, 'shards', (() => { const g = new THREE.Group(); const sm = new THREE.MeshStandardMaterial({ color: '#a7a59f', roughness: .95, map: STONE_TEX() }); for (let i = 0; i < 22; i++) { const b = box(.3 + (i % 4) * .18, .14 + (i % 3) * .08, .3 + (i % 5) * .1, sm, .04); const a = i * 2.4, r = .3 + (i % 6) * .28; b.position.set(Math.cos(a) * r, .08, Math.sin(a) * r); b.rotation.set(i, i * .7, i * .3); g.add(b); } return cast(g); })(), [0, 0, 0]);
  return set;
}
export const stoneHallDay = () => stoneHall('day');
export const stoneHallOver = () => stoneHall('over');
export const stoneHallNight = () => stoneHall('night');

// --- school front (with big trash can + elementary school next door)
export function stoneFront() {
  const set = buildFront(); offAll(set); stoneChars(set, STONE_ALL); set.fires = [];
  item(set, 'can', makeBigCan(), [5.2, 2, -7.9], true);
  item(set, 'note', makeNoteS(), [0, 0, 0]);
  const S = set.scene; const eb = cityBlock(S, -34, -14, 16, 8, 8, '#f2c46a', false); const es = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.4), new THREE.MeshStandardMaterial({ map: textTex('ELEMENTARY', { bg: '#ff6b6b', fg: '#fff', size: 70, w: 640, h: 96 }) })); S.add(at(es, -34, 7.3, -9.95));
  return set;
}
// --- classroom
export function stoneClass() {
  const set = buildClass(); offAll(set); stoneChars(set, STONE_ALL); set.fires = [];
  item(set, 'eraser', makeEraser(), [0, 0, 0]); item(set, 'doodle', makeDoodleBook(), [0, 2.56, -.9], false); item(set, 'test', makePaper(), [0, 0, 0]); item(set, 'note', makeNoteS(), [0, 0, 0]);
  item(set, 'pcase', (() => { const g = new THREE.Group(); g.add(box(1.1, .3, .4, '#3b8cff', .1)); return cast(g); })(), [0, 0, 0]);
  return set;
}
// --- bedroom with mirror (twin behind glass)
export function stoneRoom() {
  const set = buildRoom(); offAll(set); stoneChars(set, ['nar', 'narNB', 'narNB2']); set.fires = []; const S = set.scene;
  const fr = new THREE.Group(); fr.add(at(box(.3, 6.4, .3, '#8a5a32', .05), 0, 3.2, -1.7)); fr.add(at(box(.3, 6.4, .3, '#8a5a32', .05), 0, 3.2, 1.7)); fr.add(at(box(.3, .3, 3.7, '#8a5a32', .05), 0, 6.4, 0)); fr.add(at(box(.3, .3, 3.7, '#8a5a32', .05), 0, .4, 0));
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 5.8), new THREE.MeshStandardMaterial({ color: '#cfe6ff', transparent: true, opacity: .16, roughness: .05, metalness: .2, side: THREE.DoubleSide })); gl.rotation.y = Math.PI / 2; gl.position.y = 3.4; fr.add(gl); fr.position.set(5.5, 0, 3.0); S.add(cast(fr));
  // mirrored room behind (simple)
  S.add(at(box(.4, 10, 12, '#b4d4f4', 0), 12.0, 5, 3)); S.add(at(plane(7, 12, texMat((() => { const t = tileTex('#c9a27a', '#bf966c', 2); t.repeat.set(3, 4); return t; })())), 8.6, .01, 3));
  return set;
}
// --- city (overgrown)
export function stoneCity() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {}, fires: [] }, S = set.scene;
  S.background = canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6fb8f0'); gr.addColorStop(1, '#e2f2ff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  lights(S, { sunPos: [-14, 26, 18], shadowSize: 30, sunI: 2.2 });
  S.add(at(plane(300, 200, mat('#6aa84a')), 0, -.01, 0));
  S.add(at(plane(300, 9, mat('#6f7378', { r: .95 })), 0, .01, 2));
  for (let i = 0; i < 60; i++) { const m = mossPatch(1.5 + (i % 4), 1 + (i % 3) * .6, i % 2 ? '#5f9a3a' : '#7ab04a'); m.position.set(-60 + (i * 7.3) % 120, .03, -2 + (i * 3.1) % 8); m.scale.y = .3; S.add(m); }
  S.add(at(box(300, .3, 3, '#a8a49a', 0), 0, .15, -4.0)); S.add(at(box(300, .3, 3, '#a8a49a', 0), 0, .15, 8.0));
  const COLS = ['#a9a8a2', '#9f9e98', '#b2b0a8'];
  for (let i = 0; i < 16; i++) { const x = -60 + i * 8.2, h = 8 + (i * 13) % 14; cityBlock(S, x, -11, 7.4, 8, h, COLS[i % 3], true); for (let k = 0; k < 2; k++) { const v = makeVine(3 + (i + k) % 4); v.position.set(x - 2 + k * 3, h - .2, -6.9); S.add(v); } }
  for (let i = 0; i < 12; i++) { const t2 = makeTree(6 + (i % 4) * 1.5, 1 + (i % 3) * .25); t2.position.set(-55 + i * 10 + (i % 3), 0, -5.6 + (i % 2) * 15.5); S.add(t2); }
  // bus with tree through it
  { const bus = new THREE.Group(); bus.add(at(box(11, 3.6, 3.4, '#b9b28f', .2), 0, 2.2, 0)); for (let k = 0; k < 6; k++) bus.add(at(box(1.3, 1.1, .05, '#6f746f', .02), -4.3 + k * 1.75, 3.0, 1.72)); for (const x of [-3.6, 3.6]) for (const z of [-1.6, 1.6]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, .4, 14), mat('#3a3a3a')); w.rotation.x = Math.PI / 2; w.position.set(x, .7, z); bus.add(w); } bus.add(at(mossPatch(11, 3.4, '#5f9a3a'), 0, 4.05, 0)); const t3 = makeTree(9, 1.3); t3.position.set(1, 0, 0); bus.add(t3); bus.position.set(4, 0, .4); bus.rotation.y = .06; S.add(cast(bus)); set.bus = bus; }
  // mossy cars
  for (const [x, z, c] of [[-12, 4.2, '#9a9a9a'], [-22, .2, '#a19c90'], [18, 4.0, '#9d9f9a']]) { const car = new THREE.Group(); car.add(at(box(4.2, 1.2, 2.0, c, .3), 0, .9, 0)); car.add(at(box(2.4, .9, 1.8, c, .25), -.2, 1.9, 0)); car.add(at(mossPatch(4.3, 2.1), 0, 1.53, 0)); car.add(at(mossPatch(2.5, 1.9, '#6aae45'), -.2, 2.37, 0)); for (const xx of [-1.4, 1.4]) for (const zz of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .3, 12), mat('#333')); w.rotation.x = Math.PI / 2; w.position.set(xx, .42, zz); car.add(w); } car.position.set(x, 0, z); S.add(cast(car)); }
  // birds frozen above trees
  for (let i = 0; i < 9; i++) { const b = makeBird(true); b.position.set(-30 + i * 7, 12 + (i % 3) * 1.6, -3 + (i % 2) * 6); b.rotation.y = i; b.scale.setScalar(1.6); S.add(b); }
  const sd = makeStadium(); sd.position.set(-40, 0, -45); S.add(sd);
  stoneChars(set, [...STONE_ALL, 'sman', 'swoman', 'sman2', 'swoman2', 'oldMan', 'neighbor']);
  item(set, 'sandwich', makeSandwich(.6, .9), [0, 0, 0]);
  return set;
}
// --- kitchen (mom statue)
export function stoneKitchen() {
  const set = buildHome(); offAll(set); stoneChars(set, ['nar', 'narR', 'smom', 'banana']); set.fires = []; const S = set.scene;
  for (const k of Object.keys(set.items)) { set.items[k].visible = false; set.items[k].userData.def = false; }
  S.background = new THREE.Color('#d8e6c8');
  for (let i = 0; i < 14; i++) { const m = mossPatch(1.4 + (i % 3) * .5, 1.0 + (i % 2), i % 2 ? '#5f9a3a' : '#7ab04a'); m.position.set(-8 + (i * 2.9) % 16, .03, -3 + (i * 2.3) % 9); S.add(m); }
  for (let i = 0; i < 6; i++) { const v = makeVine(2 + i % 3); v.position.set(-2.2 + i * .35, 6.9, -5.7); S.add(v); }
  for (let i = 0; i < 20; i++) { const g2 = new THREE.Mesh(new THREE.ConeGeometry(.15, .5 + (i % 3) * .2, 5), mat(leafM[i % 4])); g2.position.set(-9 + (i * 2.1) % 18, .25, -3.5 + (i * 1.3) % 9); S.add(g2); }
  item(set, 'panS', makePanCakes(true), [0, 0, 0]);
  return set;
}
// --- roof with bats
export function stoneRoof() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {}, fires: [] }, S = set.scene;
  S.background = canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f6b26b'); gr.addColorStop(1, '#ffe7c2'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  lights(S, { sunPos: [20, 10, 12], shadowSize: 22, sunI: 2.0, sun: '#ffd9a0' });
  S.add(at(box(30, 1, 20, '#9a968c', 0), 0, -.5, 0)); S.add(at(box(30, 1.2, .5, '#8a867c', 0), 0, .6, -10)); S.add(at(box(.5, 1.2, 20, '#8a867c', 0), 15, .6, 0)); S.add(at(box(.5, 1.2, 20, '#8a867c', 0), -15, .6, 0));
  for (let i = 0; i < 18; i++) { const m = mossPatch(1.6 + (i % 3) * .6, 1.2, i % 2 ? '#5f9a3a' : '#7ab04a'); m.position.set(-13 + (i * 3.1) % 26, .04, -8 + (i * 2.3) % 16); S.add(m); }
  // bell/stair hut with crack + bats
  S.add(at(box(6, 5, 5, '#a9a59a', 0), -6, 2.5, -6)); S.add(at(box(6.6, .4, 5.6, '#8a867c', 0), -6, 5.2, -6)); S.add(at(box(.25, 3.2, .1, '#2a2622', 0), -4.0, 2.6, -3.48)); S.add(at(box(1.0, .2, .1, '#2a2622', 0), -4.3, 1.4, -3.48));
  set.bats = []; for (let i = 0; i < 14; i++) { const b = makeBatty(); b.position.set(-8.5 + (i % 7) * .75, 4.75, -3.3 + Math.floor(i / 7) * .4); b.rotation.x = Math.PI; S.add(b); set.bats.push(b); }
  for (let i = 0; i < 14; i++) { const b = makeBatty(); b.visible = false; S.add(b); set.bats.push(b); }
  // dripping puddle
  const pud = new THREE.Mesh(new THREE.CircleGeometry(.9, 18), new THREE.MeshStandardMaterial({ color: '#6f7f6a', roughness: .1 })); pud.rotation.x = -Math.PI / 2; pud.position.set(-4.5, .03, -2.6); S.add(pud);
  for (let i = 0; i < 10; i++) { const t2 = makeTree(5 + (i % 3), 1); t2.position.set(-40 + i * 9, -14, -30 + (i % 2) * 8); S.add(t2); }
  S.add(at(plane(300, 200, mat('#5f8f45')), 0, -14, 0));
  stoneChars(set, ['narR', 'banana']);
  item(set, 'jar', makeJarS(), [0, 0, 0]); item(set, 'barrel', makeBarrel(), [6, 0, -6], false);
  return set;
}
// --- forest with grapes and monkeys
export function stoneForest() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {}, fires: [] }, S = set.scene;
  S.background = new THREE.Color('#bfe6c8');
  lights(S, { sunPos: [-10, 22, 14], shadowSize: 24, sunI: 1.9, hemi: 1.6 });
  S.add(at(plane(200, 200, mat('#4f8f3a')), 0, -.01, 0));
  for (let i = 0; i < 22; i++) { const t2 = makeTree(7 + (i % 4) * 1.5, 1 + (i % 3) * .3); const a = i * 2.4; t2.position.set(Math.cos(a) * (14 + (i % 5) * 4), 0, -6 + Math.sin(a) * (10 + (i % 4) * 4) - 8); S.add(t2); }
  // grape wall (vine trellis) at z -6, x -7..7
  S.add(at(box(14, 6, .4, '#3f7f35', .1), 0, 3, -6.5));
  for (let i = 0; i < 40; i++) { const l = box(.9, .1, .7, leafM[i % 4], .03); l.position.set(-6.5 + (i * 1.37) % 13, .6 + (i * .73) % 5.2, -6.2); l.rotation.x = Math.PI / 2 - .3; l.rotation.z = i; S.add(l); }
  for (let i = 0; i < 26; i++) { const gp = makeGrapes(); gp.position.set(-6.3 + (i * 1.9) % 12.6, 1.6 + (i * .97) % 4.0, -6.1); S.add(gp); }
  for (let i = 0; i < 30; i++) { const g2 = new THREE.Mesh(new THREE.ConeGeometry(.2, .7, 5), mat(leafM[i % 4])); g2.position.set(-12 + (i * 3.3) % 24, .35, -4 + (i * 1.9) % 12); S.add(g2); }
  stoneChars(set, ['narR', 'banana', 'monk', 'monk2', 'monk3', 'monk4']);
  item(set, 'barrel', makeBarrel(), [3.5, 0, -2.5], false); item(set, 'barrelE', makeBarrel(true), [3.5, 0, -2.5], false);
  for (let i = 1; i <= 6; i++) item(set, 'g' + i, makeGrapes(), [0, 0, 0]);
  item(set, 'leafLid', box(2.0, .1, 2.0, '#3f9e45', .04), [0, 0, 0]);
  return set;
}
// --- chemistry lab (Professor Banana's)
export function stoneLab() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {}, fires: [] }, S = set.scene;
  S.background = new THREE.Color('#1a2238');
  lights(S, { sunPos: [-6, 14, 10], sunI: 1.4, hemi: 1.0, shadowSize: 14 });
  const ft = tileTex('#bdb5a0', '#a8a08a', 2); ft.repeat.set(9, 7); S.add(at(plane(22, 18, texMat(ft)), 0, 0, 1));
  S.add(at(box(22, 10, .4, '#9fb3a0', 0), 0, 5, -6.2)); S.add(at(box(.4, 10, 18, '#94a895', 0), -10, 5, 1));
  for (let i = 0; i < 10; i++) { const m = mossPatch(1.2 + (i % 3) * .5, 1, '#5f9a3a'); m.position.set(-8 + (i * 2.3) % 16, .03, -4 + (i * 1.7) % 8); S.add(m); }
  for (let i = 0; i < 5; i++) { const v = makeVine(2 + i % 3); v.position.set(-8 + i * 3.6, 9.6, -5.9); S.add(v); }
  // window to night
  S.add(at(box(.3, 3.2, 4, '#7a6a5a', .03), -9.75, 5.2, -1)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.8), new THREE.MeshBasicMaterial({ color: '#25305a' })), -9.6, 5.2, -1, Math.PI / 2));
  // tables
  const table = (x, z) => { S.add(at(box(5, .3, 2.4, '#2f3a3a', .04), x, 2.6, z)); for (const [a, b] of [[-2.2, -1], [2.2, -1], [-2.2, 1], [2.2, 1]]) S.add(at(box(.2, 2.5, .2, '#555', .02), x + a, 1.25, z + b)); };
  table(-3.5, -3.6); table(3.5, -3.6); table(0, 2.2);
  const glass = new THREE.MeshStandardMaterial({ color: '#cfe9f2', transparent: true, opacity: .5, roughness: .05 });
  for (let i = 0; i < 8; i++) { const r = .2 + (i % 3) * .1, h = .5 + (i % 4) * .25; const b = new THREE.Mesh(i % 2 ? new THREE.CylinderGeometry(r, r, h, 12) : new THREE.ConeGeometry(r * 1.4, h, 12), glass); b.position.set(-5.4 + (i % 4) * .7 + (i > 3 ? 6.4 : 0), 2.75 + h / 2, -4.0 + (i % 2) * .5); S.add(b); }
  // clay pot on fire + bamboo tube → jar
  const f = makeFire(); f.position.set(5.6, 0, 3.4); S.add(f); set.fires.push(f);
  const pot = new THREE.Mesh(new THREE.SphereGeometry(1.0, 16, 12), mat('#b0603a', { r: .8 })); pot.scale.y = .9; pot.position.set(5.6, 2.2, 3.4); S.add(pot); S.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.3, .4, .5, 12), mat('#b0603a')), 5.6, 3.15, 3.4));
  for (const [x, z] of [[4.6, 2.4], [6.6, 2.4], [4.6, 4.4], [6.6, 4.4]]) S.add(at(box(.18, 1.6, .18, '#6b4a2e', .03), x, .8, z));
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, 4.6, 10), mat('#c9b25a', { r: .6 })); tube.position.set(3.4, 3.0, 3.0); tube.rotation.z = -1.25; tube.rotation.y = .18; S.add(tube); set.tubeEnd = new THREE.Vector3(1.3, 2.4, 2.65);
  stoneChars(set, ['narR', 'banana']);
  item(set, 'jar', makeJarS(), [1.2, 1.6, 2.6], true);
  item(set, 'shell', makeShell(), [0, 0, 0]);
  item(set, 'bird', makeBird(true), [0, 2.95, 2.2], false); item(set, 'birdL', makeBird(false), [0, 2.95, 2.2], false); item(set, 'birdH', makeBird(true), [0, 2.95, 2.2], false);
  item(set, 'shards', (() => { const g = new THREE.Group(); const sm = new THREE.MeshStandardMaterial({ color: '#a7a59f', roughness: .95, map: STONE_TEX() }); for (let i = 0; i < 9; i++) { const b = box(.14, .08, .14, sm, .02); b.position.set(Math.cos(i * 2.4) * .5, 0, Math.sin(i * 2.4) * .5); b.rotation.set(i, i, 0); g.add(b); } return g; })(), [0, 2.8, 2.2]);
  item(set, 'cup', makeJarS('#e8f4f8'), [0, 0, 0]);
  { const tx = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#3a3a3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2f2f2'; g.font = '64px LG, sans-serif'; g.textAlign = 'center'; g.fillText('30% ACID', w / 2, 100); g.fillText('70% ALCOHOL', w / 2, 190); }); set.formula = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: tx })); S.add(at(set.formula, 3.5, 6.2, -5.98)); }
  return set;
}
// --- pure dark (inside the stone)
export function stoneDark() { const set = { scene: new THREE.Scene(), chars: {}, items: {}, fires: [] }; set.scene.background = new THREE.Color('#14141c'); return set; }

// =====================================================================
// ============================ SAUNA STORY ============================
// =====================================================================
Object.assign(CAST, {
  narJ: { skin: '#f3c99b', shirt: '#d9412f', hood: '#b5321f', shirtTrim: '#1e2433', pants: '#2c3446', hair: '#3a2414', hairStyle: 'spiky', shoes: '#ffffff', seed: 70, scale: .95 },
  narK: { skin: '#f3c99b', shirt: '#2e9e8f', pants: '#2c3446', hair: '#3a2414', hairStyle: 'spiky', shoes: '#ffffff', backpack: '#e8553a', seed: 70, scale: .95 },
  narB: { skin: '#f3c99b', shirt: '#2e9e8f', pants: '#2c3446', hair: '#3a2414', hairStyle: 'spiky', shoes: '#ffffff', partyHat: '#3b8cff', seed: 70, scale: .95 },
  narH: { skin: '#f3c99b', shirt: '#2e9e8f', pants: '#2c3446', hair: '#3a2414', hairStyle: 'spiky', shoes: '#ffffff', seed: 70, scale: .95 },
  narS: { skin: '#f3c99b', shirt: '#f3c99b', sleeve: '#f3c99b', shorts: '#2f6fdf', hair: '#3a2414', hairStyle: 'spiky', shoes: '#f3c99b', seed: 70, scale: .95 },
  miaJ: { skin: '#f1cfae', shirt: '#8a5cd6', hood: '#7048b8', shirtTrim: '#ffffff', pants: '#2b2f45', hair: '#24160f', hairStyle: 'long', shoes: '#f4f4f4', seed: 71, scale: .92 },
  miaJH: { skin: '#f1cfae', shirt: '#8a5cd6', hood: '#7048b8', shirtTrim: '#ffffff', pants: '#2b2f45', hair: '#24160f', hairStyle: 'long', shoes: '#f4f4f4', headphones: '#ff6b9d', seed: 71, scale: .92 },
  miaI: { skin: '#f1cfae', shirt: '#f08fb5', shirtTrim: '#ffffff', pants: '#3a3f5c', hair: '#24160f', hairStyle: 'long', shoes: '#f4f4f4', seed: 71, scale: .92 },
  miaK: { skin: '#f1cfae', shirt: '#f08fb5', shirtTrim: '#ffffff', pants: '#3a3f5c', hair: '#24160f', hairStyle: 'long', shoes: '#f4f4f4', headphones: '#ff6b9d', seed: 71, scale: .92 },
  miaS: { skin: '#f1cfae', shirt: '#1fb5a8', sleeve: '#f1cfae', shorts: '#1fb5a8', hair: '#24160f', hairStyle: 'long', shoes: '#f1cfae', cape: '#f4efe2', seed: 71, scale: .92 },
  kidA: { skin: '#d9a37a', shirt: '#3b8cff', hood: '#2a6fd6', pants: '#2a2f45', hair: '#141414', hairStyle: 'short', shoes: '#ff5a3c', seed: 6 },
  kidB: { skin: '#8d5a3c', shirt: '#ffcf3b', hood: '#e0b020', pants: '#334', hair: '#1b0f0a', hairStyle: 'curly', seed: 7 },
  kidC: { skin: '#f0c8a0', shirt: '#2fb36b', hood: '#23944f', pants: '#3a4a2a', hair: '#e2b04a', hairStyle: 'short', seed: 8 },
  kidD: { skin: '#c88a5e', shirt: '#29c4c9', hood: '#1fa3a8', pants: '#5a3a6a', hair: '#24140c', hairStyle: 'ponytail', seed: 10 },
  kidE: { skin: '#f7dcc4', shirt: '#ff8a1f', hood: '#e06a10', pants: '#333', hair: '#f0d070', hairStyle: 'long', seed: 11 },
  kidF: { skin: '#6e4630', shirt: '#e8e8e8', hood: '#c8c8c8', pants: '#223', hair: '#111', hairStyle: 'cap', cap: '#c0233a', seed: 12 },
  bryceJ: { skin: '#f4cfa6', shirt: '#d42f3a', hood: '#a82028', shirtTrim: '#ffd34d', pants: '#1e2433', hair: '#f2cf63', hairStyle: 'spiky', shoes: '#ffd34d', shades: true, seed: 3 },
  pal1: { skin: '#a8714f', shirt: '#6a5acd', hood: '#5444b0', pants: '#2f3542', hair: '#1a120c', hairStyle: 'cap', cap: '#222', seed: 13 },
  pal2: { skin: '#e8c4a0', shirt: '#8a9098', hood: '#70767e', pants: '#5a5f68', hair: '#3a2a1a', hairStyle: 'short', seed: 21 },
});
const SKI_KIDS = ['kidA', 'kidB', 'kidC', 'kidD', 'kidE', 'kidF'];
const SAU_ALL = ['narJ', 'narK', 'narH', 'narB', 'narS', 'miaJ', 'miaJH', 'miaK', 'miaI', 'miaS', 'teacher', 'bryceJ', 'pal1', 'pal2', ...SKI_KIDS];
function sauChars(set, names = SAU_ALL) { const have = names.filter(n => !set.chars[n]); addChars(set, have); for (const n of names) Object.assign(set.chars[n].home, { x: -80, z: 0, ry: 0, y: 0 }); }
const SNOW = '#eef4fb', SNOW2 = '#dfe9f5';
function snowM() { return mat(SNOW, { r: .9 }); }
export function makePine(h = 7, s = 1) { const g = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.3 * s, .4 * s, h * .3, 8), mat('#5a3e26', { r: .9 })); tr.position.y = h * .15; g.add(tr);
  for (let i = 0; i < 3; i++) { const r = (1.9 - i * .5) * s, hh = h * .38; const c = new THREE.Mesh(new THREE.ConeGeometry(r, hh, 8), mat(i % 2 ? '#2f6e4a' : '#275e3f', { r: .9 })); c.position.y = h * .28 + i * h * .22 + hh / 2; c.castShadow = true; g.add(c);
    const sc = new THREE.Mesh(new THREE.ConeGeometry(r * .55, hh * .4, 8), snowM()); sc.position.y = c.position.y + hh * .32; g.add(sc); }
  return g; }
function makeMountain(r, h, c = '#8a97ab') { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), mat(c, { r: 1 })); m.position.y = h / 2; g.add(m); const cap = new THREE.Mesh(new THREE.ConeGeometry(r * .38, h * .38, 7), mat('#ffffff', { r: 1 })); cap.position.y = h * .81; g.add(cap); return g; }
export function makeSkiJacket(c = '#d9412f', c2 = '#b5321f', trim = '#1e2433', sc = 1) { const W0 = new THREE.Group(), g = new THREE.Group(); W0.add(g); g.scale.setScalar(sc);
  g.add(at(box(1.7, 1.8, .45, c, .12), 0, -1.0, 0)); g.add(at(box(1.72, .24, .47, trim, .05), 0, -1.75, 0));
  for (const s2 of [1, -1]) { const sl = box(.55, 1.5, .45, c, .1); sl.position.set(1.0 * s2, -1.05, 0); sl.rotation.z = .12 * s2; g.add(sl); }
  g.add(at(box(1.1, .45, .5, c2, .12), 0, -.05, -.05)); g.add(at(box(.06, 1.6, .02, '#e8e8e8', .01), 0, -1.0, .24));
  const pk = box(.45, .35, .05, c2, .03); pk.position.set(.45, -1.4, .25); g.add(pk);
  g.add(at(box(.12, .3, .3, '#555', .03), 0, .2, -.2)); cast(g); return W0; }
export function makeGranola() { const g = new THREE.Group(); const tx = canvasTex(256, 96, (q, w, h) => { q.fillStyle = '#2f9e4f'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffd23b'; q.fillRect(0, 30, w, 36); q.fillStyle = '#5a3418'; q.font = '28px LG'; q.textAlign = 'center'; q.fillText('GRANOLA', w / 2, 58); });
  const m = new THREE.Mesh(new THREE.BoxGeometry(.95, .14, .38), [mat('#2f9e4f'), mat('#2f9e4f'), new THREE.MeshStandardMaterial({ map: tx }), mat('#2f9e4f'), mat('#2f9e4f'), mat('#2f9e4f')]); m.castShadow = true; g.add(m); return g; }
function makeSnowball() { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.26, 1), mat('#ffffff', { r: .8 })); m.castShadow = true; const g = new THREE.Group(); g.add(m); return g; }
function makeFlashlightS() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.1, .13, .55, 10), mat('#333')); b.rotation.x = Math.PI / 2; g.add(b); const l = new THREE.Mesh(new THREE.CircleGeometry(.12, 12), new THREE.MeshBasicMaterial({ color: '#fff7c0' })); l.position.z = .28; g.add(l); const pl = new THREE.PointLight('#fff2b0', 18, 9, 1.6); pl.position.set(0, .3, .6); g.add(pl); return g; }
function makeSled(c = '#e63946') { const g = new THREE.Group(); g.add(at(box(1.3, .15, 2.6, c, .07), 0, .25, 0)); const lip = box(1.3, .45, .18, c, .06); lip.position.set(0, .45, 1.3); lip.rotation.x = -.5; g.add(lip); for (const s2 of [1, -1]) g.add(at(box(.08, .08, 2.6, '#333', .02), .55 * s2, .12, 0)); return cast(g); }

// --- ski lodge exterior + snow fort.  mode: day | dusk | night
export function sauLodge(mode = 'day', noFort = false) {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; const night = mode === 'night', dusk = mode === 'dusk';
  S.background = new THREE.Color(night ? '#121a3a' : dusk ? '#f0a878' : '#a9d4f5');
  lights(S, { sunPos: [12, 20, 14], shadowSize: 30, sunI: night ? .35 : 1.9, hemi: night ? .55 : 1.5, sky: night ? '#6a7fd0' : '#e6f2ff', ground: '#b9c6d6', sun: dusk ? '#ffd0a0' : '#fff4e0' });
  S.add(at(plane(300, 300, mat(night ? '#cfd8ea' : SNOW, { r: .95 })), 0, 0, 0));
  for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(1.2 + (i % 4) * .6, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(SNOW2, { r: 1 })); d.position.set(-40 + (i * 13.7) % 80, -.3, 6 + (i * 7.3) % 30); d.scale.y = .35; S.add(d); }
  // lodge building
  const logT = canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#7a4a28' : '#8a5530'; g.fillRect(0, i * 32, w, 32); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, i * 32 + 29, w, 3); } }, [4, 2]);
  const L = new THREE.Group(); L.add(at(box(26, 9, 10, texMat(logT), 0), 0, 4.5, 0));
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(.1, 9.2, 5, 4, 1), mat('#4a2e1c')); roof.rotation.y = Math.PI / 4; roof.scale.set(1.45, 1, .82); roof.position.y = 11.4; L.add(roof);
  const rs = new THREE.Mesh(new THREE.CylinderGeometry(.1, 9.4, 5.1, 4, 1), snowM()); rs.rotation.y = Math.PI / 4; rs.scale.set(1.47, 1, .84); rs.position.y = 11.6; L.add(rs);
  L.add(at(box(3, 5.6, .3, '#5a3418', .05), 0, 2.8, 5.05)); L.add(at(box(.3, .3, .3, '#ffd34d', .05), 1.0, 2.8, 5.25));
  for (const x of [-9, -5, 5, 9]) { L.add(at(box(2.6, 2.4, .2, '#4a2e1c', .03), x, 5.2, 5.05)); L.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.0), new THREE.MeshBasicMaterial({ color: night || dusk ? '#ffd27a' : '#bfe9ff' })), x, 5.2, 5.17)); }
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.4), new THREE.MeshStandardMaterial({ map: textTex('PINE PEAK LODGE', { bg: '#5a3418', fg: '#ffe9b0', size: 56, w: 640, h: 128 }) })); L.add(at(sg, 0, 7.4, 5.2));
  L.add(at(box(1.4, 4, 1.4, '#6b6b6b', .05), 9, 12, -1)); L.position.set(-8, 0, -14); S.add(L);
  // trees + mountains
  for (let i = 0; i < 30; i++) { const t2 = makePine(6 + (i % 4) * 1.6, 1 + (i % 3) * .2); const a = i * 2.4; t2.position.set(-60 + (i * 17.3) % 120, 0, -26 - (i * 7.7) % 30); S.add(t2); }
  for (const [x, z] of [[28, -6], [32, 4], [-30, 2], [-34, -6], [36, -14]]) { const t2 = makePine(9, 1.3); t2.position.set(x, 0, z); S.add(t2); }
  for (let i = 0; i < 7; i++) { const m = makeMountain(40 + (i % 3) * 14, 50 + (i % 4) * 16, i % 2 ? '#8a97ab' : '#7a879b'); m.position.set(-150 + i * 50, 0, -140 - (i % 2) * 30); S.add(m); }
  // snow fort at F, door gap facing +z
  const F = set.fort = new THREE.Vector3(14, 0, 0); const FG = new THREE.Group(); FG.position.copy(F); S.add(FG);
  const blk = mat('#f7fbff', { r: .85 });
  const FR = 3.8; for (let row = 0; row < 5; row++) for (let i = 0; i < 20; i++) { const a = (i + (row % 2) * .5) / 20 * Math.PI * 2; let da = Math.abs(a - Math.PI / 2); if (da < .3) continue; const b = box(1.28, 1.05, .95, blk, .12); b.position.set(Math.cos(a) * FR, .55 + row * 1.08, Math.sin(a) * FR); b.rotation.y = -a + Math.PI / 2; FG.add(b); }
  { const tx = canvasTex(512, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(70,110,170,.85)'; g.lineWidth = 12; g.lineCap = 'round'; g.font = '150px LG'; g.fillStyle = 'rgba(70,110,170,.85)'; g.textAlign = 'center'; g.fillText('M + N', w / 2, 175); });
    const ini = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), new THREE.MeshStandardMaterial({ map: tx, transparent: true })); ini.position.set(0, 2.6, -3.3); FG.add(ini); set.initials = ini; }
  item(set, 'fortRoof', (() => { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.5, .5, 20), blk); r.castShadow = true; g.add(r); const d = new THREE.Mesh(new THREE.SphereGeometry(4.2, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), blk); d.scale.y = .35; d.position.y = .2; g.add(d); return g; })(), [F.x, 5.65, F.z], true);
  if (noFort) { FG.visible = false; set.items.fortRoof.userData.def = false; for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1.4 + (i % 3) * .5, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f4f8fc', { r: 1 })); m.scale.y = .35; m.position.set(F.x - 2.5 + i * 1.3, 0, F.z + (i % 2) * 1.2 - .6); S.add(m); } }
  for (let i = 0; i < 8; i++) item(set, 'sb' + i, makeSnowball(), [0, 0, 0]);
  item(set, 'flash', makeFlashlightS(), [0, 0, 0]);
  item(set, 'sledR', makeSled('#e63946'), [0, 0, 0]); item(set, 'sledB', makeSled('#3b8cff'), [0, 0, 0]);
  if (night) { S.add(at(new THREE.Mesh(new THREE.SphereGeometry(4, 20, 14), new THREE.MeshBasicMaterial({ color: '#f4f1d8' })), 60, 70, -150)); for (let i = 0; i < 80; i++) S.add(at(new THREE.Mesh(new THREE.SphereGeometry(.4, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), -200 + (i * 53.7) % 400, 40 + (i * 31) % 90, -190)); }
  sauChars(set); return set;
}
export const sauLodgeDay = () => sauLodge('day');
export const sauLodgeNight = () => sauLodge('night');
export const sauLodgeDusk = () => sauLodge('dusk');
export const sauLodgeX = () => sauLodge('day', true);

// --- lodge interior: dining table, jacket hooks by the front door, basement stairs
export function sauLodgeIn() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#1a1430');
  lights(S, { sunPos: [4, 18, 12], sunI: 1.5, hemi: 1.35, sky: '#fff1dc', ground: '#6a5040', shadowSize: 24 });
  const plank = canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#a46f42' : '#b07a4a'; g.fillRect(0, i * 32, w, 32); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, i * 32 + 30, w, 2); } }, [8, 6]);
  S.add(at(plane(30, 16, texMat(plank)), 0, 0, 1));
  const logT = canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#8a5530' : '#9a6038'; g.fillRect(0, i * 32, w, 32); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, i * 32 + 29, w, 3); } }, [6, 2]);
  S.add(at(box(30, 10, .5, texMat(logT), 0), 0, 5, -6.25)); S.add(at(box(.5, 10, 16, texMat(logT), 0), -15, 5, 1)); S.add(at(box(.5, 10, 16, texMat(logT), 0), 15, 5, 1));
  S.add(at(box(30, .4, 16, '#5a3418', 0, { cast: false }), 0, 10, 1));
  for (const x of [-10, 0, 10]) S.add(at(box(.6, .6, 16, '#4a2a14', .05, { cast: false }), x, 9.6, 1));
  // front door on left wall + hooks on back wall (x -13.5 .. -6)
  S.add(at(box(.3, 6, 3, '#5a3418', .05), -14.7, 3, 3)); S.add(at(box(.3, .3, .3, '#ffd34d', .05), -14.5, 3, 4));
  S.add(at(box(8.6, .5, .3, '#5a3418', .05), -9.6, 6.2, -5.9));
  set.hooks = []; for (let i = 0; i < 7; i++) { const x = -13.2 + i * 1.2; S.add(at(box(.14, .14, .5, '#c9cfd6', .03), x, 5.95, -5.65)); set.hooks.push([x, 5.95, -5.45]); }
  const HC = [['#3b8cff', '#2a6fd6'], ['#2fb36b', '#23944f'], ['#ffcf3b', '#e0b020'], ['#29c4c9', '#1fa3a8'], ['#ff8a1f', '#e06a10']];
  for (let i = 0; i < 5; i++) item(set, 'jk' + i, makeSkiJacket(HC[i][0], HC[i][1], '#1e2433', .52), [-13.2 + [0, 1, 4, 5, 6][i] * 1.2, 5.95, -5.45], true);
  item(set, 'jkN', makeSkiJacket('#d9412f', '#b5321f', '#1e2433', .52), [-13.2 + 2 * 1.2, 5.95, -5.45], true);
  item(set, 'jkM', makeSkiJacket('#8a5cd6', '#7048b8', '#ffffff', .52), [-13.2 + 3 * 1.2, 5.95, -5.45], true);
  // basement stairs doorway (back wall, x 9.5)
  S.add(at(box(3.4, 6.2, .2, '#0d0a08', 0), 9.5, 3.1, -5.95)); S.add(at(box(4.0, .4, .5, '#5a3418', .05), 9.5, 6.4, -5.9));
  for (let i = 0; i < 4; i++) S.add(at(box(3.0, .2, .8, '#6a4a2a', .02), 9.5, .1 - i * .01, -5.5 - i * .0));
  { const sgn = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .6), new THREE.MeshStandardMaterial({ map: textTex('BASEMENT ↓', { bg: '#ffe9b0', fg: '#5a3418', size: 54, w: 400, h: 100 }) })); S.add(at(sgn, 9.5, 7.2, -5.95)); }
  // fireplace on right wall
  S.add(at(box(1.6, 5.5, 5, '#7a7a7a', .05), 14.2, 2.75, 1)); S.add(at(box(1.0, 2.4, 2.6, '#1a1210', 0), 13.8, 1.3, 1));
  { const f = new THREE.PointLight('#ff9a40', 30, 14, 1.5); f.position.set(12.6, 2, 1); S.add(f); for (let i = 0; i < 5; i++) { const fl = new THREE.Mesh(new THREE.ConeGeometry(.3, 1.0 + (i % 2) * .4, 6), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffb020' : '#ff6a10' })); fl.position.set(13.7, .7, .2 + i * .4); S.add(fl); } }
  // windows on back wall (night)
  for (const x of [-2, 3.5]) { S.add(at(box(3.0, 2.8, .2, '#4a2e1c', .03), x, 5.2, -5.95)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.4), new THREE.MeshBasicMaterial({ color: '#1c2a5a' })), x, 5.2, -5.84)); }
  // long table along x at z=1 ; benches at z=-.9 and z=2.9 (top y 1.75)
  S.add(at(box(17, .3, 2.6, '#7a4a24', .05), 0, 2.85, 1)); for (const x of [-7.8, 7.8]) for (const z of [0, 2]) S.add(at(box(.3, 2.7, .3, '#5a3418', .02), x, 1.35, z));
  for (const z of [-.9, 2.9]) { S.add(at(box(17, .3, 1.0, '#8a5530', .04), 0, 1.6, z)); for (const x of [-7.5, 0, 7.5]) S.add(at(box(.3, 1.5, .8, '#5a3418', .02), x, .75, z)); }
  for (let i = 0; i < 8; i++) { const x = -7 + i * 2; for (const z of [.3, 1.7]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.42, .36, .06, 16), mat('#f4f4f4')); p.position.set(x, 3.04, z); S.add(p); const fd = box(.4, .14, .3, ['#c8642d', '#e8c45a', '#7cc76b'][(i + (z > 1 ? 1 : 0)) % 3], .05); fd.position.set(x, 3.13, z); S.add(fd); } }
  item(set, 'dessert', (() => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .5, 18), mat('#7a3a1a')); c.position.y = .25; g.add(c); const t2 = new THREE.Mesh(new THREE.CylinderGeometry(.52, .52, .1, 18), mat('#ffffff')); t2.position.y = .52; g.add(t2); return cast(g); })(), [0, 3.0, 1]);
  sauChars(set); return set;
}

// --- sledding slope (downhill toward +x)
export function sauSlope() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#a9d4f5');
  lights(S, { sunPos: [-14, 20, 12], shadowSize: 34, sunI: 1.8, hemi: 1.5, sky: '#e6f2ff', ground: '#b9c6d6' });
  const sl = new THREE.Mesh(new THREE.PlaneGeometry(90, 40), mat(SNOW, { r: .95 })); sl.rotation.x = -Math.PI / 2; sl.rotation.order = 'YXZ'; sl.rotation.y = 0; sl.receiveShadow = true;
  const g = new THREE.Group(); g.add(sl); g.rotation.z = -.25; S.add(g); set.slopeK = Math.tan(.25);
  S.add(at(plane(300, 300, mat(SNOW2, { r: 1 })), 0, -12, 0));
  for (let i = 0; i < 26; i++) { const t2 = makePine(6 + (i % 4) * 1.5, 1 + (i % 3) * .2); const x = -40 + (i * 9.3) % 80; t2.position.set(x, -x * Math.tan(.25), -14 - (i * 5.1) % 14); S.add(t2); }
  for (let i = 0; i < 7; i++) { const m = makeMountain(40 + (i % 3) * 14, 50 + (i % 4) * 16); m.position.set(-150 + i * 50, -20, -140); S.add(m); }
  item(set, 'sledR', makeSled('#e63946'), [0, 0, 0]); item(set, 'sledB', makeSled('#3b8cff'), [0, 0, 0]); item(set, 'sledG', makeSled('#2fb36b'), [0, 0, 0]);
  item(set, 'pile', (() => { const p = new THREE.Mesh(new THREE.SphereGeometry(2.2, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#ffffff', { r: .9 })); p.scale.y = .6; const q = new THREE.Group(); q.add(p); return q; })(), [16, -16 * Math.tan(.25), 2], true);
  sauChars(set); return set;
}
// y on slope at x
export const slopeY = x => -x * Math.tan(.25);

// --- basement: stairs coming down (from -x), sign face-down, sauna door on back wall
export function sauBase() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#0d0b0a');
  lights(S, { sunPos: [2, 14, 10], sunI: .55, hemi: .55, sky: '#c9b9a0', ground: '#3a3028', shadowSize: 14 });
  const stone = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#4a4440'; g.fillRect(0, 0, w, h); for (let y = 0; y < 6; y++) for (let x = -1; x < 5; x++) { g.fillStyle = ['#5a534c', '#625a52', '#544d47'][(x + y * 2 + 9) % 3]; g.fillRect(x * 64 + (y % 2) * 32 + 4, y * 43 + 4, 56, 36); } }, [5, 2]);
  S.add(at(plane(24, 16, mat('#5a5550', { r: .95 })), 0, 0, 1));
  S.add(at(box(24, 10, .5, texMat(stone), 0), 0, 5, -5.25)); S.add(at(box(.5, 10, 16, texMat(stone), 0), -12, 5, 1)); S.add(at(box(.5, 10, 16, texMat(stone), 0), 12, 5, 1));
  // stairs descending toward +x along back-left
  for (let i = 0; i < 9; i++) S.add(at(box(1.0, .5 + i * .0, 3, '#6a4a2a', .02), -11 + i * 1.0, 9.5 - (i + 1) * 1.0 - .25, -2.0));
  for (let i = 0; i < 9; i++) S.add(at(box(1.0, 9.5 - (i + 1) * 1.0, 3, '#3a2c20', 0), -11 + i * 1.0, (9.5 - (i + 1) * 1.0) / 2 - .5, -2.0));
  S.add(at(box(9, .15, .15, '#8a6a4a', .03), -6.5, 5.8, -.4)); S.rotation.set(0, 0, 0);
  // bulb
  { const b = new THREE.Mesh(new THREE.SphereGeometry(.28, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff3b0' })); b.position.set(3, 8.6, 0); S.add(b); S.add(at(box(.05, 1.2, .05, '#222', 0), 3, 9.4, 0)); const pl = new THREE.PointLight('#ffd9a0', 45, 22, 1.4); pl.position.set(3, 8.2, 0); pl.castShadow = true; S.add(pl); }
  // sauna door (back wall, x 6)
  const sw = canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#c08850' : '#b07a42'; g.fillRect(i * 32, 0, 32, h); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(i * 32 + 30, 0, 2, h); } });
  S.add(at(box(6, 7.6, .4, '#8a5a32', .04), 6, 3.8, -5.0));
  set.sdoor = new THREE.Group(); set.sdoor.position.set(4.6, 0, -4.75); S.add(set.sdoor);
  set.sdoor.add(at(box(2.8, 6.2, .25, texMat(sw), .03), 1.4, 3.1, 0)); set.sdoor.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.1), new THREE.MeshBasicMaterial({ color: '#ffb46a' })), 1.4, 4.6, .14));
  set.sdoor.add(at(box(.5, .18, .2, '#c9cfd6', .04), 2.35, 3.0, .2));
  { const sgn = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .7), new THREE.MeshStandardMaterial({ map: textTex('SAUNA', { bg: '#5a3418', fg: '#ffd27a', size: 70, w: 400, h: 110 }) })); S.add(at(sgn, 6, 6.9, -4.78)); }
  { const th = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.6), new THREE.MeshStandardMaterial({ map: canvasTex(64, 200, (g, w, h) => { g.fillStyle = '#f4f0e6'; g.fillRect(0, 0, w, h); g.fillStyle = '#d33'; g.fillRect(26, 40, 12, 150); g.beginPath(); g.arc(32, 180, 16, 0, 7); g.fill(); }) })); S.add(at(th, 8.2, 4.6, -4.98)); }
  // the sign (lying on floor near bottom of stairs); flip by item r
  const signTx = canvasTex(512, 360, (g, w, h) => { g.fillStyle = '#ffd23b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#d61f1f'; g.font = '64px LG'; g.textAlign = 'center'; g.fillText('OUT OF ORDER', w / 2, 100); g.fillStyle = '#111'; g.font = '42px LG'; g.fillText('DOOR HANDLE BROKEN', w / 2, 190); g.fillText('DO NOT CLOSE', w / 2, 260); g.fillText('THE DOOR!', w / 2, 320); });
  item(set, 'sign', (() => { const g = new THREE.Group(); const f = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.55), new THREE.MeshStandardMaterial({ map: signTx })); f.rotation.x = -Math.PI / 2; f.position.y = .02; g.add(f); const bk = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.55), mat('#e8e2d4')); bk.rotation.x = Math.PI / 2; bk.position.y = .015; g.add(bk); return g; })(), [-.6, 0, 1.0], true);
  // sign face-down = rotate PI about z (r: [0,0,PI])
  for (let i = 0; i < 4; i++) S.add(at(box(1.2, 1.0, 1.0, '#7a5a3a', .05), -9 + (i % 2) * 1.3, .5 + Math.floor(i / 2) * 1.0, 4.5));
  item(set, 'jkN', makeSkiJacket('#c23a2a', '#a02e1e', '#1e2433', .62), [0, 0, 0]);
  sauChars(set); return set;
}

// --- the 1970s sauna.  benches along back wall: low top y1.75 (z -3.4), high top y3.45 (z -4.5)
export function sauSauna() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#1a0f08');
  lights(S, { sunPos: [2, 16, 12], sunI: .9, hemi: 1.0, sky: '#ffd0a0', ground: '#5a3418', shadowSize: 12, sun: '#ffcf9a' });
  const pl = canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = ['#b9824a', '#c48c52', '#ad7842', '#be8a50'][i % 4]; g.fillRect(0, i * 32, w, 32); g.fillStyle = 'rgba(40,20,5,.35)'; g.fillRect(0, i * 32 + 30, w, 2); } g.fillStyle = 'rgba(30,15,5,.25)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc((i * 71) % w, (i * 113) % h, 6, 0, 7); g.fill(); } }, [3, 3]);
  const dark = canvasTex(256, 256, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, w * .2, w / 2, h / 2, w * .72); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(25,12,4,.75)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const wallM = texMat(pl);
  S.add(at(plane(14, 12, mat('#7a5232', { r: .9 })), 0, 0, 0));
  S.add(at(box(14, 10, .4, wallM, 0), 0, 5, -5.2)); S.add(at(box(.4, 10, 12, wallM, 0), -6.6, 5, 0)); S.add(at(box(.4, 10, 12, wallM, 0), 6.6, 5, 0));
  S.add(at(box(14, .4, 12, wallM, 0, { cast: false }), 0, 9.6, 0));
  for (const [x, y, z, ry] of [[0, 5, -4.99, 0], [-6.39, 5, 0, Math.PI / 2], [6.39, 5, 0, -Math.PI / 2]]) S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshBasicMaterial({ map: dark, transparent: true })), x, y, z, ry));
  // benches
  const bm = mat('#d6a46a', { r: .7 });
  for (let i = 0; i < 5; i++) S.add(at(box(9.6, .14, .24, bm, .03), -1.6, 1.68, -2.85 - i * .28)); S.add(at(box(9.6, 1.6, .2, '#a06a3a', .02), -1.6, .8, -2.75));
  for (let i = 0; i < 4; i++) S.add(at(box(9.6, .14, .24, bm, .03), -1.6, 3.38, -4.0 - i * .28)); S.add(at(box(9.6, 1.6, .2, '#a06a3a', .02), -1.6, 2.55, -3.95));
  S.add(at(box(9.6, 1.0, .2, '#c08850', .02), -1.6, 4.6, -4.95));
  // heater with stone cage (x 4.6, z -3.6)
  const H = new THREE.Group(); H.position.set(4.6, 0, -3.4); S.add(H);
  H.add(at(box(1.8, 2.6, 1.6, '#4a4a4e', .08, { extra: { metalness: .5, roughness: .45 } }), 0, 1.3, 0));
  for (let i = 0; i < 4; i++) H.add(at(box(1.82, .08, 1.62, '#2a2a2e', .02), 0, .5 + i * .5, 0));
  set.rocks = []; for (let i = 0; i < 16; i++) { const r = new THREE.Mesh(new THREE.IcosahedronGeometry(.3 + (i % 3) * .06, 0), new THREE.MeshStandardMaterial({ color: '#6e6a66', roughness: .9, emissive: '#ff4a10', emissiveIntensity: .25 })); r.position.set(-.6 + (i % 4) * .4, 2.75 + Math.floor(i / 8) * .3, -.55 + Math.floor((i % 8) / 4) * .5 + (i % 2) * .1); r.castShadow = true; H.add(r); set.rocks.push(r); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) H.add(at(box(.06, .9, .06, '#888', .01), .88 * sx, 3.0, .78 * sz));
  { const g = new THREE.PointLight('#ff8a3a', 26, 12, 1.4); g.position.set(4.6, 3.6, -2.4); S.add(g); set.heatLight = g; }
  // timer on heater's front-left side + dial
  { const tt = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e8e2d4'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 6; for (let i = 0; i <= 12; i++) { const a = -Math.PI * .75 + i / 12 * Math.PI * 1.5; g.beginPath(); g.moveTo(128 + Math.cos(a) * 96, 128 + Math.sin(a) * 96); g.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112); g.stroke(); } g.strokeStyle = '#d61f1f'; g.lineWidth = 14; g.beginPath(); g.arc(128, 128, 104, Math.PI * .45, Math.PI * .75); g.stroke(); g.fillStyle = '#d61f1f'; g.font = '40px LG'; g.textAlign = 'center'; g.fillText('12', 196, 210); });
    const tm = new THREE.Mesh(new THREE.CircleGeometry(.42, 24), new THREE.MeshStandardMaterial({ map: tt })); tm.position.set(-.3, 1.8, .81); H.add(tm);
    const ar = box(.06, .36, .03, '#d61f1f', .01); ar.position.set(0, .16, 0); const arg = new THREE.Group(); arg.add(ar); arg.position.set(-.3, 1.8, .84); arg.rotation.z = -Math.PI * .7; H.add(arg); set.timerArrow = arg; }
  item(set, 'dial', (() => { const g = new THREE.Group(); const d = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .16, 14), mat('#1a1a1a')); d.rotation.x = Math.PI / 2; g.add(d); g.add(at(box(.05, .2, .04, '#fff', .01), 0, .06, .09)); return g; })(), [4.6 + .4, 1.0, -3.4 + .86], true);
  // hook on back wall right of heater + jacket
  S.add(at(box(.14, .14, .5, '#c9cfd6', .03), 6.0, 6.0, -4.85));
  item(set, 'jkN', makeSkiJacket('#d9412f', '#b5321f', '#1e2433', .62), [6.0, 5.95, -4.7], false);
  // clock on back wall
  { const ct = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f4f0e6'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#3a2a1a'; g.lineWidth = 12; g.stroke(); g.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillRect(128 + Math.sin(a) * 96 - 5, 128 - Math.cos(a) * 96 - 5, 10, 10); } });
    const cf = new THREE.Mesh(new THREE.CircleGeometry(.75, 30), new THREE.MeshStandardMaterial({ map: ct })); cf.position.set(1.6, 7.3, -4.95); S.add(cf);
    set.clockH = new THREE.Group(); set.clockH.position.set(1.6, 7.3, -4.92); set.clockH.add(at(box(.08, .42, .02, '#111', 0), 0, .19, 0)); S.add(set.clockH);
    set.clockM = new THREE.Group(); set.clockM.position.set(1.6, 7.3, -4.91); set.clockM.add(at(box(.05, .62, .02, '#111', 0), 0, .29, 0)); S.add(set.clockM); }
  // small fogged window high on left wall
  S.add(at(box(.3, 1.9, 2.4, '#7a4a24', .03), -6.35, 6.6, -1.2));
  set.win = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.5), new THREE.MeshStandardMaterial({ color: '#c8d6dc', roughness: .3, emissive: '#6a7a88', emissiveIntensity: .3 })); at(set.win, -6.18, 6.6, -1.2, Math.PI / 2); S.add(set.win);
  { const dt = canvasTex(320, 240, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(40,60,80,.9)'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.arc(160, 175, 95, Math.PI, 0); g.stroke(); g.beginPath(); g.moveTo(50, 175); g.lineTo(270, 175); g.stroke(); g.beginPath(); g.arc(160, 175, 28, Math.PI, 0); g.stroke(); for (const x of [125, 195]) { g.beginPath(); g.arc(x, 122, 11, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x, 133); g.lineTo(x, 162); g.stroke(); } });
    item(set, 'drawing', new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.35), new THREE.MeshBasicMaterial({ map: dt, transparent: true })), [-6.15, 6.6, -1.2]); set.items.drawing.rotation.y = Math.PI / 2; }
  // vent in ceiling
  S.add(at(box(1.4, .1, 1.0, '#d8d0c0', .02), -1.0, 9.38, -2.0)); for (let i = 0; i < 5; i++) S.add(at(box(1.2, .05, .06, '#8a8070', .01), -1.0, 9.32, -2.4 + i * .2));
  // door on right-front: right wall? -> left wall near front (x -6.4, z 3)
  S.add(at(box(.5, 6.6, 3.2, '#7a4a24', .04), -6.45, 3.3, 3.0));
  S.add(at(box(.3, 6.2, 2.8, '#b07a42', .03), -6.3, 3.1, 3.0));
  S.add(at(new THREE.Mesh(new THREE.CircleGeometry(.12, 12), mat('#120a04')), -6.13, 3.0, 1.95, Math.PI / 2));
  item(set, 'handle', box(.18, .16, .55, '#c9cfd6', .04), [-6.0, 3.0, 2.0], true);
  item(set, 'phone', (() => { const g = new THREE.Group(); g.add(box(.45, .85, .07, '#111', .05)); const sc = new THREE.Mesh(new THREE.PlaneGeometry(.38, .74), new THREE.MeshBasicMaterial({ map: canvasTex(128, 240, (q, w, h) => { q.fillStyle = '#20304a'; q.fillRect(0, 0, w, h); q.fillStyle = '#fff'; q.font = '22px LG'; q.fillText('NO SIGNAL', 8, 40); q.fillStyle = '#ff4040'; q.fillRect(36, 120, 22, 40); q.strokeStyle = '#fff'; q.lineWidth = 3; q.strokeRect(30, 100, 60, 64); q.fillStyle = '#ff4040'; q.font = '30px LG'; q.fillText('9%', 40, 205); }) })); sc.position.z = .04; g.add(sc); return g; })(), [0, 0, 0]);
  // bucket + ladle on floor
  item(set, 'bucket', (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.55, .45, .9, 16, 1, true), new THREE.MeshStandardMaterial({ color: '#a8703f', side: THREE.DoubleSide })); b.position.y = .45; b.castShadow = true; g.add(b); g.add(at(new THREE.Mesh(new THREE.CircleGeometry(.45, 16), mat('#7a4a24')), 0, .02, 0)); for (const y of [.2, .7]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.53 - y * .05, .03, 6, 20), mat('#666')); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); }
    const w = new THREE.Mesh(new THREE.CircleGeometry(.5, 16), new THREE.MeshStandardMaterial({ color: '#7fc0e8', roughness: .1 })); w.rotation.x = -Math.PI / 2; w.position.y = .8; g.add(w); g.userData.water = w; g.setFill = f => { w.position.y = .05 + .75 * f; w.visible = f > .02; w.scale.setScalar(.82 + .18 * f); }; return g; })(), [2.6, 0, -1.6], true);
  item(set, 'ladle', (() => { const g = new THREE.Group(); const h = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.3, 8), mat('#c48a52')); h.rotation.z = Math.PI / 2; h.position.x = -.6; g.add(h); const c = new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#c48a52', side: THREE.DoubleSide })); c.position.x = .1; g.add(c); return cast(g); })(), [2.75, .95, -1.6], true);
  item(set, 'ladleBent', (() => { const g = new THREE.Group(); const h1 = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .7, 8), mat('#c48a52')); h1.rotation.z = Math.PI / 2; h1.position.x = -.35; g.add(h1); const h2 = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .7, 8), mat('#c48a52')); h2.rotation.z = Math.PI / 2 + .9; h2.position.set(-.8, -.25, 0); g.add(h2); return cast(g); })(), [0, 0, 0]);
  item(set, 'granola', makeGranola(), [0, 0, 0]);
  item(set, 'note', makeNoteS(), [0, 0, 0]);
  set.heat = 0; sauChars(set); return set;
}

// --- porch (birthday granola bar)
export function sauPorch() {
  const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color('#bfe3ff'); lights(S, { sunPos: [8, 16, 12], shadowSize: 18 });
  S.add(at(plane(80, 60, mat('#7fbf62')), 0, -.01, 0)); S.add(at(plane(4, 20, mat('#c9c3b8')), 0, 0, 10));
  const sid = canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#e8e0cc' : '#f2ead8'; g.fillRect(0, i * 32, w, 32); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, i * 32 + 30, w, 2); } }, [4, 2]);
  S.add(at(box(24, 10, 1, texMat(sid), 0), 0, 5, -1));
  S.add(at(box(7, .6, 4, '#a08a70', .04), 0, .3, 1.5)); S.add(at(box(7, .3, 1.4, '#a08a70', .04), 0, .15, 4.1));
  S.add(at(box(3, 6, .3, '#2f6fb0', .05), 0, 3.6, -.45)); S.add(at(box(.3, .3, .3, '#ffd34d', .05), 1.0, 3.6, -.25));
  S.add(at(box(2.6, .05, 1.6, '#8a3a2a', .02), 0, .63, 1.4));
  for (const x of [-7, 7]) { S.add(at(box(3, 2.6, .2, '#ffffff', .03), x, 5, -.45)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.2), new THREE.MeshBasicMaterial({ color: '#bfe9ff' })), x, 5, -.33)); }
  for (const x of [-10, 10]) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4, 0), mat('#3f9e45')); b.position.set(x, 1.1, 1.2); S.add(b); }
  item(set, 'granola', makeGranola(), [0, .73, 1.6], true);
  sauChars(set); return set;
}
// --- bedroom with closet
export function sauRoom() {
  const set = buildRoom(); offAll(set); sauChars(set); const S = set.scene;
  S.add(at(box(3.6, 7, .2, '#3a2614', .02), 5.6, 3.5, -4.9)); for (const x of [3.9, 7.3]) S.add(at(box(.2, 7, 2.2, '#c48a52', .03), x, 3.5, -3.9)); S.add(at(box(3.6, .2, 2.2, '#c48a52', .03), 5.6, 7.0, -3.9)); S.add(at(box(3.6, .2, 2.2, '#c48a52', .03), 5.6, .1, -3.9)); S.add(at(box(3.2, .08, .08, '#9aa3ad', .02), 5.6, 6.1, -3.9));
  set.closet = new THREE.Group(); set.closet.position.set(3.9, 0, -2.72); S.add(set.closet); set.closet.add(at(box(3.4, 6.6, .15, '#d89a5e', .04), 1.7, 3.6, 0)); set.closet.add(at(box(.15, .6, .15, '#ffd34d', .04), 3.1, 3.6, .12));
  item(set, 'jkN', makeSkiJacket('#d9412f', '#b5321f'), [0, 0, 0]);
  return set;
}
export function sauBus() { const set = buildBus(); offAll(set); sauChars(set);
  const tx = canvasTex(1024, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fcff5'); gr.addColorStop(.6, '#e2f1ff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#f4f8fc'; g.fillRect(0, h * .7, w, h * .3); for (let i = 0; i < 26; i++) { const x = (i * 97) % w, s2 = 14 + (i % 3) * 8; g.fillStyle = i % 2 ? '#2f6e4a' : '#275e3f'; g.beginPath(); g.moveTo(x, h * .72); g.lineTo(x + s2, h * .72); g.lineTo(x + s2 / 2, h * .72 - s2 * 2.2); g.fill(); } });
  set.scene.traverse(m => { if (m.isMesh && m.material && m.material.isMeshBasicMaterial && m.material.map && m.geometry.parameters && m.geometry.parameters.width === 30) m.material = new THREE.MeshBasicMaterial({ map: tx }); });
  return set; }
export function sauHall() { const set = buildHall(); offAll(set); sauChars(set); item(set, 'phone', makePhone ? makePhone() : new THREE.Group(), [0, 0, 0]); return set; }
export function sauCafe() { const set = buildCafe(); offAll(set); sauChars(set); set.items = set.items || {}; item(set, 'tray', makeTray ? makeTray() : new THREE.Group(), [0, 0, 0]); item(set, 'granola', makeGranola(), [0, 0, 0]); return set; }
export function sauDark() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }; set.scene.background = new THREE.Color('#14141c'); return set; }

// =====================================================================
// ============================= ROOM STORY ============================
// =====================================================================
const HAIRB = '#2f7fff';
Object.assign(CAST, {
  narR: { skin: '#f3c99b', shirt: '#f4f4f4', shirtTrim: '#2f7fff', pants: '#2c3446', hair: HAIRB, hairStyle: 'spiky', shoes: '#2f7fff', backpack: '#ffb627', seed: 90, scale: .95 },
  narP: { skin: '#f3c99b', shirt: '#f4f4f4', shirtTrim: '#2f7fff', pants: '#2c3446', hair: HAIRB, hairStyle: 'spiky', shoes: '#2f7fff', seed: 90, scale: .95 },
  miaR: { skin: '#f1cfae', shirt: '#ff8fc8', shirtTrim: '#ffffff', pants: '#3a3f5c', hair: '#5a3418', hairStyle: 'long', shoes: '#ffffff', earrings: true, seed: 91, scale: .92 },
  miaH: { skin: '#f1cfae', shirt: '#b8a6ff', hood: '#9c88ee', pants: '#3a3f5c', hair: '#5a3418', hairStyle: 'long', shoes: '#ffffff', earrings: true, seed: 91, scale: .92 },
  kiara: { skin: '#a8714f', shirt: '#ffcf3b', shirtTrim: '#ff7a00', pants: '#2f3542', hair: '#1a120c', hairStyle: 'curly', shoes: '#ff7a00', seed: 92, scale: .92 },
  bryceR: { skin: '#f4cfa6', shirt: '#d42f3a', sleeve: '#d42f3a', shirtTrim: '#ffd34d', pants: '#1e2433', hair: '#f2cf63', hairStyle: 'spiky', shoes: '#ffd34d', shades: true, chain: true, seed: 3 },
  guyA: { skin: '#d9a37a', shirt: '#3b8cff', pants: '#2a2f45', hair: '#141414', hairStyle: 'short', shoes: '#ff5a3c', seed: 93 },
  guyB: { skin: '#f0c8a0', shirt: '#ff6a3d', pants: '#3a4a2a', hair: '#e2b04a', hairStyle: 'cap', cap: '#2266dd', seed: 94 },
  guyC: { skin: '#6e4630', shirt: '#7cc76b', pants: '#223', hair: '#111', hairStyle: 'short', seed: 95 },
  clerk: { skin: '#e8c4a0', shirt: '#ff8a1f', pants: '#4a4a5a', hair: '#9a9a9a', hairStyle: 'bun', glasses: true, apron: '#3b8cff', shoes: '#2a1a12', seed: 96, scale: 1.08 },
});
const ROOM_ALL = ['narR', 'narP', 'miaR', 'miaH', 'kiara', 'bryceR', 'teacher', 'guyA', 'guyB', 'guyC', 'lily', 'jake', 'ava', 'ben', 'zoe', 'kia', 'noah', 'max'];
function roomChars(set, names = ROOM_ALL) { set.items = set.items || {}; const have = names.filter(n => !set.chars[n]); addChars(set, have); for (const n of names) Object.assign(set.chars[n].home, { x: -80, z: 0, ry: 0, y: 0 }); }
// ---------- props ----------
function catWallTex() { return canvasTex(128, 224, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5aa8ff'); gr.addColorStop(1, '#2f7fff'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2f7fff'; g.beginPath(); g.arc(64, 140, 40, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
  for (const s of [-1, 1]) { g.fillStyle = '#1f5fd6'; g.beginPath(); g.moveTo(64 + s * 12, 106); g.lineTo(64 + s * 38, 66); g.lineTo(64 + s * 40, 120); g.closePath(); g.fill(); g.stroke(); }
  g.fillStyle = '#fff'; g.fillRect(48, 132, 8, 10); g.fillRect(72, 132, 8, 10); g.fillStyle = '#ff8fab'; g.fillRect(61, 150, 6, 5); g.fillStyle = '#fff'; g.font = '22px LG'; g.textAlign = 'center'; g.fillText('12:07', 64, 30); }); }
function makePhoneW() { const g = new THREE.Group(); g.add(at(box(.42, .75, .07, '#1b1b1b', .05), 0, 0, 0)); const s = new THREE.Mesh(new THREE.PlaneGeometry(.36, .66), new THREE.MeshBasicMaterial({ map: catWallTex() })); s.position.z = .04; g.add(s); return cast(g); }
function catBookTex() { return canvasTex(512, 340, (g, w, h) => { g.fillStyle = '#fbfaf3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b9cce8'; g.lineWidth = 2; for (let y = 40; y < h; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.lineWidth = 5; for (let i = 0; i < 12; i++) { const x = 50 + (i % 4) * 120, y = 70 + Math.floor(i / 4) * 100; g.strokeStyle = i % 3 === 0 ? HAIRB : i % 3 === 1 ? '#ff5fa8' : '#333'; g.beginPath(); g.moveTo(x - 30, y + 20); g.lineTo(x - 22, y - 20); g.lineTo(x - 6, y + 8); g.moveTo(x + 6, y + 8); g.lineTo(x + 22, y - 20); g.lineTo(x + 30, y + 20); g.stroke(); }
  g.fillStyle = '#ff5fa8'; g.font = '40px LG'; g.fillText('♥', 440, 320); }); }
function makeCatBook() { const g = new THREE.Group(); g.add(at(box(1.9, .06, 1.3, '#ff8fc8', .02), 0, 0, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2), new THREE.MeshStandardMaterial({ map: catBookTex() })); p.rotation.x = -Math.PI / 2; p.position.y = .04; g.add(p); return cast(g); }
function makeCookie() { const g = new THREE.Group(); const pk = mat('#ff9ec7', { r: .7 }); const b = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .12, 24), pk); b.rotation.x = Math.PI / 2; g.add(b);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.16, .3, 4), pk); e.position.set(s * .25, .42, 0); e.rotation.z = -s * .35; g.add(e); }
  for (const s of [-1, 1]) g.add(at(box(.07, .09, .02, '#3a1a2a', .01), s * .14, .05, .07)); g.add(at(box(.08, .05, .02, '#ff4d8d', .01), 0, -.08, .07));
  for (const s of [-1, 1]) for (const k of [-1, 1]) { const w = box(.22, .025, .02, '#fff', .005); w.position.set(s * .32, -.04 + k * .05, .07); w.rotation.z = s * k * .2; g.add(w); } return cast(g); }
function makeSlice(big = 1) { const g = new THREE.Group(); const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(-.45, 1.0); sh.quadraticCurveTo(0, 1.15, .45, 1.0); sh.closePath();
  const c = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .08, bevelEnabled: false }), mat('#ffd27a')); c.rotation.x = -Math.PI / 2; g.add(c);
  const cr = box(.95, .14, .16, '#d99a4e', .06); cr.position.set(0, .07, -1.05); g.add(cr);
  for (const [x, z] of [[0, -.3], [-.15, -.65], [.18, -.7], [0, -.9], [-.25, -.88], [.27, -.92]]) g.add(at(box(.12, .06, .12, '#ffe23b', .02), x, .1, z));
  for (const [x, z] of [[.1, -.45], [-.1, -.8]]) g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .03, 10), mat('#d23b3b')), x, .1, z));
  g.scale.setScalar(big); return cast(g); }
function makePizza() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, .1, 28), mat('#ffd27a')); g.add(b); const r = new THREE.Mesh(new THREE.TorusGeometry(1.02, .09, 8, 28), mat('#d99a4e')); r.rotation.x = Math.PI / 2; r.position.y = .05; g.add(r);
  for (let i = 0; i < 16; i++) { const a = i * 2.4, rr = .2 + (i * .37) % .7; g.add(at(box(.15, .07, .15, '#ffe23b', .02), Math.cos(a) * rr, .08, Math.sin(a) * rr)); }
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + .5, rr = .55; g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .03, 10), mat('#d23b3b')), Math.cos(a) * rr, .07, Math.sin(a) * rr)); }
  const tr = box(2.4, .06, 2.4, '#c9a26a', .02); tr.position.y = -.06; g.add(tr); return cast(g); }
export function makeCat(c = '#9aa3ad', c2 = '#7a838d') { const W0 = new THREE.Group(), g = new THREE.Group(); W0.add(g); const m = mat(c, { r: .8 });
  g.add(at(box(.8, .6, 1.3, m, .22), 0, .55, 0)); const hd = new THREE.Group(); hd.position.set(0, 1.05, .72); g.add(hd); hd.add(at(box(.75, .62, .6, m, .22), 0, 0, 0));
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.17, .36, 4), m); e.position.set(s * .24, .42, 0); e.rotation.y = Math.PI / 4; hd.add(e); const ei = new THREE.Mesh(new THREE.ConeGeometry(.09, .22, 4), mat('#ffb3c6')); ei.position.set(s * .24, .4, .06); ei.rotation.y = Math.PI / 4; hd.add(ei);
    hd.add(at(box(.13, .16, .03, '#2a2a2a', .03), s * .16, .06, .31)); hd.add(at(box(.05, .05, .03, '#fff', .01), s * .16 - .03, .1, .33)); for (const k of [-1, 1]) { const w = box(.3, .02, .02, '#f4f4f4', .005); w.position.set(s * .38, -.08 + k * .05, .3); w.rotation.z = s * k * .15; hd.add(w); } }
  hd.add(at(box(.1, .07, .03, '#ff8fab', .02), 0, -.05, .32)); hd.add(at(box(.36, .2, .06, '#f4f4f4', .06), 0, -.18, .29));
  for (const [x, z] of [[-.25, .45], [.25, .45], [-.25, -.45], [.25, -.45]]) g.add(at(box(.2, .3, .2, c2, .06), x, .15, z));
  const tl = new THREE.Group(); tl.position.set(0, .7, -.62); g.add(tl); const tb = box(.14, .85, .14, c2, .06); tb.position.y = .4; tl.add(tb); tl.rotation.x = -.5;
  for (let i = 0; i < 3; i++) g.add(at(box(.82, .08, .25, c2, .02), 0, .86, -.3 + i * .3));
  W0.userData.tail = tl; W0.userData.head = hd; return cast(W0); }
function makeVolcano() { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(.32, 1.0, 1.3, 14, 1, true), mat('#8a5a34', { r: .9 })); c.position.y = .65; g.add(c); const top = new THREE.Mesh(new THREE.RingGeometry(.12, .32, 14), mat('#5a3a20')); top.rotation.x = -Math.PI / 2; top.position.y = 1.3; g.add(top);
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, .06, 24), mat('#7cc76b')), 0, .03, 0));
  for (let i = 0; i < 5; i++) { const l = box(.14, .5, .05, '#ff5a1f', .03); l.position.set(Math.cos(i * 1.3) * .62, .7, Math.sin(i * 1.3) * .62); l.lookAt(0, .7, 0); g.add(l); } return cast(g); }
function makeFoam() { const g = new THREE.Group(); const fm = new THREE.MeshStandardMaterial({ color: '#fff1d6', roughness: .5 }), fm2 = new THREE.MeshStandardMaterial({ color: '#ff7a3a', roughness: .5 });
  for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.16 + (i % 4) * .05, 10, 8), i % 3 ? fm : fm2); s.position.set(Math.sin(i * 2.1) * .25, i * .12, Math.cos(i * 1.7) * .25); g.add(s); } return g; }
function posterTex(ears) { return canvasTex(512, 380, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f5d46'; g.font = '46px LG'; g.textAlign = 'center'; g.fillText('VOLCANOES', w / 2, 56);
  g.fillStyle = '#8a5a34'; g.beginPath(); g.moveTo(110, 340); g.lineTo(220, 140); g.lineTo(292, 140); g.lineTo(402, 340); g.fill(); g.fillStyle = '#ff5a1f'; g.beginPath(); g.moveTo(220, 140); g.lineTo(256, 90); g.lineTo(292, 140); g.fill(); g.fillRect(244, 140, 24, 90);
  if (ears) { g.strokeStyle = '#ff4d8d'; g.lineWidth = 7; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(256 + s * 26, 140); g.lineTo(256 + s * 46, 92); g.lineTo(256 + s * 60, 140); g.stroke(); } }
  g.fillStyle = '#3b8cff'; g.font = '26px LG'; g.fillText('by Mia + me', w / 2, 370); }); }
function makePoster(ears) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.78), new THREE.MeshStandardMaterial({ map: posterTex(ears), roughness: .8 })); m.rotation.x = -Math.PI / 2; const g = new THREE.Group(); g.add(m); return g; }
function makeLetter() { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.3), new THREE.MeshStandardMaterial({ map: canvasTex(256, 330, (q, w, h) => { q.fillStyle = '#fffdf3'; q.fillRect(0, 0, w, h); q.fillStyle = '#2a3a8a'; q.font = '30px LG'; q.fillText('Dear Mia,', 20, 46); q.font = '20px LG'; ['I am sorry I kept', 'bothering you.', 'I will stop now.', '', 'Goodbye :('].forEach((l, i) => q.fillText(l, 20, 96 + i * 34)); q.fillStyle = '#ff4d6d'; q.font = '40px LG'; q.fillText('♥', 200, 310); }), side: THREE.DoubleSide })); g.add(p); return g; }
function makeYarn(c) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(.42, 14, 10), mat(c, { r: .9 })); g.add(b); for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.42, .03, 4, 20), mat(c === '#ffffff' ? '#ddd' : '#ffffff', { r: .9 })); t.rotation.set(i * 1.1, i * .7, 0); t.material.transparent = true; t.material.opacity = .35; g.add(t); } return cast(g); }
function makeRoll(c, len = 3.2) { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, len, 18), mat(c, { r: .85 })); r.position.y = len / 2; g.add(r); const t = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, len + .3, 8), mat('#c8a26a')); t.position.y = len / 2; g.add(t); return cast(g); }
function makeVball() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(.36, 18, 12), mat('#ffffff', { r: .5 })); g.add(b); for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.362, .025, 4, 24), mat(i === 1 ? '#3b6fd6' : '#ffd23b')); t.rotation.set(i * 1.05, i * .6, 0); g.add(t); } return cast(g); }
function makeBooks() { const g = new THREE.Group(); ['#e63946', '#3b8cff', '#2fb36b'].forEach((c, i) => { const b = box(.8, .14, 1.0, c, .03); b.position.y = i * .15; b.rotation.y = i * .25; g.add(b); }); return cast(g); }
function makeBandaid() { const g = new THREE.Group(); g.add(at(box(.26, .09, .1, '#e8b48a', .03), 0, 0, 0)); g.add(at(box(.1, .095, .105, '#d49a70', .02), 0, 0, 0)); return g; }
function makeMirror(w = 3.4, h = 5.2) { const g = new THREE.Group(); const fm = '#d4af37'; g.add(at(box(w + .3, .25, .2, fm, .05), 0, h / 2, 0)); g.add(at(box(w + .3, .25, .2, fm, .05), 0, -h / 2, 0)); for (const s of [-1, 1]) g.add(at(box(.25, h, .2, fm, .05), s * w / 2, 0, 0)); return g; }
function roomItems(set) {
  item(set, 'phoneW', makePhoneW(), [0, 0, 0]); item(set, 'catbook', makeCatBook(), [0, 0, 0]); item(set, 'cookie', makeCookie(), [0, 0, 0]);
  item(set, 'slice', makeSlice(), [0, 0, 0]); item(set, 'slice2', makeSlice(), [0, 0, 0]); item(set, 'milk', makeMilk(), [0, 0, 0]); item(set, 'letter', makeLetter(), [0, 0, 0]);
  item(set, 'pencil', makePencil(), [0, 0, 0]); item(set, 'books', makeBooks(), [0, 0, 0]); item(set, 'vball', makeVball(), [0, 0, 0]);
  item(set, 'roll', makeRoll(HAIRB), [0, 0, 0]); item(set, 'cat', makeCat(), [0, 0, 0]);
  for (const n of ['ba1', 'ba2', 'ba3']) item(set, n, makeBandaid(), [0, 0, 0]);
  item(set, 'vin', (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .75, 14), new THREE.MeshStandardMaterial({ color: '#f2f8ff', transparent: true, opacity: .85, roughness: .2 })); g.add(b); g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.09, .12, .25, 10), mat('#f2f8ff')), 0, .5, 0)); g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .1, 10), mat('#e63946')), 0, .66, 0)); const lb = new THREE.Mesh(new THREE.CylinderGeometry(.205, .205, .3, 14, 1, true), new THREE.MeshStandardMaterial({ map: textTex('VINEGAR', { bg: '#ffd23b', fg: '#222', size: 46, w: 256, h: 64 }) })); g.add(lb); return cast(g); })(), [0, 0, 0]);
}
// ---------- school sets ----------
export function roomHall() { const set = buildHall(); offAll(set); roomChars(set); roomItems(set); item(set, 'ldoor', makeLockerDoor(), [-.3, 0, -4.06], true); return set; }
export function roomClass() { const set = buildClass(); offAll(set); roomChars(set); roomItems(set); return set; }
export function roomCafe() { const set = buildCafe(); offAll(set); roomChars(set); roomItems(set); for (const t of Object.values(set.trays)) t.visible = false; set.trays = {}; return set; }
export function roomBus() { const set = buildBus(); offAll(set); roomChars(set, [...ROOM_ALL, 'lily2', 'jake2', 'ava2', 'ben2', 'zoe2', 'kia2', 'noah2', 'max2', 'guyA2', 'kiara2']); roomItems(set); return set; }
export function roomBath() { const set = buildBath(); offAll(set); roomChars(set); roomItems(set); return set; }
export function roomGym() { const set = mafGym(); offAll(set); roomChars(set); roomItems(set);
  const net = new THREE.Group(); for (const z of [-5, 5]) net.add(at(box(.18, 5.2, .18, '#666', .02), 0, 2.6, z)); const nm = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.6), new THREE.MeshStandardMaterial({ color: '#f4f4f4', transparent: true, opacity: .55, side: THREE.DoubleSide })); nm.rotation.y = Math.PI / 2; nm.position.set(0, 4.3, 0); net.add(nm); net.add(at(box(.06, .12, 10, '#ffffff', .01), 0, 5.1, 0)); set.scene.add(net); return set; }
// narrator bedroom with mirror (night option)
function narBed(night) { const set = buildRoom(); offAll(set); roomChars(set); roomItems(set); const S = set.scene;
  S.add(at(box(1.5, .22, 1.3, '#3b6fd6', .05), 2.5, 1.55, -2.5)); S.add(at(box(1.5, 1.8, .2, '#3b6fd6', .05), 2.5, 2.4, -1.85)); for (const [dx, dz] of [[-.6, -.5], [.6, -.5], [-.6, .5], [.6, .5]]) S.add(at(box(.12, 1.5, .12, '#777', .02), 2.5 + dx, .75, -2.5 + dz));
  const mir = makeMirror(); mir.position.set(5.6, 4.0, 1.5); mir.rotation.y = -Math.PI / 2; S.add(mir); item(set, 'mirror', makeMirror(), [0, 0, 0]);
  if (night) { S.background = new THREE.Color('#141a33'); S.traverse(o => { if (o.isLight) o.intensity *= o.isHemisphereLight ? .4 : .25; }); const l = new THREE.PointLight('#ffd9a0', 30, 16); l.position.set(2.5, 5.5, -2); S.add(l); const l2 = new THREE.PointLight('#ffe6c0', 45, 14); l2.position.set(6.4, 6.5, 1.5); S.add(l2); }
  return set; }
export const roomBed = () => narBed(false); export const roomBedN = () => narBed(true);
// craft store
export function roomCraft() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#fff4e6');
  lights(S, { sunPos: [4, 18, 12], sunI: 1.8, hemi: 1.7, shadowSize: 20 });
  S.add(at(plane(34, 24, texMat((() => { const t = tileTex('#f4efe6', '#e9e1d2', 2); t.repeat.set(14, 10); return t; })())), 0, 0, 2));
  S.add(at(box(34, 10, .4, '#ffd6e8', 0), 0, 5, -8)); S.add(at(box(.4, 10, 24, '#ffe6f1', 0), -15, 5, 2));
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.6), new THREE.MeshStandardMaterial({ map: textTex('CRAFTY CORNER', { bg: '#ff5fa8', fg: '#fff', size: 72, w: 640, h: 128 }) })); S.add(at(sg, -2, 8.2, -7.78));
  const YC = ['#ff5fa8', '#ffd23b', '#7cc76b', '#3b8cff', '#b06cff', '#ff8a1f', '#ffffff', '#e63946'];
  // back wall shelves with yarn
  for (let i = 0; i < 3; i++) { S.add(at(box(12, .2, 1.4, '#c48a52', .03), -6, 1.6 + i * 1.9, -7.1)); for (let k = 0; k < 9; k++) { const y = makeYarn(YC[(k + i * 3) % 8]); y.position.set(-11.2 + k * 1.3, 2.1 + i * 1.9, -7.1); S.add(y); } }
  // fabric rack on right of back wall
  for (let k = 0; k < 7; k++) { const r = makeRoll(['#e63946', '#ffd23b', '#7cc76b', '#b06cff', '#ff8a1f', '#ff5fa8', '#ffffff'][k], 3.4); r.position.set(2.0 + k * .95, 0, -6.6); r.rotation.x = -.12; S.add(r); }
  roomChars(set); roomItems(set); item(set, 'roll', makeRoll(HAIRB, 3.4), [8.7, 0, -6.6], true);
  // aisle shelf unit (narrator hides behind), runs along z at x = 4
  S.add(at(box(1.6, 5.4, 6, '#c48a52', .04), 4.5, 2.7, 1.0)); for (let i = 0; i < 3; i++) for (let k = 0; k < 5; k++) { const y = makeYarn(YC[(k * 3 + i) % 8]); y.position.set(3.55, 1.0 + i * 1.7, -1.4 + k * 1.2); y.scale.setScalar(.8); S.add(y); }
  for (let k = 0; k < 5; k++) { const y = makeYarn(YC[(k + 2) % 8]); y.scale.setScalar(.8); y.position.set(4.5, 5.75, -1.4 + k * 1.2); S.add(y); }
  for (let i = 1; i <= 3; i++) { const y = makeYarn(YC[i * 2]); y.scale.setScalar(.8); item(set, 'y' + i, y, [4.6, 5.75, 3.3 + i * .01], true); }
  // counter
  S.add(at(box(5, 2.6, 2, '#ff8fc8', .06), -9, 1.3, 3)); S.add(at(box(5.2, .2, 2.2, '#ffffff', .03), -9, 2.7, 3));
  return set; }
// Mia's house: living room with forbidden door (sdoor), front door on left wall (closet)
export function roomLiving() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#f6e8d6');
  lights(S, { sunPos: [-6, 16, 12], sunI: 1.9, hemi: 1.6, shadowSize: 18 });
  const wood = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#c98f5a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#bd8450' : '#d39a63'; g.fillRect(0, i * 32, w, 30); } }, [1, 1]); wood.repeat.set(8, 6);
  S.add(at(plane(28, 20, new THREE.MeshStandardMaterial({ map: wood, roughness: .8 })), 0, 0, 2));
  const wp = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#ffe3ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd0e3'; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 12, h); }, [1, 1]); wp.repeat.set(10, 4);
  const WM = new THREE.MeshStandardMaterial({ map: wp, roughness: .8 });
  // back wall with a hole for the forbidden door at x 4.7..7.3
  S.add(at(box(16.7, 10, .4, WM, 0), -3.65, 5, -6)); S.add(at(box(6.7, 10, .4, WM, 0), 10.65, 5, -6)); S.add(at(box(2.6, 4.4, .4, WM, 0), 6.0, 7.8, -6));
  S.add(at(box(.4, 10, 20, WM, 0), -12, 5, 2)); S.add(at(box(28, .5, .3, '#ffffff', 0), 0, .25, -5.75));
  for (const x of [4.55, 7.45]) S.add(at(box(.3, 5.8, .5, '#ffffff', .03), x, 2.9, -5.9)); S.add(at(box(3.2, .3, .5, '#ffffff', .03), 6.0, 5.75, -5.9));
  // dark secret room behind (nothing visible) with a pink glow
  S.add(at(box(4, 6, .3, '#1a1426', 0), 6.0, 3, -9.5)); S.add(at(box(.3, 6, 3.6, '#1a1426', 0), 4.2, 3, -7.8)); S.add(at(box(.3, 6, 3.6, '#1a1426', 0), 7.8, 3, -7.8)); S.add(at(box(4, .3, 3.6, '#1a1426', 0), 6.0, 6.0, -7.8));
  const glow = new THREE.PointLight('#ff7ac8', 0, 6); glow.position.set(6, 2.5, -8); S.add(glow); set.glow = glow;
  set.sdoor = new THREE.Group(); set.sdoor.position.set(4.7, 0, -5.85); S.add(set.sdoor); set.sdoor.add(at(box(2.6, 5.6, .18, '#ffffff', .04), 1.3, 2.8, 0)); set.sdoor.add(at(box(.18, .18, .25, '#d4af37', .05), 2.3, 2.7, .12));
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.2), new THREE.MeshStandardMaterial({ map: canvasTex(256, 180, (g, w, h) => { g.fillStyle = '#ff4d6d'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(8, 8, w - 16, h - 16); g.fillStyle = '#ff4d6d'; g.font = '54px LG'; g.textAlign = 'center'; g.fillText('KEEP', w / 2, 72); g.fillText('OUT!', w / 2, 132); g.font = '26px LG'; g.fillText("MIA'S ROOM", w / 2, 166); }) }));
  sign.position.set(1.3, 3.9, .1); set.sdoor.add(sign);
  // front door on left wall (closet pivot), opens inward
  S.add(at(box(.5, 5.8, .3, '#ffffff', .03), -11.75, 2.9, 4.3)); S.add(at(box(.5, 5.8, .3, '#ffffff', .03), -11.75, 2.9, 1.5)); S.add(at(box(.5, .3, 3.1, '#ffffff', .03), -11.75, 5.75, 2.9));
  S.add(at(box(.2, 5.6, 2.6, '#bfe9ff', 0), -12.3, 2.8, 2.9));
  set.closet = new THREE.Group(); set.closet.position.set(-11.7, 0, 1.6); S.add(set.closet); set.closet.add(at(box(.2, 5.6, 2.6, '#8a5a34', .04), 0, 2.8, 1.3)); set.closet.add(at(box(.25, .2, .2, '#d4af37', .04), .15, 2.7, 2.3));
  // couch, lamp, window, frames
  S.add(at(box(6, 1.4, 2.2, '#7fb3d6', .2), -6, .9, -4.6)); S.add(at(box(6, 2.2, .6, '#7fb3d6', .2), -6, 2.2, -5.5)); for (const x of [-9.1, -2.9]) S.add(at(box(.6, 1.9, 2.2, '#6fa3c6', .2), x, 1.2, -4.6));
  S.add(at(box(3.6, 2.6, .2, '#ffffff', .05), -6, 6.2, -5.75)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.2), new THREE.MeshBasicMaterial({ color: '#bfe9ff' })), -6, 6.2, -5.62));
  S.add(at(box(1.6, 1.2, .1, '#8a5a3a', .02), 1.4, 6.0, -5.75)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.3, .9), new THREE.MeshStandardMaterial({ color: '#ffd0a0' })), 1.4, 6.0, -5.68));
  // work table with chairs (Mia & narrator sit on the back side, facing +z)
  S.add(at(box(6, .25, 2.6, '#f4f4f4', .05), -1, 2.4, 0)); for (const [x, z] of [[-3.7, -1], [1.7, -1], [-3.7, 1], [1.7, 1]]) S.add(at(box(.2, 2.3, .2, '#a8703f', .02), x, 1.15, z));
  for (const x of [-2.3, .3]) { S.add(at(box(1.5, .22, 1.3, '#ff8fc8', .05), x, 1.55, -1.75)); S.add(at(box(1.5, 2.0, .2, '#ff8fc8', .05), x, 2.5, -2.4)); for (const [a, b] of [[-.6, -.5], [.6, -.5], [-.6, .5], [.6, .5]]) S.add(at(box(.12, 1.5, .12, '#777', .02), x + a, .75, -1.75 + b)); }
  roomChars(set); roomItems(set);
  item(set, 'volcano', makeVolcano(), [-1, 2.52, -.2]); item(set, 'foam', makeFoam(), [-1, 3.6, -.2]);
  item(set, 'posterA', makePoster(false), [-1.2, 2.54, .2]); item(set, 'posterB', makePoster(true), [-1.2, 2.54, .2]); item(set, 'pizza', makePizza(), [0, 0, 0]);
  return set; }
// outside Mia's house (night: lit window; day: front door)
function miaHouse(night) { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color(night ? '#141a3a' : '#bfe3ff');
  lights(S, { sunPos: [-8, 16, 12], sunI: night ? .35 : 2.0, hemi: night ? .45 : 1.6, sky: night ? '#6a7ac8' : '#dfefff', shadowSize: 22 });
  S.add(at(plane(60, 40, mat(night ? '#2f5a34' : '#6fbf5a', { r: .95 })), 0, 0, 4)); S.add(at(plane(3.2, 9, mat(night ? '#6a6660' : '#cfc8bc', { r: .9 })), -4, .01, 1.5));
  S.add(at(box(20, 8.5, 6, night ? '#9a8a9a' : '#f2c6d6', .05), 0, 4.25, -7)); const roof = new THREE.Mesh(new THREE.ConeGeometry(15, 5, 4), mat(night ? '#3a2f4a' : '#8a4a5a')); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, .45); roof.position.set(0, 11, -7); S.add(roof);
  // window
  S.add(at(box(4.4, 3.6, .3, '#ffffff', .04), 4, 4.6, -3.9)); const wl = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.0), new THREE.MeshStandardMaterial({ color: night ? '#ffd27a' : '#bfe9ff', emissive: night ? '#ffb86a' : '#000', emissiveIntensity: night ? 1.1 : 0 })); wl.position.set(4, 4.6, -3.72); S.add(wl);
  S.add(at(box(.15, 3.0, .1, '#ffffff', .02), 4, 4.6, -3.68)); S.add(at(box(3.8, .15, .1, '#ffffff', .02), 4, 4.6, -3.68));
  if (night) { for (const s of [-1, 1]) { const c = box(1.0, 3.0, .05, '#ff8fc8', .02); c.position.set(4 + s * 1.45, 4.6, -3.66); S.add(c); } const sil = new THREE.Group(); sil.add(at(box(.9, 1.3, .05, '#3a2030', .2), 0, 0, 0)); sil.add(at(box(.75, .75, .05, '#3a2030', .2), 0, 1.0, 0)); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.16, .4, 4), mat('#3a2030')); e.position.set(s * .25, 1.5, 0); sil.add(e); } item(set, 'sil', sil, [3.4, 3.6, -3.64]);
    const moon = new THREE.Mesh(new THREE.CircleGeometry(1.4, 24), new THREE.MeshBasicMaterial({ color: '#fff6c8' })); moon.position.set(-14, 16, -20); S.add(moon); for (let i = 0; i < 40; i++) { const st2 = new THREE.Mesh(new THREE.CircleGeometry(.08, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' })); st2.position.set(-30 + (i * 37) % 60, 10 + (i * 13) % 14, -25); S.add(st2); }
    const wlt = new THREE.PointLight('#ffb86a', 30, 12); wlt.position.set(4, 4.6, -2.0); S.add(wlt); }
  // front door (closet pivot)
  S.add(at(box(3.2, 6.0, .3, '#ffffff', .03), -4, 3.0, -3.95)); S.add(at(box(2.6, 5.6, .2, '#1a1426', 0), -4, 2.8, -3.92));
  set.closet = new THREE.Group(); set.closet.position.set(-5.3, 0, -3.75); S.add(set.closet); set.closet.add(at(box(2.6, 5.6, .18, '#8a5a34', .04), 1.3, 2.8, 0)); set.closet.add(at(box(.2, .2, .25, '#d4af37', .04), 2.3, 2.7, .12));
  // bushes
  for (const [x, z, s] of [[2.4, -1.6, 1.3], [5.6, -1.8, 1.1], [-8, -2.4, 1.2], [8.5, -2.2, 1.0]]) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2 * s, 0), mat(night ? '#2a5a30' : '#3f9e45', { r: .9 })); b.position.set(x, 1.0 * s, z); b.castShadow = true; S.add(b); }
  for (let i = 0; i < 8; i++) { const f = box(.2, 1.4, .2, '#ffffff', .02); f.position.set(-12 + i * 1.6, .7, 3.5); S.add(f); } S.add(at(box(12, .2, .15, '#ffffff', .02), -6.4, 1.1, 3.5));
  roomChars(set); roomItems(set); set.night = night; set.winLight = wl; return set; }
export const roomOutN = () => miaHouse(true); export const roomOutD = () => miaHouse(false);
export function roomDark() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }; set.scene.background = new THREE.Color('#1a1430'); lights(set.scene, { sunI: 1.2, hemi: 1.0 }); set.scene.add(at(plane(40, 40, mat('#2a2244')), 0, 0, 0)); roomChars(set); roomItems(set); return set; }

// =====================================================================
// ============================= MAX STORY =============================
// =====================================================================
const MAXK = '#f2c49a', MAXH = '#7a4a24';
Object.assign(CAST, {
  frabN: { skin: '#f3c99b', shirt: '#3b6fd6', hood: '#2f5bb8', pants: '#2c3446', hair: '#3a2414', hairStyle: 'spiky', shoes: '#ffffff', seed: 60, scale: .95 },
  frabS: { skin: '#f3c99b', shirt: '#e63946', shirtTrim: '#ffffff', shorts: '#ffffff', hair: '#3a2414', hairStyle: 'spiky', shoes: '#222222', num: '21', seed: 60, scale: .95 },
  frabK: { skin: '#f3c99b', shirt: '#3b6fd6', hood: '#2f5bb8', pants: '#2c3446', hair: '#3a2414', hairStyle: 'spiky', shoes: '#ffffff', backpack: '#ffb627', seed: 60, scale: .74 },
  miaK: { skin: '#f1cfae', shirt: '#b8a6ff', pants: '#3a3f5c', hair: '#5a3418', hairStyle: 'long', shoes: '#ffffff', seed: 91, scale: .72 },
  miaHU: { skin: '#f1cfae', shirt: '#b8a6ff', hood: '#9c88ee', hoodUp: '#9c88ee', pants: '#3a3f5c', hair: '#5a3418', hairStyle: 'long', shoes: '#ffffff', earrings: true, seed: 91, scale: .92 },
  kyleS: { skin: '#f4d2b0', shirt: '#e63946', shirtTrim: '#ffffff', shorts: '#ffffff', hair: '#e8c45a', hairStyle: 'spiky', shoes: '#ffd34d', num: '10', band: '#ffd34d', seed: 70, scale: 1.0 },
  kyle: { skin: '#f4d2b0', shirt: '#ffffff', sleeve: '#e63946', pants: '#2a3350', hair: '#e8c45a', hairStyle: 'spiky', shoes: '#ffd34d', seed: 70, scale: 1.0 },
  tmA: { skin: '#c68e5e', shirt: '#e63946', shirtTrim: '#ffffff', shorts: '#ffffff', hair: '#1a120c', hairStyle: 'short', shoes: '#222', num: '4', seed: 71, scale: .97 },
  tmB: { skin: '#f0c8a0', shirt: '#e63946', shirtTrim: '#ffffff', shorts: '#ffffff', hair: '#8a4b22', hairStyle: 'short', shoes: '#222', num: '7', seed: 72, scale: .97 },
  goalie: { skin: '#e2b08a', shirt: '#2fb36b', shorts: '#222222', hair: '#3a2414', hairStyle: 'cap', cap: '#222', shoes: '#222', num: '1', seed: 73, scale: 1.0 },
  opA: { skin: '#d9a37a', shirt: '#2f6fd6', shirtTrim: '#ffffff', shorts: '#1e2433', hair: '#141414', hairStyle: 'short', shoes: '#fff', num: '9', seed: 74, scale: .98 },
  opB: { skin: '#f4cfa6', shirt: '#2f6fd6', shirtTrim: '#ffffff', shorts: '#1e2433', hair: '#c8642d', hairStyle: 'spiky', shoes: '#fff', num: '3', seed: 75, scale: .98 },
  opC: { skin: '#8d5a3c', shirt: '#2f6fd6', shirtTrim: '#ffffff', shorts: '#1e2433', hair: '#1b0f0a', hairStyle: 'curly', shoes: '#fff', num: '11', seed: 76, scale: .98 },
  mx: { skin: MAXK, shirt: '#ffb627', pants: '#3a5a8c', hair: MAXH, hairStyle: 'messy', shoes: '#ff5a3c', seed: 80, scale: .6 },
  mxP: { skin: MAXK, shirt: '#8fd16a', pants: '#8fd16a', print: 'dino', hair: MAXH, hairStyle: 'messy', shoes: MAXK, bandage: true, seed: 80, scale: .6 },
  mxS: { skin: MAXK, shirt: '#ff8a1f', pants: '#3a5a8c', hair: MAXH, hairStyle: 'messy', shoes: '#ff5a3c', bandage: true, backpack: '#2fb36b', seed: 80, scale: .6 },
  mxN: { skin: MAXK, shirt: '#ff8a1f', pants: '#3a5a8c', hair: MAXH, hairStyle: 'messy', shoes: '#ff5a3c', bandage: true, seed: 80, scale: .6 },
  lilyK: { skin: '#f6d3b3', shirt: '#ff79b0', pants: '#ff9ec7', hair: '#8a4b22', hairStyle: 'pigtails', shoes: '#ffffff', seed: 81, scale: .56 },
  kdA: { skin: '#8d5a3c', shirt: '#ffcf3b', pants: '#334', hair: '#1b0f0a', hairStyle: 'curly', seed: 82, scale: .56 },
  kdB: { skin: '#f0c8a0', shirt: '#3b8cff', pants: '#3a4a2a', hair: '#e2b04a', hairStyle: 'short', seed: 83, scale: .57 },
  kdC: { skin: '#c88a5e', shirt: '#29c4c9', pants: '#5a3a6a', hair: '#24140c', hairStyle: 'ponytail', seed: 84, scale: .55 },
  kdD: { skin: '#f7dcc4', shirt: '#b06cff', pants: '#333', hair: '#f0d070', hairStyle: 'pigtails', seed: 86, scale: .55 },
  kdE: { skin: '#6e4630', shirt: '#ff6a3d', pants: '#223', hair: '#111', hairStyle: 'messy', seed: 87, scale: .57 },
  penny: { skin: '#f1c9a5', shirt: '#ffd23b', pants: '#5b6fd6', hair: '#c8642d', hairStyle: 'bun', apron: '#7cc7ff', shoes: '#3a2a2a', seed: 85, scale: 1.08 },
});
{ const SK = ['#f3c99b', '#c68e5e', '#8d5a3c', '#f6d3b3', '#e2b08a', '#6e4630', '#f0c8a0'], SH = ['#e63946', '#ffcf3b', '#3b8cff', '#2fb36b', '#ff79b0', '#b06cff', '#ff8a1f', '#29c4c9', '#ffffff', '#7a8794'], HR = ['#1a120c', '#5a3418', '#e2b04a', '#8a4b22', '#24140c', '#c8642d'], HS = ['short', 'long', 'curly', 'ponytail', 'spiky', 'bun', 'cap'];
  for (let i = 1; i <= 16; i++) CAST['cr' + 'ABCDEFGHIJKLMNOP'[i - 1]] = { skin: SK[(i * 3) % 7], shirt: SH[(i * 7) % 10], pants: ['#2c3446', '#3a3f5c', '#223', '#5b6fd6'][i % 4], hair: HR[(i * 5) % 6], hairStyle: HS[(i * 3) % 7], cap: SH[(i + 4) % 10], seed: 100 + i, scale: .9 + (i % 3) * .03 }; }
const MAX_ALL = ['frab', 'frabN', 'frabS', 'miaH', 'miaHU', 'miaR', 'mx', 'mxP', 'mxS', 'mxN', 'kyle', 'kyleS', 'theo', 'coach', 'principal', 'miaMom', 'tmA', 'tmB', 'goalie', 'opA', 'opB', 'opC', 'guyA', 'guyB'];
function maxChars(set, names = MAX_ALL) { set.items = set.items || {}; const have = names.filter(n => !set.chars[n]); addChars(set, have); for (const n of names) Object.assign(set.chars[n].home, { x: -80, z: 0, ry: 0, y: 0 }); }
// ---------- props ----------
function mxMakeBall() { const g = new THREE.Group(); const geo = new THREE.IcosahedronGeometry(.36, 1); const cols = []; const n = geo.attributes.position.count / 3; for (let f = 0; f < n; f++) { const c = (f % 5 === 0) ? [.08, .08, .08] : [1, 1, 1]; for (let k = 0; k < 3; k++) cols.push(...c); } geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .5 }))); return cast(g); }
function mxMakeRexy() { const g = new THREE.Group(); const G = '#4fbf5a'; g.add(at(box(.5, .45, .7, G, .12), 0, .35, 0)); g.add(at(box(.44, .38, .52, G, .1), 0, .75, .32)); g.add(at(box(.36, .08, .3, '#ffffff', .03), 0, .6, .52));
  for (const s of [-1, 1]) { g.add(at(box(.07, .09, .02, '#111', .01), s * .12, .86, .585)); g.add(at(box(.16, .3, .18, G, .05), s * .18, .08, -.02)); g.add(at(box(.08, .2, .08, G, .03), s * .22, .42, .32)); }
  const tl = box(.22, .22, .62, G, .08); tl.position.set(0, .3, -.55); tl.rotation.x = .3; g.add(tl); for (let i = 0; i < 4; i++) g.add(at(new THREE.Mesh(new THREE.ConeGeometry(.07, .16, 4), mat('#ff8a1f')), 0, .64 - i * .06, .1 - i * .2)); return cast(g); }
function mxMakeCotton() { const g = new THREE.Group(); g.add(at(box(.07, 1.0, .07, '#f4e6c8', .02), 0, .5, 0)); const cm = new THREE.MeshStandardMaterial({ color: '#ff9ed6', roughness: .95 }); for (let i = 0; i < 10; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.3 + (i % 3) * .07, 10, 8), cm); s.position.set(Math.sin(i * 2.3) * .26, 1.3 + Math.cos(i * 1.7) * .22 + (i % 3) * .12, Math.cos(i * 2.3) * .26); g.add(s); } return cast(g); }
function mxMakeRose() { const g = new THREE.Group(); g.add(at(box(.06, 1.1, .06, '#2f8f3f', .02), 0, .55, 0)); const lf = box(.24, .05, .13, '#3fae4f', .02); lf.position.set(.12, .5, 0); lf.rotation.z = .5; g.add(lf); const rm = mat('#d61f3a', { r: .6 }); g.add(at(new THREE.Mesh(new THREE.SphereGeometry(.17, 10, 8), rm), 0, 1.18, 0)); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 6), rm); p.position.set(Math.cos(i * 1.26) * .13, 1.12, Math.sin(i * 1.26) * .13); p.scale.set(1, .8, .6); g.add(p); } return cast(g); }
function mxMakeApple() { const g = new THREE.Group(); const a = new THREE.Mesh(new THREE.SphereGeometry(.27, 14, 10), mat('#e0242f', { r: .35 })); a.scale.y = .92; g.add(a); g.add(at(box(.04, .16, .04, '#5a3418', .01), 0, .3, 0)); const lf = box(.16, .03, .09, '#3fae4f', .01); lf.position.set(.08, .33, 0); lf.rotation.z = -.4; g.add(lf); return cast(g); }
function mxMakeRope(len = 7, R = 3.1) { const g = new THREE.Group(); const sp = new THREE.Group(); g.add(sp); const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(new THREE.Vector3(-len / 2 + len * u, -Math.sin(Math.PI * u) * R, 0)); } sp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, .06, 6, false), mat('#ff3b6b'))); for (const s of [-1, 1]) sp.add(at(box(.14, .5, .14, '#ffd23b', .04), s * len / 2, 0, 0)); g.userData.spinX = sp; return cast(g); }
function mxMakeTeddy() { const g = new THREE.Group(); const Bc = '#b07a4a'; g.add(at(box(.6, .65, .45, Bc, .2), 0, .35, 0)); g.add(at(box(.55, .5, .45, Bc, .2), 0, .9, 0)); for (const s of [-1, 1]) { g.add(at(new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), mat(Bc)), s * .22, 1.18, 0)); g.add(at(box(.06, .06, .02, '#111', .01), s * .1, .95, .23)); g.add(at(box(.18, .35, .18, Bc, .06), s * .38, .45, .05)); g.add(at(box(.2, .2, .3, Bc, .06), s * .18, .1, .2)); } g.add(at(box(.16, .12, .08, '#e8c49a', .03), 0, .83, .24)); g.add(at(box(.07, .05, .02, '#111', .01), 0, .86, .28)); return cast(g); }
function mxMakeBook(c = '#3b8cff') { const g = new THREE.Group(); for (const s of [-1, 1]) { const cv = box(.62, .05, .85, c, .02); cv.position.set(s * .3, 0, 0); cv.rotation.z = -s * .18; g.add(cv); const pg = box(.56, .05, .78, '#fffdf3', .01); pg.position.set(s * .29, .05, 0); pg.rotation.z = -s * .18; g.add(pg); } return cast(g); }
function mxMakeRing() { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.TorusGeometry(.12, .035, 6, 16), mat('#ffd23b')); g.add(r); const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.1), new THREE.MeshStandardMaterial({ color: '#ff3b8d', roughness: .2, emissive: '#ff3b8d', emissiveIntensity: .3 })); gem.position.y = .16; g.add(gem); return g; }
function mxMakeGStar() { const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .12 : .3; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .05, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: '#ffd23b', metalness: .6, roughness: .25, emissive: '#ffb000', emissiveIntensity: .3 })); const g = new THREE.Group(); g.add(m); return g; }
function mxNoteTex() { return canvasTex(512, 380, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = '#e63946'; g.lineWidth = 12; g.beginPath(); g.moveTo(40, 120); g.lineTo(60, 40); g.lineTo(85, 95); g.lineTo(110, 35); g.lineTo(125, 125); g.moveTo(155, 40); g.lineTo(150, 125); g.moveTo(185, 125); g.lineTo(210, 40); g.lineTo(240, 125); g.moveTo(195, 95); g.lineTo(232, 95); g.stroke();
  g.strokeStyle = '#3b6fd6'; g.beginPath(); g.moveTo(290, 40); g.lineTo(292, 125); g.moveTo(330, 125); g.lineTo(350, 45); g.lineTo(372, 125); g.moveTo(337, 98); g.lineTo(366, 98); g.moveTo(395, 125); g.lineTo(400, 45); g.lineTo(425, 90); g.lineTo(450, 45); g.lineTo(455, 125); g.stroke();
  g.strokeStyle = '#2fb36b'; g.beginPath(); g.ellipse(95, 215, 55, 30, 0, 0, 7); g.moveTo(150, 215); g.lineTo(185, 185); g.lineTo(185, 245); g.closePath(); g.moveTo(70, 205); g.lineTo(72, 207); g.stroke(); g.fillStyle = '#2fb36b'; g.font = '70px LG, sans-serif'; g.fillText('RAB', 205, 245);
  g.strokeStyle = '#ff8a1f'; g.fillStyle = '#ff8a1f'; g.font = '110px LG, sans-serif'; g.save(); g.translate(60, 350); g.rotate(-.08); g.fillText('HELP!', 0, 0); g.restore();
  g.strokeStyle = '#7a4a24'; g.lineWidth = 8; g.beginPath(); g.moveTo(360, 330); g.lineTo(470, 330); g.moveTo(400, 300); g.lineTo(440, 250); g.lineTo(470, 290); g.moveTo(440, 250); g.lineTo(455, 230); g.stroke(); g.beginPath(); g.arc(462, 220, 14, 0, 7); g.stroke(); g.strokeStyle = '#ff3b6b'; g.beginPath(); g.arc(440, 320, 50, Math.PI, 0); g.stroke(); }); }
function mxMakeNote() { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.2), new THREE.MeshStandardMaterial({ map: mxNoteTex(), side: THREE.DoubleSide, roughness: .9 }))); return g; }
function mxPaintTex() { return canvasTex(256, 200, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#3b6fd6'; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(30 + (i * 37) % 200, 40 + (i * 53) % 130, 14, 10, i, 0, 7); g.fill(); } g.fillStyle = '#ffd23b'; g.beginPath(); g.arc(200, 40, 22, 0, 7); g.fill(); g.fillStyle = '#2fb36b'; g.fillRect(0, 170, w, 30); }); }
function mxMakePaint() { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.0), new THREE.MeshStandardMaterial({ map: mxPaintTex(), side: THREE.DoubleSide }))); return g; }
function mxMakeSandcastle() { const g = new THREE.Group(); const S2 = '#e8c98a'; g.add(at(box(1.6, .5, 1.2, S2, .08), 0, .25, 0)); for (const [x, z] of [[-.6, -.4], [.6, -.4], [-.6, .4], [.6, .4]]) { g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.22, .26, .9, 10), mat(S2)), x, .7, z)); g.add(at(new THREE.Mesh(new THREE.ConeGeometry(.26, .35, 10), mat('#d9b878')), x, 1.3, z)); } g.add(at(box(.7, .9, .7, S2, .05), 0, .9, 0)); g.add(at(box(.04, .5, .04, '#5a3418', .01), 0, 1.6, 0)); g.add(at(box(.3, .18, .02, '#ff4d6d', .01), .15, 1.75, 0)); return cast(g); }
function mxMakeToast() { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(.55, .45, .06, 24), mat('#ffffff')); g.add(p); const sh = new THREE.Shape(); sh.moveTo(-.35, -.2); sh.lineTo(.1, -.2); sh.lineTo(.15, -.05); sh.lineTo(.35, .0); sh.lineTo(.38, .2); sh.lineTo(.15, .22); sh.lineTo(.05, .05); sh.lineTo(-.2, .05); sh.lineTo(-.45, .12); sh.closePath(); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .07, bevelEnabled: false }), mat('#d99a4e')); m.rotation.x = -Math.PI / 2; m.position.y = .04; g.add(m); return cast(g); }
function mxMakeBirds() { const g = new THREE.Group(); for (let i = 0; i < 9; i++) { const b = new THREE.Group(); for (const s of [-1, 1]) { const w = box(.5, .06, .2, '#222', .02); w.position.x = s * .22; w.rotation.z = s * .4; b.add(w); } b.position.set((i % 3) * 1.4 - 1.4 + (i * .37) % .6, Math.floor(i / 3) * .8, (i % 2) * .5); g.add(b); } return g; }
function mxMakeTurtle() { const g = new THREE.Group(); const sh = new THREE.Mesh(new THREE.SphereGeometry(.75, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#3f9e45', { r: .7 })); sh.scale.set(1, .8, .9); g.add(sh); const sp = mat('#2f7a35'); for (let i = 0; i < 6; i++) { const h = new THREE.Mesh(new THREE.CircleGeometry(.18, 6), sp); const a = i / 6 * Math.PI * 2; h.position.set(Math.cos(a) * .42, .42, Math.sin(a) * .38); h.lookAt(Math.cos(a) * 2, 1.6, Math.sin(a) * 2); g.add(h); } const hd = new THREE.Mesh(new THREE.SphereGeometry(.22, 10, 8), mat('#8fd46a')); hd.position.set(0, .1, .78); g.add(hd); for (const sx of [-.08, .08]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 6), mat('#111')); e.position.set(sx, .18, .97); g.add(e); } g.rotation.x = -Math.PI / 2; const w = new THREE.Group(); w.add(g); return cast(w); }
function maxItems(set) {
  item(set, 'ball', mxMakeBall(), [0, 0, 0]); item(set, 'rexy', mxMakeRexy(), [0, 0, 0]); item(set, 'juice', makeJuice(), [0, 0, 0]); item(set, 'cotton', mxMakeCotton(), [0, 0, 0]);
  item(set, 'rose', mxMakeRose(), [0, 0, 0]); item(set, 'apple', mxMakeApple(), [0, 0, 0]); item(set, 'teddy', mxMakeTeddy(), [0, 0, 0]); item(set, 'book', mxMakeBook(), [0, 0, 0]);
  item(set, 'ring', mxMakeRing(), [0, 0, 0]); item(set, 'gstar', mxMakeGStar(), [0, 0, 0]); item(set, 'note', mxMakeNote(), [0, 0, 0]); item(set, 'paint', mxMakePaint(), [0, 0, 0]);
  item(set, 'trash', (() => { const g = new THREE.Group(); g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.75, .62, 2.0, 16), mat('#6f7d8c')), 0, 1.0, 0)); g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.82, .82, .16, 16), mat('#56616d')), 0, 2.08, 0)); g.add(at(box(.5, .12, .14, '#3c444d', .03), 0, 2.2, 0)); return cast(g); })(), [0, 0, 0]);
  item(set, 'toast', mxMakeToast(), [0, 0, 0]); item(set, 'turtle', mxMakeTurtle(), [0, 0, 0]); item(set, 'napkin', makeNapkin(), [0, 0, 0]); item(set, 'trophy', makeTrophy(), [0, 0, 0]);
  for (const n of ['ph1', 'ph2', 'ph3', 'ph4', 'ph5']) item(set, n, makePhone(), [0, 0, 0]);
  item(set, 'papers', (() => { const g = new THREE.Group(); for (let i = 0; i < 5; i++) { const p = box(.7, .02, .95, '#ffffff', .005); p.position.set((i % 3) * .5 - .5, i * .01, Math.floor(i / 3) * .6 - .3); p.rotation.y = i * .7; g.add(p); } return g; })(), [0, 0, 0]);
}
const skyTex = (a, b) => canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
function tree(S, x, z, s = 1, c = '#3f9e45') { S.add(at(box(.6 * s, 3 * s, .6 * s, '#7a4a2a', .05), x, 1.5 * s, z)); const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2 * s, 0), mat(c, { r: .9 })); b.position.set(x, 4.2 * s, z); b.castShadow = true; S.add(b); }
// ---------- soccer field + stands ----------
export const FIELD_ROWS = (r) => ({ top: 1.0 + r * .95, z: -13.2 - r * 1.5 });
export function maxField() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = skyTex('#4fa8ff', '#d6efff'); lights(S, { sunPos: [-10, 30, 18], sunI: 2.3, hemi: 1.5, shadowSize: 34 });
  const gt = canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#5fbf4f' : '#6fcf5a'; g.fillRect(i * 32, 0, 32, h); } }, [1, 1]); gt.repeat.set(5, 1);
  S.add(at(plane(160, 110, new THREE.MeshStandardMaterial({ map: gt, roughness: .95 })), 0, 0, 0));
  const W2 = mat('#ffffff'); const line = (w, d, x, z) => S.add(at(plane(w, d, W2), x, .02, z));
  line(60, .22, 0, -10.5); line(60, .22, 0, 10.5); line(.22, 21, 0, 0); line(.22, 21, -30, 0); line(.22, 21, 30, 0);
  { const r = new THREE.Mesh(new THREE.RingGeometry(4.6, 4.85, 48), W2); r.rotation.x = -Math.PI / 2; r.position.y = .02; S.add(r); }
  line(.22, 12, -23, 0); line(7, .22, -26.5, -6); line(7, .22, -26.5, 6); line(.22, 12, 23, 0); line(7, .22, 26.5, -6); line(7, .22, 26.5, 6);
  // goals (ours at x=-30, mouth facing +x)
  const netTex = canvasTex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3; for (let i = 0; i <= w; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [1, 1]);
  const goal = (x, dir) => { const gw = 9, gh = 4.6, dd = 3; const P = mat('#ffffff', { r: .3 }); for (const z of [-gw / 2, gw / 2]) { S.add(at(box(.3, gh, .3, P, .05), x, gh / 2, z)); S.add(at(box(.15, .15, dd, P, .02), x - dir * dd / 2, .1, z)); } S.add(at(box(.3, .3, gw + .3, P, .05), x, gh, 0));
    const nm = (w, h) => { const t = netTex.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w, h); return new THREE.MeshStandardMaterial({ map: t, transparent: true, side: THREE.DoubleSide, alphaTest: .1 }); };
    const back = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), nm(gw, gh)); back.rotation.y = Math.PI / 2; back.position.set(x - dir * dd, gh / 2, 0); back.scale.y = 1; S.add(back);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(dd, gw), nm(dd, gw)); top.rotation.x = -Math.PI / 2; top.position.set(x - dir * dd / 2, gh, 0); S.add(top);
    for (const z of [-gw / 2, gw / 2]) { const sd = new THREE.Mesh(new THREE.PlaneGeometry(dd, gh), nm(dd, gh)); sd.position.set(x - dir * dd / 2, gh / 2, z); S.add(sd); } };
  goal(-30, 1); goal(30, -1);
  // stands behind z=-12
  for (let r = 0; r < 7; r++) { const R = FIELD_ROWS(r); S.add(at(box(40, R.top, 1.5, r % 2 ? '#9aa4b0' : '#aab4c0', .02), 0, R.top / 2, R.z)); S.add(at(box(40, .12, 1.0, ['#e63946', '#ffffff'][r % 2], .02), 0, R.top + .06, R.z + .1)); }
  S.add(at(box(40.4, 9, .4, '#7a8794', .02), 0, 4.5, -24.2)); S.add(at(box(.4, 9, 12, '#7a8794', .02), -20.2, 4.5, -18.5)); S.add(at(box(.4, 9, 12, '#7a8794', .02), 20.2, 4.5, -18.5));
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(16, 2), new THREE.MeshStandardMaterial({ map: textTex('GO TIGERS!', { bg: '#e63946', fg: '#fff', size: 80, w: 1024, h: 128 }) })); S.add(at(ban, 0, 10.2, -24));
  S.add(at(box(16.4, 2.4, .3, '#ffffff', .02), 0, 10.2, -24.15));
  // scoreboard
  S.add(at(box(.6, 10, .6, '#555', .02), 26, 5, -16)); S.add(at(box(8, 3.4, .5, '#151515', .04), 26, 11, -16)); const sb = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 2.8), new THREE.MeshBasicMaterial({ map: canvasTex(512, 192, (g, w, h) => { g.fillStyle = '#151515'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd23b'; g.font = '48px LG'; g.textAlign = 'center'; g.fillText('FINAL', w / 2, 52); g.fillStyle = '#ff4d4d'; g.font = '84px LG'; g.fillText('TIGERS   SHARKS', w / 2, 150); }) })); S.add(at(sb, 26, 11, -15.7));
  // bench (z = 12.5, faces -z)
  S.add(at(box(9, .25, 1.4, '#2f6fd6', .04), -2, 1.55, 12.6)); S.add(at(box(9, 1.6, .2, '#2f6fd6', .04), -2, 2.4, 13.4)); for (const dx of [-4, 0, 4]) S.add(at(box(.2, 1.5, 1.2, '#555', .02), -2 + dx, .75, 12.6));
  S.add(at(box(1.2, 1.4, .9, '#ff8a1f', .1), 3.2, .7, 12.2)); S.add(at(box(1.0, .2, .8, '#ffffff', .05), 3.2, 1.45, 12.2));
  for (let i = 0; i < 9; i++) tree(S, -60 + i * 15, -36 - (i % 2) * 6, 1.4);
  for (let i = 0; i < 6; i++) tree(S, -60 + i * 22, 30, 1.3);
  // light poles
  for (const x of [-22, 22]) { S.add(at(box(.5, 16, .5, '#888', .02), x, 8, -26)); S.add(at(box(3, 1.4, .4, '#ddd', .02), x, 16.4, -26)); }
  maxChars(set, [...MAX_ALL, ...Array.from({ length: 16 }, (_, i) => 'cr' + 'ABCDEFGHIJKLMNOP'[i])]); maxItems(set);
  item(set, 'birds', mxMakeBirds(), [-6, 9.4, -24.4], true);
  // crowd seating plan
  const seat = (n, r, x) => { const R = FIELD_ROWS(r); const c = set.chars[n]; Object.assign(c.home, { x, z: R.z + .1, y: R.top + .12 - .625 * c.o.scale, ry: 0, crowd: true, pose: 'sit' }); };
  const plan = [['crA', 0, -12], ['crB', 0, -6], ['principal', 0, -9], ['crC', 0, 4], ['crD', 0, 10], ['crE', 1, -14], ['crF', 1, -4], ['crG', 1, 0], ['crH', 1, 7], ['crI', 1, 13], ['miaHU', 2, 2.2], ['crJ', 2, -10], ['crK', 2, -2], ['crL', 2, 6.5], ['crM', 2, 12], ['crN', 3, -7], ['crO', 3, 3], ['crP', 3, 9], ['theo', 3, -1]];
  for (const [n, r, x] of plan) seat(n, r, x);
  set.home0 = Object.fromEntries(Object.entries(set.chars).map(([n, c]) => [n, { ...c.home }]));
  return set; }
// ---------- Max's bedroom (tiny bed, glow stars, closet mirror) ----------
function maxBedroom(night) { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color(night ? '#0e1230' : '#cfe9ff');
  lights(S, { sunPos: [-4, 14, 10], sunI: night ? .35 : 1.6, hemi: night ? .55 : 1.5, shadowSize: 14, sky: night ? '#4a5aa8' : '#dfefff' });
  const wood = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#d8a56e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#cf9a62' : '#e0b07a'; g.fillRect(0, i * 32, w, 30); } }, [1, 1]); wood.repeat.set(5, 4);
  S.add(at(plane(16, 14, new THREE.MeshStandardMaterial({ map: wood, roughness: .8 })), 0, 0, 1));
  const wp = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#9fd3ff'; g.fillRect(0, 0, w, h); g.fillStyle = '#8bc6f5'; for (let y = 0; y < h; y += 64) for (let x = (y / 64 % 2) * 32; x < w; x += 64) { g.beginPath(); g.arc(x + 16, y + 16, 7, 0, 7); g.fill(); } }, [1, 1]); wp.repeat.set(5, 3);
  const WM = new THREE.MeshStandardMaterial({ map: wp, roughness: .9 });
  S.add(at(box(16, 9, .4, WM, 0), 0, 4.5, -6)); S.add(at(box(.4, 9, 14, WM, 0), -8, 4.5, 1)); S.add(at(box(.4, 9, 14, WM, 0), 8, 4.5, 1));
  // ceiling with glow stars
  const ct = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = night ? '#1a2250' : '#dfefff'; g.fillRect(0, 0, w, h); g.fillStyle = night ? '#e8ff7a' : '#f4f0b0'; for (let i = 0; i < 70; i++) { const x = (i * 241) % w, y = (i * 389) % h, r = 14 + (i % 4) * 8; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, rr2 = k % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } g.fill(); } g.beginPath(); g.arc(800, 220, 60, 0, 7); g.fill(); g.fillStyle = night ? '#1a2250' : '#dfefff'; g.beginPath(); g.arc(830, 200, 56, 0, 7); g.fill(); });
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), night ? new THREE.MeshBasicMaterial({ map: ct }) : new THREE.MeshStandardMaterial({ map: ct })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 9, 1); S.add(ceil);
  // tiny bed against back wall, head at -z
  S.add(at(box(2.9, .9, 4.6, '#ff8a1f', .08), -3, .45, -3.6)); S.add(at(box(3.1, 2.2, .3, '#ff8a1f', .08), -3, 1.1, -5.85)); S.add(at(box(3.1, 1.3, .3, '#ff8a1f', .08), -3, .65, -1.2));
  const bt = canvasTex(256, 384, (g, w, h) => { g.fillStyle = '#6fcf5a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { const x = 30 + (i % 3) * 85, y = 40 + Math.floor(i / 3) * 120; g.fillStyle = ['#ff8a1f', '#3b8cff', '#ffd23b'][i % 3]; g.fillRect(x, y + 20, 40, 22); g.fillRect(x + 30, y, 22, 22); g.fillRect(x + 4, y + 42, 8, 14); g.fillRect(x + 26, y + 42, 8, 14); g.beginPath(); g.moveTo(x, y + 24); g.lineTo(x - 18, y + 46); g.lineTo(x, y + 40); g.fill(); } });
  S.add(at(box(2.7, .4, 3.4, new THREE.MeshStandardMaterial({ map: bt, roughness: .9 }), .12), -3, 1.1, -3.0)); S.add(at(box(2.0, .35, 1.0, '#ffffff', .12), -3, 1.1, -5.1));
  // nightstand + lamp
  S.add(at(box(1.4, 1.6, 1.2, '#ffffff', .06), -.6, .8, -5.2)); S.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .8, 8), mat('#888')), -.6, 2.0, -5.2)); S.add(at(new THREE.Mesh(new THREE.ConeGeometry(.5, .6, 12, 1, true), mat('#ffd23b')), -.6, 2.6, -5.2));
  if (night) { const l = new THREE.PointLight('#ffd9a0', 34, 12); l.position.set(-.6, 2.9, -4.2); S.add(l); const l2 = new THREE.PointLight('#9fb4ff', 14, 16); l2.position.set(2, 7, 4); S.add(l2); }
  // toy box, rug, dino poster, window
  S.add(at(box(2.2, 1.3, 1.3, '#3b8cff', .08), 4.5, .65, -5.1)); S.add(at(box(2.3, .2, 1.4, '#ffd23b', .05), 4.5, 1.35, -5.1));
  const rug = new THREE.Mesh(new THREE.CircleGeometry(2.6, 32), mat('#ff9ec7')); rug.rotation.x = -Math.PI / 2; rug.position.set(1, .02, 0); S.add(rug);
  const pst = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.7), new THREE.MeshStandardMaterial({ map: canvasTex(256, 200, (g, w, h) => { g.fillStyle = '#fff6d6'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f8f3f'; g.fillRect(60, 80, 100, 50); g.fillRect(140, 40, 60, 50); g.fillRect(70, 130, 20, 40); g.fillRect(125, 130, 20, 40); g.beginPath(); g.moveTo(60, 85); g.lineTo(10, 140); g.lineTo(60, 125); g.fill(); g.fillStyle = '#ff5a1f'; g.font = '30px LG'; g.textAlign = 'center'; g.fillText('T-REX', w / 2, 30); }) })); S.add(at(pst, 2.2, 5.0, -5.78));
  S.add(at(box(3, 2.6, .2, '#ffffff', .04), -3, 5.6, -5.85)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.2), new THREE.MeshBasicMaterial({ color: night ? '#1a2250' : '#bfe9ff' })), -3, 5.6, -5.72));
  // closet with mirror door on right wall (x=7.8), mirror centre z=0
  S.add(at(box(.5, 7, 5, '#f4f4f4', .04), 7.6, 3.5, .5)); const mir = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 5.6), new THREE.MeshStandardMaterial({ color: '#cfe6f5', metalness: .7, roughness: .08 })); mir.rotation.y = -Math.PI / 2; mir.position.set(7.33, 3.4, .5); S.add(mir);
  for (const [w, h, y, z] of [[.15, 5.9, 3.4, -1.25], [.15, 5.9, 3.4, 2.25]]) S.add(at(box(.2, h, w, '#d4af37', .03), 7.3, y, z)); S.add(at(box(.2, .15, 3.7, '#d4af37', .03), 7.3, .55, .5)); S.add(at(box(.2, .15, 3.7, '#d4af37', .03), 7.3, 6.3, .5));
  // door on left wall (sdoor pivot) at z 2..4.6
  S.add(at(box(.5, 5.9, .3, '#ffffff', .03), -7.75, 2.95, 1.7)); S.add(at(box(.5, 5.9, .3, '#ffffff', .03), -7.75, 2.95, 4.9)); S.add(at(box(.5, .3, 3.5, '#ffffff', .03), -7.75, 5.85, 3.3));
  S.add(at(box(.2, 5.6, 3.0, night ? '#2a2a40' : '#fff3d6', 0), -8.3, 2.8, 3.3));
  set.sdoor = new THREE.Group(); set.sdoor.position.set(-7.7, 0, 1.85); S.add(set.sdoor); set.sdoor.add(at(box(.18, 5.6, 2.9, '#ffffff', .04), 0, 2.8, 1.45)); set.sdoor.add(at(box(.25, .2, .2, '#d4af37', .04), .15, 2.7, 2.6));
  maxChars(set); maxItems(set); return set; }
export const maxBed = () => maxBedroom(false); export const maxBedN = () => maxBedroom(true);
// ---------- house exterior with street + mailbox (pink = Mia's, blue = Frab's) ----------
function maxHouse(col) { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = skyTex('#59b0ff', '#d6efff');
  lights(S, { sunPos: [-8, 18, 14], sunI: 2.1, hemi: 1.6, shadowSize: 26 });
  S.add(at(plane(90, 60, mat('#6fbf5a', { r: .95 })), 0, 0, 4)); S.add(at(plane(3.2, 10, mat('#cfc8bc', { r: .9 })), -4, .01, 1.2));
  S.add(at(plane(90, 3, mat('#d9d3c8', { r: .9 })), 0, .015, 7.6)); S.add(at(plane(90, 8, mat('#4a4f5a', { r: .9 })), 0, .012, 13)); for (let x = -44; x < 44; x += 6) S.add(at(plane(3, .25, mat('#f5f5f5')), x, .02, 13));
  S.add(at(box(20, 8.5, 6, col, .05), 0, 4.25, -7)); const roof = new THREE.Mesh(new THREE.ConeGeometry(15, 5, 4), mat('#6a4a5a')); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, .45); roof.position.set(0, 11, -7); S.add(roof);
  S.add(at(box(4.4, 3.6, .3, '#ffffff', .04), 4, 4.6, -3.9)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.0), mat('#bfe9ff')), 4, 4.6, -3.72)); S.add(at(box(.15, 3.0, .1, '#ffffff', .02), 4, 4.6, -3.68)); S.add(at(box(3.8, .15, .1, '#ffffff', .02), 4, 4.6, -3.68));
  S.add(at(box(3.2, 6.0, .3, '#ffffff', .03), -4, 3.0, -3.95)); S.add(at(box(2.6, 5.6, .2, '#3a2a30', 0), -4, 2.8, -3.92));
  const inl = new THREE.PointLight('#fff1c8', 0, 8); inl.position.set(-4, 3, -5.2); S.add(inl); set.glow = inl;
  set.closet = new THREE.Group(); set.closet.position.set(-5.3, 0, -3.75); S.add(set.closet); set.closet.add(at(box(2.6, 5.6, .18, '#8a5a34', .04), 1.3, 2.8, 0)); set.closet.add(at(box(.2, .2, .25, '#d4af37', .04), 2.3, 2.7, .12));
  S.add(at(box(4, .4, 1.6, '#cfc8bc', .03), -4, .2, -2.9));
  for (const [x, z, s] of [[2.4, -1.6, 1.3], [5.6, -1.8, 1.1], [-8, -2.4, 1.2], [8.5, -2.2, 1.0]]) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2 * s, 0), mat('#3f9e45', { r: .9 })); b.position.set(x, 1.0 * s, z); b.castShadow = true; S.add(b); }
  // mailbox by the sidewalk
  S.add(at(box(.25, 2.6, .25, '#ffffff', .03), -6.4, 1.3, 6.2)); S.add(at(box(.9, .8, 1.5, '#3b6fd6', .2), -6.4, 2.9, 6.2)); S.add(at(box(.08, .6, .3, '#e63946', .02), -5.92, 3.2, 5.8));
  // neighbour houses
  for (const [x, c] of [[-26, '#ffe08a'], [26, '#b8f0c8'], [-48, '#ffc8a8'], [48, '#d8c8ff']]) { S.add(at(box(16, 7.5, 6, c, .05), x, 3.75, -8)); const rf = new THREE.Mesh(new THREE.ConeGeometry(12, 4.5, 4), mat('#7a4a3a')); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, .5); rf.position.set(x, 9.7, -8); S.add(rf); }
  for (let i = 0; i < 8; i++) tree(S, -40 + i * 11.5, 9.6, .8);
  maxChars(set); maxItems(set); return set; }
export const maxHouseM = () => maxHouse('#f2c6d6'); export const maxHouseF = () => maxHouse('#a8c8ff');
// ---------- school hallway ----------
export function maxHall() { const set = buildHall(); offAll(set); maxChars(set, [...MAX_ALL, 'crA', 'crB', 'crC', 'crD', 'crE', 'crF', 'crG', 'crH']); maxItems(set); const S = set.scene;
  S.add(at(box(4.4, .25, 1.8, '#ffffff', .04), 16, 2.4, -2.2)); for (const dx of [-1.9, 1.9]) S.add(at(box(.2, 2.3, 1.4, '#7a8794', .02), 16 + dx, 1.15, -2.2)); S.add(at(box(4.4, 1.2, .1, '#ff8fc8', .02), 16, 1.7, -1.3));
  const fs = new THREE.Mesh(new THREE.PlaneGeometry(3.6, .9), new THREE.MeshStandardMaterial({ map: textTex('FLOWER CLUB', { bg: '#ff5fa8', fg: '#fff', size: 70, w: 512, h: 128 }) })); S.add(at(fs, 16, 3.9, -2.9));
  S.add(at(box(.2, 1.6, .2, '#7a8794', .02), 14.4, 3.2, -2.9)); S.add(at(box(.2, 1.6, .2, '#7a8794', .02), 17.6, 3.2, -2.9));
  for (const [x, c] of [[14.8, '#d61f3a'], [16.0, '#d61f3a'], [17.2, '#d61f3a']]) { S.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.3, .25, .7, 12), mat('#9fd3ff')), x, 2.87, -2.4)); for (let k = 0; k < 4; k++) { const r = mxMakeRose(); r.position.set(x + (k - 1.5) * .12, 2.6, -2.4); r.rotation.z = (k - 1.5) * .2; S.add(r); } }
  return set; }
export function maxDark() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }; set.scene.background = new THREE.Color('#12101e'); lights(set.scene, { sunI: 1.4, hemi: 1.1 }); set.scene.add(at(plane(60, 60, mat('#22203a')), 0, 0, 0)); maxChars(set); maxItems(set); return set; }

// ---------- zoo flashback ----------
Object.assign(CAST, {
  fgA: { skin: '#8d5a3c', shirt: '#ffcf3b', pants: '#334', hair: '#1b0f0a', hairStyle: 'curly', seed: 120, scale: .72 },
  fgB: { skin: '#f0c8a0', shirt: '#ff6a3d', pants: '#3a4a2a', hair: '#e2b04a', hairStyle: 'ponytail', seed: 121, scale: .7 },
  fgC: { skin: '#c88a5e', shirt: '#29c4c9', pants: '#5a3a6a', hair: '#24140c', hairStyle: 'short', seed: 122, scale: .72 },
  fgD: { skin: '#f7dcc4', shirt: '#7cc76b', pants: '#333', hair: '#c8642d', hairStyle: 'long', seed: 123, scale: .7 },
});
function giraffe(S, x, z, ry = 0, s = 1) { const g = new THREE.Group(); const tex = canvasTex(128, 128, (q, w, h) => { q.fillStyle = '#f2c14e'; q.fillRect(0, 0, w, h); q.fillStyle = '#a8642a'; for (let i = 0; i < 14; i++) { q.beginPath(); q.roundRect((i * 37) % 110, (i * 53) % 110, 22, 20, 6); q.fill(); } }, [1, 1]); const M = new THREE.MeshStandardMaterial({ map: tex, roughness: .8 });
  g.add(at(box(1.8, 1.6, 3.2, M, .2), 0, 5.2, 0)); for (const [dx, dz] of [[-.6, -1.2], [.6, -1.2], [-.6, 1.2], [.6, 1.2]]) g.add(at(box(.45, 4.6, .45, M, .08), dx, 2.3, dz));
  const nk = box(.7, 4.6, .8, M, .12); nk.position.set(0, 7.4, 1.9); nk.rotation.x = .35; g.add(nk); g.add(at(box(.9, .8, 1.5, M, .2), 0, 9.6, 3.0));
  for (const sx of [-1, 1]) { g.add(at(box(.1, .45, .1, '#a8642a', .03), sx * .25, 10.2, 2.7)); g.add(at(box(.06, .14, .14, '#111', .02), sx * .46, 9.75, 3.2)); }
  const tl = box(.12, 1.4, .12, M, .03); tl.position.set(0, 5.0, -1.7); tl.rotation.x = .25; g.add(tl);
  g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(s); cast(g); S.add(g); return g; }
export function maxZoo() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = skyTex('#69b8ff', '#e6f6ff');
  lights(S, { sunPos: [-8, 20, 14], sunI: 2.2, hemi: 1.6, shadowSize: 26 });
  S.add(at(plane(90, 70, mat('#7cc95f', { r: .95 })), 0, 0, 0)); S.add(at(plane(60, 4, mat('#e8d6a8', { r: .95 })), 0, .01, 2.5));
  S.add(at(plane(60, 14, mat('#c9b06a', { r: .95 })), 0, .012, -11));
  for (let x = -20; x <= 20; x += 2.5) S.add(at(box(.3, 3, .3, '#8a5a34', .04), x, 1.5, -4)); for (const y of [1.2, 2.5]) S.add(at(box(40, .25, .2, '#a8703f', .03), 0, y, -4));
  giraffe(S, -3.5, -10, .55, .95); giraffe(S, 5.5, -12.5, -.5, 1.05); giraffe(S, 14, -10, -1.2, .8);
  for (const [x, z] of [[-16, -14], [-9, -18], [10, -20], [20, -15]]) tree(S, x, z, 1.5, '#4faa4a');
  // bench in front of giraffes (seat top 1.15), faces +z
  S.add(at(box(3.6, .22, 1.1, '#a8703f', .04), 0, 1.04, -1.6)); S.add(at(box(3.6, 1.1, .2, '#a8703f', .04), 0, 1.75, -2.15)); for (const dx of [-1.5, 1.5]) S.add(at(box(.18, 1.0, .9, '#555', .02), dx, .5, -1.6));
  // picnic table with other kids (left)
  S.add(at(box(4.2, .2, 1.8, '#c48a52', .04), -10, 1.9, 3.2)); for (const dx of [-1.7, 1.7]) S.add(at(box(.2, 1.8, 1.2, '#8a5a34', .02), -10 + dx, .9, 3.2)); for (const dz of [-1.4, 1.4]) S.add(at(box(4.2, .18, .7, '#c48a52', .03), -10, 1.15, 3.2 + dz));
  // zoo sign
  for (const x of [11, 17]) S.add(at(box(.5, 7, .5, '#8a5a34', .04), x, 3.5, 6)); const zs = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.6), new THREE.MeshStandardMaterial({ map: textTex('CITY ZOO', { bg: '#2f8f3f', fg: '#ffe14d', size: 80, w: 512, h: 128 }) })); S.add(at(zs, 14, 6.4, 6.3, Math.PI)); S.add(at(box(6.8, 2, .2, '#2f8f3f', .03), 14, 6.4, 6.1));
  maxChars(set, ['frabK', 'miaK', 'fgA', 'fgB', 'fgC', 'fgD']); maxItems(set); return set; }
// ---------- cafeteria ----------
export function maxCafe() { const set = buildCafe(); offAll(set); for (const t of Object.values(set.trays)) t.visible = false; set.trays = {}; for (const k of ['bag', 'bread', 'can']) set.items[k].visible = false, set.items[k].userData.def = false;
  const CR = 'ABCDEFGHIJKLMNOP'.split('').map(c => 'cr' + c); maxChars(set, [...MAX_ALL, ...CR]); maxItems(set);
  // food on tables
  for (const [x, z] of set.tables) for (const dz of [-.6, .6]) for (const dx of [-2, 0, 2]) { if ((x * 3 + z + dx) % 3 === 0) continue; const tr = makeTray(); tr.position.set(x + dx, 2.58, z + dz); set.scene.add(tr); }
  const C = set.chars; const sit2 = (n, x, z, side) => Object.assign(C[n].home, { x, z: side > 0 ? z + 1.75 : z - 1.75, ry: side > 0 ? Math.PI : 0, y: 1.71 - .625 * C[n].o.scale, crowd: true, pose: 'sit' });
  const plan = [['crA', 3.0, 0, -1], ['crB', 7.0, 0, -1], ['crC', 4.0, 0, 1], ['crD', 6.2, 0, 1], ['crE', -7, 0, -1], ['crF', -3.2, 0, -1], ['crG', -5, 0, 1], ['crH', -7, -6.5, -1], ['crI', -3, -6.5, -1], ['crJ', 4, -6.5, -1], ['crK', 6.5, -6.5, 1], ['crL', -6, 6.5, -1], ['crM', -3.5, 6.5, 1], ['crN', 3.4, 6.5, -1], ['crO', 6.6, 6.5, 1], ['crP', -5, -6.5, 1]];
  for (const [n, x, z, sd] of plan) sit2(n, x, z, sd);
  return set; }
// ---------- classroom ----------
export function maxClass() { const set = buildClass(); offAll(set); const CR = 'ABCDEFGH'.split('').map(c => 'cr' + c); maxChars(set, [...MAX_ALL, ...CR]); maxItems(set);
  const bt = boardTex(['SCIENCE', 'WORKSHEET p.4']); set.board.material.map = bt; set.boards.def = bt;
  const C = set.chars; const seat = (n, x, z) => Object.assign(C[n].home, { x, z: z + .45, ry: Math.PI, y: 1.7 - .625 * C[n].o.scale, crowd: true, pose: 'sit' });
  const plan = [['crA', -5, -3.5], ['crB', 5, -3.5], ['crC', 0, 0], ['crD', -5, 0], ['crE', 5, 0], ['crF', -5, 3.5], ['crG', 5, 3.5], ['crH', -5, 7]];
  for (const [n, x, z] of plan) seat(n, x, z);
  return set; }
// ---------- school fair ----------
export function maxFair() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = skyTex('#5fb4ff', '#e2f3ff');
  lights(S, { sunPos: [-10, 20, 14], sunI: 2.1, hemi: 1.6, shadowSize: 30 });
  S.add(at(plane(120, 90, mat('#72c35d', { r: .95 })), 0, 0, 0)); S.add(at(plane(10, 40, mat('#d9c9a3', { r: .95 })), 0, .01, 12));
  // stage: top y 2.0, x -8..8, z -10..-2
  S.add(at(box(16, 2.0, 8, '#8a5a34', .05), 0, 1.0, -6)); S.add(at(box(16.2, .15, 8.2, '#c48a52', .02), 0, 2.05, -6));
  for (let i = 0; i < 16; i++) S.add(at(box(1.0, .5, .1, i % 2 ? '#ff5fa8' : '#ffd23b', .02), -7.5 + i, 1.6, -1.93));
  S.add(at(box(3, .5, 1, '#b07a48', .03), 5.5, .25, -1.3)); S.add(at(box(3, .5, 1, '#b07a48', .03), 5.5, .75, -1.8)); S.add(at(box(3, .5, .6, '#b07a48', .03), 5.5, 1.25, -2.1));
  S.add(at(box(17, .3, 1, '#7a4a2a', .03), 0, 2.15, -10.2)); for (const x of [-8.2, 8.2]) S.add(at(box(.5, 9, .5, '#7a4a2a', .05), x, 4.5, -10.2));
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.0), new THREE.MeshStandardMaterial({ map: textTex('SCHOOL FAIR 🎉 JUMP-ROPE SHOW', { bg: '#ff5fa8', fg: '#fff', size: 58, w: 1024, h: 146 }) })); S.add(at(ban, 0, 8.2, -10.1));
  S.add(at(box(17, 6, .3, '#5a8fe0', .02), 0, 5.2, -10.45));
  // string lights / flags
  for (let i = 0; i < 26; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.35, .7, 3), mat(['#ff5a5a', '#ffd23b', '#5aa8ff', '#7dff8a'][i % 4])); f.rotation.x = Math.PI; f.position.set(-25 + i * 2, 8.6 - Math.sin(i / 25 * Math.PI) * 1.2, 4); S.add(f); }
  // booths
  const booth = (x, z, ry, col, label) => { const g = new THREE.Group(); g.add(at(box(5, 2.2, 2.4, '#ffffff', .05), 0, 1.1, 0)); for (let i = 0; i < 5; i++) g.add(at(box(1, .25, 3.0, i % 2 ? col : '#ffffff', .02), -2 + i, 5.0, .3)); for (const sx of [-2.4, 2.4]) g.add(at(box(.2, 4.0, .2, '#999', .02), sx, 3.0, 1.1)); const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.0), new THREE.MeshStandardMaterial({ map: textTex(label, { bg: col, fg: '#fff', size: 56, w: 512, h: 116 }) })); sg.position.set(0, 4.2, 1.25); g.add(sg); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g); return g; };
  booth(-16, -2, .5, '#ff5a5a', 'GAMES 🎯'); booth(-17, 7, 1.1, '#5aa8ff', 'RING TOSS'); const cc = booth(16, -2, -.5, '#ff7eb6', 'COTTON CANDY'); booth(17, 7, -1.1, '#2fb36b', 'LEMONADE');
  for (let i = 0; i < 4; i++) { const cm = mxMakeCotton(); cm.position.set(15.0 + i * .7, 2.2, -1.2); cm.scale.setScalar(.6); S.add(cm); }
  // balloons
  for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.5, 12, 10), mat(['#ff5a5a', '#ffd23b', '#5aa8ff', '#ff7eb6', '#7dff8a', '#b07aff', '#ff9f43'][i])); b.scale.y = 1.2; b.position.set(-9.5 + Math.sin(i) * .6, 8 + (i % 3) * .8, -9 + Math.cos(i * 1.7) * .6); S.add(b); S.add(at(box(.03, 6, .03, '#eee', 0), -9.5 + Math.sin(i) * .6, 5, -9 + Math.cos(i * 1.7) * .6)); }
  for (const [x, z, s] of [[-26, -14, 1.4], [-20, -18, 1.2], [22, -16, 1.4], [28, -10, 1.2], [-30, 4, 1.3], [30, 6, 1.3], [-12, -20, 1.1], [12, -20, 1.2]]) tree(S, x, z, s);
  const CR = 'ABCDEFGHIJKLMNOP'.split('').map(c => 'cr' + c); maxChars(set, [...MAX_ALL, ...CR]); maxItems(set);
  item(set, 'rope', mxMakeRope(7.2, 3.0), [0, 0, 0]);
  const C = set.chars; const plan = [['crA', -6, 3.2], ['crB', -3.6, 4.0], ['crC', -1.2, 3.4], ['crD', 3.8, 3.6], ['crE', 6.4, 3.0], ['crF', -7.6, 6.4], ['crG', -4.8, 7.2], ['crH', -2.0, 6.8], ['crI', 2.0, 7.0], ['crJ', 4.8, 6.6], ['crK', 7.8, 6.2], ['crL', -10, 4.6], ['crM', 10, 4.6], ['crN', -6, 10], ['crO', 0, 10.5], ['crP', 6, 10]];
  for (const [n, x, z] of plan) Object.assign(C[n].home, { x, z, ry: face0(x, z, 0, -6), y: 0, crowd: true, pose: 'idle' });
  return set; }
function face0(x, z, tx, tz) { return Math.atan2(tx - x, tz - z); }
// ---------- bus ----------
export function maxBus() { const set = buildBus(); offAll(set); const CR = 'ABCDEFGH'.split('').map(c => 'cr' + c); maxChars(set, [...MAX_ALL, ...CR]); maxItems(set);
  const C = set.chars; const seat = (n, x, z) => Object.assign(C[n].home, { x, z: z - .1, ry: Math.PI, y: 1.75 - .625 * C[n].o.scale, crowd: true, pose: 'sit' });
  for (const [n, x, z] of [['crA', -4.2, -9], ['crB', 2.2, -9], ['crC', -2.2, -5.5], ['crD', 4.2, -5.5], ['crE', -4.2, -2], ['crF', 2.2, -2], ['crG', 4.2, 1.5], ['crH', -2.2, 1.5]]) seat(n, x, z);
  return set; }
// ---------- Mia's kitchen ----------
export function maxKitchen() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#fff4e0');
  lights(S, { sunPos: [-6, 16, 10], sunI: 1.8, hemi: 1.6, shadowSize: 18 });
  const ft = tileTex('#f6f0e2', '#d9e6f2', 2); ft.repeat.set(9, 7); S.add(at(plane(20, 16, texMat(ft)), 0, 0, 1));
  S.add(at(box(20, 9, .4, '#ffe8b8', 0), 0, 4.5, -6.2)); S.add(at(box(.4, 9, 16, '#ffd9a8', 0), -9.6, 4.5, 1)); S.add(at(box(.4, 9, 16, '#ffd9a8', 0), 9.6, 4.5, 1));
  // counter + cabinets along back wall
  S.add(at(box(11, 2.4, 2.2, '#ffffff', .05), -3.5, 1.2, -5)); S.add(at(box(11.2, .25, 2.4, '#8a96a3', .03), -3.5, 2.5, -5));
  for (let i = 0; i < 5; i++) S.add(at(box(1.9, 1.9, .05, '#f1f1f1', .03), -7.6 + i * 2.05, 1.15, -3.88));
  S.add(at(box(11, 2.0, 1.2, '#ffffff', .05), -3.5, 6.6, -5.5));
  S.add(at(box(2.4, .2, 1.8, '#333', .03), -2, 2.68, -5)); for (const [x, z] of [[-2.5, -5.4], [-1.5, -5.4], [-2.5, -4.6], [-1.5, -4.6]]) S.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .04, 16), mat('#555')), x, 2.8, z));
  const pan = new THREE.Mesh(new THREE.CylinderGeometry(.55, .45, .2, 16), mat('#222')); pan.position.set(-1.5, 2.92, -4.6); S.add(pan); S.add(at(box(.9, .08, .14, '#222', .02), -.7, 2.95, -4.6));
  // window
  S.add(at(box(3.6, 2.8, .2, '#ffffff', .03), -5.6, 4.6, -5.98)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), new THREE.MeshBasicMaterial({ color: '#bfe9ff' })), -5.6, 4.6, -5.86));
  // fridge with drawings
  S.add(at(box(2.8, 6.2, 2.2, '#e9eef3', .1), 3.4, 3.1, -4.9)); S.add(at(box(2.82, .06, 2.22, '#b9c2cc', 0), 3.4, 4.3, -4.9)); S.add(at(box(.12, 1.2, .14, '#9aa5b1', .03), 2.3, 5.2, -3.75)); S.add(at(box(.12, 1.2, .14, '#9aa5b1', .03), 2.3, 3.4, -3.75));
  const drw = (x, y, c, r) => { const d = new THREE.Mesh(new THREE.PlaneGeometry(.8, .65), new THREE.MeshStandardMaterial({ map: canvasTex(96, 80, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = c; g.lineWidth = 6; g.beginPath(); g.arc(30, 40, 16, 0, 7); g.stroke(); g.fillStyle = c; g.fillRect(52, 20, 26, 40); g.fillStyle = '#ffd23b'; g.beginPath(); g.arc(80, 14, 9, 0, 7); g.fill(); }) })); d.position.set(x, y, -3.78); d.rotation.z = r; S.add(d); };
  drw(3.0, 5.4, '#ff5a5a', .1); drw(3.9, 5.1, '#3b8cff', -.12); drw(3.2, 3.7, '#2fb36b', -.06); drw(4.1, 3.3, '#ff7eb6', .14);
  // wall phone on left wall
  S.add(at(box(.25, 1.3, .7, '#ffd23b', .06), -9.35, 4.0, .4)); S.add(at(box(.1, .7, .45, '#333', .03), -9.2, 4.0, .4));
  item(set, 'handset', (() => { const g = new THREE.Group(); g.add(at(box(.18, 1.0, .22, '#ffd23b', .06), 0, 0, 0)); for (const y of [-.5, .5]) g.add(at(box(.24, .2, .3, '#ffd23b', .06), .04, y, 0)); return cast(g); })(), [-9.05, 4.0, .4], true);
  // table + chairs
  S.add(at(box(5, .25, 3, '#c98a4b', .05), 1.5, 2.4, 2.2)); for (const [a, b] of [[-.9, 3.4], [-.9, 1.0], [3.9, 3.4], [3.9, 1.0]]) S.add(at(box(.2, 2.3, .2, '#8a5a34', .02), a, 1.15, b));
  set.chairs = [[-1.9, 2.2], [4.9, 2.2], [1.5, 4.6]];
  for (const [x, z] of set.chairs) { S.add(at(box(1.4, .2, 1.4, '#e8743b', .04), x, 1.6, z)); for (const [a, b] of [[-.55, -.55], [.55, -.55], [-.55, .55], [.55, .55]]) S.add(at(box(.12, 1.5, .12, '#8a5a34', .02), x + a, .75, z + b)); }
  // doorway on right wall
  S.add(at(box(.5, 6, 3.4, '#fff3d6', 0), 9.45, 3, 3.5)); S.add(at(box(.6, .3, 3.8, '#ffffff', .03), 9.4, 6.1, 3.5));
  maxChars(set); maxItems(set);
  item(set, 'stool', (() => { const g = new THREE.Group(); g.add(at(box(1.4, .2, 1.4, '#e8743b', .04), 0, 1.6, 0)); for (const [x, z] of [[-.55, -.55], [.55, -.55], [-.55, .55], [.55, .55]]) g.add(at(box(.12, 1.5, .12, '#8a5a34', .02), x, .75, z)); return cast(g); })(), [0, 0, 0]);
  item(set, 'dplate', (() => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CylinderGeometry(.7, .6, .08, 20), mat('#ffffff'))); return cast(g); })(), [0, 0, 0]);
  return set; }
// ---------- kindergarten classroom ----------
function maxKinder(night) { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color(night ? '#141a38' : '#fff6dc');
  lights(S, { sunPos: [-6, 16, 10], sunI: night ? .32 : 1.7, hemi: night ? .5 : 1.6, shadowSize: 20, sky: night ? '#4a5aa8' : '#ffffff' });
  const ft = tileTex('#ffe9a8', '#bfe3ff', 2); ft.repeat.set(12, 9); S.add(at(plane(24, 18, texMat(ft)), 0, 0, 1));
  const WC = night ? '#6a6aa0' : '#ffd7a0';
  S.add(at(box(24, 10, .4, WC, 0), 0, 5, -7.2)); S.add(at(box(.4, 10, 18, WC, 0), -11.6, 5, 1)); S.add(at(box(.4, 10, 18, WC, 0), 11.6, 5, 1));
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(13, 1.5), new THREE.MeshStandardMaterial({ map: textTex('A B C 🍎 1 2 3 ⭐ MISS PENNY\'S CLASS', { bg: '#ff6fae', fg: '#fff', size: 52, w: 1024, h: 118 }) })); S.add(at(ban, -1, 8.2, -6.95));
  // kid paintings on back wall
  for (let i = 0; i < 7; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.0), new THREE.MeshStandardMaterial({ map: canvasTex(128, 100, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); const c = ['#ff5a5a', '#3b8cff', '#2fb36b', '#ffb627', '#b06cff', '#29c4c9', '#ff7eb6'][i]; g.fillStyle = c; g.beginPath(); g.arc(40 + i * 5, 50, 22, 0, 7); g.fill(); g.fillStyle = '#ffd23b'; g.beginPath(); g.arc(100, 20, 12, 0, 7); g.fill(); g.fillStyle = '#5fbf4f'; g.fillRect(0, 82, w, 18); }) })); p.position.set(-8.5 + i * 2.1, 5.9 + (i % 2) * .3, -6.98); p.rotation.z = (i % 3 - 1) * .06; S.add(p); }
  // cubbies
  for (let i = 0; i < 6; i++) { S.add(at(box(1.5, 2.2, 1.0, ['#ff8a8a', '#8ac8ff', '#9be27a', '#ffd36b', '#d2a6ff', '#7fe0e0'][i], .04), -9.6 + i * 1.6, 1.1, -6.5)); S.add(at(box(1.1, 1.4, .1, '#5a4030', .02), -9.6 + i * 1.6, 1.2, -5.98)); }
  // window right wall
  S.add(at(box(.2, 3.2, 4.4, '#ffffff', .03), 11.38, 5, -1.5)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(4.0, 2.8), new THREE.MeshBasicMaterial({ color: night ? '#1c2860' : '#bfe9ff' })), 11.26, 5, -1.5, -Math.PI / 2));
  // door left wall
  S.add(at(box(.3, 6, 3.0, '#ff9f43', .04), -11.4, 3, 5.5)); S.add(at(box(.2, .3, .3, '#ffd23b', .03), -11.2, 3, 4.4));
  // kids table + tiny chairs (seat top .9)
  S.add(at(box(7.4, .22, 3.4, '#7cc7ff', .06), 0, 1.5, 0)); for (const [a, b] of [[-3.4, -1.4], [3.4, -1.4], [-3.4, 1.4], [3.4, 1.4]]) S.add(at(box(.2, 1.4, .2, '#3b8cff', .02), a, .7, b));
  set.kseats = [[-2.2, -2.4, 0], [0, -2.4, 0], [2.2, -2.4, 0], [-2.2, 2.4, Math.PI], [0, 2.4, Math.PI], [2.2, 2.4, Math.PI], [-4.6, 0, Math.PI / 2]];
  const chair = (x, z, ry, col) => { const g = new THREE.Group(); g.add(at(box(1.1, .16, 1.1, col, .04), 0, .82, 0)); g.add(at(box(1.1, 1.1, .14, col, .04), 0, 1.4, -.5)); for (const [a, b] of [[-.45, -.45], [.45, -.45], [-.45, .45], [.45, .45]]) g.add(at(box(.1, .8, .1, '#666', .01), a, .4, b)); g.position.set(x, 0, z); g.rotation.y = ry; S.add(cast(g)); };
  set.kseats.forEach(([x, z, ry], i) => chair(x, z, ry, ['#ff5a5a', '#ffb627', '#2fb36b', '#b06cff', '#29c4c9', '#ff7eb6', '#3b8cff'][i]));
  for (const [x, z, c] of [[-1.2, -.4, '#3b8cff'], [-.6, .3, '#ff5a5a'], [.6, -.2, '#ffd23b'], [1.3, .4, '#2fb36b']]) { const cup = new THREE.Mesh(new THREE.CylinderGeometry(.22, .18, .35, 12), mat('#ffffff')); cup.position.set(x, 1.79, z); S.add(cup); const pt = new THREE.Mesh(new THREE.CylinderGeometry(.19, .19, .05, 12), mat(c)); pt.position.set(x, 1.93, z); S.add(pt); }
  for (const [x, z] of [[-2.2, -.9], [2.2, .9], [-2.2, .9], [0, .9], [2.2, -.9]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .9), new THREE.MeshStandardMaterial({ map: mxPaintTex() })); p.rotation.x = -Math.PI / 2; p.position.set(x, 1.62, z); S.add(p); }
  // teacher desk + timeout corner
  S.add(at(box(3.4, 2.4, 1.8, '#c98a4b', .05), 6, 1.2, -5.2)); S.add(at(new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 10), mat('#e63946')), 5.2, 2.7, -5.2));
  S.add(at(box(1.1, .16, 1.1, '#9aa5b1', .04), 9.6, .82, -5.0)); S.add(at(box(1.1, 1.2, .14, '#9aa5b1', .04), 9.6, 1.45, -5.55)); for (const [a, b] of [[-.45, -.45], [.45, -.45], [-.45, .45], [.45, .45]]) S.add(at(box(.1, .8, .1, '#555', .01), 9.6 + a, .4, -5.0 + b));
  const to = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .9), new THREE.MeshStandardMaterial({ map: textTex('TIME OUT ⏰', { bg: '#e63946', fg: '#fff', size: 60, w: 512, h: 160 }) })); S.add(at(to, 9.6, 4.6, -6.95));
  // nap mats (left side), visible always
  set.mats = [[-9.2, -3.4], [-6.8, -3.4], [-9.2, 1.0], [-6.8, 1.0], [-9.2, 5.2], [-6.8, 5.2]];
  set.mats.forEach(([x, z], i) => S.add(at(box(1.7, .12, 3.8, ['#ff9ec7', '#9fd3ff', '#b6f09a', '#ffe08a', '#d8b8ff', '#ffc09a'][i], .04), x, .06, z)));
  if (night) { const moon = new THREE.Mesh(new THREE.CircleGeometry(.5, 16), new THREE.MeshBasicMaterial({ color: '#fff7c0' })); moon.position.set(11.2, 5.6, -2.4); moon.rotation.y = -Math.PI / 2; S.add(moon); }
  const KIDS = ['lilyK', 'kdA', 'kdB', 'kdC', 'kdD', 'kdE', 'penny']; maxChars(set, [...MAX_ALL, ...KIDS]); maxItems(set);
  item(set, 'sandcastle', mxMakeSandcastle(), [0, 0, 0]);
  const C = set.chars; const sit = (n, x, z, ry) => Object.assign(C[n].home, { x, z: z + (ry ? -.35 : .35) * Math.cos(ry), ry, y: .9 - .625 * C[n].o.scale, crowd: true, pose: 'sit' });
  if (!night) { sit('kdA', -2.2, -2.4, 0); sit('kdC', -2.2, 2.4, Math.PI); sit('kdD', 0, 2.4, Math.PI); sit('kdB', 2.2, 2.4, Math.PI); Object.assign(C.kdE.home, { x: -4.95, z: 0, ry: Math.PI / 2, y: .9 - .625 * C.kdE.o.scale, crowd: true, pose: 'sit' }); }
  else { const lie = (n, i) => Object.assign(C[n].home, { x: set.mats[i][0], z: set.mats[i][1] + 1.5, ry: 0, y: .3, crowd: true, pose: 'sleep' }); lie('kdA', 0); lie('lilyK', 1); lie('kdC', 2); lie('kdD', 4); lie('kdE', 5); }
  return set; }
export function maxKinderD() { return maxKinder(false); }
export function maxKinderN() { return maxKinder(true); }
// ---------- playground ----------
export function maxPlay() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = skyTex('#5fb4ff', '#e2f3ff');
  lights(S, { sunPos: [-10, 20, 14], sunI: 2.1, hemi: 1.6, shadowSize: 30 });
  S.add(at(plane(120, 90, mat('#72c35d', { r: .95 })), 0, 0, 0));
  // school building
  S.add(at(box(40, 10, 4, '#e88a5a', .05), 0, 5, -20)); for (let i = 0; i < 8; i++) S.add(at(box(2.4, 2.2, .1, '#bfe9ff', .02), -15 + i * 4.3, 6, -17.95));
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(14, 1.8), new THREE.MeshStandardMaterial({ map: textTex('SUNNY DAYS KINDERGARTEN ☀️', { bg: '#ffd23b', fg: '#e63946', size: 56, w: 1024, h: 132 }) })); S.add(at(sg, 0, 8.8, -17.9));
  S.add(at(box(4, 5, .2, '#8a4b2a', .03), 0, 2.5, -17.95));
  // fence
  for (let i = 0; i < 30; i++) S.add(at(box(.2, 2.2, .2, '#ffffff', .02), -29 + i * 2, 1.1, 14)); S.add(at(box(60, .2, .15, '#ffffff', .02), 0, 1.8, 14)); S.add(at(box(60, .2, .15, '#ffffff', .02), 0, .9, 14));
  // big slide: platform top y 5.35 at x -7, ramp down to x 1.2 along +x (z = -2)
  const SZ = -2; S.add(at(box(2.6, .3, 2.6, '#ff5a5a', .05), -7.2, 5.2, SZ)); for (const [a, b] of [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]]) S.add(at(box(.22, 7.6, .22, '#ffd23b', .03), -7.2 + a, 3.8, SZ + b));
  S.add(at(box(2.7, .2, .2, '#ffd23b', .02), -7.2, 6.6, SZ - 1.2)); S.add(at(box(2.7, .2, .2, '#ffd23b', .02), -7.2, 6.6, SZ + 1.2)); S.add(at(box(.2, .2, 2.6, '#ffd23b', .02), -8.4, 6.6, SZ));
  for (let i = 0; i < 7; i++) S.add(at(box(.15, .15, 1.6, '#ffffff', .02), -8.9, .6 + i * .7, SZ)); for (const b of [-.8, .8]) S.add(at(box(.15, 5.4, .15, '#ffffff', .02), -8.9, 2.7, SZ + b));
  const x0 = -5.9, y0 = 5.35, x1 = 1.2, y1 = 1.0, L = Math.hypot(x1 - x0, y0 - y1), ang = Math.atan2(y0 - y1, x1 - x0);
  set.slide = { x0, y0, x1, y1, z: SZ, ang };
  const rp = new THREE.Group(); rp.add(at(box(L, .18, 1.8, '#2fb36b', .05), 0, 0, 0)); rp.add(at(box(L, .55, .14, '#249a59', .03), 0, .3, -.95)); rp.add(at(box(L, .55, .14, '#249a59', .03), 0, .3, .95)); rp.position.set((x0 + x1) / 2, (y0 + y1) / 2, SZ); rp.rotation.z = -ang; S.add(cast(rp));
  S.add(at(box(1.2, .18, 1.8, '#2fb36b', .05), x1 + .5, y1 - .05, SZ)); S.add(at(box(.18, 1.0, .18, '#ffd23b', .02), x1 + 1, .5, SZ - .8)); S.add(at(box(.18, 1.0, .18, '#ffd23b', .02), x1 + 1, .5, SZ + .8));
  // sandbox centered (6.2, -2): frame 5x5, sand top y .35
  set.sand = [6.2, -2]; S.add(at(box(5.4, .5, 5.4, '#b07a48', .05), 6.2, .25, -2)); S.add(at(box(5.0, .52, 5.0, '#f0d79a', .02), 6.2, .1, -2));
  for (const [x, z, c] of [[4.6, -.6, '#e63946'], [7.6, -3.4, '#3b8cff']]) { const bk = new THREE.Mesh(new THREE.CylinderGeometry(.3, .22, .45, 10), mat(c)); bk.position.set(x, .6, z); S.add(bk); }
  // swings in back
  S.add(at(box(9, .3, .3, '#e63946', .03), -1, 6, -10)); for (const x of [-5.4, 3.4]) { S.add(at(box(.3, 6, .3, '#e63946', .03), x, 3, -10.8)); S.add(at(box(.3, 6, .3, '#e63946', .03), x, 3, -9.2)); }
  for (const x of [-3, 1]) { S.add(at(box(.05, 4, .05, '#555', 0), x - .5, 4, -10)); S.add(at(box(.05, 4, .05, '#555', 0), x + .5, 4, -10)); S.add(at(box(1.3, .15, .6, '#333', .03), x, 2, -10)); }
  // benches + gate for pickup
  for (const [x, z] of [[12, 6], [12, 1]]) { S.add(at(box(1.2, .2, 3.4, '#8a5a34', .03), x, 1.5, z)); S.add(at(box(.2, 1.4, 3.4, '#8a5a34', .03), x + .6, 2.2, z)); }
  for (const [x, z, s] of [[-24, -10, 1.4], [-18, 6, 1.2], [22, -10, 1.4], [26, 4, 1.2], [-28, 10, 1.3], [18, 12, 1.1]]) tree(S, x, z, s);
  const KIDS = ['lilyK', 'kdA', 'kdB', 'kdC', 'kdD', 'kdE', 'penny']; const CR = 'ABCDEFGH'.split('').map(c => 'cr' + c); maxChars(set, [...MAX_ALL, ...KIDS, ...CR]); maxItems(set);
  item(set, 'sandcastle', mxMakeSandcastle(), [7.2, .35, -1.4]);
  const C = set.chars; for (const [n, x, z, p] of [['kdA', -1, -9.2, 'idle'], ['kdB', -2, -6.4, 'run'], ['kdC', 2.6, -7.6, 'wave'], ['kdD', -4.6, -4.6, 'idle'], ['kdE', 3, -7, 'run']]) Object.assign(C[n].home, { x, z, ry: face0(x, z, 0, 8), y: 0, crowd: true, pose: p });
  return set; }

// =====================================================================
// ============================= PHONE SWAP ============================
// =====================================================================
Object.assign(CAST, {
  bryceT: { skin: '#f4cfa6', shirt: '#d42f3a', sleeve: '#d42f3a', shirtTrim: '#ffd34d', pants: '#1e2433', hair: '#f2cf63', hairStyle: 'spiky', shoes: '#ffd34d', chain: true, seed: 3, scale: 1.16 },
  granny: { skin: '#f0cfb2', shirt: '#9b6cff', shirtTrim: '#ffffff', pants: '#5a4a6a', hair: '#d8d8d8', hairStyle: 'bun', glasses: true, shoes: '#5a3a2a', seed: 97, scale: 1.0 },
  momS: { skin: '#f1cfae', shirt: '#2aa198', pants: '#3a3f5c', hair: '#5a3418', hairStyle: 'bun', shoes: '#333', seed: 27, scale: 1.08 },
  narW: { skin: '#f3c99b', shirt: '#f4f4f4', shirtTrim: '#2f7fff', pants: '#2c3446', hair: HAIRB, hairStyle: 'spiky', shoes: '#2f7fff', seed: 90, scale: .95 },
});
export const SW_ALL = ['narR', 'narP', 'miaH', 'miaR', 'bryceT', 'zoe', 'lily', 'ava', 'teacher', 'clerk', 'momS', 'granny', 'guyA', 'guyB', 'guyC', 'jake', 'ben', 'kia', 'noah', 'max', 'kiara'];
function swChars(set, names = SW_ALL) { set.items = set.items || {}; const have = names.filter(n => !set.chars[n]); addChars(set, have); for (const n of names) Object.assign(set.chars[n].home, { x: -80, z: 0, ry: 0, y: 0 }); }
function phoneTex(kind) { return canvasTex(96, 170, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); if (kind === 'rain') { gr.addColorStop(0, '#7d8fa6'); gr.addColorStop(1, '#5f6870'); } else { gr.addColorStop(0, '#5aa8ff'); gr.addColorStop(1, '#2f3f8f'); } g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (kind === 'rain') { g.fillStyle = 'rgba(120,150,180,.9)'; g.beginPath(); g.ellipse(48, 130, 36, 10, 0, 0, 7); g.fill(); g.fillStyle = '#f4f4f4'; g.fillRect(38, 108, 20, 18); g.fillStyle = HAIRB; g.fillRect(40, 94, 16, 14); }
  g.fillStyle = '#fff'; g.font = '22px LG'; g.textAlign = 'center'; g.fillText('7:52', 48, 34); }); }
export function makePhoneY(kind = 'plain', glow = true) { const g = new THREE.Group(); g.add(at(box(.5, .86, .1, '#ffd23b', .06), 0, 0, 0)); const s = new THREE.Mesh(new THREE.PlaneGeometry(.4, .72), new THREE.MeshBasicMaterial({ map: phoneTex(kind) })); s.position.z = .056; g.add(s); return cast(g); }
function makeWBalloon(c) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(.32, 14, 10), new THREE.MeshStandardMaterial({ color: c, roughness: .15, transparent: true, opacity: .9 })); b.scale.y = 1.15; g.add(b); g.add(at(box(.08, .1, .08, c, .02), 0, .38, 0)); return cast(g); }
function makeYearbook(open = false) { const g = new THREE.Group(); if (!open) { g.add(at(box(1.2, .2, 1.5, '#1f3f8f', .04), 0, 0, 0)); const t = new THREE.Mesh(new THREE.PlaneGeometry(1.0, .5), new THREE.MeshBasicMaterial({ map: textTex('YEARBOOK', { bg: '#1f3f8f', fg: '#ffd23b', size: 54, w: 320, h: 128 }) })); t.rotation.x = -Math.PI / 2; t.position.y = .11; g.add(t); }
  else { g.add(at(box(2.4, .1, 1.5, '#1f3f8f', .03), 0, 0, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.42), new THREE.MeshStandardMaterial({ map: canvasTex(512, 320, (q, w, h) => { q.fillStyle = '#fbf6e8'; q.fillRect(0, 0, w, h); q.strokeStyle = '#ccc'; q.beginPath(); q.moveTo(256, 0); q.lineTo(256, h); q.stroke(); q.font = '22px LG'; q.fillStyle = '#e23b3b'; q.fillText('HAGS!! - Bryce', 20, 50); q.fillStyle = '#2f7f3f'; q.fillText('stay cool!! - Jake', 30, 120); q.fillStyle = '#3b6fd6'; q.fillText('see ya - Zoe', 60, 200); q.fillStyle = '#8a3bd6'; q.font = '40px LG'; q.fillText('Answer A.', 310, 170); q.font = '34px LG'; q.fillText('- M', 400, 230); }) })); p.rotation.x = -Math.PI / 2; p.position.y = .06; g.add(p); }
  return cast(g); }
function makeListBook() { const g = new THREE.Group(); g.add(at(box(.9, 1.2, .08, '#ff8fc8', .03), 0, 0, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.1), new THREE.MeshBasicMaterial({ map: canvasTex(160, 220, (q, w, h) => { q.fillStyle = '#fffdf3'; q.fillRect(0, 0, w, h); q.fillStyle = '#d2343b'; q.font = '22px LG'; q.textAlign = 'center'; q.fillText('FIND', 80, 34); q.fillText('SUNSHINE', 80, 60); q.fillStyle = '#2a3a8a'; q.font = '18px LG'; q.textAlign = 'left'; ['1.', '2.', '3.', '4.'].forEach((s, i) => q.fillText(s, 14, 100 + i * 30)); }) })); p.position.z = .045; g.add(p); return cast(g); }
function makePuddingTray() { const g = new THREE.Group(); g.add(at(box(1.6, .1, 1.1, '#e8743b', .03), 0, 0, 0)); for (const [x, z] of [[-.4, -.2], [.35, .15], [0, -.25]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.26, .2, .3, 14), mat('#ffffff')); c.position.set(x, .2, z); g.add(c); const p = new THREE.Mesh(new THREE.SphereGeometry(.25, 12, 8, 0, 7, 0, 1.4), mat('#5a3218', { r: .3 })); p.position.set(x, .3, z); g.add(p); } return cast(g); }
function makeSplat(c = '#5a3218') { const g = new THREE.Group(); for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.18 + (i % 3) * .06, 8, 6), mat(c, { r: .3 })); s.position.set(Math.sin(i * 2.3) * .35, Math.cos(i * 1.7) * .3, 0); s.scale.z = .4; g.add(s); } return g; }
function makeSketch() { const g = new THREE.Group(); g.add(at(box(2.4, .08, 1.6, '#3a3a3a', .02), 0, 0, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.5), new THREE.MeshStandardMaterial({ map: canvasTex(512, 330, (q, w, h) => { q.fillStyle = '#fbfaf3'; q.fillRect(0, 0, w, h); q.strokeStyle = '#ddd'; q.beginPath(); q.moveTo(256, 0); q.lineTo(256, h); q.stroke();
  for (const ox of [0, 256]) { q.strokeStyle = 'rgba(80,100,140,.5)'; q.lineWidth = 2; for (let i = 0; i < 22; i++) { const x = ox + 10 + (i * 37) % 236, y = 10 + (i * 53) % 200; q.beginPath(); q.moveTo(x, y); q.lineTo(x - 5, y + 20); q.stroke(); }
    q.fillStyle = 'rgba(90,120,170,.45)'; q.beginPath(); q.ellipse(ox + 128, 270, 95, 26, 0, 0, 7); q.fill(); q.fillStyle = '#e8e8e8'; q.strokeStyle = '#444'; q.lineWidth = 3; q.fillRect(ox + 103, 200, 50, 50); q.strokeRect(ox + 103, 200, 50, 50); q.fillStyle = HAIRB; q.fillRect(ox + 108, 160, 40, 40); q.strokeRect(ox + 108, 160, 40, 40); q.beginPath(); q.moveTo(ox + 108, 162); q.lineTo(ox + 112, 146); q.lineTo(ox + 122, 160); q.lineTo(ox + 132, 146); q.lineTo(ox + 140, 160); q.lineTo(ox + 148, 146); q.lineTo(ox + 148, 162); q.fill(); q.stroke(); }
  }) })); p.rotation.x = -Math.PI / 2; p.position.y = .05; g.add(p); return cast(g); }
function makePinkCase() { const g = new THREE.Group(); g.add(at(box(.5, .86, .08, '#ff8fc8', .06), 0, 0, 0)); for (const [x, y] of [[-.12, .25], [.1, .05], [-.05, -.2], [.14, -.3], [.12, .3]]) { const s = new THREE.Mesh(new THREE.CircleGeometry(.05, 5), new THREE.MeshBasicMaterial({ color: '#fff6a8' })); s.position.set(x, y, .045); g.add(s); } g.add(at(box(.5, .08, .02, '#f4f4f4', .01), 0, .43, .05)); return cast(g); }
function makeReceipt() { const m = new THREE.Mesh(new THREE.PlaneGeometry(.36, .7), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, map: canvasTex(90, 175, (q, w, h) => { q.fillStyle = '#fbfbf6'; q.fillRect(0, 0, w, h); q.fillStyle = '#333'; q.font = '11px LG'; q.fillText('PHONE SHOP', 10, 18); q.fillText('1x YELLOW CASE', 6, 60); q.fillText('$12.99', 24, 80); q.fillText('TUESDAY', 20, 120); q.fillStyle = '#ffd23b'; q.fillRect(30, 135, 30, 25); }) })); const g = new THREE.Group(); g.add(m); return g; }
function makeHandset() { const g = new THREE.Group(); g.add(at(box(.24, .9, .24, '#e9e4d8', .08), 0, 0, 0)); g.add(at(box(.3, .3, .3, '#e9e4d8', .1), 0, .45, .08)); g.add(at(box(.3, .3, .3, '#e9e4d8', .1), 0, -.45, .08)); return cast(g); }
function makeEarbud() { const g = new THREE.Group(); g.add(at(box(.12, .16, .12, '#ffffff', .05), 0, 0, 0)); g.add(at(box(.04, .8, .04, '#ffffff', .01), 0, -.45, 0)); return g; }
function makeNoteL() { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.PlaneGeometry(.8, .6), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, map: canvasTex(200, 150, (q, w, h) => { q.fillStyle = '#fff0f6'; q.fillRect(0, 0, w, h); q.fillStyle = '#e2408a'; q.font = '40px LG'; q.textAlign = 'center'; q.fillText('Is it me?', 100, 86); q.font = '26px LG'; q.fillText('♥ L', 150, 130); }) })); p.rotation.x = -Math.PI / 2; g.add(p); return g; }
function swItems(set) {
  item(set, 'phF', makePhoneY('plain'), [0, 0, 0]); item(set, 'phM', makePhoneY('rain'), [0, 0, 0]); item(set, 'phF2', makePhoneY('plain'), [0, 0, 0]); item(set, 'phM2', makePhoneY('rain'), [0, 0, 0]);
  item(set, 'umb', makeUmbrella('#ffd23b'), [0, 0, 0]); item(set, 'pencil', makePencil(), [0, 0, 0]); item(set, 'books', makeBooks(), [0, 0, 0]);
  item(set, 'yb', makeYearbook(false), [0, 0, 0]); item(set, 'ybO', makeYearbook(true), [0, 0, 0]); item(set, 'list', makeListBook(), [0, 0, 0]);
  item(set, 'tray', makePuddingTray(), [0, 0, 0]); item(set, 'splat', makeSplat(), [0, 0, 0]); item(set, 'sketch', makeSketch(), [0, 0, 0]);
  item(set, 'pcase', makePinkCase(), [0, 0, 0]); item(set, 'receipt', makeReceipt(), [0, 0, 0]); item(set, 'handset', makeHandset(), [0, 0, 0]);
  item(set, 'bud', makeEarbud(), [0, 0, 0]); item(set, 'bud2', makeEarbud(), [0, 0, 0]); item(set, 'noteL', makeNoteL(), [0, 0, 0]); item(set, 'bottle', makeBottle ? makeBottle() : box(.3, .8, .3, '#5ab0ff', .05), [0, 0, 0]);
  ['#ff4d6d', '#3b8cff', '#ffd23b', '#5ed38a', '#9b6cff', '#ff8a1f', '#ff4d6d', '#3b8cff'].forEach((c, i) => item(set, 'wb' + i, makeWBalloon(c), [0, 0, 0]));
  item(set, 'paperD', (() => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.2), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, map: canvasTex(150, 200, (q, w, h) => { q.fillStyle = '#ffffff'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffd23b'; q.beginPath(); q.arc(75, 70, 34, 0, 7); q.fill(); q.strokeStyle = '#ff9f1c'; q.lineWidth = 4; for (let i = 0; i < 10; i++) { const a = i * .628; q.beginPath(); q.moveTo(75 + Math.cos(a) * 42, 70 + Math.sin(a) * 42); q.lineTo(75 + Math.cos(a) * 58, 70 + Math.sin(a) * 58); q.stroke(); } q.fillStyle = '#7cc76b'; q.fillRect(0, 160, w, 40); }) })); g.add(m); return g; })(), [0, 0, 0]);
  item(set, 'bpL', (() => { const g = new THREE.Group(); g.add(at(box(1.1, 1.3, .7, '#ff79b0', .18), 0, .65, 0)); g.add(at(box(.8, .45, .12, '#e2408a', .06), 0, .5, .38)); g.add(at(box(.7, .12, .5, '#c8306e', .04), 0, 1.35, 0)); return cast(g); })(), [0, 0, 0]);
  item(set, 'sunH', (() => { const g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ color: '#8a3bd6' }); const c = new THREE.Mesh(new THREE.RingGeometry(.07, .12, 16), m); g.add(c); for (let i = 0; i < 8; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(.03, .09), m); const a = i / 8 * Math.PI * 2; r.position.set(Math.cos(a) * .19, Math.sin(a) * .19, 0); r.rotation.z = a + Math.PI / 2; g.add(r); } return g; })(), [0, 0, 0]);
  item(set, 'pen', (() => { const g = new THREE.Group(); g.add(at(box(.08, .6, .08, '#8a3bd6', .02), 0, 0, 0)); return g; })(), [0, 0, 0]);
}
function lastDayBanner(S, x, y, z, w = 7) { const b = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.4), new THREE.MeshStandardMaterial({ map: textTex('LAST DAY OF SCHOOL!', { bg: '#ff4d6d', fg: '#fff', size: 62, w: 760, h: 128 }) })); S.add(at(b, x, y, z)); }
export function swHall() { const set = buildHall(); offAll(set); swChars(set); swItems(set); const S = set.scene; set.items.poster.userData.def = false;
  lastDayBanner(S, -3, 7.4, -5.2);
  const gs = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .7), new THREE.MeshStandardMaterial({ map: textTex('GIRLS 🚺', { bg: '#ff5fa8', fg: '#fff', size: 60, w: 352, h: 112 }) })); S.add(at(gs, -12.5, 6.3, -4.0));
  item(set, 'ldoor', makeLockerDoor(), [-.3, 0, -4.06], true);
  for (const [x, c] of [[-20.5, '#ff4d6d'], [16.5, '#3b8cff'], [-7.5, '#ffd23b']]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.0), new THREE.MeshStandardMaterial({ map: textTex('HAGS!', { bg: c, fg: '#fff', size: 50, w: 200, h: 140 }) })); S.add(at(p, x, 4.2, -4.08)); }
  return set; }
export function swClass() { const set = buildClass(); offAll(set); swChars(set); swItems(set); set.boards.def = set.board.material.map = boardTex(['LAST DAY!! 🎉', 'Sign yearbooks ✍']); set.items.pile.userData.def = false; set.items.stack.userData.def = false; return set; }
export function swCafe() { const set = buildCafe(); offAll(set); swChars(set); swItems(set); for (const t of Object.values(set.trays)) t.visible = false; set.trays = {}; for (const n of ['bag', 'bread', 'can']) set.items[n].userData.def = false; return set; }
export function swBath() { const set = buildBath(); offAll(set); swChars(set, ['narP', 'narW']); set.items = set.items || {}; return set; }
export function swGym() { const set = mafGym(); offAll(set); swChars(set); swItems(set); return set; }
export function swLiving() { const set = roomLiving(); offAll(set); swChars(set); swItems(set); return set; }
export function swDark() { const set = maxDark(); offAll(set); swChars(set); swItems(set); return set; }
// schoolyard: 'rain' (flashback), 'day' (water balloon war)
function swYard(mode) { const rain = mode === 'rain'; const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color(rain ? '#8796a8' : '#9fd3ff');
  lights(S, { sunPos: [-8, 18, 14], sunI: rain ? .9 : 2.1, hemi: rain ? 1.1 : 1.6, sky: rain ? '#c0cad6' : '#dfefff', ground: rain ? '#5a6068' : '#8aa070', shadowSize: 26 });
  if (rain) S.fog = new THREE.Fog('#8796a8', 30, 70);
  S.add(at(plane(80, 50, mat(rain ? '#5f676f' : '#9aa1a8', { r: rain ? .35 : .9 })), 0, 0, 0));
  for (const s of [-1, 1]) S.add(at(plane(20, 50, mat(rain ? '#3f6a3a' : '#6fbf5a', { r: .95 })), s * 32, .01, 0));
  // school building
  S.add(at(box(46, 12, 4, rain ? '#9a7f6a' : '#d9875a', .05), 0, 6, -16)); S.add(at(box(47, .8, 4.6, rain ? '#7a6a5e' : '#b8643c', .05), 0, 12.2, -16));
  for (let x = -20; x <= 20; x += 5) { if (Math.abs(x) < 3) continue; for (const y of [3.6, 8.4]) { S.add(at(box(3, 2.4, .2, '#ffffff', .03), x, y, -13.95)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.0), new THREE.MeshBasicMaterial({ color: rain ? '#a8b8c8' : '#bfe9ff' })), x, y, -13.83)); } }
  S.add(at(box(5, 6, .3, '#3a5f8f', .03), 0, 3, -13.9)); S.add(at(box(.15, 5.6, .1, '#ffd23b', .02), 0, 3, -13.7));
  const nm = new THREE.Mesh(new THREE.PlaneGeometry(12, 1.6), new THREE.MeshStandardMaterial({ map: textTex('MAPLE MIDDLE SCHOOL', { bg: '#1f3f8f', fg: '#fff', size: 70, w: 900, h: 120 }) })); S.add(at(nm, 0, 7.4, -13.85));
  if (!rain) lastDayBanner(S, 12, 11, -13.8, 9);
  // steps
  S.add(at(box(8, .5, 2, '#b8b0a4', .03), 0, .25, -13)); S.add(at(box(8, .25, 1.2, '#b8b0a4', .03), 0, .5, -13.4));
  // puddle
  const pd = new THREE.Mesh(new THREE.CircleGeometry(3.2, 32), new THREE.MeshStandardMaterial({ color: rain ? '#a9c2dc' : '#8fb6dc', roughness: .05, metalness: .2, transparent: true, opacity: .9 })); pd.rotation.x = -Math.PI / 2; pd.scale.set(1.3, .8, 1); pd.position.set(-2, .03, -3); S.add(pd); set.puddle = pd;
  // trees, fence, hoop
  for (const [x, z] of [[-22, -8], [22, -8], [-26, 6], [26, 4]]) { const tr = makeTree ? makeTree() : null; if (tr) { tr.position.set(x, 0, z); S.add(tr); } }
  for (let i = 0; i < 26; i++) S.add(at(box(.15, 2.2, .15, '#aab', .02), -32 + i * 2.6, 1.1, 16)); S.add(at(box(66, .12, .12, '#aab', .02), 0, 2.1, 16));
  S.add(at(box(.3, 7, .3, '#777', .02), 14, 3.5, -9)); S.add(at(box(2.4, 1.6, .15, '#ffffff', .03), 14, 7.2, -8.8)); { const r = new THREE.Mesh(new THREE.TorusGeometry(.55, .06, 6, 16), mat('#ff5a1f')); r.rotation.x = Math.PI / 2; r.position.set(14, 6.4, -8.1); S.add(r); }
  if (!rain) { S.add(at(box(2.2, 1.6, 1.4, '#3b8cff', .1), -10, .8, 6)); for (let i = 0; i < 6; i++) { const b = makeWBalloon(['#ff4d6d', '#ffd23b', '#5ed38a', '#9b6cff', '#ff8a1f', '#3b8cff'][i]); b.position.set(-10.6 + (i % 3) * .55, 1.9, 5.8 + Math.floor(i / 3) * .5); S.add(b); }
    for (let i = 0; i < 10; i++) { const w = new THREE.Mesh(new THREE.CircleGeometry(.6 + (i % 3) * .3, 12), new THREE.MeshStandardMaterial({ color: '#7f98b4', transparent: true, opacity: .55, roughness: .1 })); w.rotation.x = -Math.PI / 2; w.position.set(Math.sin(i * 2.7) * 12, .02, Math.cos(i * 1.9) * 7); S.add(w); } }
  swChars(set); swItems(set); return set; }
export const swYardR = () => swYard('rain'); export const swYardD = () => swYard('day');
// school office
export function swOffice() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#eef2f6');
  lights(S, { sunPos: [-6, 16, 12], sunI: 1.8, hemi: 1.6, shadowSize: 18 });
  S.add(at(plane(28, 20, texMat((() => { const t = tileTex('#e8e4dc', '#d8d2c6', 2); t.repeat.set(10, 8); return t; })())), 0, 0, 2));
  S.add(at(box(28, 10, .4, '#cfe0f0', 0), 0, 5, -6)); S.add(at(box(.4, 10, 20, '#dbe8f4', 0), -12, 5, 2));
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.2), new THREE.MeshStandardMaterial({ map: textTex('SCHOOL OFFICE', { bg: '#2b3a67', fg: '#fff', size: 70, w: 700, h: 140 }) })); S.add(at(sg, 0, 7.6, -5.75));
  // counter
  S.add(at(box(9, 2.6, 1.6, '#a8703f', .06), 0, 1.3, -1.4)); S.add(at(box(9.4, .2, 2.0, '#e9e4d8', .03), 0, 2.7, -1.4));
  // phone base on counter
  S.add(at(box(.9, .35, .7, '#e9e4d8', .08), 1.6, 2.98, -1.2)); S.add(at(box(.6, .05, .4, '#2b3a67', .02), 1.6, 3.17, -1.1));
  // clock, filing cabinet, plant, chairs, bell
  const ck = new THREE.Mesh(new THREE.CylinderGeometry(.8, .8, .12, 24), mat('#ffffff')); ck.rotation.x = Math.PI / 2; ck.position.set(-5, 6.2, -5.7); S.add(ck); S.add(at(box(.06, .6, .04, '#222', .01), -5, 6.4, -5.6)); S.add(at(box(.45, .06, .04, '#222', .01), -4.8, 6.2, -5.6));
  S.add(at(box(1.6, 4, 1.4, '#8a96a3', .05), 7, 2, -4.8)); for (let i = 0; i < 3; i++) S.add(at(box(1.2, .1, .05, '#555', .01), 7, 1 + i * 1.2, -4.08));
  for (const x of [-8, -6]) { S.add(at(box(1.5, .22, 1.3, '#3b8cff', .05), x, 1.55, 3)); S.add(at(box(1.5, 2.0, .2, '#3b8cff', .05), x, 2.5, 2.4)); }
  S.add(at(box(2.2, 1.6, .2, '#ffffff', .03), -2, 6, -5.75)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.3), new THREE.MeshStandardMaterial({ map: textTex('HAVE A GREAT SUMMER!', { bg: '#ffd23b', fg: '#d2343b', size: 30, w: 380, h: 260 }) })), -2, 6, -5.62));
  swChars(set); swItems(set); return set; }
// art room
export function swArt() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#fff6e8');
  lights(S, { sunPos: [-6, 16, 12], sunI: 1.9, hemi: 1.6, shadowSize: 18 });
  const ft = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e8dcc8'; g.fillRect(0, 0, w, h); const cs = ['#ff4d6d', '#3b8cff', '#ffd23b', '#5ed38a', '#9b6cff']; for (let i = 0; i < 40; i++) { g.fillStyle = cs[i % 5]; g.globalAlpha = .35; g.beginPath(); g.arc((i * 97) % w, (i * 61) % h, 4 + (i % 4) * 3, 0, 7); g.fill(); } }); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(8, 6);
  S.add(at(plane(28, 20, new THREE.MeshStandardMaterial({ map: ft, roughness: .85 })), 0, 0, 2));
  S.add(at(box(28, 10, .4, '#bfe8d8', 0), 0, 5, -6)); S.add(at(box(.4, 10, 20, '#ffd9b0', 0), -12, 5, 2));
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.2), new THREE.MeshStandardMaterial({ map: textTex('ART ROOM 🎨', { bg: '#9b6cff', fg: '#fff', size: 70, w: 560, h: 140 }) })); S.add(at(sg, 0, 8, -5.75));
  // paintings
  [[-8, '#ff8a1f'], [-4.5, '#3b8cff'], [4.5, '#5ed38a'], [8, '#ff4d6d']].forEach(([x, c], i) => { S.add(at(box(2.6, 2.0, .15, '#7a5a3a', .02), x, 5.2, -5.75)); const p = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.7), new THREE.MeshStandardMaterial({ map: canvasTex(128, 96, (q, w, h) => { q.fillStyle = '#fff8e8'; q.fillRect(0, 0, w, h); q.fillStyle = c; q.beginPath(); q.arc(40 + i * 10, 50, 26, 0, 7); q.fill(); q.fillStyle = '#7cc76b'; q.fillRect(0, 70, w, 26); }) })); S.add(at(p, x, 5.2, -5.65)); });
  // big art table
  S.add(at(box(8, .25, 3.4, '#f4f4f4', .05), 0, 2.4, 0)); for (const [x, z] of [[-3.7, -1.4], [3.7, -1.4], [-3.7, 1.4], [3.7, 1.4]]) S.add(at(box(.2, 2.3, .2, '#888', .02), x, 1.15, z));
  for (const x of [-2.4, 0, 2.4]) for (const s of [-1, 1]) { S.add(at(box(1.2, .2, 1.1, '#ff8a1f', .05), x, 1.55, s * 2.3)); for (const [a, b] of [[-.45, -.4], [.45, -.4], [-.45, .4], [.45, .4]]) S.add(at(box(.1, 1.5, .1, '#777', .02), x + a, .75, s * 2.3 + b)); }
  // paint cups & brushes on table
  [['#ff4d6d', -3], ['#3b8cff', -2.6], ['#ffd23b', 3], ['#5ed38a', 3.4]].forEach(([c, x]) => { const cp = new THREE.Mesh(new THREE.CylinderGeometry(.18, .15, .35, 10), mat(c)); cp.position.set(x, 2.7, -.9); S.add(cp); });
  // easels
  for (const [x, z, r] of [[-8, -1.5, .4], [8, -1.8, -.4]]) { const e = new THREE.Group(); e.add(at(box(.12, 5, .12, '#a8703f', .02), -.8, 2.5, 0)); e.add(at(box(.12, 5, .12, '#a8703f', .02), .8, 2.5, 0)); e.add(at(box(2.2, 1.8, .1, '#fffdf3', .02), 0, 3.6, .1)); e.add(at(box(1.2, .9, .02, '#ff8fc8', .01), 0, 3.7, .16)); e.position.set(x, 0, z); e.rotation.y = r; S.add(e); }
  // sink + shelves
  S.add(at(box(3, 2.6, 1.4, '#c9ced6', .05), -9.5, 1.3, -5)); S.add(at(box(5, .2, 1, '#a8703f', .02), 7.5, 3.4, -5.4)); S.add(at(box(5, .2, 1, '#a8703f', .02), 7.5, 4.8, -5.4));
  for (let i = 0; i < 8; i++) S.add(at(box(.4, .7, .4, ['#ff4d6d', '#3b8cff', '#ffd23b', '#5ed38a'][i % 4], .05), 5.6 + i * .5, 3.85 + (i % 2) * 1.4, -5.4));
  swChars(set); swItems(set); return set; }
export function swBedN() { const set = roomBedN(); offAll(set); swChars(set); swItems(set); if (set.items.jar) set.items.jar.userData.def = false; return set; }

// =====================================================================
// DESERTED ISLAND
// =====================================================================
Object.assign(CAST, {
  teacherB: { skin: '#f1c9a5', shirt: '#2aa198', pants: '#3a3a5a', hair: '#6b3a1a', hairStyle: 'bun', glasses: true, shoes: '#ffd23b', boots: '#ffd23b', seed: 66, scale: 1.08 },
  shadowB: { skin: '#2a2a33', shirt: '#15151c', hood: '#101016', pants: '#15151c', hair: '#101016', hairStyle: 'bald', shoes: '#ffd23b', boots: '#ffd23b', seed: 5, scale: 1.1 },
});
export const ISL_KIDS = ['zoe', 'lily', 'ava', 'jake', 'ben', 'kia', 'noah', 'max', 'kiara'];
function islChars(set, names) { set.items = set.items || {}; const have = names.filter(n => !set.chars[n]); addChars(set, have); for (const n of names) Object.assign(set.chars[n].home, { x: -80, z: 0, ry: 0, y: 0 }); }
const islSky = (stops) => canvasTex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); stops.forEach(([p, c]) => gr.addColorStop(p, c)); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
function makeCoconut(r = .42) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), mat('#6b4423', { r: .8 })); m.castShadow = true; const g = new THREE.Group(); g.add(m); for (const [x, y] of [[-.1, .12], [.1, .12], [0, -.02]]) { const d = new THREE.Mesh(new THREE.CircleGeometry(.05, 8), mat('#2a1a0a')); d.position.set(x * r * 2.2, y * r * 2.2, r * .98); g.add(d); } return g; }
function makeCocHalf() { const g = new THREE.Group(); const sh = new THREE.Mesh(new THREE.SphereGeometry(.45, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#6b4423', { r: .8 })); sh.material.side = THREE.DoubleSide; g.add(sh); const w = new THREE.Mesh(new THREE.CircleGeometry(.4, 16), mat('#f4f1e6')); w.rotation.x = -Math.PI / 2; w.position.y = -.02; g.add(w); return cast(g); }
function makePalm(h = 13, o = {}) { const root = new THREE.Group(); const g = new THREE.Group(); root.add(g); const n = Math.round(h / 1.1);
  for (let i = 0; i < n; i++) { const r = .62 - i * .018; const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(r * .92, r, 1.12, 8), mat(i % 2 ? '#9a7548' : '#8a6a40', { r: .9 })); seg2.position.set((i * i) * .006 * (o.lean ?? 1), i * 1.1 + .55, 0); seg2.castShadow = true; g.add(seg2); }
  const top = new THREE.Vector3((n * n) * .006 * (o.lean ?? 1), n * 1.1, 0);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const L = new THREE.Group(); for (let k = 0; k < 4; k++) { const lf = box(1.5, .14, 1.2 - k * .2, k % 2 ? '#3fae4a' : '#2f9a3d', .05); lf.position.set(.75 + k * 1.35, -k * k * .18, 0); lf.rotation.z = -k * .25; L.add(lf); } L.position.copy(top); L.rotation.y = a; L.rotation.z = .25; g.add(L); }
  const crown = new THREE.Mesh(new THREE.SphereGeometry(.7, 10, 8), mat('#5a7a2a')); crown.position.copy(top); g.add(crown);
  root.userData.top = top; return cast(root); }
function makeBigRock() { const g = new THREE.Group(); const rm = mat('#8b8d90', { r: .95 }); const rm2 = mat('#7a7c80', { r: .95 });
  const legA = new THREE.Mesh(new THREE.DodecahedronGeometry(1.9, 0), rm2); legA.position.set(-3.0, 1.3, 0); legA.scale.set(1, 1.1, 1.2); const legB = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8, 0), rm2); legB.position.set(3.0, 1.2, .3); legB.scale.set(1, 1.1, 1.2);
  const slab = new THREE.Mesh(new THREE.DodecahedronGeometry(3.4, 1), rm); slab.scale.set(1.45, .55, .95); slab.position.set(0, 4.0, 0); g.add(legA, legB, slab); const back = new THREE.Mesh(new THREE.DodecahedronGeometry(2.4, 0), rm2); back.position.set(0, 1.4, -2.4); back.scale.set(1.4, .9, .6); g.add(back); return cast(g); }
function makeSmallRock(s = 1) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 * s, 0), mat('#8f9195', { r: .95 })); m.scale.set(1.3, .75, 1); m.position.y = .8 * s; const g = new THREE.Group(); g.add(m); return cast(g); }
function makeBottleNote() { const g = new THREE.Group(); const gl = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .9, 14), new THREE.MeshStandardMaterial({ color: '#7fd08a', transparent: true, opacity: .55, roughness: .05, metalness: .1 })); g.add(gl); const nk = new THREE.Mesh(new THREE.CylinderGeometry(.1, .2, .35, 12), gl.material); nk.position.y = .62; g.add(nk); const ck = new THREE.Mesh(new THREE.CylinderGeometry(.1, .09, .2, 10), mat('#b08850')); ck.position.y = .86; g.add(ck); const p = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .6, 10), mat('#fbf4dc')); p.userData.paper = 1; g.add(p); g.userData.paper = p; return cast(g); }
function makeBottleEmpty() { const g = makeBottleNote(); g.userData.paper.visible = false; return g; }
function makeScroll() { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .7, 10), mat('#fbf4dc'))); return cast(g); }
function makeSeaShell() { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(.22, .5, 9), mat('#ffd6c4', { r: .4 })); c.rotation.z = Math.PI / 2; g.add(c); return cast(g); }
function makeStick(l = 1.6, c = '#8a6238') { const g = new THREE.Group(); g.add(box(.14, l, .14, c, .04)); return cast(g); }
function makeBranch(l = 4) { const g = new THREE.Group(); const b = box(.25, .25, l, '#7a5634', .06); g.add(b); for (const z of [-1, .4, 1.3]) { const tw = box(.12, .12, 1, '#7a5634', .03); tw.position.set(.3, 0, z * l / 4); tw.rotation.y = .7; g.add(tw); const lf = box(.7, .08, .5, '#3fae4a', .02); lf.position.set(.65, 0, z * l / 4 + .3); g.add(lf); } return cast(g); }
function makeCrab(c = '#e0482c') { const g = new THREE.Group(); g.add(at(box(.7, .3, .5, c, .12), 0, .25, 0)); for (const s of [1, -1]) { g.add(at(box(.25, .2, .25, c, .06), .5 * s, .3, .3)); for (const z of [-.15, .05]) { const l = box(.35, .06, .06, c, .02); l.position.set(.45 * s, .12, z); l.rotation.z = .5 * s; g.add(l); } const e = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), mat('#111')); e.position.set(.12 * s, .48, .2); g.add(e); } return cast(g); }
function makeHut() { const g = new THREE.Group(); const br = mat('#7a5634', { r: .9 }), lf = mat('#3d9a3d', { r: .8 }), lf2 = mat('#4fb04a', { r: .8 });
  for (const x of [-2.4, 2.4]) for (const z of [-1.8, 1.8]) g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.14, .16, 3.4, 7), br), x, 1.7, z));
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(5.6, .2, 2.9), lf); roofL.position.set(0, 4.1, -1.05); roofL.rotation.x = .55; const roofR = new THREE.Mesh(new THREE.BoxGeometry(5.6, .2, 2.9), lf2); roofR.position.set(0, 4.1, 1.05); roofR.rotation.x = -.55; g.add(roofL, roofR);
  const back = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.2, .15), lf); back.position.set(0, 1.6, -1.8); g.add(back); for (const s of [-1, 1]) { const sd = new THREE.Mesh(new THREE.BoxGeometry(.15, 3.2, 3.6), lf2); sd.position.set(2.4 * s, 1.6, 0); g.add(sd); }
  const fr = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.2, .15), lf); fr.position.set(-1.65, 1.6, 1.8); const fr2 = fr.clone(); fr2.position.x = 1.65; g.add(fr, fr2); const top = new THREE.Mesh(new THREE.BoxGeometry(1.8, .7, .15), lf2); top.position.set(0, 2.85, 1.8); g.add(top);
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.4, .1), mat('#6cc25a')); door.position.set(.3, 1.2, 1.95); door.rotation.y = -.6; g.add(door);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(.8, .7), mat('#2a1a0a')); win.position.set(1.65, 2.0, 1.88); g.add(win); g.add(at(box(.9, .08, .1, '#7a5634', .02), 1.65, 2.0, 1.9)); g.add(at(box(.08, .8, .1, '#7a5634', .02), 1.65, 2.0, 1.9));
  return cast(g); }
function makeBoar() { const g = new THREE.Group(); const fur = mat('#5a3a22', { r: .95 }), dk = mat('#3a2414', { r: .95 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.2, 4.4), fur); body.position.set(0, 2.3, 0); g.add(body); const mane = new THREE.Mesh(new THREE.BoxGeometry(.6, .7, 3.6), dk); mane.position.set(0, 3.6, -.2); g.add(mane);
  const head = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.8, 1.8), fur); head.position.set(0, 2.3, 2.7); g.add(head); const snout = new THREE.Mesh(new THREE.BoxGeometry(1.1, .8, .7), mat('#c48a7a')); snout.position.set(0, 1.9, 3.85); g.add(snout);
  for (const s of [1, -1]) { const n = new THREE.Mesh(new THREE.CircleGeometry(.11, 8), mat('#3a1a1a')); n.position.set(.25 * s, 1.95, 4.21); g.add(n); const e = new THREE.Mesh(new THREE.SphereGeometry(.16, 8, 6), mat('#ff3b2b', { r: .3 })); e.material.emissive = new THREE.Color('#5a0000'); e.position.set(.55 * s, 2.75, 3.62); g.add(e); const ear = box(.4, .6, .2, dk, .05); ear.position.set(.7 * s, 3.35, 2.4); ear.rotation.z = .4 * s; g.add(ear);
    const tk = new THREE.Mesh(new THREE.ConeGeometry(.13, 1.3, 8), mat('#fff8e8', { r: .3 })); tk.position.set(.62 * s, 2.25, 4.1); tk.rotation.set(-.6, 0, -.5 * s); g.add(tk); }
  const legs = []; for (const [x, z] of [[.8, 1.5], [-.8, 1.5], [.8, -1.5], [-.8, -1.5]]) { const p = new THREE.Group(); p.position.set(x, 1.4, z); const l = box(.6, 1.4, .6, dk, .06); l.position.y = -.7; p.add(l); g.add(p); legs.push(p); }
  g.userData.legs = legs; const tail = box(.15, .8, .15, dk, .03); tail.position.set(0, 2.8, -2.3); tail.rotation.x = -.6; g.add(tail); return cast(g); }
function makeCam(set) { const g = new THREE.Group(); g.add(at(box(.5, .34, .38, '#151517', .06), 0, 0, 0)); const lens = new THREE.Mesh(new THREE.CylinderGeometry(.11, .13, .14, 14), mat('#050508', { r: .1 })); lens.rotation.x = Math.PI / 2; lens.position.z = .24; g.add(lens); const gl = new THREE.Mesh(new THREE.CircleGeometry(.08, 14), new THREE.MeshStandardMaterial({ color: '#2a3a6a', roughness: .05, metalness: .6 })); gl.position.z = .315; g.add(gl);
  const red = new THREE.Mesh(new THREE.SphereGeometry(.065, 10, 8), new THREE.MeshBasicMaterial({ color: '#ff1a1a' })); red.position.set(.15, .2, .1); g.add(red); const halo = new THREE.Mesh(new THREE.SphereGeometry(.16, 10, 8), new THREE.MeshBasicMaterial({ color: '#ff3030', transparent: true, opacity: .35 })); red.add(halo); red.userData.ph = Math.random(); (set.blinks = set.blinks || []).push(red); return cast(g); }
function makeSmallFire(s = .5) { const g = new THREE.Group(); const fl = []; for (const [c, r, h, y] of [['#ff6a1a', .55, 1.4, .8], ['#ffb02e', .38, 1.0, .7], ['#fff1a0', .2, .6, .55]]) { const f = new THREE.Mesh(new THREE.ConeGeometry(r * s, h * s, 7), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .92 })); f.position.y = y * s; g.add(f); fl.push(f); } const L = new THREE.PointLight('#ff9a40', 18, 12, 1.4); L.position.y = 1; g.add(L); g.userData.fire = { fl, L, base: 14 }; return g; }
function makeShellFire() { const g = new THREE.Group(); const h = makeCocHalf(); g.add(h); const f = makeSmallFire(.42); f.position.y = -.05; g.add(f); g.userData.fire = f.userData.fire; return g; }
function makeAsh() { const g = new THREE.Group(); for (let i = 0; i < 6; i++) { const lg = box(1.3, .2, .2, '#2a2420', .05); lg.rotation.y = i * Math.PI / 3; lg.position.y = .1; g.add(lg); } const a = new THREE.Mesh(new THREE.CylinderGeometry(.7, .8, .14, 12), mat('#8a8784')); a.position.y = .07; g.add(a); return cast(g); }
function makePrints(pts, big = true) { const g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ color: '#b89a5e', transparent: true, opacity: .85 }); let side = 1;
  for (let i = 0; i < pts.length - 1; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1]; const d = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(d / (big ? 1.5 : 1.1))); const a = Math.atan2(x1 - x0, z1 - z0);
    for (let k = 0; k < n; k++) { const u = k / n; const fp = new THREE.Mesh(new THREE.CircleGeometry(big ? .38 : .24, 10), m); fp.scale.set(1, big ? 1.9 : 1.7, 1); fp.rotation.x = -Math.PI / 2; fp.rotation.z = a; const px = x0 + (x1 - x0) * u + Math.cos(a) * .4 * side, pz = z0 + (z1 - z0) * u - Math.sin(a) * .4 * side; fp.position.set(px, .03, pz); g.add(fp); side = -side; } }
  return g; }
function makeHatch() { const g = new THREE.Group(); const st = new THREE.MeshStandardMaterial({ color: '#8d969e', metalness: .75, roughness: .35 }); const p = new THREE.Mesh(new THREE.BoxGeometry(4.2, .25, 4.2), st); p.position.y = .1; p.receiveShadow = true; g.add(p);
  const t = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.0), new THREE.MeshStandardMaterial({ transparent: true, metalness: .5, roughness: .4, map: canvasTex(512, 150, (q, w, h) => { q.clearRect(0, 0, w, h); q.fillStyle = '#2b2f33'; q.font = '86px LG'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('FRAB + MIA', w / 2, h / 2 + 4); }) })); t.rotation.x = -Math.PI / 2; t.position.set(0, .235, 1.1); g.add(t);
  const wh = new THREE.Mesh(new THREE.TorusGeometry(.7, .1, 8, 24), new THREE.MeshStandardMaterial({ color: '#c23a2a', metalness: .4, roughness: .4 })); wh.rotation.x = -Math.PI / 2; wh.position.set(0, .35, -.6); g.add(wh); for (let i = 0; i < 2; i++) { const s2 = box(1.4, .08, .1, '#c23a2a', .02); s2.position.set(0, .35, -.6); s2.rotation.y = i * Math.PI / 2; g.add(s2); }
  for (const [x, z] of [[-1.85, -1.85], [1.85, -1.85], [-1.85, 1.85], [1.85, 1.85]]) g.add(at(new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), st), x, .25, z)); return cast(g); }
function makeQBox() { const g = new THREE.Group(); g.add(at(box(1.4, 1.0, 1.0, '#c99a5b', .04), 0, .5, 0)); g.add(at(box(.7, .04, .14, '#3a2a1a', .01), 0, 1.01, 0)); const t = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .4), new THREE.MeshBasicMaterial({ map: textTex('ANSWERS', { bg: '#c99a5b', fg: '#5a2a0a', size: 70, w: 360, h: 120 }) })); t.position.set(0, .55, .51); g.add(t); return cast(g); }
function makeSlip() { const g = new THREE.Group(); g.add(box(.7, .03, .5, '#ffffff', .005)); return cast(g); }
function makeTorch(set) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .7, 10), mat('#222')); b.rotation.x = Math.PI / 2; g.add(b); const hd = new THREE.Mesh(new THREE.CylinderGeometry(.2, .13, .25, 12), mat('#333')); hd.rotation.x = Math.PI / 2; hd.position.z = .45; g.add(hd);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(2.2, 9, 20, 1, true), new THREE.MeshBasicMaterial({ color: '#fff6c0', transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false })); beam.rotation.x = -Math.PI / 2; beam.position.z = 5; g.add(beam);
  const sp = new THREE.SpotLight('#fff3c0', 120, 30, .45, .5, 1.2); sp.position.set(0, 0, .5); sp.target.position.set(0, -1.5, 8); g.add(sp, sp.target); const bulb = new THREE.Mesh(new THREE.CircleGeometry(.18, 12), new THREE.MeshBasicMaterial({ color: '#fffbe0' })); bulb.position.z = .58; g.add(bulb); return g; }
function makeBoat(c = '#ffffff') { const g = new THREE.Group(); const hull = mat(c, { r: .5 }); const st = mat('#2f6fd6'); g.add(at(box(6, 1.6, 15, hull, .3), 0, .8, 0)); const bow = new THREE.Mesh(new THREE.ConeGeometry(3.0, 4, 4), hull); bow.rotation.set(-Math.PI / 2, 0, Math.PI / 4); bow.scale.set(1, 1, .4); bow.position.set(0, 1.1, -9.3); g.add(bow);
  g.add(at(box(6.06, .35, 15.06, st, .05), 0, 1.25, 0)); g.add(at(box(5.4, .1, 14.4, '#c89a5e', .02), 0, 1.62, 0)); for (const z of [-4.5, -1.2, 2.1, 5.2]) g.add(at(box(5.2, .3, .9, '#9a6a3a', .05), 0, 2.45, z)); for (const z of [-4.5, -1.2, 2.1, 5.2]) for (const x of [-2.2, 2.2]) g.add(at(box(.2, .8, .2, '#777', .02), x, 2.0, z));
  g.add(at(box(2.2, 2.6, 2.2, '#e8e8e8', .1), 0, 3, 6.6)); g.add(at(box(2.0, .9, .1, '#9fd3ff', .02), 0, 3.6, 5.48)); return cast(g); }
function oceanMat(c) { return new THREE.MeshStandardMaterial({ color: c, roughness: .18, metalness: .15 }); }
function addWaves(set, S, n, col) { set.waves = []; for (let i = 0; i < n; i++) { const w = new THREE.Mesh(new THREE.BoxGeometry(160, 1, 1.4), new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: .8, roughness: .3 })); w.position.y = .2; S.add(w); set.waves.push(w); } }
function islItems(set) {
  item(set, 'co1', makeCoconut(), [0, 0, 0]); item(set, 'co2', makeCoconut(), [0, 0, 0]); item(set, 'co3', makeCoconut(), [0, 0, 0]);
  item(set, 'coA', makeCocHalf(), [0, 0, 0]); item(set, 'coB', makeCocHalf(), [0, 0, 0]); item(set, 'coC', makeCocHalf(), [0, 0, 0]);
  item(set, 'bottle', makeBottleNote(), [0, 0, 0]); item(set, 'bottleE', makeBottleEmpty(), [0, 0, 0]); item(set, 'scroll', makeScroll(), [0, 0, 0]); item(set, 'shell', makeSeaShell(), [0, 0, 0]);
  item(set, 'stick', makeStick(), [0, 0, 0]); item(set, 'stick2', makeStick(2.2, '#9a7046'), [0, 0, 0]); item(set, 'branch', makeBranch(), [0, 0, 0]); item(set, 'branch2', makeBranch(3.4), [0, 0, 0]);
  item(set, 'crab1', makeCrab(), [0, 0, 0]); item(set, 'crab2', makeCrab('#ff5a3a'), [0, 0, 0]); item(set, 'crab3', makeCrab(), [0, 0, 0]);
  item(set, 'hut', makeHut(), [0, 0, 0]); item(set, 'boar', makeBoar(), [0, 0, 0]); item(set, 'ash', makeAsh(), [0, 0, 0]);
  for (let i = 1; i <= 5; i++) item(set, 'cam' + i, makeCam(set), [0, 0, 0]);
  set.fires = set.fires || []; item(set, 'fire', makeFire(), [0, 0, 0]); set.fires.push(set.items.fire); item(set, 'sfire', makeShellFire(), [0, 0, 0]); set.fires.push(set.items.sfire);
  item(set, 'spark', makeSmallFire(.25), [0, 0, 0]); set.fires.push(set.items.spark);
  item(set, 'phF', makePhoneY('plain'), [0, 0, 0]); item(set, 'phM', makePhoneY('rain'), [0, 0, 0]); item(set, 'notebook', makeNotebook(), [0, 0, 0]);
  item(set, 'palmX', makePalm(12), [0, 0, 0]);
  item(set, 'flash', makeTorch(set), [0, 0, 0]); item(set, 'hatch', makeHatch(), [0, 0, 0]);
  for (const n of ['wrapL', 'wrapR']) item(set, n, box(1.0, .5, 1.0, '#b8a6ff', .08), [0, 0, 0]);
  for (const n of ['mudF', 'mudM', 'mudF2', 'mudM2']) item(set, n, makeSplat('#5a3a1e'), [0, 0, 0]);
  for (let i = 1; i <= 4; i++) item(set, 'fish' + i, (() => { const g = new THREE.Group(); g.add(box(.7, .3, .22, ['#ff8a1f', '#ffd23b', '#3b8cff', '#ff4d6d'][i - 1], .08)); const tl = box(.06, .35, .3, '#ff6a1a', .02); tl.position.x = -.42; g.add(tl); return g; })(), [0, 0, 0]);
  item(set, 'slip', makeSlip(), [0, 0, 0]); item(set, 'qbox', makeQBox(), [0, 0, 0]); item(set, 'boatS', makeBoat(), [0, 0, 0]);
}
const ISL_CHARS = ['narP', 'miaH', 'teacherB', 'shadowB'];
// beach: day | sunset | night | rain | storm | dawn
export function islBeach(mode = 'day') { const set = { scene: new THREE.Scene(), chars: {}, items: {}, fires: [] }, S = set.scene;
  const SK = { day: [[0, '#5fb8ff'], [.7, '#bfe6ff'], [1, '#e8f7ff']], sunset: [[0, '#4a3a8a'], [.45, '#ff7a5a'], [.8, '#ffb35a'], [1, '#ffe0a0']], night: [[0, '#05081a'], [.7, '#16204a'], [1, '#26305a']], rain: [[0, '#5a6470'], [1, '#9aa4ae']], storm: [[0, '#0a0c12'], [.6, '#1e242e'], [1, '#353c46']], dawn: [[0, '#6a8ac8'], [.7, '#f2b8a0'], [1, '#ffe6c0']] }[mode];
  S.background = islSky(SK);
  const L = { day: { sunI: 2.3, hemi: 1.7, sun: '#fff4e0', sky: '#dff2ff', ground: '#e8d6a0' }, sunset: { sunI: 1.9, hemi: 1.2, sun: '#ffa060', sky: '#ffb890', ground: '#a07a60', sunPos: [-20, 8, -30] }, night: { sunI: 1.2, hemi: 1.5, sun: '#a8b8ff', sky: '#6a7ac0', ground: '#1a1a2a', sunPos: [10, 20, -10] }, rain: { sunI: .7, hemi: 1.2, sun: '#c8d0da', sky: '#b0bac4', ground: '#6a665e' }, storm: { sunI: .75, hemi: 1.15, sun: '#9aa6b8', sky: '#5a6472', ground: '#2a2a2e' }, dawn: { sunI: 1.6, hemi: 1.3, sun: '#ffc8a0', sky: '#c8d0f0', ground: '#b09a80', sunPos: [20, 6, -30] } }[mode];
  lights(S, { sunPos: L.sunPos || [-10, 20, 14], sunI: L.sunI, hemi: L.hemi, sun: L.sun, sky: L.sky, ground: L.ground, shadowSize: 30 });
  if (mode === 'storm' || mode === 'rain') S.fog = new THREE.Fog(mode === 'storm' ? '#2a3038' : '#8a949e', 40, 140); if (mode === 'night') S.fog = new THREE.Fog('#10162e', 60, 200);
  const sand = { day: '#f3dc9e', sunset: '#e8b88a', night: '#5a5a70', rain: '#b8a27a', storm: '#7a6e58', dawn: '#e6c49a' }[mode];
  S.add(at(plane(260, 160, mat(sand, { r: .95 })), 0, 0, 30));
  for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(new THREE.CircleGeometry(.25 + (i % 3) * .15, 7), mat(i % 2 ? '#e2c98a' : '#f8e6b4')); d.rotation.x = -Math.PI / 2; d.position.set(-40 + (i * 37) % 80, .015, -4 + (i * 13) % 30); if (mode === 'day') S.add(d); }
  const seaC = { day: '#22b2d2', sunset: '#3a6aa0', night: '#0e1a3a', rain: '#4a6a7a', storm: '#1a2a34', dawn: '#4a8ab8' }[mode];
  const sea = new THREE.Group(); const sp = plane(600, 300, oceanMat(seaC)); sp.position.set(0, 0, -156); sea.add(sp); const sh = plane(600, 6, new THREE.MeshStandardMaterial({ color: mode === 'day' ? '#7ee6ee' : seaC, transparent: true, opacity: .7, roughness: .2 })); sh.position.set(0, .02, -6.5); sea.add(sh);
  const foam = box(600, .12, .8, '#ffffff', .04, { cast: false }); foam.position.set(0, .05, -3.8); foam.material.transparent = true; foam.material.opacity = .85; sea.add(foam); S.add(sea); set.sea = sea; set.storm = mode === 'storm';
  addWaves(set, S, mode === 'storm' ? 5 : 3, mode === 'storm' ? '#c8d8e0' : '#ffffff');
  if (mode === 'sunset') { const sun = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: '#ffd08a', fog: false })); sun.position.set(-30, 10, -200); S.add(sun); }
  if (mode === 'night') { const moon = new THREE.Mesh(new THREE.CircleGeometry(5, 32), new THREE.MeshBasicMaterial({ color: '#f4f0d8', fog: false })); moon.position.set(40, 45, -190); S.add(moon); for (let i = 0; i < 90; i++) { const st = new THREE.Mesh(new THREE.CircleGeometry(.35, 5), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false })); st.position.set(-200 + (i * 53) % 400, 20 + (i * 29) % 90, -230); S.add(st); } }
  if (mode === 'storm') { const cl = mat('#14181e'); for (let i = 0; i < 14; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(18, 10, 8), cl); c.scale.y = .35; c.position.set(-150 + i * 24, 42 + (i % 3) * 5, -150); S.add(c); } }
  // palms
  set.palms = []; const PAL = [[-7, -1, 13, 1], [13, -4, 11, -1], [-20, 4, 12, -1], [22, 7, 12, 1], [-30, -3, 10, 1], [34, -2, 11, -1], [-44, 8, 13, 1], [46, 10, 12, -1]];
  for (const [x, z, h, l] of PAL) { const p = makePalm(h, { lean: l }); p.position.set(x, 0, z); S.add(p); set.palms.push(p); } set.ourPalm = set.palms[0];
  // carved day lines on our palm (items so they can appear)
  for (let i = 1; i <= 5; i++) { const ln = box(.06, .7, .06, '#3a2410', .01); item(set, 'line' + i, ln, [-7.3 + (i - 1) * .16, 3.2, -.33]); }
  // big rock (fire shelter) and Mia's rock
  const br = makeBigRock(); br.position.set(10, 0, 4); S.add(br); set.bigRock = br; const mr = makeSmallRock(1.15); mr.position.set(-24, 0, 10); S.add(mr);
  for (const [x, z, s] of [[4, -1.5, .4], [-13, 12, .55], [28, 14, .6], [-3, 15, .5]]) { const r = makeSmallRock(s); r.position.set(x, 0, z); S.add(r); }
  // jungle wall (behind, +z)
  for (let i = 0; i < 26; i++) { const x = -70 + i * 5.6 + (i % 3) * 1.3, z = 24 + (i % 4) * 4; const t = makeTree(9 + (i % 3) * 2, 1.25); t.position.set(x, 0, z); S.add(t); }
  for (let i = 0; i < 18; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2 + (i % 3) * .6, 0), mat(leafM[i % 4], { r: .8 })); b.position.set(-60 + i * 7, 1.2, 20 + (i % 2) * 2); S.add(cast(b)); }
  // hill + cave (behind jungle, left)
  const hill = new THREE.Mesh(new THREE.ConeGeometry(34, 40, 12), mat(mode === 'storm' || mode === 'night' ? '#3a4a3a' : '#5d8a4a', { r: .95 })); hill.position.set(-30, 20, 66); S.add(hill); const rockF = new THREE.Mesh(new THREE.DodecahedronGeometry(8, 0), mat('#6f6f72')); rockF.position.set(-30, 19, 47); rockF.scale.set(1.3, .9, .6); S.add(rockF); const cave = new THREE.Mesh(new THREE.CircleGeometry(3.2, 18), new THREE.MeshBasicMaterial({ color: '#0a0a0c' })); cave.scale.y = .8; cave.position.set(-30, 19, 42.0); cave.rotation.y = Math.PI; S.add(cave);
  // boot prints from ocean to jungle circling the sleep spot
  item(set, 'prints', makePrints([[-1, -6], [-1.5, -2], [-4.5, 1.8], [-6.5, 4.5], [-2, 5.5], [1, 3], [2.5, 7], [3, 12], [3.5, 20]], true), [0, 0, 0]);
  islChars(set, [...ISL_CHARS, 'zoe', 'jake', 'ben', 'lily']); islItems(set);
  return set; }
export function islJungle(mode = 'day') { const set = { scene: new THREE.Scene(), chars: {}, items: {}, fires: [] }, S = set.scene; const night = mode === 'night';
  S.background = new THREE.Color(night ? '#08121c' : '#1d3a22'); S.fog = new THREE.Fog(night ? '#08121c' : '#1d3a22', night ? 18 : 22, night ? 60 : 70);
  lights(S, { sunPos: [-6, 22, 8], sunI: night ? .6 : 1.2, hemi: night ? .85 : 1.0, sun: '#e8ffd0', sky: night ? '#203050' : '#a8d8a0', ground: '#2a3a1a', shadowSize: 28 });
  S.add(at(plane(200, 200, mat('#3a4a22', { r: 1 })), 0, 0, 0));
  const mud = plane(10, 120, mat('#5a3f22', { r: .6 })); mud.position.set(0, .02, -20); S.add(mud);
  for (let i = 0; i < 60; i++) { const x = (i % 2 ? 1 : -1) * (7 + (i * 7) % 22), z = 20 - i * 2.2; const t = makeTree(10 + (i % 4) * 2, 1.1 + (i % 3) * .2, { bark: '#4a3420' }); t.position.set(x, 0, z); S.add(t); }
  const bigLeaf = (x, y, z, ry, s = 1) => { const lf = new THREE.Mesh(new THREE.SphereGeometry(1.6 * s, 10, 6), mat(['#2f8a3a', '#3fae4a', '#1f7a2a'][Math.abs(Math.round(x + z)) % 3], { r: .7 })); lf.scale.set(1, .12, 2.1); lf.position.set(x, y, z); lf.rotation.set(-.4, ry, .3); S.add(cast(lf)); };
  for (let i = 0; i < 70; i++) bigLeaf((i % 2 ? 1 : -1) * (4.5 + (i * 3.3) % 14), .8 + (i % 4) * .9, 22 - i * 1.6, i, .8 + (i % 3) * .3);
  for (let i = 0; i < 26; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4 + (i % 3) * .5, 0), mat(leafM[i % 4], { r: .8 })); b.position.set((i % 2 ? 1 : -1) * (5.5 + (i * 5) % 10), .9, 18 - i * 3.5); S.add(cast(b)); }
  // fallen log across path at z=-6
  const log = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.0, 12, 12), mat('#5a3e26', { r: .95 })); log.rotation.z = Math.PI / 2; log.position.set(0, .9, -6); S.add(cast(log)); set.log = log;
  // low branch at z=-14
  const lb = new THREE.Mesh(new THREE.CylinderGeometry(.3, .35, 14, 8), mat('#4a3420')); lb.rotation.z = Math.PI / 2; lb.position.set(0, 4.3, -14); S.add(cast(lb));
  // mud hill: slope from z=-20 (top y=7) down to z=-36 (y=0)
  const hillTop = box(16, 7, 14, '#4a3a22', .2); hillTop.position.set(26, 3.5, -13); S.add(hillTop);
  const slope = new THREE.Mesh(new THREE.BoxGeometry(14, .6, 18), mat('#5a3f22', { r: .35 })); slope.position.set(26, 3.4, -28.6); slope.rotation.x = -.42; S.add(slope); set.slope = slope;
  const mudPool = plane(24, 16, mat('#4a3018', { r: .25 })); mudPool.position.set(26, .03, -44); S.add(mudPool);
  // perfect line of thick plants at z=-58
  for (let i = 0; i < 30; i++) { const pl = new THREE.Group(); for (let k = 0; k < 6; k++) { const lf = box(.5, 3.2, .18, k % 2 ? '#22c23a' : '#1aa82e', .08); lf.position.y = 1.5; lf.rotation.set(.35 * Math.cos(k), k * 1.05, .35 * Math.sin(k)); pl.add(lf); } pl.position.set(-14 + i * 2, 0, -58); S.add(cast(pl)); }
  set.plantsZ = -58;
  islChars(set, ISL_CHARS); islItems(set);
  return set; }
export function islBoat() { const set = { scene: new THREE.Scene(), chars: {}, items: {}, fires: [] }, S = set.scene; S.background = islSky([[0, '#5fb8ff'], [.7, '#bfe6ff'], [1, '#e8f7ff']]);
  lights(S, { sunPos: [-10, 20, 10], sunI: 2.2, hemi: 1.6, sky: '#dff2ff', ground: '#3a8aa8', shadowSize: 18 });
  const sea = new THREE.Group(); sea.add(at(plane(600, 600, oceanMat('#1fa8cc')), 0, 0, 0)); S.add(sea); set.sea = sea; addWaves(set, S, 3, '#e8fbff');
  const isl = new THREE.Mesh(new THREE.SphereGeometry(30, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f3dc9e')); isl.scale.y = .18; isl.position.set(10, 0, -140); S.add(isl); const ig = new THREE.Mesh(new THREE.SphereGeometry(20, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#3f9e45')); ig.scale.y = .5; ig.position.set(10, 0, -150); S.add(ig);
  for (let i = 0; i < 6; i++) { const p = makePalm(9, { lean: i % 2 ? 1 : -1 }); p.position.set(-10 + i * 7, 0, -128 - (i % 2) * 4); S.add(p); }
  const boat = new THREE.Group(); boat.add(makeBoat()); S.add(boat); set.boatG = boat;
  islChars(set, ['narP', 'miaH', 'teacher', ...ISL_KIDS]); islItems(set);
  const C = set.chars; const seatB = (n, x, z) => Object.assign(C[n].home, { x, z, ry: Math.PI, y: 2.3 });
  for (const n of Object.keys(C)) C[n].home.pose = 'sit';
  seatB('miaH', -1.2, -4.0); seatB('zoe', 1.2, -4.0); seatB('lily', -1.4, -.7); seatB('jake', 1.3, -.7); seatB('ava', -1.3, 2.6); seatB('ben', 1.3, 2.6); seatB('narP', 1.6, 5.7); seatB('kia', -1.6, 5.7);
  Object.assign(C.teacher.home, { x: 0, z: -7, ry: 0, y: 1.7, pose: 'idle' });
  // children on boat parented to boat bob? keep static; boat bobs slightly
  return set; }
export function islClass() { const set = buildClass(); offAll(set); islChars(set, ['narP', 'miaH', 'teacher', ...ISL_KIDS]); islItems(set);
  set.boards.def = set.board.material.map = boardTex(['DESERTED ISLAND?', 'Who would you take?']); set.boards.sci = boardTex(['SCIENCE PROJECT', 'by Mia 🌋 Volcanoes']);
  const d = new THREE.Group(); d.add(at(box(4.4, .25, 2.2, '#a4643a', .04), 0, 2.9, 0)); d.add(at(box(4.2, 2.8, .2, '#8a5030', .03), 0, 1.4, .95)); for (const x of [-2, 2]) d.add(at(box(.25, 2.8, 2.0, '#8a5030', .03), x, 1.4, 0)); d.position.set(-6.5, 0, -6.4); set.scene.add(d);
  const C = set.chars; const seat = (n, x, z) => Object.assign(C[n].home, { x, z: z + .45, ry: Math.PI, y: 1.1, pose: 'sit' });
  seat('narP', 5, 0); seat('miaH', -5, 0); seat('zoe', 0, 0); seat('lily', -5, -3.5); seat('jake', 0, -3.5); seat('ava', 5, -3.5); seat('ben', -5, 3.5); seat('max', 0, 3.5); seat('kia', 5, 3.5); seat('noah', -5, 7); seat('kiara', 5, 7);
  Object.assign(C.teacher.home, { x: -6.5, z: -8.0, ry: 0 });
  for (const n of ['pile', 'stack']) if (set.items[n]) set.items[n].userData.def = false;
  return set; }
export function islDark() { const set = { scene: new THREE.Scene(), chars: {}, items: {}, fires: [] }; set.scene.background = new THREE.Color('#0d0f18'); lights(set.scene, { sunI: 1.4, hemi: 1.1 }); set.scene.add(at(plane(80, 80, mat('#1c1e2c')), 0, 0, 0)); islChars(set, ISL_CHARS); islItems(set); return set; }

// ================= CAMPUS (countdown story) =================
Object.assign(CAST, {
  noahE: { skin: '#eec39b', shirt: '#2f9e8f', hood: '#25867a', pants: '#2c3446', hair: '#4a2c16', hairStyle: 'spiky', shoes: '#ffffff', seed: 101, scale: .95 },
  noahM: { skin: '#eec39b', shirt: '#2f9e8f', hood: '#25867a', pants: '#2c3446', hair: '#4a2c16', hairStyle: 'spiky', shoes: '#ffffff', seed: 101, scale: .95 },
  sofia: { skin: '#f3d2b5', shirt: '#f2b134', pants: '#3a3f5c', hair: '#2a1a12', hairStyle: 'long', shoes: '#c0392b', earrings: true, seed: 102, scale: .9 },
  caleb: { skin: '#8d5a3c', shirt: '#ff7a3d', pants: '#2a3350', hair: '#1b0f0a', hairStyle: 'curly', shoes: '#ffffff', seed: 103, scale: 1.0 },
  june: { skin: '#f6d3b3', shirt: '#ffffff', apron: '#2e8b57', pants: '#3a3a3a', hair: '#c8642d', hairStyle: 'bun', shoes: '#333', seed: 104, scale: .9 },
  priya: { skin: '#b07850', shirt: '#8a3bd6', pants: '#2a2a3a', hair: '#1b0f0a', hairStyle: 'braid', glasses: true, shoes: '#fff', seed: 105, scale: .9 },
  pageGuy: { skin: '#f0c8a0', shirt: '#5b8fd6', pants: '#2c3446', hair: '#8a5a2a', hairStyle: 'short', glasses: true, shoes: '#333', seed: 106, scale: .97 },
  deshawn: { skin: '#6e4630', shirt: '#d62828', pants: '#1e1e1e', hair: '#111111', hairStyle: 'short', shoes: '#ffffff', seed: 107, scale: 1.4 },
  trainer: { skin: '#f1c9a5', shirt: '#2fb36b', pants: '#1e1e1e', hair: '#e2b04a', hairStyle: 'ponytail', shoes: '#ffffff', seed: 108, scale: .95 },
  granola: { skin: '#f3c99b', shirt: '#ffcf3b', pants: '#3a4a6a', hair: '#5a3418', hairStyle: 'spiky', shoes: '#ffffff', backpack: '#3b8cff', seed: 109, scale: .9 },
  gdate: { skin: '#c68e5e', shirt: '#ff79b0', pants: '#3a3f5c', hair: '#141414', hairStyle: 'curly', shoes: '#fff', seed: 110, scale: .9 },
  trackGirl: { skin: '#a8714a', shirt: '#e63946', shorts: true, pants: '#1d3557', hair: '#141414', hairStyle: 'ponytail', shoes: '#ffffff', seed: 111, scale: .92 },
  trackBoy: { skin: '#f0c8a0', shirt: '#3b8cff', pants: '#2a2a2a', hair: '#e2b04a', hairStyle: 'short', shoes: '#ffffff', seed: 112, scale: .98 },
  grant: { skin: '#f1c9a5', shirt: '#1f3a6a', sleeve: '#1f3a6a', shirtTrim: '#ffffff', tie: '#c62f3a', pants: '#1f2a44', hair: '#e8c35a', hairStyle: 'short', shoes: '#2a1a12', seed: 113, scale: 1.1 },
  fyGirl: { skin: '#f6dcc4', shirt: '#9be15d', pants: '#3a3f5c', hair: '#8a4b22', hairStyle: 'long', shoes: '#fff', seed: 114, scale: .86 },
  histGuy: { skin: '#e2b08a', shirt: '#8a6a4a', pants: '#2a2a3a', hair: '#3b2414', hairStyle: 'short', shoes: '#333', seed: 115, scale: .97 },
  histGirl: { skin: '#f3c99b', shirt: '#ff6a3d', pants: '#2c3446', hair: '#d9a441', hairStyle: 'ponytail', shoes: '#fff', seed: 116, scale: .9 },
  roomie: { skin: '#e2b08a', shirt: '#9aa0a8', pants: '#3a3a5a', hair: '#3b2414', hairStyle: 'curly', shoes: '#333', seed: 117, scale: .97 },
  roomieM: { skin: '#e2b08a', shirt: '#9aa0a8', pants: '#3a3a5a', hair: '#3b2414', hairStyle: 'curly', shoes: '#333', seed: 117, scale: .97 },
  prof: { skin: '#e8c4a0', shirt: '#6a4a8a', pants: '#3a3a3a', hair: '#cccccc', hairStyle: 'short', glasses: true, mustache: true, shoes: '#222', seed: 118, scale: 1.1 },
});
const CAMP = ['noahE', 'sofia', 'caleb', 'june', 'priya', 'pageGuy', 'deshawn', 'trainer', 'granola', 'gdate', 'trackGirl', 'trackBoy', 'grant', 'fyGirl', 'histGuy', 'histGirl', 'roomie', 'prof'];
const EXTRA = ['lily', 'jake', 'ava', 'ben', 'max', 'zoe', 'kia', 'noah', 'jake2', 'ava2', 'zoe2', 'lily2'];
function campChars(set, names = [...CAMP, ...EXTRA]) { set.items = set.items || {}; const have = names.filter(n => !set.chars[n]); addChars(set, have); for (const n of names) Object.assign(set.chars[n].home, { x: -80, z: 0, ry: 0, y: 0 }); }
function makeCup(c = '#ffffff') { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.2, .15, .5, 16), mat(c)); g.add(b); const sl = new THREE.Mesh(new THREE.CylinderGeometry(.205, .18, .2, 16), mat('#a0683a')); sl.position.y = -.02; g.add(sl); const lid = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .07, 16), mat('#3a2a20')); lid.position.y = .28; g.add(lid); return cast(g); }
function makeShake(c) { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CylinderGeometry(.22, .2, .75, 14), mat(c))); const l = new THREE.Mesh(new THREE.CylinderGeometry(.23, .23, .12, 14), mat('#222')); l.position.y = .42; g.add(l); g.add(at(box(.05, .4, .05, '#fff', .01), .06, .65, 0)); return cast(g); }
function makeMicH() { const g = new THREE.Group(); g.add(at(box(.14, .7, .14, '#1b1b1b', .04), 0, 0, 0)); const mb = new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 10), mat('#777')); mb.position.y = .42; g.add(mb); return cast(g); }
function makeSketchbook() { const g = new THREE.Group(); g.add(at(box(1.1, .1, .8, '#1f3a5a', .03), 0, 0, 0)); g.add(at(box(1.0, .11, .7, '#fbfaf3', .01), .03, 0, 0)); return cast(g); }
function makeCampMap() { const tx = canvasTex(256, 192, (g, w, h) => { g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#334'; g.lineWidth = 3; g.strokeRect(20, 20, 80, 50); g.strokeRect(150, 30, 70, 40); g.fillStyle = '#7fc6ff'; g.beginPath(); g.ellipse(100, 140, 60, 30, 0, 0, 7); g.fill(); g.strokeRect(80, 125, 40, 25); g.strokeStyle = '#e02020'; g.lineWidth = 5; g.beginPath(); g.moveTo(100, 137); g.lineTo(200, 120); g.stroke(); g.strokeRect(180, 100, 40, 28); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .82), new THREE.MeshStandardMaterial({ map: tx, side: THREE.DoubleSide })); const g = new THREE.Group(); g.add(m); return g; }
function makeBrush() { const g = new THREE.Group(); g.add(at(box(.07, .55, .07, '#3b8cff', .02), 0, 0, 0)); g.add(at(box(.09, .12, .1, '#ffffff', .01), 0, .3, .04)); return cast(g); }
function makeClipboard() { const g = new THREE.Group(); g.add(at(box(.6, .8, .05, '#8a5a3a', .02), 0, 0, 0)); g.add(at(box(.5, .6, .02, '#ffffff', .01), 0, -.04, .035)); return cast(g); }
function campItems(set) {
  item(set, 'cup', makeCup(), [0, 0, 0]); item(set, 'cup2', makeCup(), [0, 0, 0]); item(set, 'cupF', makeCup(), [0, 0, 0]);
  item(set, 'granola', box(.5, .14, .2, '#c98a3a', .04), [0, 0, 0]); item(set, 'shake1', makeShake('#9b59d0'), [0, 0, 0]); item(set, 'shake2', makeShake('#ff79b0'), [0, 0, 0]);
  item(set, 'sbook', makeSketchbook(), [0, 0, 0]); item(set, 'sbookO', makeSketch(), [0, 0, 0]); item(set, 'map', makeCampMap(), [0, 0, 0]);
  item(set, 'pen', box(.07, .5, .07, '#e02020', .02), [0, 0, 0]); item(set, 'cereal', makeCereal(), [0, 0, 0]); item(set, 'mic', makeMicH(), [0, 0, 0]);
  item(set, 'phone', makePhone(), [0, 0, 0]); item(set, 'brush', makeBrush(), [0, 0, 0]); item(set, 'book', box(.62, .82, .12, '#8a3b2a', .03), [0, 0, 0]); item(set, 'book2', box(.62, .82, .12, '#2f5bb8', .03), [0, 0, 0]);
  item(set, 'clip', makeClipboard(), [0, 0, 0]); item(set, 'confetti', new THREE.Group(), [0, 0, 0]);
}
function signPlane(text, w, h, bg, fg, size = 90) { return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: textTex(text, { bg, fg, size, w: Math.round(128 * w / h) * 2, h: 256 }) })); }
function cBrickTex(rx = 6, ry = 4) { const t = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#b5523b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8d6c0'; g.lineWidth = 3; for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (y / 32) % 2 ? 0 : 32; x < w; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; }
function campBuilding(S, x, z, w, h, d, ry = 0, col) { const g = new THREE.Group(); g.add(at(box(w, h, d, new THREE.MeshStandardMaterial({ map: cBrickTex(w / 4, h / 4), color: col || '#ffffff' }), 0), 0, h / 2, 0));
  g.add(at(box(w + .6, .6, d + .6, '#e8e0d0', .05), 0, h + .3, 0)); for (let fy = 0; fy < Math.floor(h / 4); fy++) for (let fx = 0; fx < Math.floor(w / 4); fx++) { const wx = -w / 2 + 2 + fx * 4; g.add(at(box(1.8, 2.2, .2, '#bfe4ff', .03), wx, 2.6 + fy * 4, d / 2 + .05)); g.add(at(box(2.1, .2, .3, '#ffffff', .02), wx, 1.4 + fy * 4, d / 2 + .1)); }
  g.position.set(x, 0, z); g.rotation.y = ry; S.add(cast(g)); return g; }
function cLamp(S, x, z) { S.add(at(box(.25, 6, .25, '#2a2a2a', .05), x, 3, z)); const b = new THREE.Mesh(new THREE.SphereGeometry(.45, 12, 10), new THREE.MeshStandardMaterial({ color: '#fff6d0', emissive: '#ffe9a0', emissiveIntensity: .6 })); b.position.set(x, 6.2, z); S.add(b); }
function cBench(S, x, z, ry = 0) { const g = new THREE.Group(); g.add(at(box(4, .25, 1.2, '#8a5a3a', .04), 0, 1.6, 0)); g.add(at(box(4, 1.2, .2, '#8a5a3a', .04), 0, 2.3, -.65)); for (const dx of [-1.7, 1.7]) g.add(at(box(.2, 1.5, 1, '#444', .02), dx, .75, 0)); g.position.set(x, 0, z); g.rotation.y = ry; S.add(cast(g)); return g; }
// QUAD: open lawn, paved cross at x=0 / z=0, clock tower at (0,0,-40), halls left/right, Hall with steps at back-left (-24,-20), sunset bench at (16,0,10)
export function campQuad(mode = 'day') { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  const sk = mode === 'sunset' ? [['0', '#4a3a8a'], ['.5', '#ff7a5a'], ['1', '#ffd08a']] : mode === 'grey' ? [['0', '#8a96a6'], ['1', '#c9d2dc']] : [['0', '#4aa6ff'], ['1', '#dff3ff']];
  S.background = canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); for (const [p, c] of sk) gr.addColorStop(+p, c); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  lights(S, mode === 'sunset' ? { sunPos: [-30, 10, -10], sunI: 1.9, hemi: 1.3, sun: '#ffb070', sky: '#ffc0a0', ground: '#6a7a4a', shadowSize: 40 } : { sunPos: [-14, 26, 18], sunI: 2.3, hemi: 1.6, shadowSize: 40 });
  S.add(at(plane(300, 300, mat(mode === 'sunset' ? '#7fb85a' : '#79c95e')), 0, -.01, 0));
  const pv = mat('#d8cdb8'); S.add(at(plane(5, 120, pv), 0, .01, -10)); S.add(at(plane(120, 5, pv), 0, .012, 0));
  const fn = new THREE.Mesh(new THREE.CylinderGeometry(3, 3.2, .8, 24), mat('#cfc8bb')); fn.position.set(0, .4, 0); S.add(fn); const fw = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, .1, 24), mat('#5ab8e8')); fw.position.set(0, .82, 0); S.add(fw);
  // clock tower
  const tw = new THREE.Group(); tw.add(at(box(7, 24, 7, new THREE.MeshStandardMaterial({ map: cBrickTex(2, 6) }), 0), 0, 12, 0)); tw.add(at(box(7.6, .6, 7.6, '#e8e0d0', .05), 0, 24.3, 0));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 7, 4), mat('#3a4a5a')); roof.position.y = 28; roof.rotation.y = Math.PI / 4; tw.add(roof);
  const ct = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#fffbe8'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = '#222'; g.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.fillStyle = '#222'; g.fillRect(128 + Math.sin(a) * 100 - 4, 128 - Math.cos(a) * 100 - 4, 8, 8); } g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 50); g.stroke(); g.beginPath(); g.moveTo(128, 128); g.lineTo(180, 150); g.stroke(); });
  const face = new THREE.Mesh(new THREE.CircleGeometry(2.6, 32), new THREE.MeshStandardMaterial({ map: ct })); face.position.set(0, 19, 3.56); tw.add(face);
  tw.position.set(0, 0, -44); S.add(cast(tw)); set.tower = tw;
  campBuilding(S, -34, -8, 16, 14, 34, Math.PI / 2); campBuilding(S, 34, -8, 16, 14, 34, -Math.PI / 2); campBuilding(S, -16, -46, 18, 12, 12); campBuilding(S, 18, -46, 18, 12, 12);
  // hall with steps (back-left), facing +z ; steps from z -14 (top) to z -10 (bottom)
  campBuilding(S, -22, -22, 20, 13, 12, 0, '#f0e6dc'); for (let i = 0; i < 5; i++) S.add(at(box(12, .45 * (5 - i), 1.1, '#d6d0c6', .02), -22, .45 * (5 - i) / 2, -15.6 + i * 1.1));
  S.add(at(box(3.2, 4.4, .3, '#6b4423', .05), -22, 4.5, -15.9)); const hs = signPlane('UNIVERSITY HALL', 9, 1.1, '#1d3557', '#ffd34d', 100); hs.position.set(-22, 9, -15.9); S.add(hs);
  for (const [x, z] of [[-8, 8], [8, 8], [-8, -12], [8, -12], [-14, 14], [14, -24], [-6, -26], [24, 14], [-26, 6], [26, 2]]) { const t = makeTree(8, 1); t.position.set(x, 0, z); S.add(t); }
  for (const [x, z] of [[-3.6, -14], [3.6, -22], [12, 3.6], [-12, -3.6]]) cLamp(S, x, z);
  set.bench = cBench(S, 16, 10, 0); cBench(S, -10, 3.4, 0);
  if (mode === 'sunset') { const sun = new THREE.Mesh(new THREE.CircleGeometry(8, 32), new THREE.MeshBasicMaterial({ color: '#ffd08a', fog: false })); sun.position.set(30, 14, -140); S.add(sun); }
  campChars(set); campItems(set); return set; }
// CAFE: campus cafe = cafeteria with counter (June behind counter at z -10, x -1..9), tables ±5 / 0,-6.5,6.5
export function campCafe(dining = false) { const set = buildCafe(); offAll(set); const S = set.scene; campChars(set);
  const sg = signPlane(dining ? 'DINING HALL' : 'CAMPUS CAFÉ', 8.4, 1.7, dining ? '#1d3557' : '#6b3f22', '#ffe9c0', 110); sg.position.set(3, 7.4, -12.2); S.add(sg);
  if (!dining) { S.add(at(box(2.0, 1.6, 1.2, '#2a2a2a', .1), 8.5, 3.5, -11.3)); S.add(at(box(.3, .5, .3, '#aaa', .02), 8.5, 2.9, -10.6)); const mb = signPlane('LATTE $3 · TEA $2 · MUFFIN $2', 9, 1.2, '#2a2a2a', '#ffffff', 70); mb.position.set(-7, 6, -12.2); S.add(mb); }
  campItems(set); return set; }
export function campLecture() { const set = buildClass(); offAll(set); campChars(set); const S = set.scene; set.boards.def = boardTex(['MEDIA STUDIES 101', 'LECTURE 4: AUDIENCES']); set.boards.hist = boardTex(['HISTORY 210', 'THE FRENCH REVOLUTION']); set.board.material.map = set.boards.def; campItems(set); return set; }
export function campLib() { const set = mafLib(); offAll(set); campChars(set); campItems(set); return set; }
export function campGym() { const set = mafGym(); offAll(set); campChars(set); const S = set.scene; S.add(at(box(6, 2.4, 1.6, '#2f5bb8', .08), -6, 1.2, 6)); S.add(at(box(6.2, .2, 1.8, '#e8e8e8', .03), -6, 2.5, 6)); const fd = signPlane('FRONT DESK', 4, .8, '#ffd34d', '#1d3557', 90); fd.position.set(-6, 1.4, 6.82); S.add(fd); campItems(set); return set; }
export function campDorm(night = false) { const set = buildRoom(); offAll(set); campChars(set); const S = set.scene; if (night) { S.background = new THREE.Color('#0e1433'); nightify(S, .45); } campItems(set); return set; }
export function campBath() { const set = buildBath(); offAll(set); campChars(set, ['noahE', 'noahM', 'roomie', 'roomieM']); campItems(set); return set; }
export function campStairs() { const set = mafStairs(); offAll(set); campChars(set); for (const k of ['trayF', 'fries', 'rice']) { set.items[k].visible = false; set.items[k].userData.def = false; } campItems(set); return set; }
// SKETCH CLUB: art room, big table at (0,?,0) x -5..5, easels along back, window left
export function campSketch() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#f4e9d8');
  lights(S, { sunPos: [-10, 16, 8], sunI: 1.8, hemi: 1.6, shadowSize: 18 });
  const ft = tileTex('#d9c4a0', '#cbb48e', 2); ft.repeat.set(10, 8); S.add(at(plane(28, 24, texMat(ft)), 0, 0, 0));
  S.add(at(box(28, 11, .4, '#9cc9b8', 0), 0, 5.5, -10)); S.add(at(box(.4, 11, 24, '#b5d8cb', 0), -12, 5.5, 0));
  for (const z of [-5, 1]) { S.add(at(box(.2, 3.6, 4, '#ffffff', .03), -11.75, 5.6, z)); S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.2), new THREE.MeshBasicMaterial({ color: '#ffd9a8' })), -11.6, 5.6, z, Math.PI / 2)); }
  const sg = signPlane('SKETCH CLUB', 7, 1.4, '#ff7a3d', '#ffffff', 100); sg.position.set(0, 8.3, -9.75); S.add(sg);
  for (let i = 0; i < 5; i++) { const x = -9 + i * 4.5; const e = new THREE.Group(); e.add(at(box(.15, 5, .15, '#8a5a3a', .02), -.8, 2.5, 0)); e.add(at(box(.15, 5, .15, '#8a5a3a', .02), .8, 2.5, 0)); e.add(at(box(2.4, 1.9, .12, '#fbfaf3', .02), 0, 3.6, .15));
    const cv = canvasTex(128, 100, (g, w, h) => { g.fillStyle = '#fbfaf3'; g.fillRect(0, 0, w, h); g.fillStyle = ['#ff7a3d', '#3b8cff', '#2fb36b', '#b06cff', '#ffcf3b'][i]; g.beginPath(); g.arc(40 + i * 8, 50, 26, 0, 7); g.fill(); g.fillStyle = '#334'; g.fillRect(70, 30, 30, 50); }); const p = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.7), new THREE.MeshStandardMaterial({ map: cv })); p.position.set(0, 3.6, .22); e.add(p);
    e.position.set(x, 0, -8); S.add(cast(e)); }
  S.add(at(box(11, .3, 4, '#c8a070', .04), 0, 2.4, 0)); for (const [a, b] of [[-5, -1.6], [5, -1.6], [-5, 1.6], [5, 1.6]]) S.add(at(box(.25, 2.3, .25, '#8a6a4a', .02), a, 1.15, b));
  for (const x of [-3, 0, 3]) for (const z of [-3, 3]) { S.add(at(box(1.3, .2, 1.3, '#ff9f43', .05), x, 1.5, z)); for (const [a, b] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]]) S.add(at(box(.12, 1.5, .12, '#777', .02), x + a, .75, z + b)); }
  for (let i = 0; i < 6; i++) S.add(at(box(.4, .7, .4, ['#ff4d6d', '#3b8cff', '#ffcf3b', '#2fb36b', '#b06cff', '#ff7a3d'][i], .1), -4 + i * .6, 2.9, -1.2));
  campChars(set); campItems(set); return set; }
// RADIO studio: desk with mixer at (0,?, -3), mic arm, couch right (6,0,0), ON AIR sign
export function campRadio() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#1c2440');
  lights(S, { sunPos: [-6, 14, 10], sunI: 1.5, hemi: 1.4, shadowSize: 14 });
  S.add(at(plane(24, 20, mat('#3a3f5c')), 0, 0, 0)); const fm = canvasTex(64, 64, (g, w, h) => { g.fillStyle = '#2a3150'; g.fillRect(0, 0, w, h); g.fillStyle = '#353d62'; for (let y = 0; y < h; y += 16) for (let x = (y / 16) % 2 ? 0 : 8; x < w; x += 16) g.fillRect(x, y, 8, 8); }); fm.wrapS = fm.wrapT = THREE.RepeatWrapping; fm.repeat.set(12, 6);
  S.add(at(box(24, 10, .4, new THREE.MeshStandardMaterial({ map: fm }), 0), 0, 5, -8)); S.add(at(box(.4, 10, 20, new THREE.MeshStandardMaterial({ map: fm }), 0), -10, 5, 0));
  const on = new THREE.Mesh(new THREE.PlaneGeometry(4, 1.2), new THREE.MeshStandardMaterial({ map: textTex('ON AIR', { bg: '#c00', fg: '#fff', size: 100, w: 512, h: 150 }), emissive: '#ff2020', emissiveIntensity: .5 })); on.position.set(-2, 7.5, -7.75); S.add(on);
  S.add(at(box(8, .3, 3, '#5a4030', .04), -2, 2.4, -4)); S.add(at(box(8, 2.2, .2, '#4a3020', .03), -2, 1.2, -5.4)); S.add(at(box(3, .3, 1.6, '#222', .05), -2, 2.7, -4.2));
  for (let i = 0; i < 8; i++) S.add(at(box(.15, .2, .15, ['#ff4d4d', '#ffd34d', '#2fb36b'][i % 3], .02), -3.2 + i * .35, 2.95, -4.2));
  S.add(at(box(.12, 1.6, .12, '#333', .02), -.6, 3.3, -3.4)); const mh = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, .6, 14), mat('#555')); mh.rotation.x = Math.PI / 2.4; mh.position.set(-.6, 4.1, -3.0); S.add(mh);
  const cm = mat('#c0392b'); S.add(at(box(6, 1.2, 2.6, cm, .2), 6, .9, -4.5)); S.add(at(box(6, 2.2, .7, cm, .2), 6, 2, -5.6)); for (const s of [-1, 1]) S.add(at(box(.7, 1.8, 2.6, cm, .2), 6 + s * 3.1, 1.3, -4.5));
  campChars(set); campItems(set); return set; }
export function campDark() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }; set.scene.background = new THREE.Color('#10121c'); lights(set.scene, { sunI: 1.4, hemi: 1.1 }); set.scene.add(at(plane(120, 120, mat('#1c1e2c')), 0, 0, 0)); campChars(set); campItems(set); return set; }
export const CAMPUS_BUILD = { quad: () => campQuad('day'), quadS: () => campQuad('sunset'), quadG: () => campQuad('grey'), cafe: () => campCafe(false), dining: () => campCafe(true), lecture: campLecture, lib: campLib, gym: campGym, dorm: () => campDorm(false), dormN: () => campDorm(true), bath: campBath, stairs: campStairs, sketch: campSketch, radio: campRadio, dark: campDark };

// ================= FREEZE (time-pause story: Ethan Park & Sofia Reyes) =================
Object.assign(CAST, {
  ethan: { skin: '#f1cfa8', shirt: '#3b6fd6', hood: '#2f5bb8', pants: '#7a6e58', hair: '#1b1410', hairStyle: 'spiky', shoes: '#ffffff', seed: 201, scale: .95 },
  ethanK: { skin: '#f1cfa8', shirt: '#ffcf3b', pants: '#3a4a6a', hair: '#1b1410', hairStyle: 'spiky', shoes: '#ffffff', seed: 202, scale: .6 },
  sofiaR: { skin: '#d9a27a', shirt: '#c0392b', pants: '#2c3446', hair: '#2a1610', hairStyle: 'long', shoes: '#ffffff', earrings: true, seed: 203, scale: .9 },
  sofiaK: { skin: '#d9a27a', shirt: '#ff79b0', pants: '#5b6fd6', hair: '#2a1610', hairStyle: 'ponytail', shoes: '#ffffff', seed: 204, scale: .56 },
  barista: { skin: '#f6d3b3', shirt: '#ffffff', apron: '#2e8b57', pants: '#3a3a3a', hair: '#6b3a1a', hairStyle: 'bun', shoes: '#333', seed: 205, scale: .92 },
  sneezer: { skin: '#e2b08a', shirt: '#8a6a4a', pants: '#2a2a3a', hair: '#3b2414', hairStyle: 'short', glasses: true, shoes: '#333', seed: 206, scale: 1.0 },
  grandma: { skin: '#f0d0b4', shirt: '#b06cff', pants: '#5a4a6a', hair: '#e6e6e6', hairStyle: 'bun', glasses: true, shoes: '#6a4a3a', seed: 207, scale: .95 },
  nina: { skin: '#f1cfa8', shirt: '#ffffff', sleeve: '#ffffff', pants: '#2a2a3a', hair: '#1b1410', hairStyle: 'ponytail', glasses: true, shoes: '#333', seed: 208, scale: .95 },
  dylan: { skin: '#f1c9a5', shirt: '#2b2b33', sleeve: '#2b2b33', shirtTrim: '#ffffff', tie: '#7a2a8a', pants: '#2b2b33', hair: '#8a5a2a', hairStyle: 'short', shoes: '#111', seed: 209, scale: 1.06 },
  janitor: { skin: '#c68e5e', shirt: '#5a7a9a', pants: '#3a4a5a', hair: '#3a3a3a', hairStyle: 'cap', cap: '#5a7a9a', mustache: true, shoes: '#222', seed: 210, scale: 1.05 },
  teamA: { skin: '#e2b08a', shirt: '#2fb36b', pants: '#ffffff', hair: '#3b2414', hairStyle: 'short', shoes: '#111', seed: 211, scale: .95 },
  teamB: { skin: '#8d5a3c', shirt: '#e63946', pants: '#ffffff', hair: '#141414', hairStyle: 'curly', shoes: '#111', seed: 212, scale: .95 },
  fairMan: { skin: '#e2b08a', shirt: '#ff9f43', pants: '#3a3a5a', hair: '#3b2414', hairStyle: 'short', seed: 213, scale: 1.05 },
});
const FCAST = ['ethan', 'ethanK', 'sofiaR', 'sofiaK', 'barista', 'sneezer', 'grandma', 'nina', 'caleb', 'dylan', 'prof', 'janitor', 'teamA', 'teamA2', 'teamB', 'teamB2', 'fairMan', 'fairMan2', ...EXTRA];
function fChars(set) { campChars(set, FCAST); fItems(set); return set; }
function makeLatte() { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(.26, .2, .7, 18), new THREE.MeshStandardMaterial({ color: '#c8e6f0', transparent: true, opacity: .55 })); g.add(c); const l = new THREE.Mesh(new THREE.CylinderGeometry(.24, .19, .5, 18), mat('#9a6a42')); l.position.y = -.08; g.add(l); const lid = new THREE.Mesh(new THREE.CylinderGeometry(.27, .27, .05, 18), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .7 })); lid.position.y = .37; g.add(lid); g.add(at(box(.04, .5, .04, '#2fb36b', .01), .06, .55, 0)); return cast(g); }
function makeDrops(n = 40, r = 1.1, col = '#7a4a26') { const g = new THREE.Group(); const m = mat(col, { r: .2 }); let s = 3; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.05 + rnd() * .07, 8, 6), m); d.position.set((rnd() - .5) * 2 * r, (rnd() - .5) * 1.4 * r, (rnd() - .5) * 2 * r); g.add(d); } return g; }
function makeRainDrops(n = 220) { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: '#bfe4ff', transparent: true, opacity: .8 }); let s = 9; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .45, 5), m); d.position.set((rnd() - .5) * 26, rnd() * 11, (rnd() - .5) * 20); g.add(d); } return g; }
function makeStopwatch() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, .12, 20), mat('#d8d8d8')); b.rotation.x = Math.PI / 2; g.add(b); const f = new THREE.Mesh(new THREE.CircleGeometry(.22, 20), mat('#ffffff')); f.position.z = .065; g.add(f); g.add(at(box(.08, .14, .08, '#999', .02), 0, .34, 0)); g.add(at(box(.02, .16, .01, '#e02020', .005), 0, .06, .07)); return cast(g); }
function makePeas() { const g = new THREE.Group(); g.add(at(box(.8, 1.0, .3, '#3fae4a', .12), 0, 0, 0)); const lb = new THREE.Mesh(new THREE.PlaneGeometry(.6, .35), new THREE.MeshStandardMaterial({ map: textTex('PEAS', { bg: '#ffffff', fg: '#2a7a2a', size: 90, w: 256, h: 140 }) })); lb.position.set(0, .1, .16); g.add(lb); return cast(g); }
function FmakeBall() { const b = new THREE.Mesh(new THREE.SphereGeometry(.45, 18, 14), new THREE.MeshStandardMaterial({ map: canvasTex(128, 64, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(12 + i * 22, 18 + (i % 2) * 28, 8, 0, 7); g.fill(); } }) })); return cast(b); }
function makeModel() { const g = new THREE.Group(); g.add(at(box(3.4, .12, 2.4, '#e8e4da', .02), 0, 0, 0)); g.add(at(box(2.2, .8, 1.3, '#fbfaf6', .02), -.2, .46, -.1)); g.add(at(box(2.4, .08, 1.5, '#cfc8b8', .01), -.2, .9, -.1)); for (let i = 0; i < 6; i++) { const t = new THREE.Mesh(new THREE.SphereGeometry(.14, 8, 6), mat('#4caf50')); t.position.set(-.9 + (i % 3) * .5, 1.04, -.4 + Math.floor(i / 3) * .5); g.add(t); } for (let i = 0; i < 5; i++) { const t = new THREE.Group(); t.add(at(box(.05, .3, .05, '#8a5a3a', .01), 0, .15, 0)); const c = new THREE.Mesh(new THREE.SphereGeometry(.16, 8, 6), mat('#2f9a44')); c.position.y = .36; t.add(c); t.position.set(1.35, .06, -1 + i * .5); g.add(t); } for (const x of [-1, -.4, .2, .7]) g.add(at(box(.3, .4, .02, '#9fd3ff', .005), x, .5, .56)); return cast(g); }
function makeJarG() { const g = new THREE.Group(); const j = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .7, 16), new THREE.MeshStandardMaterial({ color: '#cfeaf2', transparent: true, opacity: .6 })); g.add(j); const f = new THREE.Mesh(new THREE.CylinderGeometry(.27, .27, .45, 16), mat('#e0a030')); f.position.y = -.1; g.add(f); const l = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .12, 16), mat('#d33')); l.position.y = .4; g.add(l); return cast(g); }
function makeNotebookR() { const g = new THREE.Group(); g.add(at(box(.6, .82, .1, '#c0392b', .03), 0, 0, 0)); return cast(g); }
function FmakeFlashlight() { const g = new THREE.Group(); g.add(at(box(.14, .55, .14, '#333', .05), 0, 0, 0)); const l = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .05, 12), new THREE.MeshStandardMaterial({ color: '#fff8c0', emissive: '#fff3a0', emissiveIntensity: 1 })); l.position.y = .29; g.add(l); return cast(g); }
function makeTrayStack(n = 8) { const g = new THREE.Group(); for (let i = 0; i < n; i++) g.add(at(box(1.5, .08, 1.0, i === n - 1 ? '#e05a5a' : '#e8ecf2', .02), 0, i * .12, 0)); return cast(g); }
function makePlastic() { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.4), new THREE.MeshStandardMaterial({ color: '#dff4ff', transparent: true, opacity: .45, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; const g = new THREE.Group(); g.add(m); return g; }
function makeRemote() { return box(.25, .6, .1, '#222', .05); }
function makeTape2() { const g = new THREE.Group(); g.add(at(box(.6, .06, .5, '#ffffff', .02), 0, 0, 0)); return g; }
function fItems(set) {
  item(set, 'latte', makeLatte(), [0, 0, 0]); item(set, 'latte2', makeLatte(), [0, 0, 0]); item(set, 'drops', makeDrops(), [0, 0, 0]);
  item(set, 'raindrops', makeRainDrops(), [0, 0, 0]); item(set, 'stopwatch', makeStopwatch(), [0, 0, 0]); item(set, 'peas', makePeas(), [0, 0, 0]);
  item(set, 'ball', FmakeBall(), [0, 0, 0]); item(set, 'model', makeModel(), [0, 0, 0]); item(set, 'jarG', makeJarG(), [0, 0, 0]);
  item(set, 'notebookR', makeNotebookR(), [0, 0, 0]); item(set, 'flash', FmakeFlashlight(), [0, 0, 0]); item(set, 'trays', makeTrayStack(), [0, 0, 0]);
  item(set, 'plastic', makePlastic(), [0, 0, 0]); item(set, 'remote', makeRemote(), [0, 0, 0]); item(set, 'pencil', box(.06, .55, .06, '#ffcf3b', .02), [0, 0, 0]);
  item(set, 'pen2', box(.07, .5, .07, '#2f5bb8', .02), [0, 0, 0]); item(set, 'tray', makeTray(false), [0, 0, 0]); item(set, 'wdrops', makeDrops(16, .5, '#7fc8ff'), [0, 0, 0]); item(set, 'wdrops2', makeDrops(16, .5, '#7fc8ff'), [0, 0, 0]); item(set, 'trophy', makeTrophy(), [0, 0, 0]); item(set, 'laptop', (() => { const g = new THREE.Group(); g.add(at(box(1.2, .06, .8, '#3a3a40', .02), 0, 0, 0)); const sc = at(box(1.2, .8, .05, '#3a3a40', .02), 0, .42, -.4); g.add(sc); g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.05, .65), new THREE.MeshBasicMaterial({ color: '#9fd3ff' })), 0, .42, -.37)); return cast(g); })(), [0, 0, 0]); item(set, 'plate', makePlate(), [0, 0, 0]); item(set, 'icecream', (() => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(.16, .45, 10), mat('#d9a35f')); c.rotation.x = Math.PI; g.add(c); const s = new THREE.Mesh(new THREE.SphereGeometry(.19, 10, 8), mat('#ffd1e0')); s.position.y = .3; g.add(s); return cast(g); })(), [0, 0, 0]);
  item(set, 'balloon', (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(.55, 14, 12), mat('#ff4d6d')); b.scale.y = 1.2; b.position.y = 2; g.add(b); g.add(at(box(.02, 2, .02, '#eee', 0), 0, 1, 0)); return g; })(), [0, 0, 0]);
}
function fBoards(set, extra) { if (set.boards) Object.assign(set.boards, extra); }
// kitchen (grandma): shelf at y 5.4 z -5.6 x -1 ; grandma stands (-1,0,-3.4) facing +z
export function fKitchen() { const set = buildHome(); offAll(set); const S = set.scene; S.add(at(box(3.2, .2, 1.0, '#8a6a4a', .03), -1, 5.3, -5.6)); for (const k of ['halfA', 'halfB', 'bottle', 'lunchbag']) if (set.items[k]) { set.items[k].visible = false; set.items[k].userData.def = false; } return fChars(set); }
export function fCafe(dining = false) { const set = campCafe(dining); return fChars(set); }
export function fLecture() { const set = campLecture(); fBoards(set, { slideF: boardTex(['SLIDE 3 / 12', '⏳ FROZEN...']), slideOK: boardTex(['SLIDE 4: THE ROOF GARDEN', '🌿 FLOOD-PROOF LIBRARY']), rehearse: boardTex(['SHOWCASE REHEARSAL', 'SOFIA REYES · ARCH 301']), exam: boardTex(['MIDTERM EXAM', 'PENS DOWN AT 11:00']), thermo: boardTex(['THERMODYNAMICS', 'Q = m c ΔT']), arch: boardTex(['ARCH SHOWCASE', 'REHEARSAL']), lab: boardTex(['PHYSICS LAB', 'EXPERIMENT 7: TIME?']) }); return fChars(set); }
export function fLib() { return fChars(campLib()); }
export function fQuad(mode = 'day') { const set = campQuad(mode); return fChars(set); }
export function fDorm(night = false) { return fChars(campDorm(night)); }
export function fStreet() { const set = billStreet(); offAll(set); item(set, 'bus', makeBus(), [0, 0, 4.5]); return fChars(set); }
// soccer field: lawn with lines, goal at x -22 (mouth facing +x)
export function fField() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4aa6ff'); gr.addColorStop(1, '#dff3ff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  lights(S, { sunPos: [-14, 26, 18], sunI: 2.3, hemi: 1.6, shadowSize: 50 });
  const ft = canvasTex(64, 64, (g, w, h) => { g.fillStyle = '#5cbf4e'; g.fillRect(0, 0, w, h); g.fillStyle = '#54b346'; g.fillRect(0, 0, w / 2, h); }); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(12, 1);
  S.add(at(plane(240, 160, new THREE.MeshStandardMaterial({ map: ft, roughness: .95 })), 0, -.01, 0));
  const wl = mat('#ffffff'); for (const z of [-16, 16]) S.add(at(plane(60, .3, wl), 0, .01, z)); for (const x of [-26, 0, 26]) S.add(at(plane(.3, 32, wl), x, .012, 0));
  const ring = new THREE.Mesh(new THREE.RingGeometry(5, 5.3, 40), wl); ring.rotation.x = -Math.PI / 2; ring.position.y = .013; S.add(ring);
  const goal = (x, s) => { const g = new THREE.Group(); const pm = mat('#ffffff'); g.add(at(box(.3, 4.4, .3, pm, .05), 0, 2.2, -4)); g.add(at(box(.3, 4.4, .3, pm, .05), 0, 2.2, 4)); g.add(at(box(.3, .3, 8.3, pm, .05), 0, 4.4, 0)); const net = new THREE.Mesh(new THREE.PlaneGeometry(8, 4.4), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .25, side: THREE.DoubleSide })); net.rotation.y = Math.PI / 2; net.position.set(-2 * s, 2.2, 0); g.add(net); g.position.set(x, 0, 0); S.add(cast(g)); };
  goal(-26, 1); goal(26, -1);
  for (let i = 0; i < 3; i++) S.add(at(box(30, .3, 1.2, '#9aa0a8', .02), 0, .5 + i * .7, 20 + i * 1.2));
  for (const [x, z] of [[-40, -30], [-20, -34], [0, -36], [20, -34], [40, -30]]) { const t = makeTree(10, 1.2); t.position.set(x, 0, z); S.add(t); }
  return fChars(set); }
// architecture studio: big table (0,?,0) with the model; ceiling drip point above model
export function fStudio(night = false) { const set = campSketch(); const S = set.scene; const sg = signPlane('ARCHITECTURE STUDIO', 8, 1.5, '#2b2b33', '#ffd34d', 90); sg.position.set(0, 8.3, -9.7); S.add(sg);
  if (night) { S.background = new THREE.Color('#141a2e'); nightify(S, .55); }
  return fChars(set); }
// pipe room upstairs: pipes on back wall, red valve wheel at (2, 3.6, -5.6)
export function fPipe() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#20242c');
  lights(S, { sunPos: [-6, 14, 10], sunI: 1.2, hemi: 1.0, shadowSize: 14 });
  S.add(at(plane(24, 18, mat('#4a4f5a')), 0, 0, 0)); S.add(at(box(24, 10, .4, '#5a5f6a', 0), 0, 5, -6.2)); S.add(at(box(.4, 10, 18, '#555a64', 0), -10, 5, 0));
  const pm = mat('#9aa0a8', { r: .3 }); for (const y of [5.8, 7.2]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, 22, 12), pm); p.rotation.z = Math.PI / 2; p.position.set(0, y, -5.6); S.add(p); }
  const v = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 2.2, 12), pm); v.position.set(2, 4.7, -5.6); S.add(v);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(.7, .12, 8, 20), mat('#d62828')); wheel.position.set(2, 3.6, -5.0); S.add(wheel); set.wheel = wheel;
  const ws = signPlane('SHUTOFF VALVE', 3, .6, '#ffd34d', '#111', 70); ws.position.set(2, 2.2, -5.95); S.add(ws);
  return fChars(set); }
// rooftop at night: parapet at z -6, skyline beyond, sit on parapet bench (y top 1.6)
export function fRoof() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b1030'); gr.addColorStop(.7, '#2a2a6a'); gr.addColorStop(1, '#6a4a7a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  lights(S, { sunPos: [8, 14, 12], sunI: 1.7, hemi: 1.7, sun: '#d8e0ff', sky: '#9aa8ff', ground: '#5a5a7a', shadowSize: 20 });
  S.add(at(plane(40, 30, mat('#5a5a66')), 0, 0, 2)); S.add(at(box(40, 1.6, .6, '#7a7a86', .03), 0, .8, -6));
  for (let i = 0; i < 24; i++) { const h = 8 + (i * 37) % 22, x = -60 + i * 5.2, z = -40 - (i % 3) * 8; const b = box(4.2, h, 4, '#1c2244', 0, { cast: false }); b.position.set(x, h / 2 - 8, z); S.add(b); for (let k = 0; k < 6; k++) { const wdw = new THREE.Mesh(new THREE.PlaneGeometry(.5, .6), new THREE.MeshBasicMaterial({ color: (i + k) % 3 ? '#ffd98a' : '#2a3060' })); wdw.position.set(x - 1.2 + (k % 3) * 1.2, h - 9.5 - Math.floor(k / 3) * 2, z + 2.02); S.add(wdw); } }
  const moon = new THREE.Mesh(new THREE.CircleGeometry(4, 32), new THREE.MeshBasicMaterial({ color: '#f4f0d8', fog: false })); moon.position.set(30, 30, -90); S.add(moon);
  for (let i = 0; i < 80; i++) { const s = new THREE.Mesh(new THREE.CircleGeometry(.15, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' })); s.position.set(-90 + (i * 47) % 180, 20 + (i * 29) % 40, -95); S.add(s); }
  return fChars(set); }
// street fair (flashback): stage at z -10 with light rig, banners, balloons
export function fFair() { const set = campQuad('sunset'); const S = set.scene;
  S.add(at(box(14, 1.2, 6, '#5a3a22', .03), 0, .6, -10)); for (const x of [-6.6, 6.6]) S.add(at(box(.4, 9, .4, '#333', .02), x, 4.5, -12.6)); S.add(at(box(13.6, .4, .4, '#333', .02), 0, 9, -12.6));
  const rig = new THREE.Group(); rig.add(at(box(.3, 5.6, .3, '#2a2a2a', .02), 0, 2.8, 0)); rig.add(at(box(2.4, .3, .3, '#2a2a2a', .02), 0, 5.6, 0)); for (const x of [-1, 0, 1]) rig.add(at(box(.5, .5, .6, '#111', .05), x, 5.2, .3)); set.items = set.items || {}; item(set, 'rig', cast(rig), [4.6, 0, -6.6], true);
  const cols = ['#ff4d6d', '#ffd34d', '#3b8cff', '#2fb36b', '#b06cff']; for (let i = 0; i < 14; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.45, .9, 3), mat(cols[i % 5])); f.rotation.x = Math.PI; f.position.set(-6.4 + i * .98, 8.4, -12.6); S.add(f); }
  const sg = signPlane('SUMMER STREET FAIR', 8, 1.2, '#ff4d6d', '#ffffff', 90); sg.position.set(0, 9.8, -12.5); S.add(sg);
  for (const [x, c] of [[-12, '#ff9f43'], [12, '#3b8cff']]) { S.add(at(box(4, 3, 3, c, .05), x, 1.5, -6)); S.add(at(box(4.6, .3, 3.6, '#ffffff', .05), x, 3.2, -6)); }
  set.items = set.items || {}; return fChars(set); }
export function fDark() { return fChars(campDark()); }
export const FREEZE_BUILD = { cafe: () => fCafe(false), dining: () => fCafe(true), lecture: fLecture, lib: fLib, quad: () => fQuad('day'), quadG: () => fQuad('grey'), quadN: () => fQuad('sunset'), field: fField, studio: () => fStudio(false), studioN: () => fStudio(true), pipe: fPipe, roof: fRoof, kitchen: fKitchen, fair: fFair, street: fStreet, dorm: () => fDorm(false), dark: fDark };

// ================= LIFT (elevator story: Arman & Zara) =================
Object.assign(CAST, {
  arman: { skin: '#c99a72', shirt: '#2a7f8f', hood: '#22707e', pants: '#2c3446', hair: '#1b1410', hairStyle: 'short', shoes: '#ffffff', backpack: '#e8a317', seed: 301, scale: .95 },
  zara: { skin: '#d8a57e', shirt: '#e8c547', sleeve: '#f2f2f2', pants: '#3a3f5c', hair: '#1b0f0a', hairStyle: 'long', earrings: true, shoes: '#c0392b', seed: 302, scale: .9 },
  kabir: { skin: '#b07850', shirt: '#ff7a3d', pants: '#2a3350', hair: '#141414', hairStyle: 'curly', shoes: '#ffffff', seed: 303, scale: 1.0 },
  hamza: { skin: '#c68e5e', shirt: '#1f3a6a', sleeve: '#1f3a6a', shirtTrim: '#ffffff', pants: '#1f2a44', hair: '#141414', hairStyle: 'short', beard: true, shoes: '#2a1a12', seed: 304, scale: 1.2 },
  salim: { skin: '#b07850', shirt: '#5a7a9a', pants: '#3a4a5a', hair: '#3a3a3a', hairStyle: 'cap', cap: '#e8a317', mustache: true, shoes: '#222', seed: 305, scale: 1.05 },
  guard: { skin: '#e2b08a', shirt: '#22303f', sleeve: '#22303f', pants: '#22303f', hair: '#3a2a1a', hairStyle: 'cap', cap: '#22303f', shoes: '#111', seed: 306, scale: 1.1 },
  interviewer: { skin: '#f1c9a5', shirt: '#6a4a8a', pants: '#3a3a3a', hair: '#6b3a1a', hairStyle: 'bun', glasses: true, shoes: '#222', seed: 307, scale: 1.0 },
});
const LCAST = ['arman', 'zara', 'kabir', 'hamza', 'salim', 'guard', 'interviewer', ...EXTRA];
function lChars(set) { campChars(set, LCAST); if (!set.items.cup) campItems(set); fItems(set); lItems(set); return set; }
function makeBiscuits() { const g = new THREE.Group(); g.add(at(box(.9, .28, .5, '#d62828', .06), 0, 0, 0)); for (let i = 0; i < 3; i++) g.add(at(box(.3, .06, .3, '#d9a35f', .03), -.25 + i * .25, .18, 0)); return cast(g); }
function makeCard2(txt) { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.PlaneGeometry(.9, .65), new THREE.MeshStandardMaterial({ map: canvasTex(256, 186, (c, w, h) => { c.fillStyle = '#fff6e8'; c.fillRect(0, 0, w, h); c.font = '90px serif'; c.textAlign = 'center'; c.fillText('🧁', w / 2, 110); c.fillStyle = '#d2343b'; c.font = '26px sans-serif'; c.fillText(txt, w / 2, 165); }), side: THREE.DoubleSide })); g.add(m); return g; }
function makePortfolio() { const g = new THREE.Group(); g.add(at(box(1.6, 1.2, .1, '#2b2b33', .03), 0, 0, 0)); g.add(at(box(.3, .12, .12, '#888', .02), 0, .66, 0)); return cast(g); }
function makeTote() { const g = new THREE.Group(); g.add(at(box(.9, 1.0, .35, '#d9c7a0', .05), 0, 0, 0)); g.add(at(box(.08, .5, .08, '#b0a080', .02), -.25, .7, 0)); g.add(at(box(.08, .5, .08, '#b0a080', .02), .25, .7, 0)); for (let i = 0; i < 4; i++) g.add(at(box(.08, .5, .08, ['#ff4d6d', '#3b8cff', '#ffcf3b', '#2fb36b'][i], .01), -.2 + i * .13, .55, 0)); return cast(g); }
function makeKeys() { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.TorusGeometry(.15, .03, 6, 14), mat('#c9ced6')); g.add(r); for (let i = 0; i < 3; i++) g.add(at(box(.05, .3, .02, '#d4af37', .01), -.08 + i * .08, -.25, 0)); return cast(g); }
function lItems(set) {
  item(set, 'biscuits', makeBiscuits(), [0, 0, 0]); item(set, 'mint', box(.2, .05, .2, '#ffffff', .03), [0, 0, 0]); item(set, 'water', makeShake('#7fc8ff'), [0, 0, 0]);
  item(set, 'portfolio', makePortfolio(), [0, 0, 0]); item(set, 'tote', makeTote(), [0, 0, 0]); item(set, 'keys', makeKeys(), [0, 0, 0]);
  item(set, 'cardA', makeCard2('"You make ordinary days..."'), [0, 0, 0]); item(set, 'cardB', makeCard2('Have a great day!'), [0, 0, 0]);
  item(set, 'phone2', makePhone(), [0, 0, 0]); item(set, 'snacks', makeBag(), [0, 0, 0]); item(set, 'laptop2', box(1.2, .08, .8, '#3a3a40', .02), [0, 0, 0]);
}
// ELEVATOR: interior 10 wide (x -5..5), back wall z -3.5, open front at z +3.5 (camera side); floor y 0, ceiling y 9
// modes: 'on' normal light, 'amber' emergency bulb, 'dark' nearly black
export function lLift(mode = 'amber') { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene;
  S.background = new THREE.Color(mode === 'on' ? '#2a2f38' : '#07080b');
  const amb = mode === 'on' ? { sunI: 1.3, hemi: 1.4, sun: '#ffffff', sky: '#f4f8ff', ground: '#6a6a70' } : mode === 'amber' ? { sunI: .45, hemi: .55, sun: '#ffb24a', sky: '#ffb24a', ground: '#3a2410' } : { sunI: .35, hemi: .4, sun: '#8090b0', sky: '#5060a0', ground: '#202020' };
  lights(S, { sunPos: [2, 8.6, 6], shadowSize: 10, ...amb });
  if (mode !== 'dark') { const bl = new THREE.PointLight(mode === 'on' ? '#ffffff' : '#ffa030', mode === 'on' ? 30 : 26, 16, 1.4); bl.position.set(0, 8.3, 0); S.add(bl); }
  const steel = new THREE.MeshStandardMaterial({ color: '#9aa2ae', metalness: .75, roughness: .35 }); const steel2 = new THREE.MeshStandardMaterial({ color: '#7d8592', metalness: .75, roughness: .4 });
  S.add(at(box(10.4, .3, 7.4, '#3a3a40', .02), 0, -.15, 0));
  S.add(at(box(10.4, 9, .3, steel, 0), 0, 4.5, -3.6)); S.add(at(box(.3, 9, 7.4, steel2, 0), -5.2, 4.5, 0)); S.add(at(box(.3, 9, 7.4, steel2, 0), 5.2, 4.5, 0)); S.add(at(box(10.4, .3, 7.4, '#5a6068', 0), 0, 9.1, 0));
  for (const x of [-5.02, 5.02]) S.add(at(box(.1, .2, 7, '#c9ced6', .03), x, 3.2, 0)); S.add(at(box(10, .2, .1, '#c9ced6', .03), 0, 3.2, -3.42));
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(2, .2, 1.2), new THREE.MeshStandardMaterial({ color: mode === 'on' ? '#ffffff' : mode === 'amber' ? '#ffb24a' : '#333', emissive: mode === 'on' ? '#ffffff' : mode === 'amber' ? '#ff9a20' : '#000', emissiveIntensity: mode === 'dark' ? 0 : 1 })); bulb.position.set(0, 8.9, 0); S.add(bulb);
  // control panel on right wall + floor display above back wall
  S.add(at(box(.12, 3, 1.4, '#2a2a30', .05), 5.0, 4.2, -1.6)); for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .06, 12), new THREE.MeshStandardMaterial({ color: i === 5 ? '#d62828' : '#d8d8d8', emissive: i === 5 ? '#ff2020' : '#000', emissiveIntensity: .4 })); b.rotation.z = Math.PI / 2; b.position.set(4.92, 3.4 + Math.floor(i / 2) * .5, -2 + (i % 2) * .6); S.add(b); }
  const spk = new THREE.Mesh(new THREE.CircleGeometry(.35, 16), mat('#111')); spk.position.set(4.92, 5.3, -1.6); spk.rotation.y = -Math.PI / 2; S.add(spk);
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .8), new THREE.MeshStandardMaterial({ map: textTex('3 ▸ 4', { bg: '#120a04', fg: '#ff5a1f', size: 100, w: 384, h: 140 }), emissive: '#ff3a10', emissiveIntensity: mode === 'dark' ? .2 : .6 })); disp.position.set(0, 7.9, -3.44); S.add(disp);
  set.items = {}; return lChars(set); }
export function lLobby() { const set = mafLib(); offAll(set); const S = set.scene; S.background = new THREE.Color('#1a2030'); nightify(S, .7); return lChars(set); }
export function lStairs() { const set = mafStairs(); offAll(set); for (const k of ['trayF', 'fries', 'rice']) { set.items[k].visible = false; set.items[k].userData.def = false; } return lChars(set); }
export const LIFT_BUILD = { lift: () => lLift('on'), liftA: () => lLift('amber'), liftD: () => lLift('dark'), lobby: lLobby, lib: () => lChars(campLib()), quad: () => lChars(campQuad('day')), quadR: () => lChars(campQuad('grey')), dorm: () => lChars(campDorm(false)), lecture: () => { const s = campLecture(); fBoards(s, { tour: boardTex(['CAMPUS TOUR', 'WELCOME FRESHMEN!']), door: boardTex(['ROOM 204', 'LOCKED OUT 🔒']) }); return lChars(s); }, stairs: lStairs, pipe: () => { const s = fPipe(); lItems(s); campChars(s, LCAST); return s; }, studio: () => lChars(campSketch()), dark: () => lChars(campDark()) };

// ================= WHISPER (thought-whisper story: Nolan & Serena) =================
Object.assign(CAST, {
  nolan: { skin: '#f1cfa8', shirt: '#4a6fa5', hood: '#3b5d8f', pants: '#3a3a3a', hair: '#6b3a1a', hairStyle: 'short', glasses: true, shoes: '#ffffff', backpack: '#2fb36b', seed: 401, scale: .95 },
  serena: { skin: '#e8b48a', shirt: '#b8e0d2', sleeve: '#b8e0d2', pants: '#4a3a5c', hair: '#2a1610', hairStyle: 'braid', earrings: true, shoes: '#ffffff', seed: 402, scale: .9 },
  victor: { skin: '#f1c9a5', shirt: '#c0392b', sleeve: '#8a1c1c', pants: '#1f2a44', hair: '#d9a441', hairStyle: 'spiky', shoes: '#111', seed: 403, scale: 1.08 },
  mrsHart: { skin: '#f0d0b4', shirt: '#6a8a5a', pants: '#4a4a5a', hair: '#bbbbbb', hairStyle: 'bun', glasses: true, shoes: '#3a2a1a', seed: 404, scale: .98 },
});
const WCAST = ['nolan', 'serena', 'caleb', 'victor', 'mrsHart', 'prof', ...EXTRA];
function makePlant() { const g = new THREE.Group(); g.add(at(box(1.1, 1.2, 1.1, '#b5523b', .1), 0, .6, 0)); for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(.7, 8, 6), mat(i % 2 ? '#2f9a44' : '#3fae4f')); l.scale.set(.6, 1.4, .3); l.position.set(Math.sin(i) * .5, 2 + (i % 3) * .4, Math.cos(i * 1.7) * .4); l.rotation.z = Math.sin(i) * .5; g.add(l); } return cast(g); }
function makeLounge() { const g = new THREE.Group(); g.add(at(box(3.4, .1, 2.4, '#e8e4da', .02), 0, 0, 0)); for (const [x, z, c] of [[-1, -.5, '#ff7a3d'], [-.4, -.5, '#ff7a3d'], [.8, .4, '#3b8cff'], [1.3, .4, '#3b8cff'], [-1, .6, '#2fb36b']]) g.add(at(box(.4, .3, .4, c, .05), x, .2, z)); g.add(at(box(1, .08, .6, '#c48a52', .02), 0, .25, 0)); for (const [x, z] of [[-1.4, -1], [1.4, 1], [1.4, -1]]) { g.add(at(box(.05, .6, .05, '#333', .01), x, .35, z)); g.add(at(box(.25, .15, .25, '#ffe9a0', .03, { extra: { emissive: '#ffd24a' } }), x, .7, z)); } return cast(g); }
function wItems(set) { item(set, 'plant', makePlant(), [0, 0, 0]); item(set, 'lounge', makeLounge(), [0, 0, 0]); item(set, 'tea', makeCup('#f4e6d0'), [0, 0, 0]); item(set, 'headphones', (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.TorusGeometry(.55, .08, 8, 20, Math.PI), mat('#222')); g.add(b); for (const s of [-1, 1]) g.add(at(box(.25, .35, .3, '#333', .08), .55 * s, 0, 0)); return cast(g); })(), [0, 0, 0]); item(set, 'glue', box(.15, .45, .15, '#ffffff', .05), [0, 0, 0]); item(set, 'cart', box(2.2, 1.6, 1, '#8a5a3a', .05), [0, 0, 0]); }
function wChars(set) { campChars(set, WCAST); if (!set.items.cup) campItems(set); fItems(set); lItems(set); wItems(set); return set; }
export const WHISPER_BUILD = {
  lib: () => wChars(campLib()), libN: () => { const s = campLib(); s.scene.background = new THREE.Color('#1a2030'); nightify(s.scene, .6); return wChars(s); },
  lecture: () => { const s = campLecture(); fBoards(s, { design: boardTex(['DESIGN THEORY 210', 'WEEK 2: PRESENTATIONS']), lounge: boardTex(['STUDENT LOUNGE', 'REDESIGN PROPOSAL']) }); return wChars(s); },
  hall: () => { const s = buildHall(); offAll(s); s.items = s.items || {}; return wChars(s); },
  dorm: () => wChars(campDorm(false)), dormN: () => wChars(campDorm(true)), quad: () => wChars(campQuad('day')), studio: () => wChars(campSketch()), dark: () => wChars(campDark()),
};
// ================= WREN (cafeteria owner story: Eli Mercer & Wren Alvarez) =================
Object.assign(CAST, {
  wren: { skin: '#d9a07a', shirt: '#3d3d46', sleeve: '#d9a07a', pants: '#2a2a33', hair: '#1c1410', hairStyle: 'ponytail', apron: '#2e8b57', shoes: '#222', seed: 501, scale: .92 },
  wrenB: { skin: '#d9a07a', shirt: '#1d2a44', sleeve: '#1d2a44', pants: '#1d2a44', hair: '#1c1410', hairStyle: 'ponytail', tie: '#f2f2f2', shoes: '#111', seed: 502, scale: .92 },
  eli: { skin: '#c98d62', shirt: '#7a2b33', hood: '#6a222a', pants: '#3a3f4a', hair: '#3a2416', hairStyle: 'short', shoes: '#f2f2f2', backpack: '#2b4a7a', seed: 503, scale: .95 },
  dev: { skin: '#8d5a3b', shirt: '#f2b134', sleeve: '#f2b134', pants: '#2a4a6a', hair: '#141414', hairStyle: 'curly', shoes: '#e23b3b', seed: 504, scale: .97 },
  preston: { skin: '#f3d2b6', shirt: '#7fb6e8', sleeve: '#7fb6e8', pants: '#e8dcc0', hair: '#e3c15a', hairStyle: 'spiky', shoes: '#5a3a22', seed: 505, scale: 1.05 },
  prestonT: { skin: '#f3d2b6', shirt: '#111111', sleeve: '#111111', pants: '#111111', hair: '#e3c15a', hairStyle: 'spiky', tie: '#111111', shoes: '#111', seed: 506, scale: 1.05 },
  ortiz: { skin: '#c9905e', shirt: '#ffffff', sleeve: '#ffffff', pants: '#3a3a3a', hair: '#2a2a2a', hairStyle: 'short', mustache: true, apron: '#f4f4f4', shoes: '#222', seed: 507, scale: 1.06 },
  lang: { skin: '#f0d0b4', shirt: '#8a6a44', sleeve: '#8a6a44', pants: '#4a3a2a', hair: '#9a9a9a', hairStyle: 'bald', beard: true, glasses: true, tie: '#3a4a6a', shoes: '#3a2a1a', seed: 508, scale: 1.02 },
  pres: { skin: '#e8c4a0', shirt: '#1f2a44', sleeve: '#1f2a44', pants: '#1f2a44', hair: '#bbbbbb', hairStyle: 'short', tie: '#c62f3a', shoes: '#111', seed: 509, scale: 1.03 },
  pfA: { skin: '#f0c8a0', shirt: '#ff8fb1', sleeve: '#ff8fb1', pants: '#e8e8e8', hair: '#8a5a2a', hairStyle: 'long', shoes: '#fff', seed: 510 },
  pfB: { skin: '#e8b88a', shirt: '#2fb36b', sleeve: '#2fb36b', pants: '#1f2a44', hair: '#3a2416', hairStyle: 'cap', shoes: '#fff', seed: 511 },
});
const RCAST = ['wren', 'wrenB', 'eli', 'dev', 'preston', 'prestonT', 'ortiz', 'lang', 'pres', 'pfA', 'pfB', ...EXTRA];
function makeSteamer(nw) { const g = new THREE.Group(); g.add(at(box(2.4, 1.4, 1.4, nw ? '#d8dde4' : '#8a8f86', .06), 0, .7, 0)); g.add(at(box(2.5, .15, 1.5, nw ? '#ffffff' : '#6e736a', .03), 0, 1.45, 0)); for (const x of [-.6, .6]) g.add(at(box(.3, .3, .05, nw ? '#2fb36b' : '#c0392b', .05), x, .8, .72)); if (nw) { const s = new THREE.Mesh(new THREE.PlaneGeometry(.9, .35), new THREE.MeshStandardMaterial({ map: textTex('WARRANTY ✓', { bg: '#2fb36b', fg: '#fff', size: 60, w: 400, h: 150 }) })); s.position.set(0, .35, .72); g.add(s); } else { g.add(at(box(.5, .08, .5, '#5a6a7a', .02), .9, .04, .6)); } return cast(g); }
function rMakeTray(c = '#e86a3b') { const g = new THREE.Group(); g.add(at(box(1.2, .08, .85, c, .03), 0, 0, 0)); g.add(at(box(.35, .2, .35, '#ffe08a', .05), -.25, .12, 0)); g.add(at(box(.3, .3, .3, '#ffffff', .05), .3, .16, .1)); return cast(g); }
function makeFolder() { const g = new THREE.Group(); g.add(at(box(1.1, .06, .85, '#e9d9a8', .02), 0, 0, 0)); const s = new THREE.Mesh(new THREE.PlaneGeometry(.9, .3), new THREE.MeshStandardMaterial({ map: textTex('CONFIDENTIAL', { bg: '#e9d9a8', fg: '#c0392b', size: 60, w: 420, h: 140 }) })); s.rotation.x = -Math.PI / 2; s.position.set(0, .04, 0); g.add(s); return cast(g); }
function makePhoto() { const g = new THREE.Group(); g.add(at(box(.9, .04, .7, '#ffffff', .02), 0, 0, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(.8, .5), new THREE.MeshStandardMaterial({ map: textTex('👩🏽‍💼 🤝 👔', { bg: '#9cc3e8', fg: '#111', size: 70, w: 320, h: 200 }) })); p.rotation.x = -Math.PI / 2; p.position.set(0, .03, -.05); g.add(p); return cast(g); }
function rItems(set) { item(set, 'steamerOld', makeSteamer(false), [0, 0, 0]); item(set, 'steamerNew', makeSteamer(true), [0, 0, 0]); item(set, 'bnote', box(.32, .06, .45, '#141414', .03), [0, 0, 0]); item(set, 'tray', rMakeTray(), [0, 0, 0]); item(set, 'tray2', rMakeTray('#3b8cff'), [0, 0, 0]); item(set, 'soup', (() => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CylinderGeometry(.3, .2, .3, 14), mat('#ffffff'))); const s = new THREE.Mesh(new THREE.CylinderGeometry(.27, .27, .04, 14), mat('#e2a13b')); s.position.y = .13; g.add(s); return cast(g); })(), [0, 0, 0]); item(set, 'spill', at(box(1.4, .03, .9, '#e2a13b', .3), 0, 0, 0), [0, 0, 0]); item(set, 'folder', makeFolder(), [0, 0, 0]); item(set, 'photo', makePhoto(), [0, 0, 0]); item(set, 'knife', box(.06, .04, .7, '#cfcfcf', .01), [0, 0, 0]); item(set, 'toast', box(.4, .08, .4, '#d9a35a', .05), [0, 0, 0]); }
function rChars(set) { campChars(set, RCAST); if (!set.items.cup) campItems(set); fItems(set); lItems(set); wItems(set); rItems(set); return set; }
// CAFETERIA: back wall z -12, serving counter at z -6 (x -7..7, top 2.7); servers stand at z -7.6 facing +z; line at z -4.3; tables at (±5, 1.5) and (±5, 7)
function rCafe(rain = false) { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color(rain ? '#9aa6b4' : '#fff2d6');
  lights(S, { sunPos: [-8, 18, 12], sunI: rain ? 1.4 : 2.0, hemi: rain ? 1.3 : 1.55, shadowSize: 22 });
  const ft = tileTex('#f4f1e8', '#d8c8a8', 2); ft.repeat.set(14, 12); S.add(at(plane(34, 30, texMat(ft)), 0, 0, 0));
  S.add(at(box(34, 11, .4, '#f3d9a4', 0), 0, 5.5, -12)); S.add(at(box(.4, 11, 30, '#f7e6be', 0), -15, 5.5, 0));
  for (const z of [-6, 2]) S.add(at(new THREE.Mesh(new THREE.PlaneGeometry(4, 3.2), new THREE.MeshBasicMaterial({ color: rain ? '#6c7a8c' : '#bfe9ff' })), -14.75, 5.4, z, Math.PI / 2));
  const sg = signPlane('BRIARWOOD CAFETERIA', 10, 1.5, '#1d3557', '#ffe9c0', 100); sg.position.set(0, 8.4, -11.75); S.add(sg);
  const mb = signPlane('BREAKFAST · EGGS · TOAST · COFFEE', 9, 1.1, '#2a2a2a', '#ffffff', 70); mb.position.set(0, 6.6, -11.75); S.add(mb);
  S.add(at(box(14, 2.6, 1.8, '#c9ced6', .08), 0, 1.3, -6)); S.add(at(box(14.4, .2, 2.0, '#8a96a3', .04), 0, 2.7, -6));
  for (let x = -6; x <= 0; x += 2) S.add(at(box(1.6, .4, 1.2, ['#ffcf3b', '#e8743b', '#7cc76b', '#c48a4a'][(x + 6) / 2], .1), x, 2.95, -6));
  S.add(at(box(1.4, 1.8, 1.1, '#2a2a2a', .1), 6.2, 3.7, -6.2)); S.add(at(box(.25, .4, .25, '#aaa', .02), 6.2, 3.0, -5.6));
  S.add(at(box(14, 1.2, .6, '#b8bec6', .05), 0, 4.2, -11.6)); S.add(at(box(14, .15, 1.2, '#9aa2ac', .03), 0, 4.85, -11.3));
  for (const [x, z] of [[-5, 1.5], [5, 1.5], [-5, 7], [5, 7]]) { S.add(at(box(5.5, .25, 2.4, '#f2f2f2', .05), x, 2.4, z)); for (const dx of [-2.2, 2.2]) S.add(at(box(.3, 2.3, 1.6, '#7a8794', .03), x + dx, 1.15, z)); for (const dz of [-1.75, 1.75]) S.add(at(box(5.5, .22, 1.0, '#3b8cff', .05), x, 1.6, z + dz)); }
  rChars(set); return set; }
// GALA: ballroom; stage at z -8 (top y .8, x -7..7) with WINTER GALA banner; round tables at (±6, 1) and (±6, 7); chandeliers
function rGala() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#141a33');
  lights(S, { sunPos: [-6, 18, 10], sunI: 1.5, hemi: 1.3, shadowSize: 22 });
  S.add(at(plane(40, 34, mat('#5a2a3a', { r: .9 })), 0, 0, 0)); S.add(at(box(40, 14, .4, '#2a2f5a', 0), 0, 7, -12)); S.add(at(box(.4, 14, 34, '#262b52', 0), -16, 7, 0));
  S.add(at(box(14, .8, 4.5, '#3a2030', .05), 0, .4, -9)); S.add(at(box(14.2, .1, 4.6, '#d4af37', .02), 0, .85, -9));
  const bn = signPlane('❄ BRIARWOOD WINTER GALA ❄', 12, 1.6, '#d4af37', '#141a33', 100); bn.position.set(0, 8.2, -11.75); S.add(bn);
  S.add(at(box(6, 3.4, .1, '#e8f0ff', .02), 4.5, 4.4, -11.7)); S.add(at(box(1.2, 1.6, .8, '#5a3a22', .05), -3, 1.6, -8.4));
  for (const [x, z] of [[-6, 1], [6, 1], [-6, 7], [6, 7]]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, .2, 24), mat('#f4f4f4')); t.position.set(x, 2.4, z); S.add(cast(t)); S.add(at(box(.4, 2.3, .4, '#888', .02), x, 1.15, z)); const c = new THREE.Mesh(new THREE.SphereGeometry(.25, 10, 8), mat('#d4af37')); c.position.set(x, 2.7, z); S.add(c); }
  for (const x of [-7, 0, 7]) { const ch = new THREE.Mesh(new THREE.SphereGeometry(.7, 12, 10), new THREE.MeshStandardMaterial({ color: '#fff4c0', emissive: '#ffe38a', emissiveIntensity: .9 })); ch.position.set(x, 11, -2); S.add(ch); }
  for (let i = 0; i < 30; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.06, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })); s.position.set(-15 + Math.random() * 30, 9 + Math.random() * 4, -11.7); S.add(s); }
  rChars(set); return set; }
function rOffice(sign) { const s = swOffice(); const S = s.scene; const sg = signPlane(sign, 6, 1.2, '#2b3a67', '#ffffff', 80); sg.position.set(0, 7.6, -5.7); S.add(sg); return rChars(s); }
export const WREN_BUILD = {
  caf: () => rCafe(false), cafR: () => rCafe(true), gala: rGala, dean: () => rOffice("DEAN'S OFFICE"), back: () => rOffice('STAFF ONLY · OFFICE'),
  dorm: () => rChars(campDorm(false)), dormN: () => rChars(campDorm(true)), quad: () => rChars(campQuad('day')), quadR: () => rChars(campQuad('grey')),
  lecture: () => { const s = campLecture(); fBoards(s, { stats: boardTex(['STATISTICS 201', 'MIDTERM REVIEW']), policy: boardTex(['PUBLIC POLICY', 'HOW SYSTEMS WORK']) }); return rChars(s); },
  lib: () => rChars(campLib()), dark: () => rChars(campDark()),
};
// ================= RING (charity boxing story: Noah Bennett & Rhea Kapoor) =================
Object.assign(CAST, {
  rhea: { skin: '#c98a5e', shirt: '#c62f3a', sleeve: '#c98a5e', pants: '#1a1a22', hair: '#140c08', hairStyle: 'ponytail', shoes: '#ffffff', seed: 601, scale: .94 },
  rheaC: { skin: '#c98a5e', shirt: '#2a2f45', sleeve: '#2a2f45', pants: '#3a3a4a', hair: '#140c08', hairStyle: 'ponytail', shoes: '#ffffff', seed: 602, scale: .94 },
  noahF: { skin: '#f0c8a0', shirt: '#4a7a5a', hood: '#3d6a4c', pants: '#3a3f4a', hair: '#6b4a2a', hairStyle: 'messy', glasses: false, shoes: '#e8e8e8', seed: 603, scale: .93 },
  noahB: { skin: '#f0c8a0', shirt: '#2b6fff', sleeve: '#f0c8a0', pants: '#1f2a44', hair: '#6b4a2a', hairStyle: 'messy', shoes: '#ffffff', seed: 604, scale: .93 },
  marcus: { skin: '#7a4a2a', shirt: '#ff9f1c', sleeve: '#ff9f1c', pants: '#2a2a33', hair: '#111111', hairStyle: 'short', glasses: true, shoes: '#fff', seed: 605, scale: 1.0 },
  june: { skin: '#f0d0b0', shirt: '#222222', sleeve: '#222222', pants: '#444444', hair: '#1a1a1a', hairStyle: 'bun', shoes: '#c62f3a', seed: 606, scale: .95 },
  infl: { skin: '#e8b88a', shirt: '#ffd23b', sleeve: '#e8b88a', pants: '#2a2a33', hair: '#d9a441', hairStyle: 'spiky', shoes: '#fff', seed: 607, scale: 1.08 },
  inflF: { skin: '#f3d2b6', shirt: '#8a5cf6', sleeve: '#8a5cf6', pants: '#2a2a33', hair: '#3a2416', hairStyle: 'cap', shoes: '#fff', seed: 608, scale: 1.02 },
  ref: { skin: '#e0b090', shirt: '#ffffff', sleeve: '#ffffff', pants: '#111111', hair: '#555555', hairStyle: 'short', tie: '#111111', shoes: '#111', seed: 609, scale: 1.02 },
  rugby: { skin: '#e8c0a0', shirt: '#1d6b3a', sleeve: '#1d6b3a', pants: '#ffffff', hair: '#8a5a2a', hairStyle: 'short', shoes: '#111', seed: 610, scale: 1.25 },
  rDad: { skin: '#b57a50', shirt: '#4a4a5a', sleeve: '#4a4a5a', pants: '#2a2a33', hair: '#777777', hairStyle: 'short', mustache: true, shoes: '#222', seed: 611, scale: 1.04 },
  kid1: { skin: '#c98a5e', shirt: '#3b8cff', sleeve: '#3b8cff', pants: '#222', hair: '#140c08', hairStyle: 'short', shoes: '#fff', seed: 612, scale: .7 },
});
const GCAST = ['rhea', 'rheaC', 'noahF', 'noahB', 'marcus', 'june', 'infl', 'inflF', 'ref', 'rugby', 'rDad', 'kid1', 'kidB', 'dev', ...EXTRA];
function makeGlove(c) { const g = new THREE.Group(); g.add(at(box(.62, .62, .66, c, .14), 0, 0, 0)); g.add(at(box(.5, .22, .5, '#ffffff', .05), 0, .38, 0)); return cast(g); }
function makeHandCam() { const g = new THREE.Group(); g.add(at(box(.5, .45, .8, '#1a1a1a', .06), 0, 0, 0)); const l = new THREE.Mesh(new THREE.CylinderGeometry(.18, .2, .35, 12), mat('#333')); l.rotation.x = Math.PI / 2; l.position.z = .55; g.add(l); g.add(at(box(.05, .3, .3, '#c62f3a', .02), .28, .1, -.1)); return cast(g); }
function makeBelt() { const g = new THREE.Group(); g.add(at(box(2.4, .4, .08, '#111', .04), 0, 0, 0)); g.add(at(box(.9, .7, .12, '#d4af37', .1), 0, 0, .04)); return cast(g); }
function gItems(set) { for (const [n, c] of [['rgL', '#c62f3a'], ['rgR', '#c62f3a'], ['ngL', '#2b6fff'], ['ngR', '#2b6fff'], ['xgL', '#222222'], ['xgR', '#222222']]) item(set, n, makeGlove(c), [0, 0, 0]);
  item(set, 'padL', makeGlove('#f4f4f4'), [0, 0, 0]); item(set, 'padR', makeGlove('#f4f4f4'), [0, 0, 0]); item(set, 'hcam', makeHandCam(), [0, 0, 0]); item(set, 'belt', makeBelt(), [0, 0, 0]);
  item(set, 'wraps', box(.5, .16, .5, '#c62f3a', .1), [0, 0, 0]); item(set, 'wbottle', (() => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .7, 12), mat('#3bb0ff'))); return cast(g); })(), [0, 0, 0]);
  item(set, 'ice', box(.5, .3, .5, '#bfe9ff', .1), [0, 0, 0]); item(set, 'battery', box(.25, .4, .12, '#333', .03), [0, 0, 0]); item(set, 'skip', (() => { const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.TorusGeometry(1.6, .04, 6, 30), mat('#e23b3b')); g.add(t); return g; })(), [0, 0, 0]); }
function gChars(set) { campChars(set, GCAST); if (!set.items.cup) campItems(set); fItems(set); lItems(set); wItems(set); rItems(set); gItems(set); return set; }
function crowdPerson(c, s = 1) { const g = new THREE.Group(); g.add(at(box(.9 * s, 1.1 * s, .6 * s, c, .1), 0, .55 * s, 0)); g.add(at(box(.7 * s, .7 * s, .7 * s, ['#f0c8a0', '#c98a5e', '#8d5a3b', '#e8b88a'][Math.floor(Math.random() * 4)], .1), 0, 1.45 * s, 0)); return g; }
// ARENA: ring floor top y 1.2, x -6..6, z -8..4 (center 0,-2); red corner back-left (-6,-8), blue corner front-right (6,4); bleachers with crowd behind (z -12..-16) and both sides (x ±11..±14); steps front-right
function gArena(night = false) { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#151827');
  lights(S, { sunPos: [0, 22, 6], sunI: 2.0, hemi: 1.0, shadowSize: 20 });
  S.add(at(plane(60, 60, mat('#2a2b33')), 0, 0, 0));
  S.add(at(box(13, 1.2, 13, '#1c1c24', .05), 0, .6, -2)); const fm = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#2f5bb8'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.85)'; g.font = 'bold 60px sans-serif'; g.textAlign = 'center'; g.fillText('CHARITY', w / 2, h / 2 - 10); g.fillText('OPEN', w / 2, h / 2 + 60); });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshStandardMaterial({ map: fm, roughness: .8 })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 1.21, -2); fl.receiveShadow = true; S.add(fl);
  for (const [x, z, c] of [[-6, -8, '#c62f3a'], [6, -8, '#f4f4f4'], [-6, 4, '#f4f4f4'], [6, 4, '#2b6fff']]) S.add(at(box(.4, 3.2, .4, c, .05), x, 2.8, z));
  for (const y of [2.2, 3.0, 3.8]) { for (const z of [-8, 4]) S.add(at(box(12, .08, .08, '#e23b3b', .02), 0, y, z)); for (const x of [-6, 6]) S.add(at(box(.08, .08, 12, '#e23b3b', .02), x, y, -2)); }
  for (let i = 0; i < 3; i++) S.add(at(box(2, .4, 1, '#333', .03), 7.4 + i * .0, .2 + i * .4, 5.4 - i * .9));
  const cols = ['#e23b3b', '#3b8cff', '#ffcf3b', '#2fb36b', '#b06cff', '#ff7a3d', '#ffffff', '#222'];
  for (let r = 0; r < 4; r++) { S.add(at(box(36, .6, 2, '#3a3d4a', .03), 0, .3 + r * 1.2, -12.5 - r * 2)); for (let i = 0; i < 26; i++) { const p = crowdPerson(cols[(i * 3 + r) % 8]); p.position.set(-16 + i * 1.3 + (r % 2) * .5, .6 + r * 1.2, -12.5 - r * 2); S.add(p); } }
  for (const sx of [-1, 1]) for (let r = 0; r < 3; r++) { S.add(at(box(2, .6, 22, '#3a3d4a', .03), sx * (11 + r * 2), .3 + r * 1.2, -1)); for (let i = 0; i < 14; i++) { const p = crowdPerson(cols[(i + r) % 8]); p.position.set(sx * (11 + r * 2), .6 + r * 1.2, -11 + i * 1.5); p.rotation.y = -sx * Math.PI / 2; S.add(p); } }
  S.add(at(box(40, 14, .4, '#1d2238', 0), 0, 7, -21)); const bn = signPlane('🥊 CHARITY OPEN CHALLENGE 🥊', 16, 2, '#c62f3a', '#ffffff', 100); bn.position.set(0, 11, -20.7); S.add(bn);
  for (const x of [-8, 0, 8]) { const l = new THREE.Mesh(new THREE.SphereGeometry(.6, 10, 8), new THREE.MeshStandardMaterial({ color: '#fff8d0', emissive: '#fff3b0', emissiveIntensity: 1 })); l.position.set(x, 14, -2); S.add(l); }
  S.add(at(box(2.4, 1.1, 1.2, '#555', .05), -8.5, .55, 6.5)); S.add(at(box(.8, .6, .6, '#e23b3b', .05), -8.5, 1.4, 6.5));
  gChars(set); return set; }
// GYM: mats floor, heavy bags at x -9/-6 z -7, small training ring at (5,-4) floor top .6 x 1..9 z -8..0, mirror wall back, sign
function gGym() { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color('#2a2f3a');
  lights(S, { sunPos: [-6, 18, 10], sunI: 1.5, hemi: 1.4, shadowSize: 20 });
  S.add(at(plane(34, 30, mat('#3a3f4a')), 0, 0, 0)); S.add(at(plane(14, 10, mat('#c62f3a', { r: .9 })), -6, .01, -3));
  S.add(at(box(34, 11, .4, '#8a8f9a', 0), 0, 5.5, -12)); S.add(at(box(.4, 11, 30, '#7a7f8a', 0), -15, 5.5, 0));
  S.add(at(box(14, 5, .1, '#cfe6ff', .02), -4, 4, -11.75)); const sg = signPlane('BOXING CLUB · 6 AM', 10, 1.4, '#111', '#ffcf3b', 100); sg.position.set(4, 8.6, -11.75); S.add(sg);
  for (const x of [-11, -8, -5]) { S.add(at(box(.08, 3, .08, '#222', .01), x, 8.5, -7)); const b = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 3.2, 14), mat('#7a1f1f')); b.position.set(x, 5.4, -7); S.add(cast(b)); }
  S.add(at(box(8, .6, 8, '#1c1c24', .05), 5, .3, -4)); S.add(at(box(7.8, .02, 7.8, '#2f5bb8', .1), 5, .61, -4));
  for (const [x, z] of [[1, -8], [9, -8], [1, 0], [9, 0]]) S.add(at(box(.3, 2.6, .3, '#ddd', .05), x, 1.9, z)); for (const y of [1.6, 2.4, 3.2]) { for (const z of [-8, 0]) S.add(at(box(8, .07, .07, '#e23b3b', .02), 5, y, z)); for (const x of [1, 9]) S.add(at(box(.07, .07, 8, '#e23b3b', .02), x, y, -4)); }
  S.add(at(box(5, 1.6, 1.2, '#5a3a22', .05), -10, .8, 4)); for (let i = 0; i < 5; i++) S.add(at(box(.6, .5, .6, '#222', .05), -12 + i * 1.1, 1.85, 4));
  gChars(set); return set; }
export const RING_BUILD = {
  arena: () => gArena(false), gym: gGym, dorm: () => gChars(campDorm(false)), dormN: () => gChars(campDorm(true)), quad: () => gChars(campQuad('day')), dark: () => gChars(campDark()), lib: () => gChars(campLib()),
};


// ---- nicer 3D environment: gradient sky dome, sun, puffy clouds, pine trees ----
function skyDome(S, top = '#3f93ea', hor = '#cfeaff', night = false) {
  const g = new THREE.SphereGeometry(400, 32, 16); const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { a: { value: new THREE.Color(top) }, b: { value: new THREE.Color(hor) } },
    vertexShader: 'varying vec3 vp; void main(){ vp = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 a; uniform vec3 b; varying vec3 vp; void main(){ float h = clamp(vp.y*1.6+.05,0.,1.); gl_FragColor = vec4(mix(b,a,pow(h,.7)),1.); }' });
  const d = new THREE.Mesh(g, m); d.renderOrder = -1; S.add(d);
  if (!night) { const sun = new THREE.Mesh(new THREE.CircleGeometry(14, 32), new THREE.MeshBasicMaterial({ color: '#fff7d6', fog: false })); sun.position.set(120, 150, -300); sun.lookAt(0, 0, 0); S.add(sun); }
}
function cloud(S, x, y, z, s = 1) { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffffff', emissiveIntensity: .25 });
  for (const [dx, dy, r] of [[0, 0, 3], [3.2, -.6, 2.3], [-3.1, -.7, 2.2], [1.4, 1.4, 2.2], [-1.4, 1.1, 2]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), m); b.position.set(dx, dy, 0); b.scale.y = .75; g.add(b); }
  g.position.set(x, y, z); g.scale.setScalar(s); S.add(g); return g; }
function pine(S, x, z, h = 1, y = 0) { const g = new THREE.Group(); g.add(at(box(.5 * h, 1.4 * h, .5 * h, '#6b4a2a', .03), 0, .7 * h, 0));
  for (const [r, yy, c] of [[1.9, 2.2, '#2f7d3a'], [1.5, 3.3, '#358a40'], [1.05, 4.3, '#3d9848'], [.6, 5.1, '#46a851']]) { const k = new THREE.Mesh(new THREE.ConeGeometry(r * h, 1.6 * h, 7), mat(c)); k.position.y = yy * h; k.castShadow = true; g.add(k); }
  g.position.set(x, y, z); S.add(g); return g; }
function bush(S, x, z, s = 1) { const b = new THREE.Mesh(new THREE.SphereGeometry(.9 * s, 10, 8), mat('#4aa64a')); b.position.set(x, .5 * s, z); b.scale.y = .7; b.castShadow = true; S.add(b);
  for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(.13 * s, 6, 5), mat(['#ff6fa0', '#ffd23b', '#ffffff'][i])); f.position.set(x + (i - 1) * .5 * s, .95 * s, z + .45 * s); S.add(f); } }
// ================= LOVE BRIDGE (Dino & Lily, Beast reality show) =================
Object.assign(CAST, {
  dino: { skin: '#f0c8a0', shirt: '#2fb3a0', hood: '#249a89', pants: '#2c3446', hair: '#3a2414', hairStyle: 'messy', shoes: '#ffffff', seed: 701, scale: .95 },
  lilyD: { skin: '#f6d3b3', shirt: '#8a5cf6', sleeve: '#8a5cf6', pants: '#2a2f45', hair: '#2a1a12', hairStyle: 'ponytail', shoes: '#f4f4f4', earrings: true, seed: 702, scale: .92 },
  beast: { skin: '#f2c8a4', shirt: '#2b8cff', sleeve: '#2b8cff', pants: '#1f2533', hair: '#6b4a2a', hairStyle: 'short', beard: true, beardColor: '#6b4a2a', shoes: '#ffffff', seed: 703, scale: 1.14 },
  beastPJ: { skin: '#f2c8a4', shirt: '#9fc8ff', sleeve: '#9fc8ff', pants: '#9fc8ff', hair: '#6b4a2a', hairStyle: 'short', beard: true, beardColor: '#6b4a2a', shoes: '#5a3a22', seed: 703, scale: 1.14 },
  lloyd: { skin: '#e8b88a', shirt: '#ffcf3b', sleeve: '#ffcf3b', pants: '#4a5a8a', hair: '#c4501c', hairStyle: 'curly', glasses: true, shoes: '#e05a2b', seed: 704, scale: .96 },
  benson: { skin: '#d9a37a', shirt: '#d42f3a', sleeve: '#d9a37a', pants: '#1e2433', hair: '#141414', hairStyle: 'short', shades: true, chain: true, shoes: '#ffffff', seed: 705, scale: 1.16 },
  jess: { skin: '#f7dcc4', shirt: '#ff79b0', sleeve: '#ff79b0', pants: '#ffffff', hair: '#f0d070', hairStyle: 'long', earrings: true, shoes: '#ff79b0', seed: 706, scale: .92 },
  maxT: { skin: '#c68e5e', shirt: '#3bc45a', pants: '#2a2f45', hair: '#1a120c', hairStyle: 'cap', cap: '#222', shoes: '#fff', seed: 707, scale: 1.0 },
  miaT: { skin: '#c68e5e', shirt: '#29c4c9', pants: '#3a3a5a', hair: '#1a120c', hairStyle: 'bun', shoes: '#fff', seed: 708, scale: .92 },
  kaiT: { skin: '#e2b08a', shirt: '#ff8a1f', pants: '#2b3350', hair: '#1a1a1a', hairStyle: 'spiky', shoes: '#fff', seed: 709, scale: 1.0 },
  roseT: { skin: '#f1cfae', shirt: '#e23b5a', pants: '#2a2a3a', hair: '#8a2a1a', hairStyle: 'long', shoes: '#fff', seed: 710, scale: .92 },
  masked: { skin: '#1c1c1c', shirt: '#141414', sleeve: '#141414', pants: '#141414', hair: '#141414', hairStyle: 'bald', hoodUp: '#141414', shoes: '#0d0d0d', seed: 711, scale: 1.12 },
});
const BCAST = ['dino', 'lilyD', 'beast', 'beastPJ', 'lloyd', 'benson', 'jess', 'maxT', 'miaT', 'kaiT', 'roseT', 'masked'];
const glassMat = (c = '#bfe9ff', o = .38) => new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: o, roughness: .05, metalness: .1, depthWrite: false });
function makeMegaphone() { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(.42, .14, .9, 16, 1, true), new THREE.MeshStandardMaterial({ color: '#f4f4f4', side: THREE.DoubleSide })); c.rotation.x = Math.PI / 2; c.position.z = .45; g.add(c); const r = new THREE.Mesh(new THREE.TorusGeometry(.42, .05, 6, 18), mat('#e23b3b')); r.position.z = .9; g.add(r); g.add(at(box(.16, .4, .16, '#222', .04), 0, -.22, .1)); return cast(g); }
function makeChips() { const tx = canvasTex(128, 180, (g, w, h) => { g.fillStyle = '#ffcf3b'; g.fillRect(0, 0, w, h); g.fillStyle = '#e23b3b'; g.fillRect(0, 0, w, 40); g.fillRect(0, h - 30, w, 30); g.fillStyle = '#e23b3b'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText('CHIPS', w / 2, 105); }); const m = new THREE.Mesh(new THREE.BoxGeometry(.6, .8, .18), new THREE.MeshStandardMaterial({ map: tx })); const g = new THREE.Group(); g.add(m); return cast(g); }
function makeChip() { return cast(at(box(.22, .04, .18, '#f2c14e', .02), 0, 0, 0)); }
function makeBVan() { const g = new THREE.Group(); g.add(at(box(6, 2.6, 2.8, '#f4f4f4', .3), 0, 1.9, 0)); g.add(at(box(1.8, 1.1, 2.82, '#2a3a55', .05), 2.0, 2.5, 0)); g.add(at(box(3, .9, 2.82, '#2a3a55', .05), -1.2, 2.6, 0));
  const st = box(6.02, .4, 2.84, '#2b8cff', .02); st.position.set(0, 1.5, 0); g.add(st);
  for (const [x, z] of [[2, 1.4], [-2, 1.4], [2, -1.4], [-2, -1.4]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .4, 16), mat('#1a1a1a')); w.rotation.x = Math.PI / 2; w.position.set(x, .6, z); g.add(w); } return cast(g); }
function makeLoveBox() { const g = new THREE.Group(); g.add(at(box(1.2, 1, 1.2, '#ff4d8d', .08), 0, 0, 0)); g.add(at(box(.6, .06, .14, '#222', .02), 0, .51, 0)); return cast(g); }
function makeToilet() { const g = new THREE.Group(); g.add(at(box(.9, .9, 1.1, '#ffffff', .2), 0, .45, 0)); g.add(at(box(1, .14, 1.2, '#f0f0f0', .06), 0, .97, .05)); g.add(at(box(.95, 1.3, .4, '#ffffff', .1), 0, 1.4, -.5)); return cast(g); }
function bItems(set) {
  item(set, 'mega', makeMegaphone(), [0, 0, 0]); item(set, 'chips', makeChips(), [0, 0, 0]); item(set, 'chip', makeChip(), [0, 0, 0]);
  item(set, 'van', makeBVan(), [0, 0, 0]); item(set, 'lovebox', makeLoveBox(), [0, 0, 0]);
}
function bChars(set) { campChars(set, BCAST); if (!set.items.map) campItems(set); bItems(set); return set; }
function crackTex() { return canvasTex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3; const cx = w * .5, cy = h * .5;
  for (let i = 0; i < 12; i++) { let a = i / 12 * 6.283 + (i % 3) * .2, x = cx, y = cy; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 6; j++) { a += ((i * 7 + j * 3) % 5 - 2) * .18; x += Math.cos(a) * 22; y += Math.sin(a) * 22; g.lineTo(x, y); } g.stroke(); }
  for (const r of [26, 55, 90]) { g.beginPath(); for (let i = 0; i <= 12; i++) { const a = i / 12 * 6.283, rr = r * (1 + ((i * 5) % 3) * .08); const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }); }
// BRIDGE: cliffs top y 0. start cliff x<-12, end cliff ("solid ground") x>10. glass bridge x -12..10, z -1.6..1.6, 11 panels of 2; cracked panel x 6..8.
// net at y -7 under the bridge. end cliff: crowd rows z -7..-13 (facing +z), Beast's rock at (15,-3) top y 1.2, Lloyd's rock at (19, 2.5) top y 1.1, banner arch at x 10.
function bBridge(o = {}) { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color(o.dusk ? '#f7b98a' : '#9ad6ff');
  S.fog = new THREE.Fog(S.background.getHex(), 60, 170);
  lights(S, { sunPos: [10, 30, 18], sunI: 2.1, hemi: 1.4, shadowSize: 26, target: [2, 0, 0] });
  const rockM = '#8a7f72', grassM = '#6cbf4a';
  for (const [x0, x1] of [[-60, -12], [10, 60]]) { const w = x1 - x0, cx = (x0 + x1) / 2; S.add(at(box(w, 50, 60, rockM, 0), cx, -25, -5)); S.add(at(box(w, .3, 60, grassM, 0), cx, -.14, -5)); }
  S.add(at(plane(40, 80, mat('#2f6b3a')), 0, -38, -5)); // canyon floor
  for (let i = 0; i < 10; i++) S.add(at(box(2 + (i % 3), 3, 2, '#3f8f45', .2), -10 + i * 2.3, -36, -18 + (i * 7) % 26));
  // glass panels
  for (let i = 0; i < 11; i++) { const x = -11 + i * 2; const p = new THREE.Mesh(new THREE.BoxGeometry(1.94, .1, 3.2), glassMat('#cdf0ff', .42)); p.position.set(x, -.05, 0); p.receiveShadow = true; S.add(p);
    if (i === 9) { const c = new THREE.Mesh(new THREE.PlaneGeometry(1.94, 3.1), new THREE.MeshBasicMaterial({ map: crackTex(), transparent: true, depthWrite: false })); c.rotation.x = -Math.PI / 2; c.position.set(x, .012, 0); S.add(c); set.crack = c; } }
  for (let i = 0; i <= 11; i++) { const x = -12 + i * 2; S.add(at(box(.08, .12, 3.3, '#c0c6cc', .01), x, -.02, 0)); for (const z of [-1.65, 1.65]) S.add(at(box(.14, 2.4, .14, '#c0c6cc', .03), x, 1.2, z)); }
  for (const z of [-1.65, 1.65]) { S.add(at(box(22, .1, .1, '#e8e8e8', .02), -1, 2.35, z)); S.add(at(box(22, .06, .06, '#e8e8e8', .02), -1, 1.3, z)); S.add(at(box(22, .12, .12, '#c0c6cc', .02), -1, -.08, z)); }
  // safety net
  const nt = canvasTex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; for (let i = 0; i <= w; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [6, 3]);
  const net = new THREE.Mesh(new THREE.PlaneGeometry(22, 10), new THREE.MeshBasicMaterial({ map: nt, transparent: true, depthWrite: false, side: THREE.DoubleSide })); net.rotation.x = -Math.PI / 2; net.position.set(-1, -7, 0); S.add(net); set.net = net;
  // mountains
  const mcol = ['#7c8fa6', '#6f8399', '#8799ad']; for (let i = 0; i < 9; i++) { const h = 30 + (i * 13) % 22; const m = new THREE.Mesh(new THREE.ConeGeometry(18 + (i % 3) * 5, h, 5), mat(mcol[i % 3])); m.position.set(-70 + i * 18, h / 2 - 12, -80 - (i % 2) * 15); S.add(m); const sn = new THREE.Mesh(new THREE.ConeGeometry((18 + (i % 3) * 5) * .32, h * .32, 5), mat('#ffffff')); sn.position.set(m.position.x, m.position.y + h * .34, m.position.z + .5); S.add(sn); }
  // end cliff: rocks, crowd, banner
  S.add(at(box(2.6, 1.2, 2.2, '#9a8f80', .3), 15, .6, -3)); S.add(at(box(2.4, 1.1, 2, '#9a8f80', .3), 19, .55, 2.5));
  const cols = ['#e23b3b', '#3b8cff', '#ffcf3b', '#2fb36b', '#b06cff', '#ff7a3d', '#ffffff', '#222'];
  set.crowd = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { const p = crowdPerson(cols[(i * 3 + r) % 8]); p.position.set(12.5 + i * 1.3 + (r % 2) * .6, r * .5, -8 - r * 2); p.children[1].material = mat(['#f0c8a0', '#c98a5e', '#8d5a3b', '#e8b88a'][(i * 7 + r * 3) % 4]); S.add(p); set.crowd.push(p); }
  for (let r = 0; r < 3; r++) S.add(at(box(17, .5, 1.6, '#5a4a3a', .03), 20, r * .5 - .25, -8 - r * 2));
  for (const z of [-2.4, 2.4]) S.add(at(box(.4, 5, .4, '#ff4d8d', .05), 10.4, 2.5, z)); const bn = signPlane('💘 LOVE BRIDGE 💘', 5.4, 1.1, '#ff4d8d', '#ffffff', 100); bn.position.set(10.4, 5.2, 0); bn.rotation.y = Math.PI / 2; S.add(bn); const bn2 = bn.clone(); bn2.rotation.y = -Math.PI / 2; S.add(bn2);
  // start cliff platform
  S.add(at(box(4, .3, 4, '#c0c6cc', .05), -14, .05, 0)); S.add(at(box(14, .2, 2.6, '#7a6a5a', .02), 22, .02, 7)); // dirt road on end cliff
  for (let i = 0; i < 6; i++) { const t = new THREE.Group(); t.add(at(box(.5, 2, .5, '#6b4a2a', .03), 0, 1, 0)); t.add(at(box(2.2, 2.6, 2.2, '#3f9f45', .3), 0, 3.1, 0)); t.position.set(-18 - (i % 3) * 5, 0, -9 - Math.floor(i / 3) * 6); S.add(t); }
  skyDome(S); S.fog = new THREE.Fog('#cfeaff', 90, 330);
  for (const [x, y, z, sc] of [[-60, 46, -150, 2.2], [10, 58, -180, 2.6], [70, 44, -140, 2], [-20, 36, -110, 1.4], [40, 52, -200, 2.8], [100, 60, -220, 2.4]]) cloud(S, x, y, z, sc);
  const rv = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#3aa0d8'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; for (let i = 0; i < 14; i++) { g.beginPath(); const y = (i * 37) % h; g.moveTo((i * 53) % w, y); g.lineTo((i * 53) % w + 40, y + 3); g.stroke(); } }, [2, 10]);
  const river = new THREE.Mesh(new THREE.PlaneGeometry(9, 120), new THREE.MeshStandardMaterial({ map: rv, roughness: .2, metalness: .1, emissive: '#1d5f88', emissiveIntensity: .25 })); river.rotation.x = -Math.PI / 2; river.position.set(-1, -37.9, -20); S.add(river);
  for (const [x, z, h] of [[-16, -14, 1.2], [-20, -6, 1], [-24, -12, 1.4], [-15, 9, 1.1], [-22, 12, 1.3], [-30, 2, 1.5], [26, -16, 1.3], [32, -10, 1.5], [36, -2, 1.2], [44, -4, 1.6], [12, -18, 1.2], [44, -14, 1.4]]) pine(S, x, z, h);
  for (const [x, z] of [[13, 5.5], [24, 6], [27, -4], [-17, 5], [-19, -3]]) bush(S, x, z, 1);
  for (let i = 0; i < 8; i++) pine(S, -10 + i * 2.8, -48 - (i % 2) * 6, 1.3, -38);
  bChars(set); return set; }
// GLASS HOUSE: floor x -10..10, z -8..6. glass walls back (z -8) and left (x -10). couch at (-4,-4) facing +z (seat top 1.1, sit y 1.1 at z -3.9);
// kitchen counter along back right (x 3..9, z -6.6); bathroom door (x -8.6, z -7.9) + toilet at (-8.4,-5.4); bed at (6.5, 1.5) head at -x? (bed x 4..9, z 0..3, top .9); front door on right wall x 10 z -2.
function bHouse(night = false) { const set = { scene: new THREE.Scene(), chars: {}, items: {} }, S = set.scene; S.background = new THREE.Color(night ? '#0d1330' : '#9ad6ff');
  lights(S, { sunPos: [6, 18, 14], sunI: night ? 1.0 : 1.9, hemi: night ? .7 : 1.5, shadowSize: 16 });
  S.add(at(plane(80, 80, mat(night ? '#28402c' : '#6cbf4a')), 0, -.02, 0));
  const fl = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#d9c3a0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c4ab84'; g.lineWidth = 4; for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }, [5, 4]);
  S.add(at(new THREE.Mesh(new THREE.BoxGeometry(20, .3, 14), new THREE.MeshStandardMaterial({ map: fl })), 0, -.15, -1)); S.children[S.children.length - 1].receiveShadow = true;
  set.walls = [];
  const wallG = (w, h, x, z, ry) => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, .12), glassMat('#bfe9ff', .3)); p.position.y = h / 2; g.add(p); g.add(at(box(w, .25, .25, '#e8e8e8', .02), 0, h, 0)); for (let i = 0; i <= Math.round(w / 4); i++) g.add(at(box(.2, h, .2, '#e8e8e8', .02), -w / 2 + i * (w / Math.round(w / 4)), h / 2, 0)); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g); set.walls.push(g); return g; };
  wallG(20, 8, 0, -8, 0); wallG(14, 8, -10, -1, Math.PI / 2); wallG(14, 8, 10, -1, Math.PI / 2);
  // couch
  S.add(at(box(5.2, 1.1, 2, '#e05a2b', .2), -4, .55, -4.4)); S.add(at(box(5.2, 1.6, .6, '#c84a22', .2), -4, 1.5, -5.4)); for (const sx of [-1, 1]) S.add(at(box(.6, 1.6, 2, '#c84a22', .2), -4 + sx * 2.7, .8, -4.4));
  for (const x of [-5.3, -2.7]) S.add(at(box(2.2, .3, 1.7, '#ff7a45', .12), x, 1.2, -4.3));
  S.add(at(box(3, .7, 1.4, '#6b4a2a', .06), -4, .35, -1.4)); // coffee table
  const tv = box(4, 2.2, .2, '#151515', .05); S.add(at(tv, -4, 3.6, -7.6));
  // kitchen
  S.add(at(box(6, 1.8, 1.6, '#f4f4f4', .06), 6, .9, -6.6)); S.add(at(box(6.2, .2, 1.8, '#3a3f4a', .03), 6, 1.9, -6.6)); S.add(at(box(1.6, 4.4, 1.6, '#cfd6de', .08), 9.6 - 1, 2.2, -6.6));
  S.add(at(box(.8, .5, .6, '#c62f3a', .05), 4.4, 2.25, -6.6)); const ks = signPlane('🍳 KITCHEN', 3, .7, '#ffd34d', '#1d3557', 90); ks.position.set(6, 5.2, -7.8); S.add(ks);
  // bathroom corner
  const door = box(1.8, 3.8, .15, '#8a5a3a', .04); S.add(at(door, -9.8, 1.9, -3.1, Math.PI / 2)); S.add(at(box(.2, 4, .2, '#e8e8e8', .02), -7.3, 2, -3.95)); const bs = signPlane('🚽 BATHROOM', 3, .7, '#ffffff', '#2b6fff', 90); bs.position.set(-8.3, 4.6, -3.8); S.add(bs);
  const toi = makeToilet(); toi.position.set(-8.6, 0, 2.6); toi.rotation.y = Math.PI / 2; S.add(toi);
  // bed
  S.add(at(box(5, .8, 3.4, '#ffffff', .15), 6.5, .4, 1.6)); S.add(at(box(5, .25, 3.4, '#7fb2ff', .1), 6.5, .9, 1.6)); S.add(at(box(.4, 2.2, 3.6, '#6b4a2a', .05), 9.2, 1.1, 1.6)); S.add(at(box(1, .35, 2.4, '#ffffff', .12), 8.4, 1.15, 1.6));
  // lamp + plant
  S.add(at(box(.2, 3.6, .2, '#333', .02), -.8, 1.8, -6.8)); const lamp = new THREE.Mesh(new THREE.SphereGeometry(.5, 10, 8), new THREE.MeshStandardMaterial({ color: '#fff4c8', emissive: '#ffe9a0', emissiveIntensity: night ? 1.4 : .3 })); lamp.position.set(-.8, 3.8, -6.8); S.add(lamp);
  S.add(at(box(.9, .9, .9, '#b9773a', .1), 2, .45, -7)); S.add(at(box(1.4, 1.6, 1.4, '#3f9f45', .3), 2, 1.7, -7));
  if (night) { nightify(S, .4); const pl = new THREE.PointLight('#ffd9a0', 30, 18); pl.position.set(-1, 5, -3); S.add(pl); const moon = new THREE.Mesh(new THREE.CircleGeometry(2, 20), new THREE.MeshBasicMaterial({ color: '#fff6c8' })); moon.position.set(14, 18, -40); S.add(moon); }
  // outside: hills
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(14, 22, 5), mat(night ? '#2a3550' : '#7c8fa6')); m.position.set(-40 + i * 16, 8, -60); S.add(m); }
  if (!night) { skyDome(S); for (const [x, y, z, sc] of [[-40, 40, -120, 2], [30, 50, -160, 2.6], [80, 42, -130, 2]]) cloud(S, x, y, z, sc); } else skyDome(S, '#060a1e', '#1a2550', true);
  for (const [x, z, h] of [[-16, -12, 1.3], [-20, -4, 1.1], [-15, 6, 1.2], [16, -12, 1.4], [20, -3, 1.1], [15, 8, 1.2], [-6, -16, 1.5], [6, -17, 1.3], [24, 10, 1.5], [-24, 10, 1.4]]) pine(S, x, z, h);
  for (const [x, z] of [[-12, 8], [12, 9], [-13, -9], [13, -9]]) bush(S, x, z, 1.1);
  S.add(at(box(3, .06, 16, '#c9b48e', .02), 0, .01, 14)); // stone path to the door
  bChars(set); return set; }
export const BRIDGE_BUILD = { bridge: () => bBridge(), house: () => bHouse(false), houseN: () => bHouse(true) };
