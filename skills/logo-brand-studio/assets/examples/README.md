# Worked examples

Three invented brands, made with this skill. Dheu and Mendo show the path from brief to book. Kolshi shows a redesign. Learn the method. Never reuse the shapes, colours, fonts or lines.

| | Dheu / ঢেউ | Mendo |
|---|---|---|
| Brief | Launch tickets and live boat tracking, Dhaka | Street repair bench that shows you the broken part |
| Raw material | Load line, red paint under the waterline, ghat, deck lamps | Staples in mended china, antistatic bags, bench mat, repair tags |
| Idea | D turned on its side is a hull and the letter u. The cut is the load line | The word has cracked and slipped. The n is the staple |
| Way it works | Turn, plus cut | Letter as object |
| Rejected | Circle with a line (too close to the London Underground), anchor, wave swoosh | Spanner e, taped tag, stapled disc (too many lines at 16 px) |
| Colour source | Ship paint | Bench supplies |
| Device | One waterline divides each layout | Layouts break once and drop by a fifth |
| Layout | `poster` | `editorial`, with one custom page |

**Kolshi / কলসি (redesign).** A water company named after the clay pot that carries water home. The old logo had a globe, a drop, a leaf and a slogan, all thin.

- *Fault*: eleven parts say four things; it blurs at 24 px.
- *Kept*: the drop and the exact blue.
- *Nouns paired*: pot + drop. The o becomes the pot, its hole is the drop, and the neck rises where k and l already leave a gap.
- *Refined*: the first pot looked like a kettlebell. A wider belly, shorter neck and rounded lip fixed it (`dev.mjs`). The wider o then needed air after the k.
- *Files*: `old.mjs`, `explore.mjs`, `dev.mjs`, `final.mjs`, `before-after.png`, `misread.png`.

Files for the other two: `explore.mjs` (first round), `dev.mjs` (variations), `final.mjs` (final marks), `figs.mjs` and `pattern.mjs` (book figures), `brand.json`, `contact-sheet.png` (the finished book).

To rebuild one, copy the folder somewhere, then from inside it run `font.mjs` for the families in `brand.json`, `mark.mjs final.mjs --out logo`, `mark.mjs figs.mjs --out figs` (and for Dheu `mark.mjs pattern.mjs --out logo`), and `guidelines.mjs brand.json --out book`.
