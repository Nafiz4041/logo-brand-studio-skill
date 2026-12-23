#!/usr/bin/env node
// Fetch open-licensed TTFs from Google Fonts (all are free for commercial use; most are SIL OFL).
//   node font.mjs "Anek Bangla" --weights 400,700 --out fonts [--italic]
import fs from 'node:fs'; import path from 'node:path'; import { args } from './lib/util.mjs';
const { _: [family], weights = '400', out = 'fonts', italic } = args();
if (!family) { console.log('Usage: node font.mjs "Family Name" --weights 400,700 --out fonts [--italic]'); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
for (const w of String(weights).split(',')) {
  const q = `${encodeURIComponent(family).replace(/%20/g, '+')}:${italic ? 'ital,' : ''}wght@${italic ? '1,' : ''}${w}`;
  const r = await fetch(`https://fonts.googleapis.com/css2?family=${q}`);
  if (!r.ok) { console.error(`"${family}" weight ${w}${italic ? ' italic' : ''}: not on Google Fonts (HTTP ${r.status}). Check the spelling and the weights it offers.`); process.exitCode = 1; continue; }
  const url = (await r.text()).match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.ttf)\)/)?.[1];
  if (!url) { console.error('No TTF in the response.'); process.exitCode = 1; continue; }
  const f = path.join(out, `${family.replace(/ /g, '')}-${w}${italic ? 'Italic' : ''}.ttf`);
  fs.writeFileSync(f, Buffer.from(await (await fetch(url)).arrayBuffer())); console.log(f);
}
