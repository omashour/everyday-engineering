# Voice recording package — This Chip Is Made Entirely of Straight Lines

Generated from scenes.yaml.

## Settings
- **Model:** gemini-3.8-flash-tts
- **Voice:** Cruz
- **Language:** English
- **Chunks:** 4 (about 280 words max each, split at scene boundaries)
- **Shorts:** 2 separate recordings (short-1.wav …)

## How to record
1. Open the Gemini speech generation page in Google AI Studio and pick the model and voice above.
2. Paste the **Style instructions** below into the style / instructions field (not into the text).
3. For each chunk: paste the chunk text, generate, listen once, download the WAV and save it with the file name shown, in the video's `audio` folder (or drop it on the app).
4. Check the pronunciation list while listening; regenerate any chunk that mispronounces a term.
5. Then time the narration (app: "Time the narration", or `npm run transcribe -- 015`).

If a chunk is too long for the tool, split it at a paragraph break and save the parts as e.g. narration-02a.wav and narration-02b.wav (files are joined in name order).

## Style instructions
```
A clear, warm, confident engineering teacher talking to one curious student. Energetic and intriguing in the opening hook, then calm and steady for explanations. Natural pace (about 150 words per minute), short pauses between sentences and a longer pause between paragraphs. Emphasize the surprising number or result in each section. Never rush through math. Playful wonder in the hook and string-art reveal; calm and clear in the algebra.
```

## Pronunciation
| Term | Say it like |
|---|---|
| Torricelli | tor-ih-CHEL-ee |
| clothoid | KLOTH-oyd |
| Euler | OY-ler |
| Bernoulli | ber-NOO-lee |
| Laplace | la-PLAHSS |
| paraboloid | puh-RAB-uh-loyd |
| hypar | HY-par |
| Candela | kan-DEH-lah |
| Manantiales | mah-nahn-tee-AH-lehs |
| Saddledome | SAD-ul-dohm |

## Chunk 1 → save as `audio/narration-01.wav`
Scenes S01–S05 · 254 words · about 1:42

```text
This chip curves up one way and down the other. Yet it's built entirely from straight lines. So are some of the thinnest concrete roofs ever made. One line of algebra explains how.

Let's find the straight lines hiding inside a curve.

Let's describe the shape first. Put the center of the chip at zero, and call its height z. Walk from front to back through the center, and the chip curves up, like a smile. That curve is z equals x squared. Now walk side to side instead. The chip curves down, like a frown. That curve is z equals minus y squared. Up one way, down the other. That's a saddle, like the one you sit on when you ride a horse.

Mathematicians glue those two slices into one equation. z equals x squared minus y squared. Its name is a mouthful: a hyperbolic paraboloid. Engineers just call it a hypar. Slice it front to back, and the y part is zero, so you get the smiling parabola. Slice it side to side, and the x part is zero, so you get the frowning one.

Let's plug in a few points so it feels real. At x equals one and y equals zero, z is one. The surface is above the center. At x equals zero and y equals one, z is minus one. Below the center. At one and one, the two parts cancel, and z is zero. And at two and one, z is four minus one, which is three.
```

## Chunk 2 → save as `audio/narration-02.wav`
Scenes S06–S09 · 263 words · about 1:45

```text
Now the surprise. Take two straight sticks and hold them so they're tilted against each other, not parallel. Stretch straight threads from one stick to the other, evenly spaced. Every thread is perfectly straight. But together, they trace out a curved surface. It's this saddle. Now do the same with the other two sides. You get a second set of straight threads, crossing the first. Each thread is tilted a little more than its neighbor, and that steady twist is what makes the curve.

Mathematicians call this a doubly ruled surface. Through every single point on it, two straight lines cross, and both lie completely on the surface.

Here's why the algebra agrees. Start with z equals x squared minus y squared. That's a difference of squares, so it factors into x minus y, times x plus y. Now pick one family of lines: keep x minus y fixed at some number. Call it c. Then z is just c times x plus y. No squares left. The height changes at a steady rate as you move along. That's a straight line.

Let's test it with c equal to one. Walk along the line where x minus y is one. Start at one, zero. Height one. Step to two, one. Height three. Then three, two. Height five. Then four, three. Height seven. Every step moves you the same distance across and lifts you by exactly two. Equal steps, equal climbs. Straight. The other family works the same way: keep x plus y fixed, and the height is that number times x minus y.
```

## Chunk 3 → save as `audio/narration-03.wav`
Scenes S10–S13 · 265 words · about 1:46

```text
So why do engineers care? Because building curves is hard, and building with straight pieces is easy. Wood comes in straight boards. Steel comes in straight beams. Cables pull tight into straight lines. With a hypar, you can make a sweeping curved roof out of nothing but straight parts. Line up boards along one family of lines, and you have the mold for a curved concrete shell.

There's a second gift. A saddle is very stiff for its weight. Press down on the shell. In the direction that humps up, it works like an arch. The load squeezes it, and concrete is very strong when squeezed. In the direction that sags down, it works like a hanging cable. The load pulls it tight, and thin steel bars inside the concrete take that pull. Squeezed one way and pulled the other, the shell carries weight through its own surface, with very little bending. That's why it can be astonishingly thin.

Engineers have built this for real. In nineteen fifty eight, Félix Candela built the Los Manantiales restaurant in Mexico City. Its roof is made of intersecting hypar shells only about four centimeters thick. That's about an inch and a half of concrete. The molds were built from straight wooden boards. In nineteen eighty three, Calgary opened the Saddledome, an arena whose saddle-shaped hypar roof is made of precast concrete panels hung on steel cables. Five years later, it hosted hockey and figure skating at the Winter Olympics.

Four centimeters of concrete, curving over a whole restaurant. Straight lines and a saddle shape make that possible.
```

## Chunk 4 → save as `audio/narration-04.wav`
Scenes S14–S16 · 136 words · about 0:54

```text
Now look at the chip again. On a perfect saddle, a straight edge laid across at the right angle touches it along its whole length. Turn it the other way, and there's a second line. The chip is only close to a perfect saddle, but the idea is the same. And the same two-way curve that stiffens a concrete roof helps the chip keep its shape in a stack.

Here's what to remember. A hyperbolic paraboloid curves up one way and down the other. Its equation is z equals x squared minus y squared. It factors, so two straight lines run through every point. That lets engineers build curved, thin, stiff shells out of straight pieces.

If you enjoyed this one, please give it a like and subscribe for more everyday engineering. Thanks for watching!
```

## Short 1 (This curved chip is made of straight lines #shorts) → save as `audio/short-1.wav`
Its own recording · 83 words · about 0:33. Same voice and style, with a little more energy.

```text
This chip curves two ways at once. Yet it's made entirely of straight lines.

Take two straight sticks, tilted against each other. Stretch straight threads between them. Together, the threads build a curved saddle. Do the same with the other two sides, and a second set of straight lines appears. Through every point on this shape, two straight lines cross.

Engineers use this to build curved concrete roofs from straight wooden boards. The full video shows the one line of algebra behind it.
```

## Short 2 (This concrete roof is only 4 cm thick #shorts) → save as `audio/short-2.wav`
Its own recording · 90 words · about 0:36. Same voice and style, with a little more energy.

```text
This concrete roof is only four centimeters thick. That's about an inch and a half.

The secret is a saddle shape. One direction humps up like an arch, so the load squeezes it. The other direction sags like a hanging cable, so the load pulls it tight. The shell carries weight through its surface and barely has to bend.

Félix Candela built it in Mexico City in nineteen fifty eight, with molds made from straight wooden boards. The full video shows how a curve can be made of straight lines.
```
