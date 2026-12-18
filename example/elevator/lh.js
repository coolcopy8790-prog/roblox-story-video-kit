// LIFT story staging helpers
import { st, L, LB, B, hand, PI } from './h.js';
// elevator: standing spots and floor-sitting spots (backs to the back wall, facing +z / camera)
export const LA = (o = {}) => st({ x: -1.7, z: -.2, ry: .45, poses: [[0, 'idle']], ...o });
export const LZ = (o = {}) => st({ x: 1.7, z: -.2, ry: -.45, poses: [[0, 'idle']], ...o });
export const SA = (o = {}) => st({ x: -1.25, z: -2.4, y: .42, ry: .2, poses: [[0, 'sit']], ...o });
export const SZ = (o = {}) => st({ x: 1.25, z: -2.4, y: .42, ry: -.2, poses: [[0, 'sit']], ...o });
export const W = { p: [0, 5.4, 13], p2: [0, 5.2, 11.6], l: [0, 3.6, -1], fov: 46 };
export const W2 = { p: [0, 5, 11.4], p2: [0, 4.8, 10.2], l: [0, 3.4, -.4], fov: 44 };
export const S2 = { p: [0, 4.2, 9.6], p2: [0, 4, 8.6], l: [0, 2.6, -1.8], fov: 42 };
export const CA = { p: [-.6, 4.6, 8], p2: [-.7, 4.5, 7.2], l: [-1, 3, -2.2], fov: 40 };
export const CZ = { p: [.6, 4.6, 8], p2: [.7, 4.5, 7.2], l: [1, 3, -2.2], fov: 40 };
export const CSA = { p: [-.8, 5.2, 8.4], p2: [-.9, 5.1, 7.6], l: [-1.3, 4.2, -.6], fov: 40 };
export const CSZ = { p: [.8, 5.2, 8.4], p2: [.9, 5.1, 7.6], l: [1.3, 4.2, -.6], fov: 40 };
export const HANDS = { p: [0, 4.4, 9], l: [0, 2.6, -1], fov: 42 };
// phone batteries + intercom line
export const BAT = (t0, t1, z, a) => ({ k: 'txt', text: `🔋 ZARA ${z}% · ARMAN ${a}%`, t0, t1, x: 82, y: 93, size: 40, color: '#bfe1ff' });
export const IC = (text, t0, t1) => LB(`📢 MR. SALIM: ${text}`, t0, t1, { size: 54, color: '#ffd23b' });
export const CLOCK = (text, t0, t1) => ({ k: 'txt', text: `🕘 ${text}`, t0, t1, x: 15, y: 93, size: 44, color: '#ffffff' });
// Salim at the maintenance intercom (pipe room)
export const SAL = (o = {}) => st({ x: -1.2, z: -2, ry: .4, poses: [[0, 'phoneEarTalk']], faces: [[0, 'worried']], ...o });
export const SALC = { p: [0, 5.4, 8], p2: [0, 5.2, 7], l: [-1, 4, -2.4], fov: 42 };
