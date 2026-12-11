# Voice recording package — One Long Line Beats Five Short Ones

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
| Poisson | pwah-SOHN |

## Chunk 1 → save as `audio/narration-01.wav`
Scenes S01–S05 · 279 words · about 1:52

```text
Five cashiers, five short lines. Or one long line that snakes across the room. The long line looks worse. But in a standard queueing model, your average wait drops from sixteen minutes to just over two.

Let's find out why, with the math engineers use to design waiting lines.

Here's the setup. A store has five cashiers, all working at the same speed. Customers arrive randomly, averaging sixty an hour. For the math, we'll model checkout times with an exponential distribution that averages four minutes. With five lines, each shopper picks a lane at random, with an equal chance of choosing any lane, and stays there. No switching, no hunting for the shortest line, and nobody gives up and leaves.

First, how busy is each cashier? One cashier serves fifteen customers an hour, because sixty minutes divided by four is fifteen. Five cashiers can serve seventy five an hour. Sixty arrive. That's lambda, the arrival rate. Sixty over seventy five is zero point eight. Every cashier is busy eighty percent of the time. Engineers call this the utilization, written with the Greek letter rho.

Start with five separate lines. Because shoppers pick lanes at random, each lane gets its own random stream of twelve customers an hour, and each cashier is still eighty percent busy. A line with one server has a simple formula. If you saw our video on waiting lines, it's the same one. The average time waiting before checkout is rho over one minus rho, times the checkout time. That average includes the lucky shoppers who don't wait at all. Zero point eight over zero point two is four. Four times four minutes is sixteen minutes.
```

## Chunk 2 → save as `audio/narration-02.wav`
Scenes S06–S08 · 203 words · about 1:21

```text
But look at what happens in real lanes. Lane two is empty, and its cashier is free. Lane four has four people, and three of them are waiting. That free cashier can't help them, because they're committed to a different lane. How often does this happen? Each lane's chances are easy to work out, so we can combine them exactly. In our five-line model, about two thirds of the time, at least one cashier is free while someone is still waiting in another lane.

About sixty seven percent. Now, notice what this does and doesn't mean. Both layouts keep the cashiers equally busy, and both serve the same sixty customers an hour. The difference is who a free cashier is allowed to help. With separate lanes, it's only the people in that one lane.

Now put everyone in one line. The person at the front goes to whichever cashier is free next. With one shared line, a cashier is never free while someone is waiting. As soon as a cashier is free, the next person can start checkout. In this model, that handoff is instant. The same five cashiers, the same sixty customers, the same four minute average. Only the line changed.
```

## Chunk 3 → save as `audio/narration-03.wav`
Scenes S09–S11 · 246 words · about 1:38

```text
To get the wait for one shared line, engineers use a formula published in nineteen seventeen. Agner Erlang, a Danish engineer, developed it to analyze delays in telephone exchanges. It's called the Erlang C formula. It gives the probability that an arriving customer has to wait at all. It looks heavy, but it only needs two numbers. c is the number of cashiers. a is the offered load, the arrival rate times the average checkout time. To turn that probability into minutes, we also use the checkout time.

For our store, sixty customers an hour is one customer per minute. One per minute times four minutes gives a load of four. Put c equals five and a equals four into the formula, and you get zero point five five four. So in one shared line, about fifty five percent of shoppers have to wait at all. The average wait is that probability times the checkout time, divided by c times one minus rho. That's zero point five five four times four, over one. About two point two minutes, averaged over every shopper, including those who don't wait.

Here they are side by side. With separate lines, eighty percent of shoppers have to wait. With one line, fifty five percent. The average wait drops from sixteen minutes to two point two, about one seventh as long. And the chance of waiting more than ten minutes falls from about one in two to about one in twenty two.
```

## Chunk 4 → save as `audio/narration-04.wav`
Scenes S12–S15 · 275 words · about 1:50

```text
Here's the whole comparison as a graph. Across the bottom is cashier utilization, how busy each cashier is. Up the side is the average time waiting before checkout. The red curve is five separate lines. The blue curve is one shared line. Both curves shoot up as the cashiers get close to full. But the red one takes off much earlier. At eighty percent busy, it's already at sixteen minutes, while the blue curve is just over two.

What if the store gets busier, or quieter? At fifty percent busy, separate lines average four minutes, and one line averages a fraction of a minute. At seventy percent, about nine minutes against one. At eighty percent, sixteen against two point two. At ninety percent, it's thirty six minutes against about six. At ninety five percent, seventy six minutes against fourteen. In this comparison, the gap in minutes keeps growing as the cashiers get busier.

So why does one line win? First, a cashier is never free while someone waits. Second, a slow checkout ties up one cashier either way. But in a separate lane, everyone behind that cart has to wait for that cashier. In a shared line, they can go to any of the other four as they free up. Third, bad luck is shared by everyone, instead of landing on whoever picked the wrong lane. And shoppers start checkout in the order they arrived.

That's also why picking the shortest line doesn't always work. You can pick the shortest line and still get stuck behind a checkout that takes much longer than you expected. One shared line takes that choice out of the equation.
```

## Chunk 5 → save as `audio/narration-05.wav`
Scenes S16–S19 · 272 words · about 1:49

```text
Once you know this, you'll see it everywhere. Airport check in and security. Banks and post offices. Theme park rides. That snaking line with ropes, feeding the next free counter, is pooling. Many call centers use shared queues too. Calls for the same type of help wait for the next available agent. It's the same basic idea Erlang studied in telephone exchanges.

There's some fine print. Our model assumed shoppers pick lanes at random. In real stores, shoppers often pick a shorter line, or switch lanes when they see an opening. Both can narrow the gap in this example. Walking from the front of the line to a free counter can add time. A single line needs a suitable layout. And people may judge a line by how many people they see, so a long line can look slower than it is. Real results depend on how shoppers choose lanes and how the checkout runs.

So back to our store. Same five cashiers. Same sixty customers an hour. Same four minute average checkout. In our model, turning five randomly chosen lanes into one shared line cuts the average wait from sixteen minutes to just over two. The only change is that the next waiting shopper always gets the next free cashier.

Remember this. With separate lines, a cashier can be free while people wait in another lane. One shared line gives the next waiting shopper the next free cashier. The Erlang C formula gives the chance of waiting in a shared line, and from it, the average wait. And in this comparison, the busier the cashiers, the bigger the gap in minutes.
```

## Chunk 6 → save as `audio/narration-06.wav`
Scenes S20–S20 · 19 words · about 0:08

```text
If you enjoyed this one, please give it a like and subscribe for more everyday engineering. Thanks for watching!
```

## Short 1 (Why one long line beats five short ones #shorts) → save as `audio/short-1.wav`
Its own recording · 81 words · about 0:32. Same voice and style, with a little more energy.

```text
Five cashiers, five lines. In our model, if shoppers pick a lane at random, the average wait is sixteen minutes. Put everyone in one shared line and it drops to just over two.

Why? With separate lanes, a cashier can be free while people are still waiting somewhere else. In this example, that happens about two thirds of the time. With one line, the next free cashier takes the next shopper.

Same cashiers, same customers. The full video shows the math.
```

## Short 2 (Why the shortest line isn't always the fastest #shorts) → save as `audio/short-2.wav`
Its own recording · 67 words · about 0:27. Same voice and style, with a little more energy.

```text
Ever pick the shortest checkout line and still watch the next line move faster? One slow checkout can hold up everyone behind it.

With one shared line, you go to whichever cashier frees up next.

In our five-cashier example, the average wait drops from sixteen minutes to just over two when we switch from randomly chosen lanes to one shared line. The full video shows why.
```
