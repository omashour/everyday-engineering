# Voice recording package — One Long Line Beats Five Short Ones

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
5. Then time the narration (app: "Time the narration", or `npm run transcribe -- 018`).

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
| Erlang | AIR-lahng |

## Chunk 1 → save as `audio/narration-01.wav`
Scenes S01–S05 · 242 words · about 1:37

```text
Five cashiers, five short lines. Or one long line that snakes across the room. The long line looks worse. But with the same cashiers, your average wait drops from sixteen minutes to about two.

Let's find out why, with the math engineers use to design waiting lines.

Here's the setup. A store has five cashiers. Each one takes four minutes per customer, on average. Customers arrive at random, sixty an hour in total. Some have a few items and some have a full cart, so service times are random too. And for now, nobody switches lines.

First, how busy is each cashier? One cashier serves fifteen customers an hour, because sixty minutes divided by four is fifteen. Five cashiers can serve seventy five an hour. Sixty arrive. That's lambda, the arrival rate. Sixty over seventy five is zero point eight. Every cashier is busy eighty percent of the time. Engineers call this the utilization, written with the Greek letter rho.

Start with five separate lines. Each customer picks a lane and stays in it. So each lane gets twelve customers an hour, and each cashier is still eighty percent busy. A line with one server has a simple formula. If you saw our video on waiting lines, it's the same one. The average wait in line is rho over one minus rho, times the service time. Zero point eight over zero point two is four. Four times four minutes is sixteen minutes.
```

## Chunk 2 → save as `audio/narration-02.wav`
Scenes S06–S09 · 246 words · about 1:38

```text
But look at what happens in real lanes. Lane two is empty, and its cashier is standing there with nothing to do. Lane four has four people waiting. That free cashier can't help them, because they're stuck in the wrong line. A computer simulation of these five lanes shows how often this happens. About two thirds of the time, at least one cashier is idle while somebody else is waiting.

Two thirds of the time. That's capacity the store is paying for and throwing away. Every minute a cashier stands idle while you wait in another lane is a minute of wasted work.

Now put everyone in one line. The person at the front goes to whichever cashier is free next. With one shared line, it's impossible for a cashier to sit idle while someone is waiting. The moment any cashier frees up, the next person walks over. The same five cashiers, the same sixty customers, the same four minutes each. Only the line changed.

To get the wait for one shared line, engineers use a formula from about a hundred years ago. Agner Erlang, a Danish engineer, worked it out for telephone exchanges, where calls wait for a free line. It's called the Erlang C formula. It gives the chance that an arriving customer has to wait at all. It looks heavy, but it only needs two numbers. c is the number of cashiers. a is the load, the arrival rate times the service time.
```

## Chunk 3 → save as `audio/narration-03.wav`
Scenes S10–S12 · 231 words · about 1:32

```text
For our store, sixty customers an hour is one customer per minute. One per minute times four minutes gives a load of four. Put c equals five and a equals four into the formula, and you get zero point five five four. So in one shared line, you have to wait only about fifty five percent of the time. The average wait is that chance times the service time, divided by c times one minus rho. That's zero point five five four times four, over one. About two point two minutes.

Here they are side by side. With separate lines, you have to wait eighty percent of the time. With one line, fifty five percent. The average wait drops from sixteen minutes to two point two. That's about seven times shorter. And the long waits almost vanish. The chance of waiting more than ten minutes falls from almost one in two to about one in twenty two.

Here's the whole story as a graph. Across the bottom is how busy the cashiers are. Up the side is the average wait. The red curve is five separate lines. The blue curve is one shared line. Both curves shoot up as the cashiers get close to full. But the red one takes off much earlier. At eighty percent busy, it's already at sixteen minutes, while the blue curve has barely left the floor.
```

## Chunk 4 → save as `audio/narration-04.wav`
Scenes S13–S16 · 249 words · about 1:40

```text
What if the store gets busier, or quieter? At fifty percent busy, separate lines average four minutes, and one line averages a fraction of a minute. At seventy percent, about nine minutes against one. At eighty percent, sixteen against two point two. At ninety percent, it's thirty six minutes against about six. At ninety five percent, seventy six minutes against fourteen. The gap in minutes keeps growing. Busy systems need pooling the most.

So why does one line win? Three reasons. First, a cashier is never idle while someone waits. Second, a slow customer can only tie up one cashier. In separate lines, a slow customer ahead of you blocks your whole lane. Third, bad luck is shared by everyone, instead of landing on whoever picked the wrong lane. And as a bonus, it's fair. First come, first served, every time.

That's also why the other line always seems to move faster. With five lanes, your lane is the fastest only about one time in five. Four times out of five, some other lane beats yours. With one shared line, there is no other lane to envy.

Once you know this, you'll see it everywhere. Airport check in and security. Banks and post offices. Theme park rides. That snaking line with ropes, feeding the next free counter, is pooling. Call centers do it with phone calls. All calls wait in one queue, and the next free agent takes the next call. That's exactly the telephone problem Erlang was solving.
```

## Chunk 5 → save as `audio/narration-05.wav`
Scenes S17–S20 · 187 words · about 1:15

```text
There's some fine print. Our model assumed nobody switches lanes. Real shoppers do, and that narrows the gap, but it rarely closes it completely, because you can't see who has the slow cart. Walking from the front of the line to a free counter adds a few seconds per customer. A single line needs floor space. And a long line looks slower, even when it isn't. That's why some stores use one line with a screen calling the next free cashier.

So back to our store. Same five cashiers. Same sixty customers an hour. Same four minutes each. Just turning five lines into one cuts the average wait from sixteen minutes to about two. No new staff, no faster scanners. Just better math.

Remember this. Separate lines waste capacity, because a server can sit idle while you wait. One shared line pools the servers, so that never happens. The Erlang C formula tells you exactly how much that's worth. And the busier the system, the more pooling matters.

If you enjoyed this one, please give it a like and subscribe for more everyday engineering. Thanks for watching!
```

## Short 1 (Why one long line beats five short ones #shorts) → save as `audio/short-1.wav`
Its own recording · 83 words · about 0:33. Same voice and style, with a little more energy.

```text
Five cashiers, five lines. Your average wait is sixteen minutes. Put everyone in one long line, and it drops to about two.

Why? In separate lines, a cashier can sit idle while you're stuck behind a full cart in another lane. A simulation shows that happens about two thirds of the time. One shared line makes it impossible. The next free cashier always takes the next person.

Same cashiers, same customers, and about seven times shorter wait. The full video shows the math.
```

## Short 2 (Why the other line always moves faster #shorts) → save as `audio/short-2.wav`
Its own recording · 80 words · about 0:32. Same voice and style, with a little more energy.

```text
Ever notice the other line always moves faster? It's not bad luck. It's math.

With five lanes, yours is the fastest only about one time in five. Four times out of five, some other lane wins. And one slow cart ahead of you blocks your whole lane.

The fix is one shared line, where the next free cashier takes the next person. In our example, the average wait drops from sixteen minutes to about two. The full video shows why.
```
