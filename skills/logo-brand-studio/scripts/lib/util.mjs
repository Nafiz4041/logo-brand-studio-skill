import fs from 'node:fs';
export function args(argv = process.argv.slice(2)) { const o = { _: [] }; for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a.startsWith('--')) { const n = argv[i + 1]; o[a.slice(2)] = n === undefined || n.startsWith('--') ? true : argv[++i]; } else o._.push(a); } return o; }
export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const read = (f) => { const s = fs.readFileSync(f, 'utf8'); return /\.svg$/i.test(f) ? tidy(s) : s; };
/** Make any client SVG look like ours: double quotes, viewBox, CSS classes and styles as attributes, an explicit hex fill on every shape. */
const NAMED = { black: '#000000', white: '#ffffff', red: '#ff0000', blue: '#0000ff', green: '#008000', yellow: '#ffff00', orange: '#ffa500', gray: '#808080', grey: '#808080', navy: '#000080', currentcolor: '#000000' }, PROPS = ['fill', 'stroke', 'stroke-width', 'fill-rule', 'opacity', 'fill-opacity', 'stroke-linecap', 'stroke-linejoin'];
const asHex = (v) => { v = v.trim(); const k = NAMED[v.toLowerCase()], m = v.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i); return k || (m ? hex(m.slice(1, 4).map(Number)) : /^#[0-9a-f]{3}$/i.test(v) ? '#' + [...v.slice(1)].map((c) => c + c).join('') : v); };
export function tidy(s) {
  s = s.replace(/<[a-zA-Z][^>]*>/g, (t) => t.replace(/([\w:-]+)\s*=\s*'([^'"]*)'/g, '$1="$2"'));
  const decl = (x) => Object.fromEntries(x.split(';').map((p) => p.split(':').map((q) => q.trim())).filter(([k, v]) => v && PROPS.includes(k))), css = {};
  s = s.replace(/<style[^>]*>([\s\S]*?)<\/style>/g, (_, c) => { for (const [, sel, body] of c.replace(/<!\[CDATA\[|\]\]>|\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^}]*)\}/g)) for (const x of sel.split(',')) { const n = x.trim().match(/^\.([\w-]+)$/)?.[1]; if (n) css[n] = { ...css[n], ...decl(body) }; } return ''; });
  const root = s.match(/<svg[^>]*>/)?.[0]; if (root && !/viewBox=/.test(root)) { const w = parseFloat(root.match(/\swidth="([^"]+)"/)?.[1]), h = parseFloat(root.match(/\sheight="([^"]+)"/)?.[1]); if (w && h) s = s.replace(root, root.replace('<svg', `<svg viewBox="0 0 ${w} ${h}"`)); }
  s = s.replace(/<svg[^>]*>/, (t) => (/viewBox=/.test(t) ? t.replace(/\s(width|height)="[^"]*"/g, '') : t));
  const stack = ['#000000']; return s.replace(/<(\/?)(svg|g|a|path|rect|circle|ellipse|polygon|polyline|line)\b([^>]*?)(\/?)>/g, (t, end, name, at, self) => {
    const box = /^(svg|g|a)$/.test(name); if (end) { if (box) stack.pop(); return t; }
    let p = {}; for (const n of (at.match(/\sclass="([^"]*)"/)?.[1] || '').split(/\s+/)) p = { ...p, ...css[n] }; p = { ...p, ...decl(at.match(/\sstyle="([^"]*)"/)?.[1] || '') };
    if (Object.keys(p).length) { at = at.replace(/\s(class|style)="[^"]*"/g, ''); for (const [k, v] of Object.entries(p)) at = at.replace(new RegExp('\\s' + k + '="[^"]*"'), '') + ` ${k}="${v}"`; }
    at = at.replace(/\s(fill|stroke)="([^"]*)"/g, (_, k, v) => ` ${k}="${asHex(v)}"`); const own = at.match(/\sfill="([^"]*)"/)?.[1];
    if (box) { if (!self) stack.push(own && own !== 'inherit' ? own : stack.at(-1)); } else if (!own || own === 'inherit') at = at.replace(/\sfill="inherit"/, '') + ` fill="${stack.at(-1)}"`;
    return `<${name}${at}${self ? ' /' : ''}>`.replace('  />', ' />'); });
}
export const svgInner = (s) => s.replace(/<\?xml[^>]*>|<!DOCTYPE[^>]*>|<!--[\s\S]*?-->/g, '').trim();
export const viewBox = (s) => { const m = s.match(/viewBox="([^"]+)"/); if (!m) throw new Error('SVG has no viewBox'); return m[1].trim().split(/[\s,]+/).map(Number); };
/** Recolour an SVG. map: {roleOrHex: hex}, or a single hex for one-colour versions. */
export function recolor(svg, map) {
  if (typeof map === 'string') return svg.replace(/(fill|stroke)="(?!none)[^"]*"/g, `$1="${map}"`);
  return svg.replace(/<(path|g|rect|circle|polygon|ellipse)\b[^>]*>/g, (t) => { const role = t.match(/data-role="([^"]+)"/)?.[1], f = t.match(/fill="(#[^"]+)"/)?.[1]; const c = map[role] || map[f?.toLowerCase()]; return c ? t.replace(/fill="[^"]*"/, `fill="${c}"`) : t; });
}
// ---- colour maths ----
export const rgb = (h) => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
export const hex = (a) => '#' + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), gam = (v) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
export const lum = (h) => { const [r, g, b] = rgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
export function oklch(h) { const [r, g, b] = rgb(h).map(lin); const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s; return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360]; }
export const deltaE = (a, b) => { const f = (h) => { const [L, C, H] = oklch(h); return [L, C * Math.cos((H * Math.PI) / 180), C * Math.sin((H * Math.PI) / 180)]; }; const x = f(a), y = f(b); return 100 * Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
export const cmyk = (h) => { const [r, g, b] = rgb(h).map((v) => v / 255), k = 1 - Math.max(r, g, b); return k === 1 ? [0, 0, 0, 100] : [r, g, b].map((v) => Math.round((100 * (1 - v - k)) / (1 - k))).concat(Math.round(k * 100)); };
export const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
// Machado et al. 2009, severity 1.0
const CVD = { protan: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998], deutan: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881], tritan: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039] };
export const cvd = (h, k) => { const c = rgb(h).map(lin), m = CVD[k]; return hex([0, 3, 6].map((i) => gam(Math.max(0, Math.min(1, m[i] * c[0] + m[i + 1] * c[1] + m[i + 2] * c[2]))))); };
