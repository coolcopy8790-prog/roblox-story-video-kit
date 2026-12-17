// usage (inside a section folder pN): node sfx.mjs  -> out/events.json (sound effects listed in shots)
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
globalThis.window = {};
const { SHOTS } = await import(pathToFileURL(path.resolve('web/shots.js')).href);
const ev = []; for (const s of SHOTS) for (const [t, type] of s.sfx || []) ev.push({ t, type });
fs.mkdirSync('out', { recursive: true }); fs.writeFileSync('out/events.json', JSON.stringify(ev)); console.log(ev.length, 'events');
