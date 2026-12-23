// mendo: the word has cracked and slipped; the n is the staple that holds it. Plate = the same event on its own.
const F = 'fonts/Anybody-800.ttf', BLUE = '#1D3BC1', PINK = '#FF9DB5';
export default async (d) => {
  const { rect, circle, subtract, unite, move, path, intersect } = d;
  const w = await d.text('mendo', { font: F, size: 400, tracking: 0 }), g = w.glyphs.map((x) => x.item), n = g[2].bounds, xh = n.height, T = 78, SLIP = 84, gap = 22;
  const staple = (W, hL, hR, t, r) => path(`M0 ${hL}V${r}Q0 0 ${r} 0H${W - r}Q${W} 0 ${W} ${r}V${hR}H${W - t}V${t}H${t}V${hL}Z`);
  const base = g[0].bounds.bottom, st = move(staple(n.width + 10, xh, xh + SLIP, T, 14), g[1].bounds.right + gap, base - xh), dx = st.bounds.right + gap - g[3].bounds.x;
  const word = [{ id: 'me', role: 'primary', fill: BLUE, item: unite(g[0], g[1]) }, { id: 'do', role: 'primary', fill: BLUE, item: [move(g[3], dx, SLIP), move(g[4], dx, SLIP)] }, { id: 'staple', role: 'accent', fill: PINK, item: st }];
  // plate: square, slipped by 1/5 of its size, stapled. s = staple weight, open space is the staple itself
  const S = 300, k = 60, L = rect(0, 0, 150, S), R = rect(150, k, 150, S);
  const mk = (W, t, top, foot, r = 8) => { const s = move(staple(W, foot, foot + k, t, r), 150 - W / 2, top); return { plate: subtract(unite(L, R), s), s }; };
  const A = mk(180, 58, 88, 146), B = mk(204, 66, 84, 150), C = mk(150, 48, 96, 130), di = circle(150, 150, 150), dL = intersect(di, rect(0, 0, 150, 300)), dR = move(intersect(di, rect(150, 0, 150, 300)), 0, k), Ds = move(staple(166, 116, 116 + k, 54, 8), 67, 92);
  const two = (m) => [{ id: 'plate', role: 'primary', fill: BLUE, item: m.plate }, { id: 'staple', role: 'accent', fill: PINK, item: m.s }], neg = (m) => [{ id: 'plate', role: 'primary', fill: BLUE, item: m.plate }];
  return { wordmark: { title: 'mendo', layers: word }, mark: { title: 'mendo mark', layers: neg(A) }, 'x-bold': { layers: neg(B) }, 'x-light': { layers: neg(C) }, 'x-disc': { layers: [{ id: 'd', role: 'primary', fill: BLUE, item: subtract(unite(dL, dR), Ds) }] }, 'mark-two': { title: 'mendo mark', layers: two(A) } };
};
