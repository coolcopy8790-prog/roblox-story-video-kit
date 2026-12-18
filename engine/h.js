// shared helpers for ROOM shots
export const PI = Math.PI;
export const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
export const st = (o) => ({ poses: [[0, 'idle']], faces: [[0, 'smile']], ...o });
export const L = (text, t0, t1, o = {}) => ({ k: 'label', text, t0, t1, x: 50, y: 14, size: 92, color: '#ffe14d', ...o });
export const LB = (text, t0, t1, o = {}) => L(text, t0, t1, { y: 86, size: 70, color: '#fff', ...o });
export const B = (who, text, t0, t1) => ({ k: 'bubble', who, text, t0, t1 });
export const CARD = (t0, t1, lines, o = {}) => ({ k: 'card', t0, t1, x: 960, y: 300, w: 1050, size: 56, rot: -2, lines, ...o });
export const hand = (who, side = 'R', off = [0, -.25, 0]) => ({ hand: who, side, off });
export const FB = 'sepia(.38) saturate(.85) brightness(1.04)';
export const PINK = '#ff7eb6', BLUE = '#5aa8ff', RED = '#ff5a5a';
export const sit = (p, o = {}) => st({ ry: 0, ...p, poses: [[0, 'sit']], ...o });
// living room chairs (face +z)
export const MSEAT = { x: -2.3, z: -1.75, y: 1.1 }, NSEAT = { x: .3, z: -1.75, y: 1.1 };
// cafe seat helper: table centre (x,z), side -1 = north bench facing +z
export const cseat = (x, z, side) => ({ x, z: side > 0 ? z + 1.75 : z - 1.75, ry: side > 0 ? PI : 0, y: 1.1 });
// bus seat
export const bseat = (x, z) => ({ x, z: z - .1, ry: PI, y: 1.1 });
// ---- MAX helpers ----
export const GOLD = '#ffd23b', GREEN = '#7dff8a';
// seated on a surface whose top is at y=top (works for any scale)
export const seatOn = (n, scale, x, z, top, o = {}) => st({ x, z, y: top - .625 * scale, ry: 0, poses: [[0, 'sit']], ...o });
export const SC = { frab: .95, frabN: .95, frabS: .95, miaH: .92, miaHU: .92, miaR: .92, mx: .6, mxP: .6, mxS: .6, mxN: .6, kyle: 1, kyleS: 1, theo: .95, coach: 1.18, principal: 1.15, miaMom: 1.08, penny: 1.08, lilyK: .56 };
// ---- COUNTDOWN helpers ----
export const DAY = 86400, HR = 3600, MIN = 60;
// timer above a head. keys: number (static) or [[t, secondsLeft, rate]]
export const TM = (who, t0, t1, keys, o = {}) => ({ k: 'timer', who, t0, t1, keys: typeof keys === 'number' ? [[t0, keys, 0]] : keys, ...o });
export const QM = (who, t0, t1) => ({ k: 'qmarks', who, t0, t1 });
// ---- FREEZE (time pause) helpers ----
// FRZ(a,b): cool blue tint + "⏸ 10..0" counter top-right while time is paused (spread over a..b)
export const FRZ = (a, b, o = {}) => [{ k: 'tint', t0: a, t1: b, color: '#5a9cff', a: .16, fi: .12, fo: .12 }, { k: 'vig', t0: a, t1: b, color: 'rgba(20,40,90,.55)' }, { k: 'counter', t0: a, t1: b, a: 10, b: o.end ?? 0, fmt: '⏸ {n}', x: 90, y: 9, size: 66, color: '#bfe1ff', dur: Math.max(.2, b - a - .15) }];
// ---- WHISPER-THOUGHT helpers ----
export const TH = (who, text, t0, t1, o = {}) => ({ k: 'thought', who, text, t0, t1, ...o });
export const WH = (who, text, t0, t1) => ({ k: 'bubble', who, text: `🤫 ${text}`, t0, t1 });
