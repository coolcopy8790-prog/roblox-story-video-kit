// WHISPER story staging helpers
import { st, PI } from './h.js';
// library: table (5.5, top 2.45, -6.5); both seated on the north side facing +z (camera side)
export const NO = (o = {}) => st({ x: 4.3, z: -7.9, y: 1.1, ry: .15, poses: [[0, 'sitWrite']], ...o });
export const SE = (o = {}) => st({ x: 6.7, z: -7.9, y: 1.1, ry: -.15, poses: [[0, 'sitWrite']], ...o });
export const LIB2 = { p: [5.5, 6.8, 1.3], p2: [5.5, 6.6, .6], l: [5.5, 3.9, -7.6], fov: 42 };
export const CN = { p: [4.6, 6.2, 1.3], p2: [4.6, 6.1, .7], l: [4.4, 4.1, -7.9], fov: 37 };
export const CS = { p: [6.4, 6.2, 1.3], p2: [6.4, 6.1, .7], l: [6.6, 4.1, -7.9], fov: 37 };
export const LIBW = { p: [10.2, 8, 1.2], p2: [9.6, 7.6, .6], l: [4.6, 3.6, -7.6], fov: 46 };
// lecture: seats face -z; camera at the front looking back at faces
export const ROW = (x, z, o = {}) => st({ x, z: z + .45, ry: PI, y: 1.1, poses: [[0, 'sitWrite']], ...o });
export const FRONT = { p: [2.6, 7, -7.4], p2: [2.6, 6.8, -6.8], l: [2.6, 3.4, 2], fov: 48 };
export const QD = { p: [0, 5.6, 16], p2: [0, 5.4, 14.8], l: [0, 4.4, 5], fov: 40 };
export const DORM = { p: [0, 5.6, 11], p2: [0, 5.4, 10], l: [0, 4, 0], fov: 42 };
