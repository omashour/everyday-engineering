# Why Airlines Sell More Seats Than They Have

Generated from scenes.yaml. Edit scenes.yaml, not this file.

### S01 · photo-overlay · ~0:00

This plane has one hundred seats. The airline sold one hundred and eight tickets. That's not a mistake. They did it on purpose, and a little probability tells them exactly how many extra tickets to sell.

### S02 · title-card · ~0:15

Let's find that number ourselves, with one curve and one simple rule.

### S03 · bullets · ~0:20

Here's the problem airlines are solving. Not everyone who buys a ticket shows up. Some people miss a connection. Some change their plans. Some have flexible tickets and simply take a later flight. How often this happens depends on the route and the season, so we'll use a round number. We'll assume each ticket holder shows up nine times out of ten, on their own, independent of everyone else.

### S04 · big-fact · ~0:48

So what happens if the airline plays it safe and sells exactly one hundred tickets? On average, only ninety people show up. That's ten empty seats on every flight. If each seat earns the airline two hundred dollars, that's two thousand dollars flying away empty, every single time.

### S05 · equation-steps · ~1:08

To do better, we need to know how many people show up, not just on average, but how it spreads. Each ticket holder is like a weighted coin that lands on show up ninety percent of the time. Flip one hundred of those coins and the count follows a binomial distribution. The chance that exactly k people show up is n choose k, times zero point nine to the k, times zero point one to the n minus k. The average is n times p, which is ninety. And the spread, the standard deviation, is the square root of n p times one minus p. That's the square root of nine, which is three.

### S06 · graph · ~1:54

Here's what that looks like. With one hundred tickets sold, the number who show up piles up around ninety, and almost all flights land between about eighty four and ninety six. Now look at the capacity line at one hundred. The curve barely reaches it. Selling exactly one hundred tickets means the plane is almost never full.

### S07 · graph · ~2:17

So let's get bold and sell one hundred and ten tickets. The whole curve slides right. The average is now ninety nine, almost a full plane. But look at the shaded part past one hundred. That's every flight where more people show up than there are seats. It happens on about one flight in three. That's a lot of angry passengers.

### S08 · equation-steps · ~2:42

So the airline faces a trade-off. An empty seat costs the fare it could have earned. We'll say two hundred dollars. A bumped passenger costs much more. The airline pays compensation, books them on another flight, maybe a hotel, and risks losing a customer. We'll say eight hundred dollars. We'll also assume people who don't show up don't pay. Bumping someone is four times as costly as an empty seat, so the airline should be careful. But not too careful.

### S09 · table · ~3:15

Now we can simply try each number of tickets and work out the average result. At one hundred tickets, the airline nets eighteen thousand dollars per flight. At one hundred and four, a bit more. At one hundred and six, more again. At one hundred and eight, it peaks at about nineteen thousand one hundred and sixty seven. At one hundred and ten, it's already falling. At one hundred and twelve, the bumps eat even more of the gain.

### S10 · graph · ~3:47

Plot those results and you get a hill. Sell too few tickets and you fly empty seats. Sell too many and you pay for bumped passengers. The top of the hill is at one hundred and eight tickets. That's the exact number from the start.

### S11 · equation-steps · ~4:06

Trying every number works, but there's a faster rule. Think about selling just one more ticket. If that person shows up and there's a free seat, the airline gains two hundred dollars. If the plane is already full, it loses eight hundred. So the extra ticket is worth selling only if the chance the plane is already full is below two hundred over two hundred plus eight hundred. That's twenty percent. With one hundred and seven tickets sold, the chance the plane fills is about fifteen percent. Below twenty, so sell the next one. With one hundred and eight sold, it's about twenty four percent. Above twenty, so stop.

### S12 · graph · ~4:50

Here's the curve for one hundred and eight tickets. The average is about ninety seven people. Some flights still go out with an empty seat or two. And on about one flight in seven, at least one passenger gets bumped. That sounds like a lot, but on average it's only about one bumped passenger every four flights. The airline accepts that small risk because the empty seats it fills are worth more.

### S13 · big-fact · ~5:19

And here's the payoff. Compared with selling exactly one hundred tickets, the airline earns about one thousand one hundred and sixty seven dollars more per flight. That's about six and a half percent more, from the same plane, the same crew and the same fuel. Across thousands of flights, that adds up fast.

### S14 · bullets · ~5:41

The best number isn't fixed. It moves with the inputs. If bumping someone costs two thousand dollars instead of eight hundred, the best number drops to one hundred and seven. If ninety five percent of people show up, it drops to one hundred and three. If bumping is cheap, it goes up. That's why airlines usually ask for volunteers first. A volunteer who takes a voucher costs less than someone bumped against their will.

### S15 · bullets · ~6:11

This is a classic industrial engineering problem, and it shows up far beyond airports. Hotels overbook rooms for the same reason. Restaurants overbook tables. A bakery deciding how many loaves to bake faces the same trade-off, too many left over or too few to sell. In every case you compare the cost of having too little with the cost of having too much, and that ratio tells you where to stop.

### S16 · photo-overlay · ~6:40

So the next time you hear a gate agent ask for volunteers, you'll know what happened. The airline sold one hundred and eight tickets for one hundred seats, and this was one of the flights where the bet didn't quite pay off. Most days it does.

### S17 · bullets · ~6:59

So remember this. Show-ups follow a bell-shaped curve. An empty seat and a bumped passenger have different costs. And you keep selling while the chance of a full plane is below the cost ratio. Real airlines use the same idea, just with far more data.

### S18 · end-card · ~7:19

If you enjoyed this video, please give it a like and subscribe for more everyday engineering. Thanks for watching!

---
1094 words · about 7:27 at 150 words per minute
