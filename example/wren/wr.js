// WREN story staging helpers
import { st, PI } from './h.js';
// tables (±5, 1.5): north bench seat z -.25 faces +z (ry 0, camera side); south bench z 3.25 faces -z
export const SEAT = (x, o = {}) => st({ x, z: -.25, y: 1.1, ry: 0, poses: [[0, 'sitTalk']], ...o });
// cafeteria: counter z -6 (top 2.7); server behind at z -7.6 facing +z; line in front at z -4.2
export const WR = (o = {}) => st({ x: 0, z: -7.2, ry: 0, poses: [[0, 'idle']], ...o });
export const CAF = { p: [0, 8.4, 13.5], p2: [0, 8.2, 12.6], l: [0, 3.8, -3], fov: 46 };          // wide over the tables
export const CTR = { p: [6.4, 7, 5.6], p2: [6, 6.9, 5], l: [-.4, 4, -6.4], fov: 40 };  // 3/4 view of counter from the right
export const CTL = { p: [-6.4, 7, 5.6], p2: [-6, 6.9, 5], l: [.4, 4, -6.4], fov: 40 }; // 3/4 from the left
export const DORM = { p: [0, 5.6, 11], p2: [0, 5.4, 10], l: [0, 4, 0], fov: 42 };
export const DK = { p: [-1.6, 4.8, 12], p2: [-1.6, 4.6, 10.6], l: [-1.6, 3.8, 0], fov: 40 };
export const QD = { p: [0, 5.6, 16], p2: [0, 5.4, 14.8], l: [0, 4.4, 5], fov: 40 };
export const OFF = { p: [0, 6.4, 11], p2: [0, 6.2, 10], l: [0, 4, -2], fov: 42 };
export const GALA = { p: [0, 9.4, 18], p2: [0, 9, 16.4], l: [0, 3.6, -4], fov: 44 };
export { PI };
// counter conversation: Wren at (-.4,-7.2) turned toward the customer; customer at (3,-3.8) cheated toward the camera
export const TALK = { p: [1.6, 6.8, 7.6], p2: [1.4, 6.6, 6.8], l: [1.2, 4.2, -6], fov: 40 };
export const WRT = (o = {}) => WR({ x: -.4, ry: .5, ...o });
export const CUS = (who, o = {}) => st({ x: 3, z: -3.8, ry: -1.1, poses: [[0, 'idle']], ...o });
