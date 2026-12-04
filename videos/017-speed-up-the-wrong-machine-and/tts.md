# Voice recording package — Speed Up the Wrong Machine and the Factory Makes No More

Generated from scenes.yaml.

## Settings
- **Model:** gemini-3.8-flash-tts
- **Voice:** Cruz
- **Language:** English
- **Chunks:** 6 (about 280 words max each, split at scene boundaries)
- **Shorts:** 2 separate recordings (short-1.wav …)

## How to record
1. Open the Gemini speech generation page in Google AI Studio and pick the model and voice above.
2. Paste the **Style instructions** below into the style / instructions field (not into the text).
3. For each chunk: paste the chunk text, generate, listen once, download the WAV and save it with the file name shown, in the video's `audio` folder (or drop it on the app).
4. Check the pronunciation list while listening; regenerate any chunk that mispronounces a term.
5. Then time the narration (app: "Time the narration", or `npm run transcribe -- 017`).

If a chunk is too long for the tool, split it at a paragraph break and save the parts as e.g. narration-02a.wav and narration-02b.wav (files are joined in name order).

## Style instructions
```
A clear, warm, confident engineering teacher talking to one curious student. Energetic and intriguing in the opening hook, then calm and steady for explanations. Natural pace (about 150 words per minute), short pauses between sentences and a longer pause between paragraphs. Emphasize the surprising number or result in each section. Never rush through math.
```

## Pronunciation
| Term | Say it like |
|---|---|
| Torricelli | tor-ih-CHEL-ee |
| clothoid | KLOTH-oyd |
| Euler | OY-ler |
| Bernoulli | ber-NOO-lee |
| Laplace | la-PLAHSS |
| Goldratt | GOLD-rat |
| Eliyahu | el-ee-YAH-hoo |

## Chunk 1 → save as `audio/narration-01.wav`
Scenes S01–S05 · 238 words · about 1:35

```text
Imagine a factory that buys a cutter twice as fast as its old one. Before the upgrade, the line makes sixty finished parts an hour. After the upgrade? Still sixty. Let's find out what's holding the line back.

All it takes is a little arithmetic with rates.

Here's the line. Every part goes through three stations, in order. First it's cut. Then it's drilled. Then it's painted. Cutting takes thirty seconds per part. Drilling takes sixty seconds. Painting takes forty seconds. To keep things simple, each station has one machine, the times never change, there's always enough material and demand, and nothing breaks down.

To compare the stations, turn each time into a capacity: the most parts it can handle in an hour. There are three thousand six hundred seconds in an hour. Cutting at thirty seconds a part gives a capacity of one hundred twenty parts an hour. Drilling at sixty seconds gives sixty an hour. Painting at forty seconds gives ninety an hour.

So what's the most the line can finish each hour? Cutting could handle one hundred twenty. But drilling can only take sixty of them. And painting can only paint what drilling sends it, which is sixty. So the line tops out at sixty parts an hour. In this example, the lowest station capacity sets the line's maximum sustained output. Not the average of the three. The lowest. Engineers call that station the bottleneck.
```

## Chunk 2 → save as `audio/narration-02.wav`
Scenes S06–S08 · 194 words · about 1:18

```text
The name comes from an ordinary bottle. Think of water pouring through a bottle's narrow neck. The bottle can hold a lot of water, but all of it still has to pass through that opening. Here, every part has to pass through the drill.

Now back to the upgrade. The new cutter takes fifteen seconds per part instead of thirty. That's a capacity of two hundred forty parts an hour. But the drill can still handle only sixty. So the line's maximum is the minimum of two hundred forty, sixty and ninety. Still sixty finished parts an hour.

So what happens to everything the faster cutter makes? If we feed the new cutter enough material to run flat out, and there's room to store everything it cuts, it sends two hundred forty parts an hour toward a drill that can handle only sixty. That's a net buildup of about one hundred eighty unfinished parts an hour, or about fourteen hundred forty over an eight hour shift at those rates. Those parts take up space and tie up money. But if we release work at the drill's pace, that pile doesn't have to build up.
```

## Chunk 3 → save as `audio/narration-03.wav`
Scenes S09–S10 · 186 words · about 1:14

```text
Now go back to the original line, with the old cutter, and pace the work at sixty parts an hour. To make sixty parts, the cutter needs thirty minutes of cutting, so it's busy fifty percent of the time. The drill needs sixty seconds for every part, which fills the whole hour. In this ideal, fully supplied example, it's busy one hundred percent of the time. The paint station needs forty minutes, so it's busy about sixty seven percent. And the new, faster cutter? It would need only fifteen minutes an hour, twenty five percent of its time, to supply the same sixty parts.

Now picture a different choice. Instead of buying the faster cutter, the factory doubles the drill. The original cutter is back at one hundred twenty an hour. Drilling drops from sixty seconds to thirty, so its capacity rises to one hundred twenty. Painting stays at ninety. The line's maximum is now ninety parts an hour, a fifty percent increase. And here's a useful detail. The drill only needs to reach ninety an hour before painting takes over. That's forty seconds per part.
```

## Chunk 4 → save as `audio/narration-04.wav`
Scenes S11–S12 · 215 words · about 1:26

```text
Here's the same idea on one graph. Across the bottom is the capacity of the station we're changing. Up the side is the line's maximum output. For each curve, the other two stations stay at their original capacities. The blue curve is the cutter. It rises until sixty, then goes flat. The original cutter at one hundred twenty and the doubled cutter at two hundred forty both give sixty. The red curve is the drill. Today it sits at sixty. It climbs until ninety, where drilling and painting tie. Above that, painting alone sets the limit, so the doubled drill gives ninety. Fix one constraint, and the limit moves.

In nineteen eighty four, Eliyahu Goldratt and Jeff Cox wrote a business novel called The Goal. It made these ideas famous as the theory of constraints, which gives us five steps. First, find what limits output. Here, that's the drill. Second, make the best use of it with what you already have, like never letting it wait for parts. Third, organize the rest of the line around it. For example, keep a small buffer in front of the drill, and pace the cutter so that queue doesn't keep growing. Fourth, add capacity if you still need more output. Fifth, check again, because the constraint can move.
```

## Chunk 5 → save as `audio/narration-05.wav`
Scenes S13–S14 · 218 words · about 1:27

```text
Here's why step two matters. Go back to the original line. A ten minute drill stoppage costs ten drilling cycles. If the drill was already booked for the full shift, and we can't extend the shift, it has no spare time to make up those cycles. Once the parts already in painting clear, the shift ends ten finished parts short. Now say the cutter stops for ten minutes instead. A buffer of ten cut parts can keep the drill going. Once the cutter restarts, its spare capacity lets it rebuild the buffer. Spare capacity upstream protects output. Lost time at the bottleneck is much harder to win back.

You can see the same idea at a coffee shop. Say every order is one drink, and there are always enough customers to keep the barista busy. The cashier takes twenty seconds per order, so the register could handle one hundred eighty orders an hour. The barista needs a minute per drink, so the shop tops out at sixty drinks an hour. A faster cashier can move some of the waiting from the register to the pickup counter, but the shop still makes sixty drinks an hour. Now add a second barista, with their own equipment and room to work. Together they can reach one hundred twenty drinks an hour.
```

## Chunk 6 → save as `audio/narration-06.wav`
Scenes S15–S18 · 179 words · about 1:12

```text
Bottlenecks show up in lots of places, and they can change over time. A lane closure can create one when traffic is heavier than the remaining lanes can carry. At a busy airport, the security checkpoint can set the pace. In an emergency room, the limit might be a shortage of staffed treatment beds, at least on a busy night. The question is always the same. What's limiting output right now?

So back to our factory. The new cutter can make two hundred forty parts an hour, but the cutter was never the constraint. Upgrading the drill would have raised output from sixty to ninety parts an hour. And after that, if the factory still needs more, the next place to look is the paint station, because then it's the limit.

So if you want more finished parts, find what limits output. Keep that step working. If you still need more capacity, improve that step, and check where the limit moves.

If this helped, please give the video a like and subscribe for more everyday engineering. Thanks for watching!
```

## Short 1 (A 2× faster machine made 0 extra parts #shorts) → save as `audio/short-1.wav`
Its own recording · 98 words · about 0:39. Same voice and style, with a little more energy.

```text
Imagine doubling a machine's speed and getting zero extra parts. Here's why.

Every part is cut, then drilled, then painted. The cutter has capacity for one hundred twenty parts an hour. The drill, sixty. Painting, ninety. The lowest capacity sets the line's output, so it makes sixty. Double the cutter to two hundred forty, and it's still sixty.

The drill is the bottleneck. Double the drill instead, and the line goes from sixty to ninety finished parts an hour, because painting becomes the limit. The full video shows how to spot the bottleneck before you buy the upgrade.
```

## Short 2 (Why a Faster Cashier May Not Mean Faster Coffee #shorts) → save as `audio/short-2.wav`
Its own recording · 104 words · about 0:42. Same voice and style, with a little more energy.

```text
A faster cashier can take more orders. But if the barista is already at full speed, the shop still makes sixty drinks an hour. Say every order is one drink. The cashier takes twenty seconds per order, so one hundred eighty orders an hour. The barista takes a minute per drink, so sixty.

So a faster cashier mostly moves some of the waiting to the pickup counter. Add a second barista, with their own machine and space, and the shop can make one hundred twenty.

If you want more drinks per hour, find what's limiting the shop first. The full video shows the math.
```
