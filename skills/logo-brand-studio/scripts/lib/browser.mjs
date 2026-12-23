// Zero-dependency headless Chrome/Edge driver (DevTools protocol). Needs Node 22+.
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const CANDIDATES = [process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'].filter(Boolean);
export async function launch() {
  const exe = CANDIDATES.find((p) => fs.existsSync(p));
  if (!exe) throw new Error('No Chrome/Edge found. Set CHROME_PATH, or open the HTML/SVG files in a browser by hand.');
  if (typeof WebSocket === 'undefined') throw new Error('Node 22 or newer is needed for rendering.');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lbs-'));
  const args = ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', '--disable-extensions', '--force-color-profile=srgb', '--allow-file-access-from-files', 'about:blank'];
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox');
  const proc = spawn(exe, args, { stdio: 'ignore' }), pf = path.join(dir, 'DevToolsActivePort');
  for (let i = 0; i < 150 && !(fs.existsSync(pf) && fs.readFileSync(pf, 'utf8').includes('\n')); i++) await new Promise((r) => setTimeout(r, 100));
  if (!fs.existsSync(pf)) { proc.kill(); throw new Error('Browser did not start.'); }
  const [port, ws] = fs.readFileSync(pf, 'utf8').split('\n');
  const sock = new WebSocket(`ws://127.0.0.1:${port}${ws.trim()}`); await new Promise((r, j) => { sock.onopen = r; sock.onerror = j; });
  let id = 0; const wait = new Map(), evs = [];
  sock.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) { const w = wait.get(d.id); wait.delete(d.id); d.error ? w[1](new Error(d.error.message)) : w[0](d.result); } else evs.slice().forEach((f) => f(d)); };
  const send = (method, params = {}, sessionId) => new Promise((r, j) => { wait.set(++id, [r, j]); sock.send(JSON.stringify({ id, method, params, sessionId })); });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId); await s('Page.enable'); await s('Runtime.enable');
  const goto = async (file, w, h, scale = 1) => {
    await s('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: scale, mobile: false });
    const url = /^(https?|file|data):/.test(file) ? file : pathToFileURL(path.resolve(file)).href;
    const loaded = new Promise((r) => { const f = (d) => { if (d.method === 'Page.loadEventFired') { evs.splice(evs.indexOf(f), 1); r(); } }; evs.push(f); });
    await s('Page.navigate', { url }); await loaded;
    await s('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))', awaitPromise: true });
  };
  const evaluate = async (expression) => { const r = await s('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'page error'); return r.result.value; };
  return {
    goto, evaluate,
    async png(file, out, { w = 1600, h = 1000, scale = 1, transparent = false, full = false, clip } = {}) {
      if (file) await goto(file, w, h, scale);
      if (transparent) await s('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
      const hh = full ? await evaluate('Math.ceil(document.documentElement.scrollHeight)') : h;
      const { data } = await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: clip ? { ...clip, scale: 1 } : { x: 0, y: 0, width: w, height: hh, scale: 1 } });
      if (transparent) await s('Emulation.setDefaultBackgroundColorOverride', {});
      const b = Buffer.from(data, 'base64'); if (out) { fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true }); fs.writeFileSync(out, b); } return b;
    },
    async pdf(file, out, { w = 1920, h = 1080 } = {}) {
      await goto(file, w, h); const { data } = await s('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, paperWidth: w / 96, paperHeight: h / 96, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
      fs.writeFileSync(out, Buffer.from(data, 'base64'));
    },
    async close() { try { await send('Browser.close'); } catch {} sock.close(); await new Promise((r) => { proc.exitCode === null ? proc.once('exit', r) : r(); setTimeout(r, 3000); }); try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} },
  };
}
