#!/usr/bin/env node
// Run a drawing recipe and write clean SVGs.   node mark.mjs recipe.mjs --out logo [--only A,B] [--pad 0]
// Recipe:  export default async (d) => ({ A: { title: 'Load line', layers: [{ id: 'hull', role: 'primary', fill: '#111', item: d.circle(256,256,200) }] } })
// `d` is lib/draw.mjs. `item` may be one shape or an array (arrays are united). Optional per mark: box:[x,y,w,h], pad:number.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import * as draw from './lib/draw.mjs'; import { args, esc } from './lib/util.mjs';
const a = args(), file = a._[0]; if (!file) { console.log('Usage: node mark.mjs recipe.mjs --out logo [--only A,B] [--pad 0]'); process.exit(1); }
const out = a.out || 'logo', only = a.only && String(a.only).split(','); fs.mkdirSync(out, { recursive: true });
const marks = await (await import(pathToFileURL(path.resolve(file)).href)).default(draw), r = (n) => +n.toFixed(2);
for (const [name, m] of Object.entries(marks)) {
  if (only && !only.includes(name)) continue;
  const layers = m.layers.map((l) => ({ ...l, item: Array.isArray(l.item) ? draw.unite(l.item) : l.item }));
  const empty = layers.filter((l) => !l.item.pathData); if (empty.length) console.warn(`  ${name}: EMPTY layer(s) ${empty.map((l) => l.id)} - a boolean removed everything`);
  const b = draw.bounds(...layers.map((l) => l.item)), p = +(m.pad ?? a.pad ?? 0), vb = m.box || [b.x - p, b.y - p, b.width + 2 * p, b.height + 2 * p];
  const body = layers.map((l) => `  <path id="${esc(l.id || 'mark')}" data-role="${esc(l.role || 'primary')}" fill="${l.fill || '#111111'}" fill-rule="${l.item.fillRule || 'nonzero'}" d="${draw.toD(l.item)}"/>`).join('\n');
  fs.writeFileSync(path.join(out, `${name}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(r).join(' ')}" role="img" aria-label="${esc(m.title || name)}">\n  <title>${esc(m.title || name)}</title>\n${body}\n</svg>\n`);
  console.log(`${path.join(out, name)}.svg  ${r(vb[2])} x ${r(vb[3])}`);
}
