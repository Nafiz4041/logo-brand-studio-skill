// Geometry kit for drawing marks: real booleans, stroke expansion, rounding, live glyph outlines.
// Every helper returns a paper.js item, so results can be chained or edited further.
import { paper, PaperOffset } from '../vendor/geometry.mjs';
import { shapeText } from './text.mjs';
paper.setup(new paper.Size(1000, 1000));
const P = (a) => new paper.Point(a);
const clean = (i) => { i.remove?.(); return i; };

export const circle = (cx, cy, r) => clean(new paper.Path.Circle([cx, cy], r));
export const ellipse = (cx, cy, rx, ry) => clean(new paper.Path.Ellipse({ center: [cx, cy], radius: [rx, ry] }));
export const rect = (x, y, w, h, r = 0) => clean(r ? new paper.Path.Rectangle(new paper.Rectangle(x, y, w, h), r) : new paper.Path.Rectangle(x, y, w, h));
export const poly = (...pts) => clean(new paper.Path({ segments: pts, closed: true }));
export const regular = (cx, cy, sides, r, rot = 0) => { const p = clean(new paper.Path.RegularPolygon([cx, cy], sides, r)); p.rotate(rot, P([cx, cy])); return p; };
export const star = (cx, cy, n, r1, r2, rot = 0) => { const p = clean(new paper.Path.Star([cx, cy], n, r1, r2)); p.rotate(rot, P([cx, cy])); return p; };
export const path = (d) => clean(new paper.CompoundPath(d));
export const line = (...pts) => clean(new paper.Path({ segments: pts, closed: false }));
export const open = (d) => clean(new paper.Path(d));
export const ring = (cx, cy, rOut, rIn) => subtract(circle(cx, cy, rOut), circle(cx, cy, rIn));
/** Pie/annular sector. Angles in degrees, 0 = right, clockwise. */
export const sector = (cx, cy, r, a0, a1, rIn = 0) => {
  const pt = (a, rr) => [cx + rr * Math.cos((a * Math.PI) / 180), cy + rr * Math.sin((a * Math.PI) / 180)];
  const big = a1 - a0 > 180 ? 1 : 0, [x0, y0] = pt(a0, r), [x1, y1] = pt(a1, r);
  if (!rIn) return path(`M${cx} ${cy}L${x0} ${y0}A${r} ${r} 0 ${big} 1 ${x1} ${y1}Z`);
  const [x2, y2] = pt(a1, rIn), [x3, y3] = pt(a0, rIn);
  return path(`M${x0} ${y0}A${r} ${r} 0 ${big} 1 ${x1} ${y1}L${x2} ${y2}A${rIn} ${rIn} 0 ${big} 0 ${x3} ${y3}Z`);
};
/** Sine ribbon centre line from x0 to x1 (open path, use with stroke()). */
export const wave = (x0, x1, y, amp, periods, phase = 0) => {
  const n = Math.max(2, Math.round(periods * 4)), w = (x1 - x0) / n, seg = [];
  const f = (t) => y - amp * Math.sin((t * periods + phase) * 2 * Math.PI);
  const df = (t) => -amp * periods * 2 * Math.PI * Math.cos((t * periods + phase) * 2 * Math.PI);
  for (let i = 0; i <= n; i++) { const t = i / n, h = 1 / n / 3; seg.push(new paper.Segment([x0 + w * i, f(t)], [-w / 3, -df(t) * h], [w / 3, df(t) * h])); }
  seg[0].handleIn = null; seg[n].handleOut = null;
  return clean(new paper.Path({ segments: seg, closed: false }));
};

const fold = (op) => (a, ...rest) => clean(rest.flat().reduce((acc, b) => acc[op](b, { insert: false }), a));
export const unite = (...s) => { const [a, ...r] = s.flat(); return r.length ? fold('unite')(a, r) : clean(a.unite(undefined, { insert: false })); };
export const subtract = fold('subtract');
export const intersect = fold('intersect');
export const exclude = fold('exclude');

/** Expand an open or closed centre line into a filled outline. */
export const stroke = (p, width, { cap = 'butt', join = 'miter' } = {}) => {
  const one = (q) => PaperOffset.offsetStroke(q, width / 2, { cap, join, insert: false });
  const kids = p.children ? p.children.slice() : [p];
  return unite(kids.map((k) => clean(one(k.clone({ insert: false })))));
};
/** Grow (+) or shrink (-) a filled shape. Use for irradiation fixes, keylines and even gaps. */
export const offset = (p, d, { join = 'miter' } = {}) => clean(PaperOffset.offset(p.clone({ insert: false }), d, { join, insert: false }));
/** Cut `b` out of `a` and leave an even gap around it (overlap / weave effect). */
export const knock = (a, b, gap) => subtract(a, offset(b, gap));

export const move = (p, dx, dy) => { const c = p.clone({ insert: false }); c.translate([dx, dy]); return c; };
export const rotate = (p, deg, cx, cy) => { const c = p.clone({ insert: false }); c.rotate(deg, cx === undefined ? c.bounds.center : P([cx, cy])); return c; };
export const scale = (p, sx, sy = sx, cx, cy) => { const c = p.clone({ insert: false }); c.scale(sx, sy, cx === undefined ? c.bounds.center : P([cx, cy])); return c; };
export const skew = (p, xdeg, ydeg = 0) => { const c = p.clone({ insert: false }); c.skew(xdeg, ydeg, c.bounds.center); return c; };
export const mirrorX = (p, x) => scale(p, -1, 1, x, 0);
export const mirrorY = (p, y) => scale(p, 1, -1, 0, y);
export const radial = (p, n, cx, cy, start = 0) => Array.from({ length: n }, (_, i) => rotate(p, start + (360 / n) * i, cx, cy));
/** Fit into a box, keeping proportions. */
export const fit = (p, x, y, w, h) => { const c = p.clone({ insert: false }), b = c.bounds, s = Math.min(w / b.width, h / b.height); c.scale(s, b.topLeft); c.translate([x + (w - b.width * s) / 2 - b.x, y + (h - b.height * s) / 2 - b.y]); return c; };

/** Round straight corners. `pick(point, index)` limits which corners are rounded. */
export const round = (p, r, pick = () => true) => {
  const src = p.clone({ insert: false }), kids = src.children ? src.children : [src], out = new paper.CompoundPath({ insert: false });
  for (const k of kids) {
    const S = k.segments, n = S.length, segs = [];
    S.forEach((s, i) => {
      const a = S[(i - 1 + n) % n], b = S[(i + 1) % n];
      const straight = s.handleIn.isZero() && s.handleOut.isZero() && a.handleOut.isZero() && b.handleIn.isZero();
      if (!straight || !pick(s.point, i)) return segs.push(s.clone());
      const v1 = a.point.subtract(s.point), v2 = b.point.subtract(s.point), ang = (Math.abs(v1.getDirectedAngle(v2)) * Math.PI) / 180;
      if (Math.abs(ang - Math.PI) < 1e-3 || ang < 1e-3) return segs.push(s.clone());
      const d = Math.min(r / Math.tan(ang / 2), v1.length / 2, v2.length / 2), rr = d * Math.tan(ang / 2);
      const h = (4 / 3) * Math.tan((Math.PI - ang) / 4) * rr, n1 = v1.normalize(), n2 = v2.normalize();
      segs.push(new paper.Segment(s.point.add(n1.multiply(d)), null, n1.multiply(-h)), new paper.Segment(s.point.add(n2.multiply(d)), n2.multiply(-h), null));
    });
    out.addChild(new paper.Path({ segments: segs, closed: true, insert: false }));
  }
  out.fillRule = src.fillRule; return out;
};

/** Outlined text. Returns {all, glyphs:[{char, cluster, item, x, advance}], width, metrics}. Any script (Bangla, Arabic...) shapes correctly. */
export const text = async (str, opts) => {
  const t = await shapeText(str, opts);
  const glyphs = t.glyphs.filter((g) => g.d).map((g) => ({ ...g, item: unite(path(g.d)) }));
  return { ...t, glyphs, all: glyphs.length ? unite(glyphs.map((g) => g.item)) : null };
};
const num = (n) => +n.toFixed(2);
export const toD = (item) => item.pathData.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, (m) => String(num(+m)));
export const bounds = (...items) => items.flat().map((i) => i.bounds).reduce((a, b) => a.unite(b));
export const area = (i) => Math.abs(i.area);
export { paper };
