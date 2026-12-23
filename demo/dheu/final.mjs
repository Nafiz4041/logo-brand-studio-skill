const L8 = 'fonts/BricolageGrotesque-800.ttf', B8 = 'fonts/AnekBangla-800.ttf';
const RIVER = '#0E3F3C', RED = '#D8442B';
export default async (d) => {
  const { rect, path, subtract, unite, stroke, move, rotate, intersect, fit } = d;
  const hull = (W, H, k = 0.6) => path(`M0 0H${W}V${H * 0.32}C${W} ${H * (0.32 + 0.68 * k)} ${W * (0.5 + 0.5 * k)} ${H} ${W / 2} ${H}C${W * (0.5 - 0.5 * k)} ${H} 0 ${H * (0.32 + 0.68 * k)} 0 ${H * 0.32}Z`);
  const slot = (W, s, dep) => unite(rect(W / 2 - s / 2, -10, s, dep + 10 - s / 2), d.circle(W / 2, dep - s / 2, s / 2));
  // waterline: one symmetrical swell, crest at both sides, trough under the keel. y = centre height
  const swell = (x0, x1, y, a, w) => { const c = (x0 + x1) / 2, q = (x1 - x0) / 4; return stroke(d.open(`M${x0} ${y - a}C${x0 + q} ${y - a} ${c - q} ${y + a} ${c} ${y + a}C${c + q} ${y + a} ${x1 - q} ${y - a} ${x1} ${y - a}`), w); };
  const float = (shape, x0, x1, y, a, w) => { const s = swell(x0, x1, y, a, w), above = (yy) => path(`M${x0} -900H${x1}V${yy - a}C${x1 - (x1 - x0) / 4} ${yy - a} ${(x0 + x1) / 2 + (x1 - x0) / 4} ${yy + a} ${(x0 + x1) / 2} ${yy + a}C${(x0 + x1) / 2 - (x1 - x0) / 4} ${yy + a} ${x0 + (x1 - x0) / 4} ${yy - a} ${x0} ${yy - a}Z`); const cut = subtract(shape, s); return [intersect(cut, above(y)), subtract(cut, above(y))]; };
  const N = (s) => subtract(hull(300, 300), slot(300, s, 142));
  const u = N(80), [top, keel] = float(u, -40, 340, 214, 20, 26);
  const mark = [{ id: 'hull', role: 'primary', fill: RIVER, item: top }, { id: 'keel', role: 'accent', fill: RED, item: keel }];
  // small-size mark: wider slot, thicker line, less curve
  const us = subtract(hull(300, 300), slot(300, 92, 132)), [st, sk] = float(us, -40, 340, 208, 17, 38);
  // wordmark: D is the same drawing stood on end; u is the mark
  const he = (await d.text('he', { font: L8, size: 414, tracking: 4 })), e = he.glyphs[1].item, h = he.glyphs[0].item, base = e.bounds.bottom - 5, xh = base - e.bounds.y - 4;
  const D = fit(rotate(N(80), -90), 0, 0, 296, 296), capTop = h.bounds.y;
  const H = move(h, 0, -base), E = move(e, 0, -base), top0 = H.bounds.y, Dh = -top0;
  const D1 = fit(D, 0, top0, Dh, Dh), gap = 17, H1 = move(H, D1.bounds.right + gap + 7 - H.bounds.x, 0), E1 = move(E, H1.bounds.right + gap - E.bounds.x, 0);
  const k = xh / 300, place = (i) => { const c = i.clone({ insert: false }); c.scale(k, [0, 0]); c.translate([E1.bounds.right + gap, -xh + 3]); return c; };
  const word = [{ id: 'D', role: 'primary', fill: RIVER, item: D1 }, { id: 'h', role: 'primary', fill: RIVER, item: H1 }, { id: 'e', role: 'primary', fill: RIVER, item: E1 }, { id: 'u-hull', role: 'primary', fill: RIVER, item: place(top) }, { id: 'u-keel', role: 'accent', fill: RED, item: place(keel) }];
  // Bangla: the bowl of dha floats on the same line
  const t = await d.text('ঢেউ', { font: B8, size: 420 }), g = t.glyphs.map((x) => x.item), b = g[1].bounds, dh = unite(g[1], rect(b.x + b.width * 0.29, b.bottom - 88, b.width * 0.44, 40)); // a flat floor in the bowl keeps the metal above the waterline thick
  const y = b.bottom - b.height * 0.19, [bt, bk] = float(dh, b.x - 10, b.right + 10, y, 11, 17);
  const rest = unite(g[0], ...g.slice(2)), local = [{ id: 'rest', role: 'primary', fill: RIVER, item: unite(rest, bt) }, { id: 'keel', role: 'accent', fill: RED, item: bk }];
  // stacked: Bangla under Latin, same width
  const W = d.bounds(...word.map((l) => l.item)), lb = d.bounds(...local.map((l) => l.item)), s = 0.76, loc2 = local.map((l) => { const c = l.item.clone({ insert: false }); c.scale(s, lb.topLeft); c.translate([W.x + W.width + 78 - lb.x, 3 - lb.height * s - lb.y + 0]); return { ...l, id: 'bn-' + l.id, item: c }; });
  const bi = [...word, ...loc2];
  return { mark: { title: 'Dheu mark', layers: mark }, small: { title: 'Dheu small mark', layers: [{ ...mark[0], item: st }, { ...mark[1], item: sk }] }, wordmark: { title: 'Dheu', layers: word }, local: { title: 'ঢেউ', layers: local }, bilingual: { title: 'Dheu ঢেউ', layers: bi } };
};
