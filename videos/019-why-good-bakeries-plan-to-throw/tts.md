# Voice recording package — Why Good Bakeries Plan to Throw Bread Away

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
5. Then time the narration (app: "Time the narration", or `npm run transcribe -- 019`).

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

## Chunk 1 → save as `audio/narration-01.wav`
Scenes S01–S05 · 229 words · about 1:32

```text
This bakery bakes more bread than it expects to sell. Every single day. Some of it gets thrown out. That's not a mistake. In a simple model, it's exactly the plan that makes the most money.

Let's work out why, with one of the classic problems in industrial engineering.

Here's our bakery. A loaf sells for four dollars and costs one dollar to make. Whatever isn't sold by closing is thrown out, so it's worth nothing. The bakery bakes once each morning, with no second batch. And demand is uncertain. In our model, the number of customers each day is anywhere from sixty to one hundred forty, with every value equally likely. That's an average of one hundred.

Every morning, the baker can get it wrong in two ways. Bake too few, and a customer walks away. That's a missed sale, worth four dollars minus one, so three dollars of lost profit. Engineers call it the underage cost. Bake too many, and a loaf goes in the bin. That's the one dollar it cost to make, the overage cost. Running out costs three times as much as baking one too many.

So what should the baker do? The obvious answer is to bake the average, one hundred loaves. But then you run out whenever more than one hundred customers show up. In our model, that's half of all days.
```

## Chunk 2 → save as `audio/narration-02.wav`
Scenes S06–S09 · 269 words · about 1:48

```text
Here's a better way to think. Ask about one extra loaf at a time. Say p is the chance that loaf sells. If it sells, you gain three dollars. If it doesn't, you lose one dollar. So the extra loaf is worth baking when p times three is more than one minus p, times one. Solve that, and you get p greater than one quarter. Keep baking while the next loaf has at least a one in four chance of selling.

Written in general, that rule is called the critical ratio. It's the underage cost divided by the underage cost plus the overage cost. Three over three plus one is three quarters. So bake enough to cover demand on seventy five percent of days. Operations researchers call this the newsvendor problem, after a newspaper seller deciding how many papers to buy each morning.

Now turn that into loaves. This graph shows the chance that demand is at or below each number. It climbs in a straight line, from zero at sixty to one at one hundred forty. Find seventy five percent on the side, go across to the line, and down. One hundred twenty loaves. On three days out of four, one hundred twenty is enough. On the fourth, you sell out.

Does it really pay? Here's the average daily profit for every batch size. Bake sixty, and you sell every loaf, but you only make one hundred eighty dollars. The curve rises, peaks, and falls. The peak is at one hundred twenty loaves, two hundred seventy dollars a day. Baking the average, one hundred, earns two hundred sixty.
```

## Chunk 3 → save as `audio/narration-03.wav`
Scenes S10–S13 · 248 words · about 1:39

```text
Let's check the peak. When every demand from sixty to one hundred forty is equally likely, the average leftover is Q minus sixty, squared, over one hundred sixty. At one hundred twenty loaves, that's twenty two and a half left over, so you sell ninety seven and a half loaves on average. Four dollars times ninety seven and a half is three hundred ninety dollars of sales. Subtract the one hundred twenty dollars it cost to bake, and you get two hundred seventy.

Side by side. Baking one hundred twenty instead of one hundred, you sell out on a quarter of days instead of half. You sell seven and a half more loaves on average. You also throw out twelve and a half more. But profit goes from two hundred sixty to two hundred seventy dollars a day.

Ten dollars a day doesn't sound like much. But for a bakery open every day of the year, that's about three thousand six hundred fifty dollars, with the same oven and the same customers.

The answer depends on the costs, not just the demand. If a loaf costs two dollars to make, running out and over-baking cost the same, and the ratio drops to one half. Then baking the average is right. If it costs three dollars, bake only eighty. And if day-old loaves sell for fifty cents, a leftover only loses fifty cents. The ratio rises to about eighty six percent. Bake about one hundred twenty nine.
```

## Chunk 4 → save as `audio/narration-04.wav`
Scenes S14–S18 · 263 words · about 1:45

```text
Once you see it, the same problem is everywhere. Anything you have to order once, before you know the demand. Fresh food and flowers. Newspapers. Seasonal clothes and holiday toys, ordered months ahead. Food and merchandise for a concert or a game. Each time, the answer starts the same way. Compare the cost of running out with the cost of having too much.

Some fine print. Our equally likely demand is a simplification. Real bakeries estimate demand from their sales history. The rule still works for any pattern. Bake up to the amount that covers demand on seventy five percent of days. If a customer who finds empty shelves might not come back, running out costs more than three dollars, so the bakery should bake even more. And leftovers that are donated or sold at a discount change the overage cost, and cut waste too.

So back to our bakery. With average demand of one hundred, the best plan in our model is to bake one hundred twenty, and expect about twenty two loaves left over on an average day. That leftover bread isn't a mistake. It's the price of not turning customers away.

Remember this. Making too little and making too much are two mistakes, with two different costs. The critical ratio is the underage cost over the sum of both. Make enough to cover that share of days. And when running out costs more than a leftover, the best plan expects leftovers.

If you liked this video, please give it a like and subscribe for more everyday engineering. Thanks for watching!
```

## Short 1 (Why good bakeries throw bread away on purpose #shorts) → save as `audio/short-1.wav`
Its own recording · 90 words · about 0:36. Same voice and style, with a little more energy.

```text
Good bakeries bake more bread than they expect to sell. On purpose.

Here's why. In our example, a loaf sells for four dollars and costs one to make. Run out, and you lose three dollars of profit. Bake one too many, and you lose just one dollar. So keep baking while the next loaf has at least a one in four chance of selling.

With average demand of one hundred loaves, our model says bake one hundred twenty, and expect some to go unsold. The full video shows the math.
```

## Short 2 (Should a bakery bake the average? #shorts) → save as `audio/short-2.wav`
Its own recording · 71 words · about 0:28. Same voice and style, with a little more energy.

```text
If a bakery sells about a hundred loaves on an average day, should it bake a hundred? In our model, no.

Here's average profit for every batch size. It peaks at one hundred twenty loaves, ten dollars a day more than baking the average. That's even after throwing out more bread.

Over a year, that's about three thousand six hundred fifty dollars, from the same oven. The full video shows why.
```
