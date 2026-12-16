# Voice recording package — Why 99% Quality Is a Disaster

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
5. Then time the narration (app: "Time the narration", or `npm run transcribe -- 020`).

If a chunk is too long for the tool, split it at a paragraph break and save the parts as e.g. narration-02a.wav and narration-02b.wav (files are joined in name order).

## Style instructions
```
A clear, warm, confident engineering teacher talking to one curious student. Energetic and intriguing in the opening hook, then calm and steady for explanations. Natural pace (about 150 words per minute), short pauses between sentences and a longer pause between paragraphs. Emphasize the surprising number or result in each section. Never rush through math. Curious and a little dramatic in the story scenes, calm and steady in the number scenes.
```

## Pronunciation
| Term | Say it like |
|---|---|
| Torricelli | tor-ih-CHEL-ee |
| clothoid | KLOTH-oyd |
| Euler | OY-ler |
| Bernoulli | ber-NOO-lee |
| Laplace | la-PLAHSS |
| Matsushita | mat-SOOSH-tah |
| Baldrige | BALL-drij |

## Chunk 1 → save as `audio/narration-01.wav`
Scenes S01–S05 · 275 words · about 1:50

```text
Ninety nine percent sounds like an A plus. But make a million parts at that level, and you'd expect ten thousand of them to be bad. So how good is good enough?

This is the story of how one company decided that ninety nine percent was nowhere near enough.

Start with something you'd never accept at ninety nine percent. Air traffic controllers in the United States handle roughly forty four thousand flights a day. Now imagine, purely as a thought experiment, that one percent of those flights had a serious safety failure. That would be four hundred and forty flights. Every single day. Nobody would call that an A plus. Nobody would get on a plane.

Percentages hide the problem, so quality engineers count differently. They ask how many defects you'd expect in a million chances for something to go wrong. A complicated product has many chances. To keep it simple, let's give each part just one. One percent of a million is ten thousand. So ninety nine percent good means ten thousand defects per million. Add another nine, and you're down to one thousand. Ninety nine point nine nine percent still leaves one hundred.

It gets worse, because most products aren't one part. Say a gadget has one hundred parts, each with a ninety nine percent chance of being good, and nobody screens out the bad ones first. What's the chance that every part is good? If the parts are independent, you multiply. Zero point nine nine, times itself, one hundred times. The answer is about thirty seven percent. So almost two out of every three gadgets have at least one bad part inside.
```

## Chunk 2 → save as `audio/narration-02.wav`
Scenes S06–S09 · 280 words · about 1:52

```text
Here's that idea as a curve. Across the bottom is the number of parts. Up the side is the chance that all of them are good. With one hundred parts we're at thirty seven percent. Keep adding parts and the curve sinks toward zero. At five hundred parts, fewer than one product in a hundred is free of defects. That's what ninety nine percent does to a complicated product.

In the nineteen seventies, a complicated product was a television. Motorola, the American electronics company, made them under the name Quasar. And in nineteen seventy four, it sold its Quasar television division to a Japanese company called Matsushita, the company we now know as Panasonic. What happened next became a famous lesson in quality.

Published accounts differ on the exact figures, but they agree on the direction. One of them puts the factory under Motorola at more than one hundred fifty defects for every hundred sets. That's more than one defect per television. Within three years under the new owner, the same account puts it below four. That's a drop of more than ninety seven percent. There wasn't one magic fix. The sets were redesigned with fewer parts, and the factory was run differently.

Motorola still made radios, pagers and chips, and Japanese competitors were growing fast there too. So in nineteen eighty one, it set out to make its quality ten times better in five years. Then, in nineteen eighty six, a Motorola engineer named Bill Smith introduced an even tougher idea, called Six Sigma. The next year it became a goal for the whole company. No more than three point four defects per million chances, by nineteen ninety two.
```

## Chunk 3 → save as `audio/narration-03.wav`
Scenes S10–S12 · 246 words · about 1:38

```text
Smith had studied products that were repaired on the production line, and what happened once customers had them. He found a pattern. When one defect was caught and fixed, others tended to slip through, and customers found them early. Products that were built right the first time rarely failed early. So inspecting and repairing wasn't enough. The goal had to be preventing defects in the first place. And to do that, you need a way to measure consistency.

That measure is called sigma, the standard deviation. Picture a machine cutting metal pins. The target is ten millimeters, but the lengths vary slightly, so the design allows a little room on each side. Those are the specification limits. Anything outside them is a defect. Sigma tells you how spread out the pins are around their average. Small sigma means they're nearly identical. Large sigma means they're scattered. But consistent isn't enough. The average has to be on target too.

Now watch two machines make the same pin, with the same limits. Both are centered on the target, and both follow a bell curve. On the first machine, three sigmas fit between the target and each limit. That's a three sigma process, and a small slice of its tails falls outside. The second machine is twice as consistent. Its curve is tall and narrow, so six sigmas fit in the same space. The limits didn't move. The machine got better. That's where the name Six Sigma comes from.
```

## Chunk 4 → save as `audio/narration-04.wav`
Scenes S13–S15 · 218 words · about 1:27

```text
There's a catch. Real processes don't always stay centered. Tools wear, temperatures change, and the whole curve slides sideways. So Six Sigma uses a convention. It allows for a drift of one and a half sigma. That's a rule of thumb, not a law of nature, and real machines can drift more or less. But look what happens. Even after the drift, the nearest limit is still four and a half sigmas away. And that leaves about three point four defects per million.

Put the levels side by side, with that drift included. Three sigma gives about sixty six thousand eight hundred defects per million. Four sigma, about six thousand two hundred. Five sigma, about two hundred thirty. And Six Sigma, three point four. Each step up shrinks the count by a bigger factor than the one before. So where is our ninety nine percent? Ten thousand defects per million. That's about three point eight sigma, not even a four.

Now go back to our imaginary flights. At ninety nine percent, we had four hundred and forty serious failures every day. At three point four per million, we'd expect about one a week. That's an enormous improvement. But would you accept one serious failure every week? Of course not. For some jobs, even Six Sigma isn't good enough.
```

## Chunk 5 → save as `audio/narration-05.wav`
Scenes S16–S19 · 272 words · about 1:49

```text
And our gadget with one hundred parts? At ninety nine percent per part, only thirty seven percent came out with every part good. Give each part Six Sigma quality instead, and that climbs to about ninety nine point nine seven percent. But here's the surprise. Out of a million gadgets, about three hundred and forty would still have a bad part. Six Sigma parts don't automatically make a Six Sigma product.

So did it work? In nineteen eighty eight, Motorola was one of the first winners of the Baldrige Award, America's national prize for quality. But the target itself was stubborn. In January nineteen ninety five, years after the deadline, a company spokeswoman said Motorola was averaging about thirty defects per million. Not three point four. Still, put thirty next to the ten thousand you'd get at ninety nine percent, and that's an extraordinary improvement.

Does everything need Six Sigma? No. If one slice of toast in a hundred burns, you make another slice. Ninety nine percent can be fine when mistakes are cheap and easy to catch, even if you make a lot of something. It turns into a disaster when bad parts slip through by the thousands, when products have many parts, or when one failure can hurt someone. Good engineers ask how often it could go wrong, what that would cost, and what it would take to prevent it.

So the next time something promises ninety nine percent, ask two questions. Ninety nine percent of how many? And what happens when the other one percent goes wrong? Because one percent of a big number is still a big number.
```

## Chunk 6 → save as `audio/narration-06.wav`
Scenes S20–S20 · 19 words · about 0:08

```text
If you liked this video, please give it a like and subscribe for more everyday engineering. Thanks for watching!
```

## Short 1 (What if flights were 99% safe? #shorts) → save as `audio/short-1.wav`
Its own recording · 91 words · about 0:36. Same voice and style, with a little more energy.

```text
Would you get on a plane if only ninety nine percent of flights were safe? The United States handles roughly forty four thousand flights a day.

If one percent had a serious failure, that's four hundred and forty flights, every single day. Luckily, it's only a thought experiment.

Some factories aim for Six Sigma, about three point four defects per million. At that rate, our imaginary flights would still have about one serious failure a week. Sometimes even Six Sigma isn't enough. The full video shows where that number comes from.
```

## Short 2 (How 99% Quality Becomes Just 37% #shorts) → save as `audio/short-2.wav`
Its own recording · 85 words · about 0:34. Same voice and style, with a little more energy.

```text
Ninety nine percent quality can leave you with just thirty seven percent. Build a gadget from one hundred parts, each with a ninety nine percent chance of being good.

For a perfect gadget, every part has to be good. If the parts are independent, you multiply zero point nine nine by itself, one hundred times. You get about thirty seven percent.

That means almost two out of three gadgets contain at least one bad part. The full video shows why some engineers aim much higher.
```
