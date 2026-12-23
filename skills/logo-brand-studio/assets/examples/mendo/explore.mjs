// Mendo: a repair bench on your street that shows you the broken part. Raw material: staple across a crack (old china repair), split "me | n | do", tag, solder, screw, tape.
const F = 'fonts/Anybody-800.ttf';
export default async (d) => {
  const { rect, circle, subtract, unite, stroke, open, move, rotate, knock, path, intersect } = d, one = (item) => ({ layers: [{ id: 'a', role: 'primary', fill: '#111', item }] });
  const staple = (w, h, t, r = t * 0.55) => stroke(open(`M0 ${h}V${r}Q0 0 ${r} 0H${w - r}Q${w} 0 ${w} ${r}V${h}`), t);
  const w = await d.text('mendo', { font: F, size: 400, tracking: 0 }), g = w.glyphs.map((x) => x.item);
  // A: broken word. "me" and "do" have slipped apart, the n is the staple that holds them
  const A = unite(...g.slice(0, 2).map((i) => move(i, 0, -34)), g[2], ...g.slice(3).map((i) => move(i, 0, 34)));
  // B: disc cracked in two, stapled
  const disc = circle(150, 150, 150), crack = path('M138 -20L170 95L128 170L164 320L190 320L154 172L196 97L164 -20Z'), st = move(staple(130, 92, 34), 85, 104);
  const L = subtract(disc, crack), B = unite(d.knock(L, st, 16), st);
  // C: two staples make the m
  const C = unite(staple(130, 230, 52), move(staple(130, 230, 52), 130, 0));
  // D: o split and slipped, n holding it: halves offset
  const left = intersect(disc, rect(-10, -10, 152, 330)), right = intersect(disc, rect(158, -10, 160, 330)), s2 = move(staple(150, 100, 38), 75, 110), D = unite(knock(unite(move(left, 0, -22), move(right, 0, 22)), s2, 16), s2);
  // E: the e turned as a wrench jaw
  const e2 = unite(subtract(circle(150, 150, 150), circle(150, 150, 74), rect(150, 105, 200, 90)), rect(110, 128, 80, 44));
  // F: plaster/tape across a tag
  const tag = subtract(rect(0, 0, 220, 300, 26), circle(110, 46, 20)), F1 = unite(knock(tag, rotate(rect(-50, 140, 320, 70), -24), 16), rotate(rect(-50, 140, 320, 70), -24));
  return { 'A slipped word': one(A), 'B stapled crack': one(B), 'C staple m': one(C), 'D slipped disc': one(D), 'E spanner e': one(e2), 'F taped tag': one(F1), 'G plain': one(w.all) };
};
