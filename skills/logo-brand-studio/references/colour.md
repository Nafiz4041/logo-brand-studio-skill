# Colour

Contents: where it comes from · building the palette · jobs and shares · checks · print · palettes to distrust

## Where it comes from

Take the main colour from something physical in the client's world and write it down: "the red paint below a ship's waterline", "the enamel on village water jugs", "carbon paper". A colour with a source is easier to defend, easier to match, and leads to a rule for using it.

Then look at the rivals. Put their colours in a row. If the category is all blue, that is an invitation. Leave only if the idea supports it; difference alone isn't a reason.

## Building the palette

1. **One lead** that people will remember. One colour owned beats five shared.
2. **One accent** with a job, far from the lead in hue or lightness.
3. **A paper and an ink.** Rarely pure white and pure black. Tint them slightly towards the lead.
4. **One support**, only if there is work for it.
5. Extra tints for charts and states come later and stay out of the logo.

Work in OKLCH, where equal numbers look like equal steps. Vary lightness clearly: a palette whose colours share the same lightness turns to mush in greyscale.

## Jobs and shares

Give every colour a job and a percentage: "Deck lamp, 10%, only for things that are lit: times, seats, the next step." The shares make a page look like the brand from across a room. `guidelines.mjs` draws them as a bar.

A behaviour rule is worth more than a new swatch: *red always sits low*, *yellow never touches type*, *photos lose their blue*.

## Checks

| Check | Pass |
|---|---|
| Body text on its ground | 4.5:1, aim for 7:1 |
| Large text, icons, logo | 3:1 |
| Greyscale | Main colours still separate |
| Colour blindness | `guidelines.mjs` prints a note for pairs that merge |
| One-colour logo | Reads in black, and in white |
| Dark mode | Accent softened or lightened, not just reused |

Set exact logo colours per background in `logo.on`. A red that sings on paper often sinks on dark green, so lighten it there.

## Print

- The CMYK values these tools calculate are arithmetic starting points, marked with `*`. Bright greens, oranges, violets and blues lose the most. Say that a printed proof is needed.
- Don't invent Pantone numbers. Name one only if the user supplies it or you can check it in a reliable source. Otherwise write "match at the printer".
- For uniforms and signs, ask the supplier for the nearest thread or paint and record it in the book.

## Palettes to distrust

Not forbidden, but each needs a reason stronger than habit: navy and teal · purple-to-blue gradient · black with one neon · cream, serif and terracotta · deep green and orange · pastel lilac and mint · beige everything · blue "for trust", green "for eco", gold and black "for luxury".

(The Dheu example uses a deep green. It is allowed because it comes from the river at night and carries red paint and lamp yellow from the same boats. That is the standard of reason to aim for.)
