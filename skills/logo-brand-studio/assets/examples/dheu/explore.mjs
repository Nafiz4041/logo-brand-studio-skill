// Dheu: river-launch tickets and live tracking. DNA: the load line painted on a hull (never sail below it), wave, ticket, launch prow, D.
const B = 'fonts/AnekBangla-800.ttf', L = 'fonts/BricolageGrotesque-800.ttf';
export default async (d) => {
  const { rect, circle, path, subtract, unite, intersect, stroke, wave, round, sector, poly, move, rotate, offset, mirrorX } = d;
  const m = (title, ...items) => ({ title, layers: items.flat().map((item, i) => ({ id: 'p' + i, item })) });
  // 1 D as hull half-submerged: D form, lower part shifted along a waterline that is a wave
  const Dform = path('M40 40H220A180 180 0 0 1 220 400H40Z');
  const cut = stroke(wave(-40, 480, 250, 26, 1.5), 34);
  const one = subtract(Dform, cut);
  // 2 load-line D: D bowl with one long line passing through and out both sides
  const bowl = subtract(path('M90 30H230A190 190 0 0 1 230 410H90Z'), path('M160 100H230A120 120 0 0 1 230 340H160Z'));
  const bar = rect(0, 192, 500, 56);
  const two = unite(subtract(bowl, offset(bar, 22)), bar);
  // 3 launch seen from the front: prow = drop / keel, wave as smile
  const prow = path('M60 40H400L380 200C370 300 300 370 230 420C160 370 90 300 80 200Z');
  const three = subtract(prow, stroke(wave(-20, 480, 210, 30, 1), 36), rect(210, -10, 40, 150));
  // 4 ticket + wave: ticket stub whose perforated edge is the river
  const tk = subtract(rect(20, 80, 440, 280, 36), circle(20, 220, 44), circle(460, 220, 44));
  const four = subtract(tk, stroke(wave(100, 380, 220, 52, 1.5), 40, { cap: 'round', join: 'round' }));
  // 5 dheu letter ঢ as wave curl
  const t = await d.text('ঢ', { font: B, size: 520 });
  const five = t.all;
  // 6 stacked decks: launch decks (3 bars, stepped) sitting on one wave, together a D
  const Dm = path('M40 30H210A190 190 0 0 1 210 410H40Z');
  const six = [rect(0, 30, 500, 62), rect(0, 118, 500, 62), rect(0, 206, 500, 62)].map((r) => intersect(Dm, r)).concat(intersect(Dm, stroke(wave(-60, 520, 350, 26, 2), 62)));
  // 7 d + h wave ligature: monoline "dh" where the bowl flows to the arch like one wave
  const seven = stroke(d.open('M150 40V300M150 220A75 75 0 1 0 0 220A75 75 0 1 0 150 220C150 120 300 120 300 220V300'), 56, { cap: 'butt' });
  // 8 three hulls crossing (live tracking)
  const hull = path('M0 0H200C200 70 150 110 100 110C50 110 0 70 0 0Z');
  const eight = [move(hull, 0, 0), move(hull, 110, 130), move(hull, 0, 260)];
  return { '1 hull D': m('hull D', one), '2 load line D': m('load line', two), '3 prow': m('prow', three), '4 ticket river': m('ticket', four), '5 dha': m('dha', five), '6 decks D': m('decks', six), '7 dh wave': m('dh', seven), '8 hulls': m('hulls', eight) };
};
