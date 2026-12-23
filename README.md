# Logo & Brand Studio

A Claude skill that designs logos and brand guidelines. Give it a company name and what the company does. It looks for an idea that is true only of that company, draws it as real vector shapes, tests it, and delivers a brand book and all logo files.

![A redesign made with the skill: before and after](demo/kolshi/before-after.png)

*Kolshi is an invented water company. A kolshi is a clay water pot: the o is the pot, and the drop from the old logo is the water in it.*

## What you get
- **Logo set**: primary, mark, wordmark, stacked, small-size and local-script versions (SVG, PNG, PDF)
- **Brand book**: HTML and PDF, 4 layouts, with strategy, voice, logo rules, colour, type, pattern, motion and mockups
- **Icons**: favicon, app icons, social avatar, colour and font tokens
- **Redesigns**: names the fault, keeps what people recognise, adds a true meaning, and shows before and after
- **Source recipe**: a small script, so any change redraws cleanly

## Install

**Claude Code**

```
claude plugin marketplace add Nafiz4041/logo-brand-studio-skill
claude plugin install logo-brand-studio@logo-brand-studio
```

Or copy `skills/logo-brand-studio` to `~/.claude/skills/`.

**Claude app**: download [`dist/logo-brand-studio.skill`](dist/logo-brand-studio.skill) (or the `.zip`) and upload it where you manage your skills.

The drawing tools need Node.js 22+ and Chrome or Edge. Nothing else to install. `font.mjs` downloads fonts from Google Fonts.

## Use
> Make a logo and brand guidelines for Ember & Oat, a bakery that bakes overnight and sells out by 10am.

> Here is our old logo. Redesign it and give it a meaning.

It also does wordmarks, critiques, Bangla logos, and guidelines for a logo you already have.

## What is new in 1.1
A full redesign method learned from designers who redesign logos in public (Allan Peters, James Barnard, Will Paterson, Abi Connick and others; they are not involved in this project), two new test sheets (`misread` and `redesign`), a clearer way to handle "more like that one", and a worked redesign, Kolshi.

## Limits
It does not do a legal trademark search. CMYK values are starting points and need a printed proof. The mockups are flat drawings, not photos.

## In this repository
- `skills/logo-brand-studio`: the skill
- `demo`: two finished sample brands and one redesign, all invented
- `dist`: ready-to-upload packages, rebuilt with `scripts/build.ps1`

Licence: MIT. Bundled libraries keep their own licences, listed in `skills/logo-brand-studio/scripts/vendor/LICENSES.txt`.
