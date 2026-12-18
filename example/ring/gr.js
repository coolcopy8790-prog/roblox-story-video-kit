// RING story staging helpers
import { st, PI, hand } from './h.js';
// arena ring floor y 1.2 (x -6..6, z -8..4, centre 0,-2). Fighters face each other, cheated toward the camera.
export const RH = (o = {}) => st({ x: -2.2, z: -1.6, y: 1.2, ry: 1.2, poses: [[0, 'idle']], ...o });
export const NO = (o = {}) => st({ x: 2.2, z: -1.6, y: 1.2, ry: -1.2, poses: [[0, 'idle']], ...o });
export const RING = { p: [0, 7.6, 16.5], p2: [0, 7.2, 15], l: [0, 3.8, -2], fov: 40 };
export const RINGC = { p: [0, 6.6, 11.5], p2: [.4, 6.4, 10.5], l: [0, 4.4, -2], fov: 38 };
export const WIDE = { p: [0, 9.6, 19], p2: [0, 9.2, 17.6], l: [0, 3.6, -3], fov: 42 };
export const RSIDE = { p: [3.2, 6.2, 10.4], p2: [3.6, 6, 9.6], l: [7.8, 3.8, .4], fov: 40 }; // ringside: Noah at (8.6, 1) filming, seen from the front-left
export const NF = (o = {}) => st({ x: 8.6, z: 1, ry: -1.3, poses: [[0, 'holdUpCam']], faces: [[0, 'smile']], ...o });
export const GYM = { p: [-1, 7, 12], p2: [-1, 6.8, 11], l: [-1, 3.8, -4], fov: 46 };
export const GR = { p: [5, 6.4, 9], p2: [5, 6.2, 8.2], l: [5, 3.6, -4], fov: 42 };   // gym training ring
export const DORM = { p: [0, 5.6, 11], p2: [0, 5.4, 10], l: [0, 4, 0], fov: 42 };
export const DK = { p: [-1.6, 4.8, 12], p2: [-1.6, 4.6, 10.6], l: [-1.6, 3.8, 0], fov: 40 };
export const QD = { p: [0, 5.6, 16], p2: [0, 5.4, 14.8], l: [0, 4.4, 5], fov: 40 };
export const GL = (who, c = 'r') => ({ [c + 'gL']: { k: [[0, hand(who, 'L', [0, -.3, 0])]] }, [c + 'gR']: { k: [[0, hand(who, 'R', [0, -.3, 0])]] } });
export { PI };
