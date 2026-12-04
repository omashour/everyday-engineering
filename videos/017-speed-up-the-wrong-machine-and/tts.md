# Voice recording package — Speed Up the Wrong Machine and the Factory Makes No More

Generated from scenes.yaml.

## Settings
- **Model:** gemini-3.8-flash-tts
- **Voice:** Cruz
- **Language:** English
- **Chunks:** 5 (about 280 words max each, split at scene boundaries)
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
Scenes S01–S06 · 264 words · about 1:46

```text
This factory just bought a cutting machine twice as fast as the old one. Output the next day? Exactly the same. Not one extra part. By the end, you'll know which machine to speed up, and why.

Let's find out where those extra parts really go.

Here's the line. Every part goes through three stations, in order. First it's cut. Then it's drilled. Then it's painted. Cutting takes thirty seconds per part. Drilling takes sixty seconds. Painting takes forty seconds. A part can't be drilled before it's cut, and it can't be painted before it's drilled.

To compare the stations, turn each time into a rate. There are three thousand six hundred seconds in an hour. Cutting at thirty seconds a part gives one hundred twenty parts an hour. Drilling at sixty seconds gives sixty an hour. Painting at forty seconds gives ninety an hour.

So how many finished parts leave the line each hour? Cutting could handle one hundred twenty. But drilling can only take sixty of them. And painting can only paint what drilling sends it, which is sixty. So the whole line makes sixty parts an hour. Not the average of the three rates. The minimum. A line runs at the speed of its slowest step, and engineers call that step the bottleneck.

The name comes from an ordinary bottle. Tip it over, and the body is wide, but the water can only leave as fast as the narrow neck lets it. A wider body doesn't pour any faster. Only a wider neck does. A factory line works the same way.
```

## Chunk 2 → save as `audio/narration-02.wav`
Scenes S07–S09 · 222 words · about 1:29

```text
Now the factory buys a cutting machine twice as fast. Cutting drops from thirty seconds to fifteen. That's two hundred forty parts an hour. But drilling still takes sixty seconds a part. So the output is the minimum of two hundred forty, sixty and ninety. Still sixty. The new machine is twice as fast, and the factory makes exactly zero extra parts.

So where do the extra parts go? Into a pile, right in front of the drill. The cutter now makes two hundred forty parts an hour, but the drill takes only sixty. The pile grows by one hundred eighty parts every hour. After an eight hour shift, that's one thousand four hundred forty parts sitting on the floor. They take up space, they tie up money, and they can get damaged. Speeding up the wrong machine didn't make more product. It made more waiting.

Here's another way to see it. To make sixty parts an hour, the cutter needs thirty minutes of cutting. So it's busy fifty percent of the time. The drill needs sixty seconds for every part, which is the full hour. It's busy one hundred percent of the time. The paint station needs forty minutes, so it's busy about sixty seven percent. Two of the three machines spend part of every hour waiting. The bottleneck never does.
```

## Chunk 3 → save as `audio/narration-03.wav`
Scenes S10–S12 · 212 words · about 1:25

```text
So let's double the right machine instead. Drilling drops from sixty seconds to thirty. That's one hundred twenty parts an hour. Now the output is the minimum of one hundred twenty, one hundred twenty and ninety. That's ninety parts an hour. Fifty percent more, from changing one machine. But notice it's not double. Something else is now the slowest step.

Here's the whole story on one graph. Across the bottom is the speed of one machine, in parts per hour. Up the side is what the line actually makes. The blue curve is the cutter. Speed it up as much as you like. Past sixty, the line is flat. The red curve is the drill. Output climbs with every bit of extra drilling speed, until it hits ninety. That's where the paint station takes over as the bottleneck. Fix one bottleneck, and another one appears.

In nineteen eighty four, the physicist Eliyahu Goldratt built a business novel around this idea. It's called The Goal. His approach, the theory of constraints, is often summed up in five steps. One, find the bottleneck. Two, never let it sit idle. Three, pace every other machine to it. Four, only then, add capacity there. And five, go back to step one, because the bottleneck will move.
```

## Chunk 4 → save as `audio/narration-04.wav`
Scenes S13–S15 · 257 words · about 1:43

```text
Step two hides a surprising rule. Say the drill stops for a ten minute break, and nobody covers it. The drill makes one part a minute, so the whole factory loses ten parts. Those parts are gone for good. Now say the cutter stops for ten minutes instead. As long as a few cut parts are waiting in front of the drill, the factory loses nothing. The cutter is only busy half the time, so it easily catches up. A minute lost at the bottleneck is a minute lost for the whole factory. A minute saved anywhere else saves nothing.

You can see the same rule at a coffee shop. Say the cashier takes twenty seconds per order, and the barista needs a minute per drink. The cashier could handle one hundred eighty orders an hour. The barista can make only sixty drinks. Hire a faster cashier, and the line at the register shrinks, but the crowd at the pickup counter grows. You still get sixty drinks an hour. Add a second barista instead, and you get twice as many, one hundred twenty an hour.

Once you start looking, bottlenecks are everywhere. A highway can only carry as many cars as its narrowest stretch, so one closed lane jams the road behind it. At an airport, the security checkpoint often sets the pace, not the check-in desks. In an emergency room, the limit can be beds or doctors, not the size of the waiting room. The question is always the same. Which step is the slowest?
```

## Chunk 5 → save as `audio/narration-05.wav`
Scenes S16–S18 · 116 words · about 0:46

```text
So back to our factory. The new cutter can make two hundred forty parts an hour. It didn't fail. It was simply the wrong machine. The money should have gone to the drill, the bottleneck. That would have raised output from sixty to ninety parts an hour. And after that, the next dollar goes to the paint station, because then it's the slowest step.

So remember this. A line runs at the speed of its slowest step. Speed up anything else, and you get piles of parts, not more product. Find the bottleneck first. Then make it faster.

If this helped, please give the video a like and subscribe for more everyday engineering. Thanks for watching!
```

## Short 1 (A 2× faster machine made 0 extra parts #shorts) → save as `audio/short-1.wav`
Its own recording · 85 words · about 0:34. Same voice and style, with a little more energy.

```text
This factory doubled a machine's speed and made zero extra parts. Here's why.

Every part is cut, then drilled, then painted. Cutting makes one hundred twenty parts an hour. Drilling makes sixty. Painting makes ninety. The line can only run as fast as its slowest step, so it makes sixty. Double the cutter to two hundred forty, and it's still sixty.

The drill is the bottleneck. Speed it up instead, and output jumps to ninety. The full video shows how to find the bottleneck anywhere.
```

## Short 2 (Why a faster cashier won't get you coffee sooner #shorts) → save as `audio/short-2.wav`
Its own recording · 88 words · about 0:35. Same voice and style, with a little more energy.

```text
A faster cashier won't get you your coffee any sooner. Say the cashier takes twenty seconds per order, and the barista takes a minute per drink. The cashier could handle one hundred eighty customers an hour. The barista can make only sixty drinks.

So hiring a faster cashier just moves the crowd from the register to the pickup counter. Still sixty drinks an hour. Add a second barista instead, and it doubles to one hundred twenty.

Always speed up the slowest step. The full video shows the math.
```
