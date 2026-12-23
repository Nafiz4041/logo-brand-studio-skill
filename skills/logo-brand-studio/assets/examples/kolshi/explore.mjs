// Nouns: pitcher (kolshi), drop, tube well, glass, hip, rope, clay, courtyard, guest. Seed kept from the old logo: the drop, the blue.
export default async (d) => {
  const { circle, rect, subtract, unite, path, move, scale, stroke, open, ellipse, intersect, knock } = d, one = (item) => ({ layers: [{ id: 'a', role: 'primary', fill: '#111', item }] });
  const drop = (cx, top, r, h) => { const cy = top + h - r; return path(`M${cx} ${top}C${cx} ${top} ${cx - r} ${cy - r * 0.75} ${cx - r} ${cy}A${r} ${r} 0 0 0 ${cx + r} ${cy}C${cx + r} ${cy - r * 0.75} ${cx} ${top} ${cx} ${top}Z`); };
  // Pitcher seen from the side: true circle body, narrow neck, flared rim
  const pot = (R, neck, rim, nh, lip) => unite(circle(R, R, R), path(`M${R - neck} ${R * 0.3}Q${R - neck} ${-nh * 0.55} ${R - rim} ${-nh}V${-nh - lip}H${R + rim}V${-nh}Q${R + neck} ${-nh * 0.55} ${R + neck} ${R * 0.3}Z`));
  const out = {};
  out['A pitcher, drop inside'] = one(subtract(pot(150, 58, 96, 46, 34), drop(150, 72, 66, 168)));
  out['B pitcher, water line'] = one(subtract(pot(150, 58, 96, 46, 34), path('M34 150Q92 118 150 150T266 150L262 176Q210 206 150 176T38 176Z')));
  out['C drop with rim'] = one(unite(drop(150, 0, 130, 330), rect(80, 40, 140, 34, 17)));
  for (const [k, f] of [['D word Gabarito', 'Gabarito-800'], ['E word Outfit', 'Outfit-800'], ['F word Figtree', 'Figtree-900']]) {
    const w = await d.text('kolshi', { font: `fonts/${f}.ttf`, size: 400, tracking: 0 }), g = w.glyphs.map((x) => x.item), o = g[1].bounds, R = o.width / 2, u = R / 150;
    const p = subtract(pot(150, 54, 88, 40, 32), drop(150, 74, 62, 160)); const P = move(scale(p, u, u, 0, 0), o.x, o.y);
    out[k] = one(unite(g[0], P, ...g.slice(2)));
  }
  return out;
};
