# Voice recording package — Why 99% Quality Is a Disaster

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
Scenes S01–S05 · 259 words · about 1:44

```text
Ninety nine percent sounds like an A plus. But make a million parts at that level, and ten thousand of them are bad. So how good is good enough?

This is the story of how one company decided that ninety nine percent was nowhere near enough.

Start with something you'd never accept at ninety nine percent. Air traffic controllers in the United States handle roughly forty four thousand flights a day. Now imagine, just as a thought experiment, that one percent of those flights went wrong. That would be four hundred and forty flights. Every single day. Nobody would call that an A plus. Nobody would get on a plane.

Percentages hide the problem, so quality engineers count differently. They ask how many defects you'd get in a million chances. One percent of a million is ten thousand. So ninety nine percent good is the same as ten thousand defects per million. Add another nine, and you're down to one thousand. Ninety nine point nine nine percent still leaves one hundred. Same parts, same factory. But now you can see the size of the problem.

It gets worse, because most products aren't one part. Say a gadget has one hundred parts, and each part has a ninety nine percent chance of being good. What's the chance that every part is good? If the parts are independent, you multiply. Zero point nine nine, times itself, one hundred times. The answer is about thirty seven percent. So almost two out of every three gadgets have at least one bad part inside.
```

## Chunk 2 → save as `audio/narration-02.wav`
Scenes S06–S09 · 262 words · about 1:45

```text
Here's that idea as a curve. Across the bottom is the number of parts. Up the side is the chance that all of them are good. With one hundred parts we're at thirty seven percent. Keep adding parts and the curve sinks toward zero. At five hundred parts, fewer than one product in a hundred is free of defects. That's what ninety nine percent does to a complicated product.

In the nineteen seventies, a complicated product was a television. Motorola, the American electronics company, made them under the name Quasar. And in nineteen seventy four, it sold its television business to a Japanese company called Matsushita, the company we now know as Panasonic. What happened next became a famous lesson in quality.

Published accounts differ on the exact figures, but they agree on the direction. One of them puts the factory under Motorola at more than one hundred fifty defects for every hundred sets. That's more than one defect per television. Within three years under the new owner, the same account puts it below four. That's a drop of more than ninety seven percent. The product was still a television. What changed was how the factory was run.

Motorola still made radios, pagers and chips, and Japanese competitors were growing fast there too. So in nineteen eighty one, it set out to make its quality ten times better. Then, in nineteen eighty six, an engineer at Motorola named Bill Smith introduced an even tougher target. He called it Six Sigma. The goal was no more than three point four defects per million.
```

## Chunk 3 → save as `audio/narration-03.wav`
Scenes S10–S12 · 217 words · about 1:27

```text
Smith was a reliability engineer, and he noticed a pattern. Products were failing in customers' hands more often than the final factory test had predicted. Testing at the end wasn't telling the whole story. So inspecting harder wasn't the answer. The answer was to build things so consistently that defects hardly ever happen in the first place. And to do that, you need a way to measure consistency.

That measure is called sigma, the standard deviation. Picture a machine cutting metal pins. The target is ten millimeters. No two pins come out exactly the same, so the design allows a little room on each side. Those are the limits. Anything outside them is a defect. Sigma tells you how far a typical pin lands from the average. Small sigma means the pins are nearly identical. Large sigma means they're scattered.

Now watch two machines make the same pin, with the same limits. The first machine is ordinary. Three of its sigmas fit between the target and each limit. That's a three sigma process, and its tails just reach the edges. The second machine is twice as consistent. Its curve is tall and narrow, so six sigmas fit in the same space. The limits didn't move. The machine got better. That's where the name Six Sigma comes from.
```

## Chunk 4 → save as `audio/narration-04.wav`
Scenes S13–S16 · 265 words · about 1:46

```text
There's a catch. Real machines don't stay centered. Tools wear, temperatures change, and the whole curve slides sideways. Motorola's method allows for that by assuming the average can drift by one and a half sigma. That shift is a rule of thumb, and statisticians still argue about it. But look what happens. Even after the drift, a Six Sigma machine has four and a half sigmas of room left. And that leaves about three point four defects per million.

Put the levels side by side, with that drift included. Three sigma gives about sixty six thousand eight hundred defects per million. Four sigma, about six thousand two hundred. Five sigma, about two hundred thirty. And Six Sigma, three point four. Each step up is harder to reach, and each one shrinks the count by a bigger factor. So where is our ninety nine percent? Ten thousand defects per million. It sits between three and four sigma.

Now go back to our forty four thousand flights. At ninety nine percent, we imagined four hundred and forty going wrong every day. At three point four per million, it would be about one a week. Same sky, same number of planes. That is the distance between sounding good and being good.

And our gadget with one hundred parts? At ninety nine percent per part, only thirty seven percent came out with every part good. Give each part Six Sigma quality instead, and the chance that all one hundred are good is about ninety nine point nine seven percent. The gadget didn't get simpler. The parts got more consistent.
```

## Chunk 5 → save as `audio/narration-05.wav`
Scenes S17–S20 · 184 words · about 1:14

```text
So did it work? In nineteen eighty eight, Motorola was one of the first winners of the Baldrige Award, America's national prize for quality. But the target itself was stubborn. In nineteen ninety five, a company spokeswoman said Motorola was averaging about thirty defects per million. Not three point four. Still, that's more than three hundred times better than ninety nine percent.

Does everything need Six Sigma? No. If one slice of toast in a hundred burns, you make another slice. Ninety nine percent is fine when mistakes are cheap, rare and easy to spot. It's a disaster when you make millions, when products have many parts, or when one failure can hurt someone. Good engineers don't ask for perfect. They ask what a mistake costs, and how many chances there are to make one.

So the next time something promises ninety nine percent, ask one question. Ninety nine percent of how many? Because one percent of a big number is still a big number.

If you liked this video, please give it a like and subscribe for more everyday engineering. Thanks for watching!
```

## Short 1 (What if flights were 99% right? #shorts) → save as `audio/short-1.wav`
Its own recording · 85 words · about 0:34. Same voice and style, with a little more energy.

```text
Ninety nine percent right would be a disaster for flying. The United States handles roughly forty four thousand flights a day. Imagine one percent of them going wrong.

That's four hundred and forty flights, every single day. Luckily that's only a thought experiment.

Factories face the same math, so some aim for a level called Six Sigma. That's about three point four defects in a million. At that rate, you'd imagine one bad flight a week. The full video shows where that number comes from.
```

## Short 2 (100 good parts can make a bad product #shorts) → save as `audio/short-2.wav`
Its own recording · 79 words · about 0:32. Same voice and style, with a little more energy.

```text
These parts are ninety nine percent good, and that's a problem. Build a gadget from one hundred of them, and it probably has a bad part inside.

For the gadget to be perfect, every part has to be good. So you multiply zero point nine nine by itself, one hundred times. You get about thirty seven percent.

That means almost two out of three gadgets contain at least one bad part. The full video shows how engineers fixed it.
```
