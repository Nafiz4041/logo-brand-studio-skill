#!/usr/bin/env node
// Production check for logo SVGs.   node check.mjs logo/*.svg [--json]
import fs from 'node:fs'; import path from 'node:path'; import { launch } from './lib/browser.mjs'; import { args, read, viewBox, recolor } from './lib/util.mjs';
const a = args(), files = a._; if (!files.length) { console.log('Usage: node check.mjs a.svg b.svg'); process.exit(1); }
const br = await launch(), all = [];
await br.goto('data:text/html,<canvas></canvas>', 800, 600);
for (const f of files) {
  const s = read(f), bad = [], warn = [], info = {}; let vb;
  try { vb = viewBox(s); } catch { all.push({ file: f, bad: ['no viewBox'], warn, info }); continue; }
  if (/<text\b/.test(s)) bad.push('live <text>: convert to outlines, the font will not travel with the file');
  if (/<image\b|data:image/.test(s)) bad.push('embedded bitmap: a logo must be pure vector');
  if (/<filter\b/.test(s)) bad.push('filter effect: will not print, cut or embroider');
  if (/<(clipPath|mask)\b/.test(s)) warn.push('clip/mask: replace with a real boolean cut (draw.subtract/intersect)');
  if (/Gradient\b/.test(s)) warn.push('gradient: make sure a flat one-colour master exists');
  if (/\bstroke="(?!none)/.test(s)) warn.push('live strokes: expand them (draw.stroke) so they scale');
  const d = [...s.matchAll(/\sd="([^"]+)"/g)].map((m) => m[1]).join(' ');
  info.nodes = (d.match(/[MLHVCSQTA]/gi) || []).length + (d.match(/c[^a-z]*/gi) || []).reduce((n, c) => n + Math.max(0, Math.floor((c.match(/-?\d*\.?\d+/g) || []).length / 6) - 1), 0);
  info.colours = new Set([...s.matchAll(/fill="(#[^"]+)"/g)].map((m) => m[1].toLowerCase())).size;
  if (info.nodes > 220) warn.push(`${info.nodes} nodes: heavy for a symbol (fine for long wordmarks); simplify curves`);
  const one = recolor(s, '#000000').replace(/<svg /, `<svg width="${vb[2]}" height="${vb[3]}" `);
  const m = await br.evaluate(`(${measure})(${JSON.stringify(one)}, ${vb[2]}, ${vb[3]})`);
  Object.assign(info, m);
  // Smallest width at which the thinnest stroke or gap still covers about one pixel / 0.2 mm in print.
  const t = Math.min(m.thinnestInk, m.thinnestGap); info.minPx = Math.ceil(1 / t); info.minMm = Math.ceil(0.2 / t);
  const asp = vb[2] / vb[3];
  if (asp < 1.6 && info.minPx > 24) warn.push(`thinnest ${m.thinnestInk < m.thinnestGap ? 'stroke' : 'gap'} is ${(t * 100).toFixed(1)}% of width, so it clogs below ${info.minPx}px: thicken it, or draw a small-size version`);
  if (asp >= 1.6 && m.thinnestInk * asp < 0.025) warn.push(`thinnest stroke is ${(m.thinnestInk * asp * 100).toFixed(1)}% of the logo height: look for a sliver left by a cut, or thicken the hairline`);
  if (asp < 1.6 && Math.hypot(m.cx, m.cy) > 0.03) warn.push(`ink centre sits ${(m.cx * 100).toFixed(1)}% / ${(m.cy * 100).toFixed(1)}% (x/y) off the box centre: centre optically in circles and app icons`);
  all.push({ file: f, bad, warn, info });
}
await br.close();
if (a.json) console.log(JSON.stringify(all, null, 2)); else for (const r of all) {
  const i = r.info; console.log(`\n${path.basename(r.file)}  ${r.bad.length ? 'FAIL' : r.warn.length ? 'OK, with notes' : 'PASS'}`);
  if (i.nodes) console.log(`  nodes ${i.nodes} | colours ${i.colours} | ink ${(i.ink * 100).toFixed(0)}% of box | thinnest stroke ${(i.thinnestInk * 100).toFixed(1)}%, gap ${(i.thinnestGap * 100).toFixed(1)}% of width | safe from ${i.minPx}px / ${i.minMm}mm wide`);
  r.bad.forEach((x) => console.log('  FAIL  ' + x)); r.warn.forEach((x) => console.log('  note  ' + x));
}
process.exit(all.some((r) => r.bad.length) ? 1 : 0);

// Runs in the page: finds the thinnest meaningful stroke and gap by morphological opening.
async function measure(svg, w, h) {
  const W = Math.round(w >= h ? 560 : (560 * w) / h), H = Math.round((W * h) / w), P = 40, X = W + 2 * P, Y = H + 2 * P;
  const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await im.decode();
  const c = document.createElement('canvas'); c.width = X; c.height = Y; const g = c.getContext('2d'); g.drawImage(im, P, P, W, H);
  const px = g.getImageData(0, 0, X, Y).data, ink = new Uint8Array(X * Y); let n = 0, sx = 0, sy = 0;
  for (let i = 0; i < ink.length; i++) if (px[i * 4 + 3] > 127) { ink[i] = 1; n++; sx += i % X; sy += (i / X) | 0; }
  const dt = (src, v) => { const D = new Float32Array(X * Y), S = Math.SQRT2; for (let i = 0; i < D.length; i++) D[i] = src[i] === v ? 0 : 1e6;
    for (let y = 1; y < Y - 1; y++) for (let x = 1; x < X - 1; x++) { const i = y * X + x; D[i] = Math.min(D[i], D[i - 1] + 1, D[i - X] + 1, D[i - X - 1] + S, D[i - X + 1] + S); }
    for (let y = Y - 2; y > 0; y--) for (let x = X - 2; x > 0; x--) { const i = y * X + x; D[i] = Math.min(D[i], D[i + 1] + 1, D[i + X] + 1, D[i + X + 1] + S, D[i + X - 1] + S); } return D; };
  const thin = (v) => { const d1 = dt(ink, 1 - v); // distance inside the region of value v
    for (let r = 1; r < 130; r += Math.max(1, Math.floor(r * 0.12))) { const er = new Uint8Array(X * Y); for (let i = 0; i < er.length; i++) er[i] = d1[i] > r ? 1 : 0; const d2 = dt(er, 1); let lost = 0, deep = 0;
      for (let y = P; y < Y - P; y++) for (let x = P; x < X - P; x++) { const i = y * X + x; if (ink[i] === v && d2[i] > r + 1.5) { lost++; if (d1[i] > r * 0.72) deep++; } }
      if (deep > Math.max(6, r * 1.5)) return (2 * r) / W; } return 0.5; };
  return { ink: n / (W * H), thinnestInk: thin(1), thinnestGap: thin(0), cx: (sx / n - P) / W - 0.5, cy: (sy / n - P) / H - 0.5 };
}
