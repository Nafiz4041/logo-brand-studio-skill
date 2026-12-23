// Round two: the pot only. Wider belly, shorter neck, softer lip, so it says "kolshi" and not "kettlebell" or "medal".
export default async (d) => {
  const { circle, ellipse, rect, subtract, unite, path, move, scale } = d, one = (item) => ({ layers: [{ id: 'a', role: 'primary', fill: '#111', item }] });
  const drop = (cx, top, r, h) => { const cy = top + h - r; return path(`M${cx} ${top}C${cx} ${top} ${cx - r} ${cy - r * 0.75} ${cx - r} ${cy}A${r} ${r} 0 0 0 ${cx + r} ${cy}C${cx + r} ${cy - r * 0.75} ${cx} ${top} ${cx} ${top}Z`); };
  const pot = (rx, ry, neck, rim, nh, lip) => { const c = rx, y0 = ry * 0.22; return unite(ellipse(rx, ry, rx, ry), path(`M${c - neck - 34} ${y0}Q${c - neck} ${y0 - 14} ${c - neck} ${-nh * 0.45}Q${c - neck} ${-nh} ${c - rim + lip / 2} ${-nh}H${c + rim - lip / 2}Q${c + neck} ${-nh} ${c + neck} ${-nh * 0.45}Q${c + neck} ${y0 - 14} ${c + neck + 34} ${y0}Z`), rect(c - rim, -nh - lip, rim * 2, lip, lip / 2)); };
  const V = { 'p1 round': [150, 150, 52, 98, 34, 34, 70, 60, 160], 'p2 wide': [162, 146, 54, 104, 30, 32, 66, 62, 158], 'p3 low neck': [160, 146, 62, 112, 20, 32, 64, 62, 158], 'p4 big drop': [162, 146, 58, 108, 24, 30, 52, 70, 176] }, out = {}, w = await d.text('kolshi', { font: 'fonts/Gabarito-800.ttf', size: 400, tracking: 0 }), g = w.glyphs.map((x) => x.item), o = g[1].bounds;
  for (const [k, [rx, ry, n, r, nh, l, dt, dr, dh]] of Object.entries(V)) { const p = subtract(pot(rx, ry, n, r, nh, l), drop(rx, dt, dr, dh)); out[k] = one(p); const u = o.height / (2 * ry), P = move(scale(p, u, u, 0, 0), o.x, o.y), dx = 2 * rx * u - o.width + 4; out[k.slice(0, 2) + ' word'] = one(unite(g[0], move(P, 4, 0), ...g.slice(2).map((i) => move(i, dx + 4, 0)))); }
  return out;
};
