// usage (inside a section folder pN): node render.mjs still t1 t2 ...  |  node render.mjs video start end out.mp4
import http from 'http'; import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process';
import { createRequire } from 'module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const ROOT = process.cwd(), FPS = 24; // run from inside a section folder (pN)
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff2': 'font/woff2', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(r => srv.listen(0, r)); const port = srv.address().port;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errs = []; page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await page.goto(`http://localhost:${port}/web/index.html`);
try { await page.waitForFunction(() => window.READY, null, { timeout: 120000 }); } catch (e) { console.error('NOT READY', errs.join('\n')); process.exit(1); }
const mode = process.argv[2];
if (mode === 'still') {
  fs.mkdirSync(ROOT + '/stills', { recursive: true });
  for (const t of process.argv.slice(3).map(Number)) { await page.evaluate(t => window.render(t), t); await page.screenshot({ path: `${ROOT}/stills/t_${t}.jpg`, type: 'jpeg', quality: 80 }); }
} else {
  const [a, b, out] = [Number(process.argv[3]), Number(process.argv[4]), process.argv[5]];
  const f0 = Math.round(a * FPS), f1 = Math.round(b * FPS);
  const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const st = Date.now();
  for (let f = f0; f < f1; f++) {
    await page.evaluate(t => window.render(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if ((f - f0) % 48 === 0) console.log(out, f - f0, '/', f1 - f0, Math.round((Date.now() - st) / 1000) + 's');
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  console.log('done', out, Math.round((Date.now() - st) / 1000) + 's');
}
if (errs.length) console.error('PAGE ERRORS:\n' + errs.slice(0, 10).join('\n'));
await browser.close(); srv.close();
