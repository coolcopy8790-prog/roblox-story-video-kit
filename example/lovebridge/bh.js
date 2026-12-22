// BRIDGE story staging helpers
import { st, PI, hand } from './h.js';
// on the glass bridge, near the end (cracked panel x 7). walking +x = ry PI/2; cheat toward camera ry ~ .9
export const DI = (o = {}) => st({ x: 7, z: .2, ry: .7, poses: [[0, 'idle']], ...o });
export const BRW = { p: [4, 5.2, 13.5], p2: [4.6, 5, 12.4], l: [6, 2.2, 0], fov: 42 };          // bridge from the side
export const BRL = { p: [-6, 9, 22], p2: [-4.5, 8.6, 20.5], l: [2, 0, -1], fov: 46 };            // very wide: bridge, net, canyon
export const FOOT = { p: [9.6, 7.6, 8.4], p2: [9.2, 7, 7.6], l: [7, .6, .1], fov: 40 };            // down at the foot / glass
export const END = { p: [14, 6, 17], p2: [14.4, 5.8, 15.8], l: [14.5, 2.6, -1], fov: 42 };        // end cliff
export const ENDW = { p: [12, 7.4, 19], p2: [12.6, 7, 17.6], l: [14, 2.6, -4], fov: 44 };       // end cliff + crowd
export const BEAST = { p: [15.4, 5.4, 12.4], p2: [15.2, 5.2, 11.4], l: [14.6, 3.8, -2], fov: 40 }; // Beast close
export const TALK = { p: [14.6, 5.6, 15.5], p2: [14.6, 5.4, 14.4], l: [14.6, 3, 0], fov: 40 };    // two-shot on end cliff
export const ROCK = { p: [19.6, 6, 17.4], p2: [19.6, 5.8, 16.2], l: [18.6, 2.6, 2.2], fov: 40 }; // Lloyd's rock
export const MEGA = (who = 'beast') => ({ mega: { k: [[0, hand(who, 'R', [0, -.35, .25]), { r: [-.2, 0, 0] }]] } });
export { PI };
// busy(a, b, list, step): pose keys cycling through list between a and b (keeps characters moving)
export const busy = (a, b, list, step = .7) => { const r = []; let i = 0; for (let t = a; t < b - .15; t += step) r.push([t, list[i++ % list.length]]); return r; };
