// Shape text with HarfBuzz (kerning, ligatures, Bangla/Arabic/Devanagari conjuncts) and return SVG outlines.
import fs from 'node:fs';
import * as hb from '../vendor/hb.mjs';
const cache = new Map();
export async function shapeText(str, { font, size = 100, x = 0, y = 0, tracking = 0, axes = {}, features = [], lang, script, dir } = {}) {
  if (!font || !fs.existsSync(font)) throw new Error(`Font file not found: ${font}. Use scripts/font.mjs to fetch an open-licensed TTF.`);
  if (!cache.has(font)) { const b = fs.readFileSync(font); cache.set(font, new hb.Face(new hb.Blob(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)))); }
  const face = cache.get(font), f = new hb.Font(face), upem = face.upem, k = size / upem;
  const vars = Object.entries(axes).map(([a, v]) => hb.Variation.fromString(`${a}=${v}`)).filter(Boolean);
  if (vars.length) f.setVariations(vars);
  const buf = new hb.Buffer(); buf.addText(str); buf.guessSegmentProperties();
  if (lang) buf.setLanguage(lang); if (dir) buf.setDirection(dir); if (script) buf.setScript(script);
  hb.shape(f, buf, features.map((s) => hb.Feature.fromString(s)).filter(Boolean));
  const infos = buf.getGlyphInfos(), pos = buf.getGlyphPositions(), glyphs = []; let cx = x, missing = 0;
  infos.forEach((g, i) => {
    const p = pos[i]; if (g.codepoint === 0) missing++;
    const ox = cx + p.xOffset * k, oy = y - p.yOffset * k;
    glyphs.push({ gid: g.codepoint, cluster: g.cluster, char: str[g.cluster], x: ox, advance: p.xAdvance * k, d: xform(f.glyphToPath(g.codepoint), k, ox, oy) });
    cx += p.xAdvance * k + (p.xAdvance ? (tracking / 1000) * size : 0);
  });
  if (missing) console.warn(`WARNING: ${missing} glyph(s) missing from ${font} for "${str}". Pick a font that covers this script.`);
  return { glyphs, width: cx - x, size, upem };
}
// HarfBuzz paths are absolute M/L/Q/C/Z in font units, y up.
function xform(d, k, ox, oy) {
  return (d || '').replace(/([MLQCZ])([^MLQCZ]*)/gi, (_, c, a) => {
    const n = (a.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number);
    return c + n.map((v, i) => +(i % 2 ? oy - v * k : ox + v * k).toFixed(3)).join(' ');
  });
}
