// The "before": an invented but typical small-business logo. Globe, drop, leaf, two thin fonts, a slogan.
export default async (d) => {
  const { ring, stroke, open, path, rotate, move, ellipse } = d, L = (id, fill, ...item) => ({ id, role: id === 'leaf' ? 'accent' : 'primary', fill, item });
  const drop = 'M150 58C150 58 88 140 88 182A62 62 0 0 0 212 182C212 140 150 58 150 58Z';
  const n = await d.text('KOLSHI', { font: 'fonts/Raleway-400.ttf', size: 120, tracking: 8 }), s = await d.text('Pure Water For Your Healthy Life', { font: 'fonts/Dancing Script-400.ttf'.replace(' ', ''), size: 38 });
  const symbol = [
    L('globe', '#2E9BD6', ring(150, 150, 146, 142), stroke(ellipse(150, 150, 62, 144), 3), stroke(open('M6 150H294'), 3), stroke(open('M23 82H277'), 3), stroke(open('M23 218H277'), 3)),
    L('drop', '#0B62A8', path(drop)), L('shine', '#BFE4F7', stroke(open('M112 186Q114 218 142 228'), 6, { cap: 'round' })),
    L('leaf', '#5BB947', rotate(path('M150 210C190 200 226 216 246 256C204 262 166 250 150 210Z'), -18, 150, 210), stroke(open('M158 206Q200 214 236 224'), 2)) ];
  return { 'old-mark': { layers: symbol }, old: { title: 'Kolshi, old logo', layers: [ ...symbol,
    L('name', '#0B62A8', move(n.all, 330, 172)), L('slogan', '#5BB947', move(s.all, 334, 232)) ] } };
};
