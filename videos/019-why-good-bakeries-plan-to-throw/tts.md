# Voice recording package — Why Bakeries Bake More Bread Than They Expect to Sell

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
Scenes S01–S05 · 249 words · about 1:40

```text
This bakery bakes more bread than it expects to sell. Every single day. Some of it goes unsold. That's not a mistake. For this example bakery, a simple model says it's exactly the plan that makes the most money.

Let's work out why, with one of the classic problems in industrial engineering.

Here's our example bakery. A loaf sells for four dollars and costs one dollar to bake. In the base case, anything unsold at closing is worth nothing. Profit here is just sales minus baking costs. The bakery bakes once each morning, with no second batch. And demand is uncertain. In our model, the bread customers want each day is spread evenly between sixty and one hundred forty loaves. We'll treat it as a smooth range, which keeps the math clean. That's an average of one hundred.

Every morning, the baker can get it wrong in two ways. Bake too few, and a customer walks away. That's a missed sale, worth four dollars minus one, so three dollars of lost profit. Engineers call it the underage cost. Bake too many, and a loaf goes unsold. That's the one dollar it cost to bake, the overage cost. Running out costs three times as much as baking one too many.

So what should the baker do? The obvious answer is to bake the average, one hundred loaves. But then, whenever customers want more than one hundred, some go home without bread. In our model, that's about half of all days.
```

## Chunk 2 → save as `audio/narration-02.wav`
Scenes S06–S09 · 280 words · about 1:52

```text
Here's a better way to think. Ask about one extra loaf at a time. Say p is the chance that loaf sells. If it sells, you gain three dollars. If it doesn't, you lose one dollar. So the extra loaf is worth baking when p times three is more than one minus p, times one. Solve that, and you get p greater than one quarter. At exactly one in four, it breaks even. So keep baking while the next loaf has more than a one in four chance of selling.

Written in general, that rule is called the critical ratio. It's the underage cost divided by the underage cost plus the overage cost. Three over three plus one is three quarters. So bake enough to meet all demand on seventy five percent of days. Operations researchers call this the newsvendor problem, after a newspaper seller deciding how many papers to buy each morning.

Now turn that into loaves. This graph shows the chance that demand is at or below each number. It climbs in a straight line, from zero at sixty to one at one hundred forty. Find seventy five percent on the side, go across to the line, and down. One hundred twenty loaves. On three days out of four, one hundred twenty is enough. On the fourth, some customers miss out.

Does it really pay? Here's the average daily profit for every batch size. Bake sixty, and you sell every loaf, but you only make one hundred eighty dollars. The curve rises, peaks, and falls. The peak is at one hundred twenty loaves, two hundred seventy dollars a day. Baking the average, one hundred, earns two hundred sixty.
```

## Chunk 3 → save as `audio/narration-03.wav`
Scenes S10–S13 · 258 words · about 1:43

```text
Let's check the peak. When demand is spread evenly between sixty and one hundred forty, the average leftover is Q minus sixty, squared, over one hundred sixty. At one hundred twenty loaves, that's twenty two and a half left over, so you sell ninety seven and a half loaves on average. Four dollars times ninety seven and a half is three hundred ninety dollars of sales. Subtract the one hundred twenty dollars it cost to bake, and you get two hundred seventy.

Side by side. Baking one hundred twenty instead of one hundred, some customers miss out on a quarter of days instead of half. You sell seven and a half more loaves on average. You also have twelve and a half more left over. But profit goes from two hundred sixty to two hundred seventy dollars a day.

Ten dollars a day doesn't sound like much. But if the bakery opens every day of the year, that's about three thousand six hundred fifty dollars, with the same oven and the same customers.

The answer depends on the costs, not just the demand. If a loaf costs two dollars to bake, running out and over-baking cost the same, and the ratio drops to one half. Then baking the average is right. If it costs three dollars, bake only eighty. Now go back to a one dollar loaf, but say day-old loaves sell for fifty cents. A leftover then loses only fifty cents. The ratio rises to about eighty six percent. Bake about one hundred twenty nine.
```

## Chunk 4 → save as `audio/narration-04.wav`
Scenes S14–S16 · 230 words · about 1:32

```text
Once you see it, the same problem is everywhere. Anything you order once, before you know the demand. Fresh food and flowers. Newspapers. Seasonal clothes and holiday toys, ordered months ahead. Food and merchandise for a concert or a game. Each time, the answer starts the same way. Compare the cost of running out with the cost of having too much.

Some fine print. Our smooth, evenly spread demand is a simplification. Real bakeries estimate demand from their sales history. But on days they sell out, the record misses customers who wanted more, so sales can understate demand. The critical ratio rule works with other demand patterns too, and the seventy five percent comes from these costs. If a customer who finds empty shelves might not come back, running out costs more than three dollars, so the model favors baking even more. And leftovers that are donated or sold at a discount don't go to waste. If they bring money back, they lower the overage cost.

So back to our bakery. With average demand of one hundred, the best plan in our model is to bake one hundred twenty, and expect about twenty two and a half loaves left over on an average day. That leftover bread isn't a mistake. It's what it costs to turn far fewer customers away, one day in four instead of one day in two.
```

## Chunk 5 → save as `audio/narration-05.wav`
Scenes S17–S18 · 75 words · about 0:30

```text
Remember this. Making too little and making too much are two mistakes, with two different costs. The critical ratio is the underage cost over the sum of both. Make enough to meet all demand on that share of days. And when a missed sale costs more than a leftover, the model says bake above average demand.

If you liked this video, please give it a like and subscribe for more everyday engineering. Thanks for watching!
```

## Short 1 (Why a bakery bakes 120 loaves for 100 customers #shorts) → save as `audio/short-1.wav`
Its own recording · 91 words · about 0:36. Same voice and style, with a little more energy.

```text
Why would a bakery bake one hundred twenty loaves when customers want only one hundred on an average day?

In our example, a loaf sells for four dollars and costs one to bake. Run out, and you lose three dollars of profit. Bake one too many, and you lose one dollar. So an extra loaf adds profit on average if its chance of selling is more than one in four.

For this model, that means baking one hundred twenty, and expecting some loaves left over. The full video shows the math.
```

## Short 2 (Should a bakery bake the average? #shorts) → save as `audio/short-2.wav`
Its own recording · 77 words · about 0:31. Same voice and style, with a little more energy.

```text
If customers want about a hundred loaves on an average day, should a bakery bake a hundred? In our model, no.

Here's average profit for every batch size. It peaks at one hundred twenty loaves, about ten dollars a day more than baking the average. That's even with more bread left over.

If the bakery opens every day, that's about three thousand six hundred fifty dollars a year, from the same oven. The full video shows why.
```
