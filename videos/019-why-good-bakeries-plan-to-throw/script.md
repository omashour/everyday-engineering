# Why Bakeries Bake More Bread Than They Expect to Sell

Generated from scenes.yaml. Edit scenes.yaml, not this file.

### S01 · photo-overlay · ~0:00

This bakery bakes more bread than it expects to sell. Every single day. Some of it goes unsold. That's not a mistake. For this example bakery, a simple model says it's exactly the plan that makes the most money.

### S02 · title-card · ~0:16

Let's work out why, with one of the classic problems in industrial engineering.

### S03 · bullets · ~0:22

Here's our example bakery. A loaf sells for four dollars and costs one dollar to bake. In the base case, anything unsold at closing is worth nothing. Profit here is just sales minus baking costs. The bakery bakes once each morning, with no second batch. And demand is uncertain. In our model, the bread customers want each day is spread evenly between sixty and one hundred forty loaves. We'll treat it as a smooth range, which keeps the math clean. That's an average of one hundred.

### S04 · equation-steps · ~0:57

Every morning, the baker can get it wrong in two ways. Bake too few, and a customer walks away. That's a missed sale, worth four dollars minus one, so three dollars of lost profit. Engineers call it the underage cost. Bake too many, and a loaf goes unsold. That's the one dollar it cost to bake, the overage cost. Running out costs three times as much as baking one too many.

### S05 · big-fact · ~1:26

So what should the baker do? The obvious answer is to bake the average, one hundred loaves. But then, whenever customers want more than one hundred, some go home without bread. In our model, that's about half of all days.

### S06 · equation-steps · ~1:42

Here's a better way to think. Ask about one extra loaf at a time. Say p is the chance that loaf sells. If it sells, you gain three dollars. If it doesn't, you lose one dollar. So the extra loaf is worth baking when p times three is more than one minus p, times one. Solve that, and you get p greater than one quarter. At exactly one in four, it breaks even. So keep baking while the next loaf has more than a one in four chance of selling.

### S07 · equation-steps · ~2:19

Written in general, that rule is called the critical ratio. It's the underage cost divided by the underage cost plus the overage cost. Three over three plus one is three quarters. So bake enough to meet all demand on seventy five percent of days. Operations researchers call this the newsvendor problem, after a newspaper seller deciding how many papers to buy each morning.

### S08 · graph · ~2:44

Now turn that into loaves. This graph shows the chance that demand is at or below each number. It climbs in a straight line, from zero at sixty to one at one hundred forty. Find seventy five percent on the side, go across to the line, and down. One hundred twenty loaves. On three days out of four, one hundred twenty is enough. On the fourth, some customers miss out.

### S09 · graph · ~3:13

Does it really pay? Here's the average daily profit for every batch size. Bake sixty, and you sell every loaf, but you only make one hundred eighty dollars. The curve rises, peaks, and falls. The peak is at one hundred twenty loaves, two hundred seventy dollars a day. Baking the average, one hundred, earns two hundred sixty.

### S10 · equation-steps · ~3:36

Let's check the peak. When demand is spread evenly between sixty and one hundred forty, the average leftover is Q minus sixty, squared, over one hundred sixty. At one hundred twenty loaves, that's twenty two and a half left over, so you sell ninety seven and a half loaves on average. Four dollars times ninety seven and a half is three hundred ninety dollars of sales. Subtract the one hundred twenty dollars it cost to bake, and you get two hundred seventy.

### S11 · table · ~4:09

Side by side. Baking one hundred twenty instead of one hundred, some customers miss out on a quarter of days instead of half. You sell seven and a half more loaves on average. You also have twelve and a half more left over. But profit goes from two hundred sixty to two hundred seventy dollars a day.

### S12 · big-fact · ~4:33

Ten dollars a day doesn't sound like much. But if the bakery opens every day of the year, that's about three thousand six hundred fifty dollars, with the same oven and the same customers.

### S13 · table · ~4:47

The answer depends on the costs, not just the demand. If a loaf costs two dollars to bake, running out and over-baking cost the same, and the ratio drops to one half. Then baking the average is right. If it costs three dollars, bake only eighty. Now go back to a one dollar loaf, but say day-old loaves sell for fifty cents. A leftover then loses only fifty cents. The ratio rises to about eighty six percent. Bake about one hundred twenty nine.

### S14 · bullets · ~5:21

Once you see it, the same problem is everywhere. Anything you order once, before you know the demand. Fresh food and flowers. Newspapers. Seasonal clothes and holiday toys, ordered months ahead. Food and merchandise for a concert or a game. Each time, the answer starts the same way. Compare the cost of running out with the cost of having too much.

### S15 · bullets · ~5:46

Some fine print. Our smooth, evenly spread demand is a simplification. Real bakeries estimate demand from their sales history. But on days they sell out, the record misses customers who wanted more, so sales can understate demand. The critical ratio rule works with other demand patterns too, and the seventy five percent comes from these costs. If a customer who finds empty shelves might not come back, running out costs more than three dollars, so the model favors baking even more. And leftovers that are donated or sold at a discount don't go to waste. If they bring money back, they lower the overage cost.

### S16 · big-fact · ~6:29

So back to our bakery. With average demand of one hundred, the best plan in our model is to bake one hundred twenty, and expect about twenty two and a half loaves left over on an average day. That leftover bread isn't a mistake. It's what it costs to turn far fewer customers away, one day in four instead of one day in two.

### S17 · bullets · ~6:55

Remember this. Making too little and making too much are two mistakes, with two different costs. The critical ratio is the underage cost over the sum of both. Make enough to meet all demand on that share of days. And when a missed sale costs more than a leftover, the model says bake above average demand.

### S18 · end-card · ~7:18

If you liked this video, please give it a like and subscribe for more everyday engineering. Thanks for watching!

---
1092 words · about 7:26 at 150 words per minute
