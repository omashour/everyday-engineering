# Why Airlines Sell More Seats Than They Have

Generated from scenes.yaml. Edit scenes.yaml, not this file.

### S01 · photo-overlay · ~0:00

Imagine a plane with one hundred seats. The airline takes one hundred and eight bookings. Why eight extra? It isn't a mistake. A little probability can tell the airline how many extra bookings to take.

### S02 · title-card · ~0:15

Let's find that number ourselves, with one curve and one simple rule.

### S03 · bullets · ~0:20

Here's the problem. Not everyone who books a flight shows up. Some people miss a connection. Some change their plans. Some move to a later flight. How often this happens varies by route and season, so let's build a simple example. We'll assume each person with a booking has a ninety percent chance of showing up, and that each person decides independently of everyone else.

### S04 · big-fact · ~0:46

So what happens if the airline plays it safe and takes exactly one hundred bookings? On average, ninety people show up. That leaves ten empty seats on average. Some flights do better, some do worse, but the plane rarely leaves full.

### S05 · equation-steps · ~1:03

To do better, we need to know how many people show up, not just on average, but how much that number varies. Think of each booking as a weighted coin that lands on show up ninety percent of the time. Flip one hundred of those coins and the count follows a binomial distribution. This formula gives the chance of each count. You don't need to work it by hand. What matters is the average, n times p, which is ninety, and the spread, the standard deviation, which here works out to three.

### S06 · graph · ~1:41

Here's what that looks like. With one hundred bookings, the number who show up piles up around ninety. About ninety seven percent of flights land between eighty four and ninety six. Now look at the capacity line at one hundred. The curve barely reaches it. With exactly one hundred bookings, the plane is almost never full.

### S07 · graph · ~2:03

So let's get bold and take one hundred and ten bookings. The whole curve slides right. The average is now ninety nine, almost a full plane. But look at the shaded part, one hundred and one or more. That's every flight where more people show up than there are seats. It happens on about one flight in three. That's a lot of rebooking.

### S08 · equation-steps · ~2:29

So there's a trade-off, and we need numbers for both sides. In our model, every passenger who boards brings in two hundred dollars. Every passenger who shows up with no seat costs a net eight hundred dollars, for compensation, rebooking, maybe a hotel, and an unhappy customer. We'll also assume there's enough demand to fill any extra booking we decide to take. An overbooked passenger costs four times what a boarded one brings in, so the airline should be careful. But not too careful.

### S09 · table · ~3:04

Now we can try each number of bookings and work out the expected return, the average result in our model. At one hundred bookings, it's eighteen thousand dollars per flight. At one hundred and four, a bit more. At one hundred and six, more again. At one hundred and eight, it peaks at about nineteen thousand one hundred and sixty seven. At one hundred and ten, it's already falling. At one hundred and twelve, the overbooking costs eat even more of the gain.

### S10 · graph · ~3:37

Plot those results and you get a hill. Take too few bookings and seats go empty. Take too many and you pay for passengers who can't board. In our example, the top of the hill is at one hundred and eight bookings. That's the number from the start.

### S11 · equation-steps · ~3:57

Trying every number works, but there's a faster rule. Think about taking just one more booking. If that person doesn't show up, nothing changes. If they show up and fewer than one hundred of the other bookings showed up, there's a seat for them, and the return goes up by two hundred dollars. If at least one hundred of the others already showed up, there's no seat, and it goes down by eight hundred. So the extra booking is worth taking only if the chance that the others fill every seat is below two hundred over two hundred plus eight hundred. That's twenty percent. With one hundred and seven bookings, that chance is about fifteen percent. Below twenty, so take booking one hundred and eight. With one hundred and eight, it's about twenty four percent. Above twenty, so stop.

### S12 · graph · ~4:53

Here's the curve for one hundred and eight bookings. The average is about ninety seven people. On about one flight in seven, more passengers show up than there are seats. That's fourteen percent, not the twenty four percent from a moment ago. The difference is the flights where exactly one hundred show up. The plane is full, but nobody's left over. On average, that's about one passenger every four flights who needs another seat, and some of them will be volunteers.

### S13 · big-fact · ~5:26

And here's the payoff. Compared with taking exactly one hundred bookings, the expected return in our model goes up by about one thousand one hundred and sixty seven dollars per departure. That's about six and a half percent, just from choosing the number of bookings more carefully.

### S14 · bullets · ~5:45

The best number isn't fixed. It moves with the inputs. Keep everything else the same, but make an overbooked passenger cost two thousand dollars instead of eight hundred, and the best number drops to one hundred and seven. Or keep the costs and raise the show-up chance to ninety five percent, and it drops to one hundred and three. In real life, the cost depends a lot on who gives up the seat. On covered U.S. flights, airlines must ask for volunteers before denying anyone boarding involuntarily.

### S15 · bullets · ~6:21

This is a classic industrial engineering problem, and versions of it show up far beyond airports. Hotels overbook rooms for the same reason. A bakery deciding how many loaves to bake faces a similar trade-off, too many left over or too few to sell. The details differ, but the idea is the same. Compare the cost of having too little with the cost of having too much, and that comparison tells you where to stop.

### S16 · photo-overlay · ~6:52

So the next time you hear a gate agent ask for volunteers, you'll know what's behind it. Every extra booking is a bet. Most of the time it fills a seat that would have flown empty. Sometimes it means finding someone another flight.

### S17 · bullets · ~7:10

So remember this. In our example, show-ups follow a roughly bell-shaped curve. An empty seat and an overbooked passenger have different costs. And you keep adding bookings while the chance the others fill every seat stays below the cost ratio. Real airlines use the same idea with booking and cancellation forecasts, and the inputs change from flight to flight.

### S18 · end-card · ~7:34

If you enjoyed this video, please give it a like and subscribe for more everyday engineering. Thanks for watching!

---
1134 words · about 7:43 at 150 words per minute
