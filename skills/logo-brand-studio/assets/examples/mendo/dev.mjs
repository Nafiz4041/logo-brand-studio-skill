const F = 'fonts/Anybody-800.ttf';
export default async (d) => {
  const { rect, circle, subtract, unite, move, path, intersect, knock, stroke, open } = d, one = (...i) => ({ layers: i.map((item, n) => ({ id: 'l' + n, role: n ? 'accent' : 'primary', fill: '#111', item })) });
  const w = await d.text('mendo', { font: F, size: 400, tracking: 0 }), g = w.glyphs.map((x) => x.item), n = g[2].bounds, xh = n.height, T = 74;
  // staple with uneven legs: left foot on the high piece, right foot on the low piece
  const staple = (W, hL, hR, t, r, chisel = 0) => { const o = path(`M0 ${hL}V${r}Q0 0 ${r} 0H${W - r}Q${W} 0 ${W} ${r}V${hR}L${W - t} ${hR - chisel}V${t}H${t}V${hL - chisel}Z`); return o; };
  const word = (slip, r, ch, gap = 22) => { const m = g[0], e = g[1], D = g[3], o = g[4], base = m.bounds.bottom, st = staple(n.width + 6, xh, xh + slip, T, r, ch), s1 = move(st, e.bounds.right + gap, base - xh), dx = s1.bounds.right + gap - D.bounds.x; return [unite(m, e, move(D, dx, slip), move(o, dx, slip)), s1]; };
  const half = (shape, side, dy, c = 150, gp = 9) => move(intersect(shape, side < 0 ? rect(-400, -400, 400 + c - gp, 1200) : rect(c + gp, -400, 700, 1200)), 0, dy);
  const mk = (shape, slip, W, h, t, r, gap, top) => { const s = move(staple(W, h, h + slip, t, r, 0), 150 - W / 2, top); return [knock(unite(half(shape, -1, -slip / 2), half(shape, 1, slip / 2)), s, gap), s]; };
  const sq = rect(0, 0, 300, 300, 0), di = circle(150, 150, 150), ringg = subtract(di, circle(150, 150, 62));
  // staple driven in from above: bridge stands proud of the plate
  return { 'd1 soft': one(...word(64, 40, 0)), 'd2 square': one(...word(64, 14, 0)), 'd3 chisel': one(...word(74, 14, 26)), 'd4 slip more': one(...word(100, 14, 0)),
    'm1 disc': one(...mk(di, 56, 176, 120, 52, 12, 16, 74)), 'm2 plate': one(...mk(sq, 56, 180, 130, 54, 12, 16, 62)), 'm3 ring': one(...mk(ringg, 60, 190, 104, 50, 12, 16, 70)), 'm4 proud': one(...mk(di, 60, 200, 190, 60, 14, 18, -64)) };
};
