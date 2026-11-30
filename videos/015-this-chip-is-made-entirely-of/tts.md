# Voice recording package — The Straight Lines Hidden in a Pringle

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
| Xochimilco | soh-chee-MEEL-koh |
| Saddledome | SAD-ul-dohm |

## Chunk 1 → save as `audio/narration-01.wav`
Scenes S01–S05 · 247 words · about 1:39

```text
A Pringle curves up one way and down the other. Its shape is close to a mathematical saddle. On that ideal saddle, two straight lines pass through every point. Engineers use them to build curved concrete roofs.

Let's find the straight lines hiding inside a curve.

Let's model the chip with a simple equation. Put the center of the chip at zero, and call its height z. Let x run in the direction where the chip curves up, like a smile. Along that direction, the curve is z equals x squared. Let y run across, where the chip curves down, like a frown. That curve is z equals minus y squared. Up one way, down the other. That's a saddle, like the one you sit on when you ride a horse.

One simple surface that gives both slices is z equals x squared minus y squared. Its name is a mouthful: a hyperbolic paraboloid. Engineers just call it a hypar. Set y to zero, and you get the smiling parabola. Set x to zero, and you get the frowning one.

Let's plug in a few points so it feels real. At x equals one and y equals zero, z is one. The surface is above the center. At x equals zero and y equals one, z is minus one. Below the center. At one and one, the two parts cancel, and z is zero. And at two and one, z is four minus one, which is three.
```

## Chunk 2 → save as `audio/narration-02.wav`
Scenes S06–S08 · 185 words · about 1:14

```text
Now the surprise. Start with a rectangle. Raise one corner, and keep all four edges straight. Mark equal steps along two opposite edges, and stretch a thread between each matching pair. Every thread is perfectly straight. But together, they trace out a curved surface. It's a saddle. Now do the same with the other two edges. You get a second set of straight threads, crossing the first. Each thread is tilted a little more than its neighbor, and that steady twist is what makes the curve.

Mathematicians call the ideal shape a doubly ruled surface. Through every single point on it, two straight lines cross, and both lie completely on the surface.

Here's why the algebra agrees. Start with z equals x squared minus y squared. That's a difference of squares, so it factors into x minus y, times x plus y. Now pick one family of lines: keep x minus y fixed at some number. Call it c. Then z is just c times the sum of x and y. No squares left. The height changes at a steady rate as you move along.
```

## Chunk 3 → save as `audio/narration-03.wav`
Scenes S09–S11 · 261 words · about 1:44

```text
Let's test it with c equal to one. Seen from above, the path where x minus y equals one is already a straight line on the floor. Start at one, zero. Height one. Step to two, one. Height three. Then three, two. Height five. Then four, three. Height seven. Each step moves the same distance across the floor and lifts you by exactly two. A straight path from above, plus equal climbs, means a straight line in three dimensions. The other family works the same way: keep x plus y fixed, and the height is that number times the difference, x minus y.

So why do engineers care? Because building curved molds is hard, and building with straight pieces is easy. Lumber comes in straight boards. Line them up along one family of lines, and together they form a curved mold. Pour reinforced concrete onto it, and you get a curved concrete shell cast in a mold made from straight boards.

There's a second gift. A saddle can be very stiff for its weight. Press down on the shell. In the direction that humps up, it acts like an arch. The load squeezes it, and concrete is strong when squeezed. In the direction that sags down, it acts like a hanging cable. The load pulls on it, and steel bars inside the concrete carry that pull. A well-designed shell carries much of its load through forces along its surface, with relatively little bending. That's why it can be so thin, though real shells also need thicker edges and good supports.
```

## Chunk 4 → save as `audio/narration-04.wav`
Scenes S12–S16 · 250 words · about 1:40

```text
Engineers have built this for real. In nineteen fifty eight, Félix Candela completed the Los Manantiales restaurant in Xochimilco, Mexico City. Its roof is four intersecting hypars that form eight curved lobes. Between its reinforced joints, the shell is only about four centimeters thick, about an inch and a half of concrete. At the joints it thickens into V-shaped beams. The molds were built from straight wooden boards. In nineteen eighty three, Calgary opened the Saddledome. Its saddle-shaped roof is built differently: precast concrete panels supported by a network of steel cables. Five years later, it hosted hockey and figure skating at the Winter Olympics.

Four centimeters of concrete between the joints, roofing a whole restaurant. Straight boards and a saddle shape made that possible.

Now look at the chip again. On an ideal hyperbolic paraboloid, a straightedge can follow either of two diagonals through the center. Along both, the height stays at zero. The real chip only comes close to that shape. And because the chips are made in one uniform shape, they nest snugly in a stack.

Here's what to remember. A hyperbolic paraboloid curves up one way and down the other. Its equation is z equals x squared minus y squared. It factors, so two straight lines run through every point. That lets engineers cast curved, thin, stiff concrete shells on molds made from straight boards.

If you enjoyed this one, please give it a like and subscribe for more everyday engineering. Thanks for watching!
```

## Short 1 (The straight lines hidden in a Pringle #shorts) → save as `audio/short-1.wav`
Its own recording · 94 words · about 0:38. Same voice and style, with a little more energy.

```text
A Pringle curves two ways at once. Its shape is close to a mathematical saddle, and that ideal saddle is made entirely of straight lines.

Raise one corner of a rectangle and keep the four edges straight. Stretch threads between matching points on opposite edges. Then connect the other pair of edges. Both sets of threads are straight, but together they trace a saddle.

Engineers use those lines to build curved molds from straight wooden boards, then cast thin concrete roofs on them. The full video shows the one line of algebra behind it.
```

## Short 2 (This Concrete Shell Is Just 4 cm Thick #shorts) → save as `audio/short-2.wav`
Its own recording · 102 words · about 0:41. Same voice and style, with a little more energy.

```text
This concrete roof is only about four centimeters thick. That's between its reinforced joints, about an inch and a half.

The secret is a saddle shape. One direction humps up like an arch, so the load squeezes it. The other sags like a hanging cable, so the load pulls on it, and steel bars inside carry that pull. A well-designed shell carries much of its load along its surface, with little bending.

Félix Candela completed it in Mexico City in nineteen fifty eight, on molds made from straight wooden boards. The full video shows how a curve can hide straight lines.
```
