// Pattern: rows of hulls, standing (D) and floating (u), every row half a step along. Seamless 600x600.
export default async (d) => { const fs = await import('node:fs'); const svg = fs.readFileSync('logo/mark.svg', 'utf8'), ds = [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => d.path(m[1])); const A = [], K = [];
  const rows = [[0, 0, 0], [300, 0, 90], [0, 300, 90], [300, 300, 0]]; for (const [x, y, r] of rows) { const f = (p) => { const c = p.clone({ insert: false }); c.rotate(r ? -90 : 0, [150, 150]); c.scale(0.62, [150, 150]); c.translate([x, y]); return c; }; A.push(f(ds[0])); K.push(f(ds[1])); }
  return { pattern: { title: 'pattern', box: [0, 0, 600, 600], layers: [{ id: 'a', fill: '#1A5650', item: A }, { id: 'k', role: 'accent', fill: '#D8442B', item: K }] } }; };
