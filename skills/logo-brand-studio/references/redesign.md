# Redesign: making an existing logo better and more meaningful

Contents: before you touch it · diagnose · equity · size of change · find the meaning · draw · fresh-eyes check · explain the change · cases · checklist

A redesign has one more client than a new logo: everyone who already knows the old one. The craft is keeping what they recognise while giving it a reason to be remembered. Methods here come from designers who redesign in public; masters.md names them.

## 1. Before you touch it

- **Collect every version** in use, back to the first. The best answer is often an older mark that somebody "improved".
- **Check the name's spelling** across sign, invoice, website and social pages. They often disagree, and the client may not know.
- **Ask who signs off.** If the person with the last word is not in the conversation, get their view of the old logo first. Good work dies when that person is attached to the thing you removed.
- **Agree the noun list** (step 4) before drawing. Then the client argues about the subject early, when it is cheap, and leaves the drawing to you.

## 2. Diagnose: name the fault you can see

Look at the logo and complete the sentence: *"It fails when ___, because ___."* If you can't, it may not need a redesign.

| Fault | How it shows | Usual repair |
|---|---|---|
| Doesn't shrink | Lines vanish in a profile picture | Fewer parts, thicker lines, merge separate pieces |
| Hard to read | People ask what it says | Fix letters and order before any idea |
| Says it twice | The symbol repeats what the letters already do | Remove one. Make the one left bolder |
| No meaning | It is only the first letter of the name | Put the difference of the business into the letter |
| Says something false | One star for a name in the plural, a tool they don't use | Make the picture agree with the facts |
| Describes everything | Van, shirt, clock, slogan, all in one | One subject. The rest goes on the website |
| Mixed styles | Thin line here, solid there, three fonts | One weight, one corner, one voice |
| Uneven drawing | Star points of different lengths, a corner sticking out | Rebuild from simple geometry |
| Same as rivals | Swap the names and nothing changes | List what they all use, then leave it |
| No standalone mark | Only a long word; nothing for an app or a cap | Find the mark *inside* the word |

"I don't like it" and "it's old" are not faults. Give a reason of space, size, legibility or truth. A reason survives a meeting; taste doesn't.

## 3. Find the equity

Ask five people to draw the logo from memory, or ask the client what customers mention. What appears in most drawings is **equity**. It is usually one colour and one shape, not the details designers admire.

Sort each part into **keep, refine, drop**, with a reason. If you want to drop something people recognise, you need a stronger reason than a better idea. Test that part first, on its own, before you spend days on it.

**Size of change.** Take the smallest that solves the fault:

1. **Leave it.** A real answer. Clean the files and write the rules.
2. **Tidy.** Same mark, better drawn, small version added.
3. **Evolve.** Same seed, new form. Most good redesigns are here.
4. **Return.** Go back to the strong old mark and repair why it was dropped.
5. **Replace.** Only for a changed name or business, or a mark with nothing to keep.

When the client is unsure, show a **safe** version (tidy or evolve) and a **bold** one, and say what each risks.

## 4. Give it a meaning

**The seed.** Almost every weak logo holds one good thing: an odd letter, a tilt, a shape. Find it first. Improving their seed feels like *theirs*; a stranger's idea has to be sold.

**The noun list.** With the client, write 15–30 people, places and things. Each must be something you can see with your eyes closed: basket, bridge, sunrise, grandmother. "Trust", "quality" and "modern" are not allowed, because nobody can draw them. If the client offers only qualities, ask "where did you last see that happen?"

**Turn a value into an action.** For an idea that must stay abstract, ask what it would *do* to a shape:

| Value | What the shape does |
|---|---|
| Connection | Two parts finish each other's outline |
| Openness | One side is missing |
| Support | One part carries another |
| Speed | It leans, or has already half left |
| Care | A big part curves round a small one |

**Combine two nouns.** One is a category picture. Two in one shape is theirs: basket + hands, bird + star. Fill a page with rough pairs, a new idea each time. Fifty versions of one idea is one idea.

**Listen for the side remark.** The best material often arrives after the official answer: "honestly, we just like the underdog." Write those down word for word.

**Put it where the letters already want it.** Look for the cut, turn or gap that needs the least change. If you must bend the letter until it reads badly, the idea doesn't belong there. Move it into the pattern, icons or motion.

**When to be plain.** Some names need a clear word and nothing hidden. If two attempts to add meaning make it slower to read, stop: *clear logo, clever identity*. Ask who the trick is for. If the honest answer is "me", save it for the system.

## 5. Draw

1. Many rough thumbnails, then the best 10–15 as black shapes. No colour, no mockup, no font yet. A picture on a truck can sell a weak idea.
2. Choose up to three to develop. Redraw simpler than feels comfortable.
3. Make the small mark at the same time as the full logo, not afterwards.
4. Make a **reversed version** by hand. Light shapes on dark look fatter, and light and shadow swap: a white moon becomes a black hole. Thin it slightly, or add an outline.
5. Grow the system from one piece of the mark: the same cut becomes the pattern, the photo crop, the clear space.

## 6. Fresh-eyes check

You can't unsee your own idea, so others will see what you can't. Clients have found a Death Star in a bridge and a rattlesnake tail in a pair of sunglasses.

```bash
node "$S/sheet.mjs" misread new.svg --out misread.png     # turned, mirrored, cropped, blurred, distant
```

Look at each cell and write the first *object* you see, before judging. Check for body parts, weapons, hate symbols, insects, famous brands, and wrong letters (does the name now read as another word?). Then show it to someone with no introduction and ask only: **"What do you see?"** Not "do you see the bridge?"

Also ask **whose eyes matter**. A mark can delight the founders and mean nothing to the customers.

## 7. Explain the change

```bash
node "$S/sheet.mjs" redesign old.svg new.svg --mark new-mark.svg --out before-after.png --kept "The K, the green" --fault "Leaf closes up at 24 px" --idea "The K is a doorway"
```

The old logo may be a PNG or JPG. Give the symbol alone with `--old-mark` if there was one, so the comparison is fair. A finished example is in [assets/examples](../assets/examples/README.md) (Kolshi).

Tell it in this order, each in one or two sentences. It is the order the most-watched redesign videos use, and it works as well in a meeting:

1. **Where it came from.** Respect first. Say what the old one did well.
2. **The fault**, pointed at with a finger, not an adjective.
3. **What was kept**, so nobody fears losing it.
4. **The true thing** you found about them.
5. **The move.** Show old turning into new, one step at a time: remove this, thicken that, join these. The viewer should reach the idea half a second before you say it.
6. **The proof.** Small, one colour, then in the two places that matter.

If the move can't be shown in three or four steps, the redesign is probably two ideas.

## Cases

Public proposals and real jobs, in short. The drawings belong to their designers; take the thinking.

| Case | Fault | Move |
|---|---|---|
| Disney+ (Peters, proposal) | The D already contains a plus; the logo adds another | Remove the second, strengthen the first. A mark falls out of the word |
| American Airlines (Peters, proposal) | The admired 1960s eagle had parts too thin for an avatar | Return to it, thicken, merge the pieces with the letters |
| Minnesota North Stars (Peters, proposal) | One uneven star for a plural name | Several even stars, placed so an N appears between them |
| Peluva shoes (Peters) | Mark was just the P from the word | A pattern about airflow and fit, then a few cuts give the P a reason |
| Starling dealership (Peters) | A name with two meanings, neither used | Bird shape, and a star where the eye goes |
| Loving All Peoples church (Peters) | No budget, long name | A turned heart forms the initials |
| 501 Collective (Barnard) | Every hidden bridge made it slower to read | Plain clear wordmark; the bridge became the visual system |
| Drai's (Barnard) | He changed the most recognised letter | Rejected. Test the equity first and get the decider in the room |
| Candle maker (Achraf) | Drawn candle too small to survive | The gap in the N becomes the candle; the N works alone |
| Local firm (Paterson) | Leaf cliché, mixed styles, but a promising K | Keep the K, redraw simpler, use it as icon and pattern |

## Checklist

- [ ] The fault is written in one sentence, and the new mark fixes exactly that
- [ ] Someone who knew the old one recognises the new one (or there is a stated reason they won't)
- [ ] The new part is a noun, true of this client, and not used by the rivals
- [ ] It reads at least as fast as before
- [ ] Reversed and small versions are drawn, not just recoloured and scaled
- [ ] A person with fresh eyes has said what they see (or you tell the user this is still to do)
- [ ] They would wear it on a cap. A joke that is funny once won't last ten years
- [ ] There is a plan: what changes on day one, what runs out naturally
