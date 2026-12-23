#!/usr/bin/env node
// Render any HTML/SVG.   node shot.mjs page.html --out page.png [--w 1600 --h 1000 --full --transparent --scale 2]   |   node shot.mjs book.html --pdf book.pdf [--w 1920 --h 1080]
import { launch } from './lib/browser.mjs'; import { args } from './lib/util.mjs';
const a = args(), f = a._[0]; if (!f) { console.log('Usage: node shot.mjs file --out x.png | --pdf x.pdf'); process.exit(1); }
const b = await launch(); try { if (a.pdf) await b.pdf(f, a.pdf, { w: +(a.w || 1920), h: +(a.h || 1080) }); else await b.png(f, a.out || 'shot.png', { w: +(a.w || 1600), h: +(a.h || 1000), scale: +(a.scale || 1), full: !!a.full, transparent: !!a.transparent }); console.log(a.pdf || a.out || 'shot.png'); } finally { await b.close(); }
