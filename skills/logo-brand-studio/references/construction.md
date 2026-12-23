# Drawing the mark

Contents: recipe format · kit reference · method · optical corrections · useful constructions · faults and fixes · hand-offs

## Recipe format

`node mark.mjs recipe.mjs --out logo [--only A,B] [--pad 0]`

```js
export default async (d) => ({
  mark: {
    title: 'Accessible name',
    layers: [                                         // bottom to top
      { id: 'hull', role: 'primary', fill: '#0E3F3C', item: shape },
      { id: 'keel', role: 'accent',  fill: '#D8442B', item: [a, b] },   // an array is allowed
    ],
    box: [0, 0, 300, 300],                            // optional fixed viewBox; the default is a tight fit
  },
});
```

Each entry becomes `logo/<name>.svg`. `role` lets later tools recolour it for each background, so use the same roles everywhere. Font paths in `d.text` are relative to where you run the command.

## Kit reference (`d`)

y grows downwards. Nothing changes its input; every call returns a new shape.

| Make | |
|---|---|
| `circle(cx,cy,r)` `ellipse(cx,cy,rx,ry)` `ring(cx,cy,rOut,rIn)` | |
| `rect(x,y,w,h,r)` `poly([x,y],[x,y],…)` `regular(cx,cy,sides,r,rot)` `star(cx,cy,n,r1,r2,rot)` | |
| `sector(cx,cy,r,a0,a1,rIn)` | Slice or arc band, degrees |
| `path('M…Z')` | Closed outline from SVG path data |
| `line([x,y],…)` `open('M…')` | Centre lines, to be passed to `stroke` |
| `wave(x0,x1,y,amp,periods,phase)` | Smooth centre line |
| `await text('Name',{font,size,tracking,axes,features,lang})` | Real outlines, shaped properly for any script. Returns `{all, glyphs:[{item,char,x,advance}], width}` |

| Change | |
|---|---|
| `unite` `subtract(a,b…)` `intersect` `exclude` | Booleans |
| `stroke(line,width,{cap:'round',join:'round'})` | Line to filled shape |
| `offset(shape,±n)` | Grow or shrink evenly |
| `knock(a,b,gap)` | Cut b out of a, leaving an even gap. For overlaps in one colour |
| `round(shape,r,pick)` | Round corners; `pick(point)` limits which |
| `move(s,dx,dy)` `rotate(s,deg,cx,cy)` `scale(s,sx,sy,cx,cy)` `skew(s,x,y)` | |
| `mirrorX(s,x)` `mirrorY(s,y)` `radial(s,n,cx,cy,start)` `fit(s,x,y,w,h)` | |
| `bounds(…shapes)` `area(s)` `toD(s)` | Measure and export |

For anything else, shapes are paper.js items (`s.bounds`, `s.clone({insert:false})`, `s.segments`).

## Method

1. **Set the unit first.** Choose stroke `t` and gap `g`, and derive everything else: `const t = 60, g = t * 0.3`. Changing one number should redraw a consistent mark.
2. **Start from basic shapes.** Almost every lasting mark is circles, rectangles and a few cuts.
3. **Use few numbers.** If a mark needs twelve unrelated dimensions, it isn't resolved.
4. **Look, change one thing, look.** Render after every meaningful change.
5. **Keep versions** in the recipe under new names (`a1`, `a2`), so the board shows the progress.
6. **Correct by eye last**, and leave a comment saying why.

Grids help you repeat decisions. They don't make a mark good, and drawing golden circles over a finished logo proves nothing.

## Optical corrections

The eye is not a ruler. Start with these ranges and adjust while looking.

| Effect | Fix | Start with |
|---|---|---|
| Round and pointed shapes look smaller than square ones | Let them overshoot | 1–3% of height; points a little more |
| A circle beside a square of equal height looks small | Enlarge the circle | 3–6% (more for solid shapes) |
| Horizontal strokes look heavier than vertical ones | Thin the horizontals | 3–8% |
| Joins clog where strokes meet | Thin into the join, or cut a notch | From about 10% |
| White on dark looks bolder | Slightly thinner reversed version. If the mark has light and shadow, swap them too, or it turns into a photo negative | 1–3% of stroke, for fine marks |
| The mathematical centre looks low | Lift the shape | 1–3% of the frame |
| Triangles and play shapes look off-centre in a circle | Centre by mass, not box | Use `check.mjs` "ink centre" |
| An arc joined to a straight line shows a bump | Ease the curve before the join | Longer handles, or a superellipse |
| Equal letter gaps look unequal | Space by area: two rounds closest, two stems widest | By eye, at small size |

Blur the mark (stress sheet, "squint"). Dark spots are where weight piles up. Light holes are where it falls apart.

## Useful constructions

**One-colour overlap**: `const back = d.knock(backShape, frontShape, g)`.

**A letter with an event**: take the glyph and operate on it.
```js
const w = await d.text('loaf', { font, size: 400, tracking: -6 });
const [l, o, a, f] = w.glyphs.map((g) => g.item);
const score = d.stroke(d.open(`M${o.bounds.x + 40} ${o.bounds.y + 60}L${o.bounds.right - 60} ${o.bounds.y + 20}`), 22, { cap: 'round' });
const cutO = d.subtract(o, score);
```

**A shape from two readings**: draw each silhouette alone, find the edges they share, and keep only those plus one tell-tale detail from each.

**Letter from the mark**: scale the mark to x-height, sit it on the baseline with a small overshoot, and match stem widths by changing the font weight or the mark's stroke, not by stretching.

**Superellipse** (softer than a rounded rectangle):
```js
const sq = (r, n) => d.path('M' + Array.from({ length: 180 }, (_, i) => { const a = i * Math.PI / 90, c = Math.cos(a), s = Math.sin(a);
  return [Math.sign(c) * Math.abs(c) ** (2 / n) * r, Math.sign(s) * Math.abs(s) ** (2 / n) * r].map((v) => v.toFixed(2)).join(' '); }).join('L') + 'Z');
```
Use it for exploring. For the final mark, redraw it with four curves so it has few points.

**A small-size version**: open gaps by 40–60%, thicken thin strokes, drop the smallest part, flatten curves a little. It should be felt as the same mark, not measured as such.

## Faults and fixes

| `check.mjs` or your eye says | Do |
|---|---|
| FAIL live text, bitmap or filter | Outline the text with `d.text`; redraw effects as shapes |
| Thinnest gap clogs below N px | Open the gap or make the small version |
| Thinnest stroke is a sliver | A cut nearly touches a counter. Fill the counter's floor, or move the cut |
| Ink centre off | Set `logo.opticalShift` in brand.json, or fix the box. It moves the *frame*: positive x moves the mark left, positive y moves it up. Look at the icon after |
| Bumpy curve on a thick letter | It was offset from a line. Build c, o, e and d from true circles and cuts |
| Many nodes | Rebuild from basic shapes; avoid uniting many strokes |
| Tiny leftover shapes after booleans | Overlap shapes by 0.5 instead of touching edges |
| Looks like an icon from a set | Uniform thin line and round caps do that. Use solid shapes and a decision about weight |
| Looks generic but clean | The idea is missing. Go back to ideas.md; more polishing won't help |

## Hand-offs

The SVGs are plain outlines and open in Illustrator, Figma, Affinity and Inkscape. If the user works in one of these and tools for it are available, offer to place the files there. Always keep the recipe: it is the editable source.
