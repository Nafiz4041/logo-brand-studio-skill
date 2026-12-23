# The guidelines book

Contents: what a good book does · commands · schema · layouts · custom pages · writing · review

## What a good book does

People open it to answer a question in ten seconds: which file, which colour, how close, may I do this? It also has to make them want to do it well. So: one idea per page, a picture before the words, reasons instead of orders, and examples from this client's real world.

Scale it to the client. A corner shop needs 8–12 pages (use `skip`). A company with several teams needs all of it.

Worth copying from public books: Spotify gives clear space and minimum sizes in both pixels and millimetres. GitHub keeps an archive of retired logos and says how rarely to use its colour. Dropbox writes down one easing curve. NASA defines clear space as a unit of the logo itself, so it scales.

## Commands

```bash
node "$S/guidelines.mjs" brand.json --out book [--no-pdf]
node "$S/kit.mjs" brand.json --out kit
```

Paths in `brand.json` are relative to that file. Pages without data are left out. The tool prints `FIX` where text runs out of its space and `note` for weak contrast or colours that merge for colour-blind readers. It can't judge taste: open `contact-sheet.png`.

## Schema

Required: `name`, `logo.primary`, `colors`. Everything else is optional.

```jsonc
{
  "name": "Dheu", "descriptor": "Launch tickets and live tracking", "tagline": "The river, on time.",
  "url": "dheu.example", "cta": "Book a cabin", "person": ["Rima Akter", "Terminal manager"],   // used in mockups
  "version": "1.0", "date": "2026", "lang": "en", "contact": "brand@…", "localLabel": "Bangla",
  "theme": { "layout": "poster", "round": true },          // manual | poster | editorial | blocks; round = rounded buttons in mockups

  "strategy": {
    "belief": "One sentence, set very large", "story": ["1–2 short paragraphs"],
    "onliness": "launch service that stops selling when…",  // the page already says "The only"
    "audience": "", "promise": "", "notFor": "", "positionNote": "",
    "traits": [["Steady", "slow", "How it shows"]], "traitsNote": ""
  },
  "voice": { "note": "", "say": ["real line"], "avoid": ["line we'd never say"], "lines": ["5–8 short lines for posters and cards"] },

  "logo": {
    "primary": "logo/wordmark.svg", "mark": "", "wordmark": "", "stacked": "", "local": "", "small": "",
    "labels": { "stacked": ["Two scripts", "Where both languages are read"] },      // rename a version
    "idea": "One sentence", "primaryNote": "",
    "reads": [{ "title": "A hull", "text": "", "svg": "figs/read-hull.svg" }],       // the meanings, one picture each
    "grid": 8, "constructionNote": "", "clear": 0.5, "clearNote": "",               // clear = share of logo height
    "min": { "primaryPx": 72, "primaryMm": 16, "stackedPx": 0, "stackedMm": 0, "markPx": 20, "markMm": 6, "smallPx": 12, "smallMm": 4 },
    "on": { "#0E3F3C": { "primary": "#EAF2E6", "accent": "#F2705A" }, "#D8442B": "#FFFFFF" },  // exact colours per background. On paper the supplied colours stay as they are
    "colourNote": "", "opticalShift": [0, -0.03]                                    // moves the icon frame: +x puts the mark further left, +y further up. Share of size
  },

  "colourIdea": "", "colourNote": "", "proportionNote": "",
  "colors": [{ "name": "River night", "hex": "#0E3F3C", "role": "primary", "share": 45, "why": "The Meghna at 9 pm", "cmyk": [80, 40, 60, 50], "pantone": "" }],
  // roles: primary, accent, support, paper, ink, neutral. Give cmyk/pantone only when confirmed.

  "type": {
    "idea": "", "hierarchyNote": "", "body": "sample paragraph", "label": "",
    "display": { "family": "Bricolage Grotesque", "weight": 800, "files": { "800": "fonts/x.ttf" }, "note": "", "sample": "8:40 pm", "glyphs": "", "tracking": "-0.01em" },
    "text":    { "family": "…", "files": { "400": "", "600": "" }, "note": "", "sample": "" },
    "local":   { "family": "Anek Bangla", "weight": 800, "files": { "800": "" }, "note": "", "sample": "", "glyphs": "" }
  },

  "device": { "name": "The waterline", "text": "", "svgs": ["three square-ish pictures, optional"] },
  "pattern": "logo/pattern.svg", "patternSize": 420, "patternTone": "accent", "patternNote": "",   // patternTone: page colour, chosen for you if left out
  "imagery": [{ "name": "From the rail", "text": "" }], "imageryNote": "",
  "motion": { "text": "", "ease": "cubic-bezier(.3,0,.1,1)", "steps": [{ "time": "0 ms", "text": "", "svg": "" }] },

  "applications": ["ticket", "app", "sign"], "applicationNotes": { "ticket": "why it looks like this" }, "useLine": "",
  "files": [["Use", "Format", "Why"]],
  "pages": [{ "after": "device", "file": "pages/hull.html", "title": "Boats", "copy": "", "tone": "primary" }],
  "skip": ["contrast"]
}
```

Page ids for `skip` and `after`: belief, position, character, voice, primary, reads, construction, versions, clear, min, colourways, misuse, palette, proportion, contrast, display, text, local, hierarchy, device, pattern, imagery, motion, use-card (and use- plus any scene), files. Chapter ids: idea, logo, colour, type, system, use, files with `chap-` in front.

If two entries use the same font family with different files, give the second a different `family` name, so the browser doesn't mix them.

## Layouts

| Layout | Character | Suits |
|---|---|---|
| `manual` | Swiss manual: rules, columns, white space | Institutions, engineering, finance, architecture |
| `poster` | Huge titles, full colour pages | Consumer, culture, transport, sport |
| `editorial` | Picture left, quiet notes right | Food, fashion, hotels, publishing |
| `blocks` | Rounded tiles | Apps, education, children, community |

The layouts are a base. What makes a book the client's own is its display font, its colours, its lines, and two to four custom pages.

## Custom pages

`pages[].file` is an HTML fragment placed in the figure area. Inline SVG works. The CSS variables are your own, so use hex values and set sizes in pixels for a 1920×1080 page. Classes you can use: `d` (display font), `tile`, `gridx`, `fit`. Good subjects: the livery of the main vehicle, a menu, an icon set, a chart style, a partner lockup, "how to make a poster in four steps".

## Writing

- Speak to the person doing the work: "Leave half the logo's height around it."
- Give the reason in the same sentence.
- No "our brand is more than a logo". No "elevate, empower, seamless, timeless".
- The *Never* page shows only mistakes people would really make.
- Every number is one you measured (`check.mjs`), not copied from another book.

## Review before sending

1. Contact sheet: does it have rhythm (loud, quiet, loud), or do all pages look the same?
2. Full size: cover, reads, versions, palette and two applications.
3. Names, numbers, and spelling in every language.
4. Swap test: replace the client's name with a rival's. Which pages would still be true? Rewrite those.
5. Open the PDF as well as the HTML.
