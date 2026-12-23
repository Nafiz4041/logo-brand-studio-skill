// kolshi: the o is the water pot the company is named after, and the hole in the o is the drop from the old logo.
// The neck fits because it rises exactly where k and l already leave a gap. The blue is the old blue, unchanged.
const BLUE = '#0B62A8';
export default async (d) => {
  const { ellipse, rect, subtract, unite, path, move, scale } = d, RX = 162, RY = 146, NECK = 58, RIM = 108, NH = 24, LIP = 30, c = RX, y0 = RY * 0.22;
  const drop = (cx, top, r, h) => { const cy = top + h - r; return path(`M${cx} ${top}C${cx} ${top} ${cx - r} ${cy - r * 0.75} ${cx - r} ${cy}A${r} ${r} 0 0 0 ${cx + r} ${cy}C${cx + r} ${cy - r * 0.75} ${cx} ${top} ${cx} ${top}Z`); };
  const neck = path(`M${c - NECK - 34} ${y0}Q${c - NECK} ${y0 - 14} ${c - NECK} ${-NH * 0.45}Q${c - NECK} ${-NH} ${c - RIM + LIP / 2} ${-NH}H${c + RIM - LIP / 2}Q${c + NECK} ${-NH} ${c + NECK} ${-NH * 0.45}Q${c + NECK} ${y0 - 14} ${c + NECK + 34} ${y0}Z`);
  const pot = subtract(unite(ellipse(RX, RY, RX, RY), neck, rect(c - RIM, -NH - LIP, RIM * 2, LIP, LIP / 2)), drop(RX, 52, 70, 176));
  const w = await d.text('kolshi', { font: 'fonts/Gabarito-800.ttf', size: 400, tracking: 0 }), g = w.glyphs.map((x) => x.item), o = g[1].bounds, u = o.height / (2 * RY);
  const air = 24, o2 = move(scale(pot, u, u, 0, 0), o.x + air, o.y), dx = 2 * RX * u - o.width + air + 8;   // air: the pot is wider than the o, so k needs room
  const L = (item) => [{ id: 'a', role: 'primary', fill: BLUE, item }];
  return { wordmark: { title: 'kolshi', layers: L([g[0], o2, ...g.slice(2).map((i) => move(i, dx, 0))]) }, mark: { title: 'kolshi pot', layers: L(pot) } };
};
